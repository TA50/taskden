import { contextBridge, ipcRenderer } from 'electron'

const api = {
  selectWorkspace: () => ipcRenderer.invoke('select-workspace'),
  listTasks: (path: string) => ipcRenderer.invoke('list-tasks', path),
  saveTask: (path: string, filename: string, content: string) => ipcRenderer.invoke('save-task', path, filename, content),
  readTask: (path: string, filename: string) => ipcRenderer.invoke('read-task', path, filename),
  runTask: (path: string, filename: string) => ipcRenderer.invoke('run-task', path, filename),
  stopTask: () => ipcRenderer.invoke('stop-task'),
  createResource: (path: string, name: string, isFolder: boolean) => ipcRenderer.invoke('create-resource', path, name, isFolder),
  renameResource: (path: string, oldName: string, newName: string) => ipcRenderer.invoke('rename-resource', path, oldName, newName),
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
