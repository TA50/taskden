import { app, shell, BrowserWindow, ipcMain, dialog } from 'electron'
import { join, resolve } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import fs from 'fs'
import { spawn, ChildProcess } from 'child_process'
import { parseTaskConfig, prepareExecution } from './utils/taskRunner'
import { validateYaml } from './utils/validation'
import { settingsManager } from './utils/settings'

let activeProcess: ChildProcess | null = null;
let activeWindow: BrowserWindow | null = null;

ipcMain.handle('get-app-version', () => {
  return app.getVersion();
});

ipcMain.handle('get-settings', () => {
  return settingsManager.getSettings();
});

ipcMain.handle('add-recent-workspace', (_, path) => {
  settingsManager.addRecentWorkspace(path);
});

ipcMain.handle('clear-recent-workspaces', () => {
  settingsManager.clearRecentWorkspaces();
});

ipcMain.handle('validate-task', async (_, content) => {
  return validateYaml(content);
});

ipcMain.handle('select-workspace', async (event, pathOverride?: string) => {
  if (pathOverride) {
    settingsManager.addRecentWorkspace(pathOverride);
    return pathOverride;
  }
  const window = BrowserWindow.fromWebContents(event.sender);
  if (!window) return null;
  const result = await dialog.showOpenDialog(window, { properties: ['openDirectory'] })
  if (result.canceled) return null
  const selectedPath = result.filePaths[0];
  settingsManager.addRecentWorkspace(selectedPath);
  return selectedPath
})

interface FileNode {
  name: string;
  path: string;
  isDirectory: boolean;
  children?: FileNode[];
}

function walkDir(dir: string, baseDir: string): FileNode[] {
  const items = fs.readdirSync(dir, { withFileTypes: true });
  const result: FileNode[] = [];
  for (const item of items) {
    if (item.name === '.git' || item.name === 'node_modules') continue;
    const fullPath = join(dir, item.name);
    const relPath = fullPath.substring(baseDir.length).replace(/^[/\\]/, '');
    const node: FileNode = {
      name: item.name,
      path: relPath,
      isDirectory: item.isDirectory()
    };
    if (item.isDirectory()) {
      node.children = walkDir(fullPath, baseDir);
    }
    result.push(node);
  }
  return result.sort((a, b) => {
    if (a.isDirectory === b.isDirectory) return a.name.localeCompare(b.name);
    return a.isDirectory ? -1 : 1;
  });
}

ipcMain.handle('list-tasks', async (_, workspacePath) => {
  if (!workspacePath) return []
  try {
    return walkDir(workspacePath, workspacePath);
  } catch (e) {
    return []
  }
})

ipcMain.handle('create-resource', async (_, workspacePath, name, isFolder) => {
  try {
    const fullPath = resolve(workspacePath, name);
    if (isFolder) {
      fs.mkdirSync(fullPath, { recursive: true });
    } else {
      fs.writeFileSync(fullPath, '');
    }
    return true;
  } catch (err) {
    return false;
  }
});

ipcMain.handle('rename-resource', async (_, workspacePath, oldName, newName) => {
  try {
    const targetPath = resolve(workspacePath, newName);
    const targetDir = resolve(workspacePath, oldName).split(/[/\\]/).slice(0, -1).join('/');
    fs.renameSync(resolve(workspacePath, oldName), targetPath);
    return true;
  } catch (err) {
    return false;
  }
});

ipcMain.handle('delete-resource', async (_, workspacePath, name) => {
  try {
    fs.rmSync(resolve(workspacePath, name), { recursive: true, force: true });
    return true;
  } catch (err) {
    return false;
  }
});

