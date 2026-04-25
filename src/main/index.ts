import { app, shell, BrowserWindow, ipcMain, dialog } from 'electron'
import { join, resolve } from 'path'
import { electronApp, optimizer, is } from '@electron-toolkit/utils'
import fs from 'fs'
import { spawn, ChildProcess } from 'child_process'
import { parseTaskConfig, prepareExecution } from './utils/taskRunner'

let activeProcess: ChildProcess | null = null;
let activeWindow: BrowserWindow | null = null;

ipcMain.handle('select-workspace', async (event) => {
  const window = BrowserWindow.fromWebContents(event.sender);
  if (!window) return null;
  const result = await dialog.showOpenDialog(window, { properties: ['openDirectory'] })
  if (result.canceled) return null
  return result.filePaths[0]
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
    fs.renameSync(resolve(workspacePath, oldName), resolve(workspacePath, newName));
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
      env: { ...process.env, ...(config.environment || {}) },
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

    activeProcess.on('close', (code) => {
      activeWindow?.webContents.send('console-data', { type: 'exit', text: `\n[Process exited with code ${code}]\n` });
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
