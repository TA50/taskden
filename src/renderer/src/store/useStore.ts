import { create } from 'zustand';

interface FileNode {
  name: string;
  path: string;
  isDirectory: boolean;
  children?: FileNode[];
}

export interface Toast {
  id: string;
  message: string;
  type: 'info' | 'success' | 'error' | 'warning';
}

interface AppState {
  workspace: string | null;
  recentWorkspaces: string[];
  appVersion: string;
  tasks: FileNode[];
  openTabs: string[];
  activeTask: string | null;
  editorContent: string;
  isRunning: boolean;
  consoleLogs: { type: string; text: string }[];
  toasts: Toast[];
  expandedFolders: string[];
  
  // Actions
  setWorkspace: (path: string | null) => void;
  setRecentWorkspaces: (workspaces: string[]) => void;
  setAppVersion: (version: string) => void;
  setTasks: (tasks: FileNode[]) => void;
  openTab: (path: string) => void;
  closeTab: (path: string) => void;
  renameTab: (oldPath: string, newPath: string) => void;
  setActiveTask: (path: string | null) => void;
  setEditorContent: (content: string) => void;
  setIsRunning: (isRunning: boolean) => void;
  addConsoleLog: (log: { type: string; text: string }) => void;
  clearConsoleLogs: () => void;
  showToast: (message: string, type?: Toast['type']) => void;
  hideToast: (id: string) => void;
  toggleFolder: (path: string) => void;
}

export const useStore = create<AppState>((set) => ({
  workspace: null,
  recentWorkspaces: [],
  appVersion: '1.0.0',
  tasks: [],
  openTabs: [],
  activeTask: null,
  editorContent: '',
  isRunning: false,
  consoleLogs: [],
  toasts: [],
  expandedFolders: [],

  setWorkspace: (path) => set({ workspace: path, openTabs: [], activeTask: null, editorContent: '', expandedFolders: [] }),
  setRecentWorkspaces: (workspaces) => set({ recentWorkspaces: workspaces }),
  setAppVersion: (version) => set({ appVersion: version }),
  setTasks: (tasks) => set({ tasks }),
  openTab: (path) => set((state) => ({ 
    openTabs: state.openTabs.includes(path) ? state.openTabs : [...state.openTabs, path],
    activeTask: path
  })),
  closeTab: (path) => set((state) => {
    const newTabs = state.openTabs.filter(t => t !== path);
    const newActive = state.activeTask === path 
      ? (newTabs.length > 0 ? newTabs[newTabs.length - 1] : null)
      : state.activeTask;
    return { openTabs: newTabs, activeTask: newActive };
  }),
  renameTab: (oldPath, newPath) => set((state) => ({
    openTabs: state.openTabs.map(tab => tab === oldPath ? newPath : tab),
    activeTask: state.activeTask === oldPath ? newPath : state.activeTask
  })),
  setActiveTask: (path) => set({ activeTask: path }),
  setEditorContent: (content) => set({ editorContent: content }),
  setIsRunning: (isRunning) => set({ isRunning }),
  addConsoleLog: (log) => set((state) => ({ consoleLogs: [...state.consoleLogs, log] })),
  clearConsoleLogs: () => set({ consoleLogs: [] }),
  showToast: (message, type = 'info') => {
    const id = Math.random().toString(36).substring(7);
    set((state) => ({ toasts: [...state.toasts, { id, message, type }] }));
    setTimeout(() => {
      set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) }));
    }, 3000);
  },
  hideToast: (id) => set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
  toggleFolder: (path) => set((state) => ({
    expandedFolders: state.expandedFolders.includes(path)
      ? state.expandedFolders.filter(p => p !== path)
      : [...state.expandedFolders, path]
  })),
}));