ipcMain.handle('move-resource', async (_, workspacePath, oldPath, newParentPath) => {
  try {
    const source = resolve(workspacePath, oldPath);
    const targetDir = resolve(workspacePath, newParentPath);
    const fileName = oldPath.split(/[/\\]/).pop() || '';
    const target = join(targetDir, fileName);

    // Safety checks
    if (!fs.existsSync(source)) return false;
    if (!fs.existsSync(targetDir) || !fs.statSync(targetDir).isDirectory()) return false;
    if (source === target) return true; // Already there
    
    // Prevent moving a folder into itself
    if (target.startsWith(source + resolve('/')) || target === source) return false;

    fs.renameSync(source, target);
    return true;
  } catch (err) {
    console.error('Move resource failed:', err);
    return false;
  }
});

ipcMain.handle('save-task', async (_, workspacePath, filename, content) => {
  try {
    const fullPath = join(workspacePath, filename)
    fs.writeFileSync(fullPath, content, 'utf-8')
    return true
  } catch (e) {
    console.error(e)
    return false
  }
})

ipcMain.handle('read-task', async (_, workspacePath, filename) => {
  try {
    const fullPath = join(workspacePath, filename)
    return fs.readFileSync(fullPath, 'utf-8')
  } catch (e) {
    return ''
  }
})

ipcMain.handle('run-task', async (_, workspacePath, filename) => {
  if (activeProcess) {
     activeProcess.kill('SIGTERM');
     activeProcess = null;
  }
  try {
    const fullPath = join(workspacePath, filename);
    const content = fs.readFileSync(fullPath, 'utf8');
    const config = parseTaskConfig(content);
    
    const { execBase, args, cwd } = prepareExecution(workspacePath, config);

    const executionString = `${execBase} ${args.join(' ')}`;
    activeWindow?.webContents.send('console-data', { type: 'stdout', text: `[$] ${executionString}\n` });

    activeProcess = spawn(execBase, args, { 
      cwd, 
      env: { 
        ...process.env, 
        FORCE_COLOR: '1',
        CLICOLOR_FORCE: '1',
        TERM: 'xterm-256color',
        ...(config.environment || {}) 
      },
      shell: false
    });

    activeProcess.on('error', (err) => {
      activeWindow?.webContents.send('console-data', { type: 'stderr', text: `\n[Process Error] Failed to start execution: ${err.message}\n` });
      activeProcess = null;
    });

    activeProcess.stdout?.on('data', (data) => {
      activeWindow?.webContents.send('console-data', { type: 'stdout', text: data.toString() });
    });

    activeProcess.stderr?.on('data', (data) => {
      activeWindow?.webContents.send('console-data', { type: 'stderr', text: data.toString() });
    });

    activeProcess.on('close', (code, signal) => {
      let message = `\n[Process exited with code ${code}]\n`;
      if (code === null && signal) {
        message = `\n[Task terminated by signal ${signal}]\n`;
      } else if (code === null) {
        message = `\n[Task terminated]\n`;
      }
      activeWindow?.webContents.send('console-data', { type: 'exit', text: message });
      activeProcess = null;
    });

    return true;
  } catch (err: any) {
    activeWindow?.webContents.send('console-data', { type: 'stderr', text: `Failed to start: ${err.message}\n` });
    return false;
  }
});

ipcMain.handle('stop-task', async () => {
  if (activeProcess) {
    activeProcess.kill('SIGTERM');
    activeProcess = null;
    return true;
  }
  return false;
});

function createWindow(): void {
  const mainWindow = new BrowserWindow({
    width: 1024,
    height: 768,
    show: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      sandbox: false,
      nodeIntegration: false,
      contextIsolation: true
    }
  })

  activeWindow = mainWindow;

  mainWindow.on('ready-to-show', () => {
    mainWindow.show()
  })

  mainWindow.webContents.setWindowOpenHandler((details) => {
    shell.openExternal(details.url)
    return { action: 'deny' }
  })

  if (is.dev && process.env['ELECTRON_RENDERER_URL']) {
    mainWindow.loadURL(process.env['ELECTRON_RENDERER_URL'])
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

app.whenReady().then(() => {
  electronApp.setAppUserModelId('com.wardenstack.taskden')
  app.on('browser-window-created', (_, window) => {
    optimizer.watchWindowShortcuts(window)
  })
  createWindow()
  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})
