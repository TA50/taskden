import { contextBridge, ipcRenderer } from 'electron'

const api = {
  getAppVersion: () => ipcRenderer.invoke('get-app-version'),
  getSettings: () => ipcRenderer.invoke('get-settings'),
  addRecentWorkspace: (path: string) => ipcRenderer.invoke('add-recent-workspace', path),
  clearRecentWorkspaces: () => ipcRenderer.invoke('clear-recent-workspaces'),
  selectWorkspace: (pathOverride?: string) => ipcRenderer.invoke('select-workspace', pathOverride),
  listTasks: (path: string) => ipcRenderer.invoke('list-tasks', path),
  saveTask: (path: string, filename: string, content: string) => ipcRenderer.invoke('save-task', path, filename, content),
  readTask: (path: string, filename: string) => ipcRenderer.invoke('read-task', path, filename),
  validateTask: (content: string) => ipcRenderer.invoke('validate-task', content),
  runTask: (path: string, filename: string) => ipcRenderer.invoke('run-task', path, filename),
  stopTask: () => ipcRenderer.invoke('stop-task'),
  createResource: (path: string, name: string, isFolder: boolean) => ipcRenderer.invoke('create-resource', path, name, isFolder),
  renameResource: (path: string, oldName: string, newName: string) => ipcRenderer.invoke('rename-resource', path, oldName, newName),
  moveResource: (path: string, oldPath: string, newParentPath: string) => ipcRenderer.invoke('move-resource', path, oldPath, newParentPath),
  deleteResource: (path: string, name: string) => ipcRenderer.invoke('delete-resource', path, name),
  onConsoleData: (callback: (data: {type: string, text: string}) => void) => {
    ipcRenderer.removeAllListeners('console-data');
    ipcRenderer.on('console-data', (_event, value) => callback(value));
  }
}

if (process.contextIsolated) {
  try {
    contextBridge.exposeInMainWorld('api', api)
  } catch (error) {
    console.error(error)
  }
} else {
  // @ts-ignore (define in dts)
  window.api = api
}
