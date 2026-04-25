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
  tasks: FileNode[];
  openTabs: string[];
  activeTask: string | null;
  editorContent: string;
  isRunning: boolean;
  consoleLogs: { type: string; text: string }[];
  toasts: Toast[];
  
  // Actions
  setWorkspace: (path: string | null) => void;
  setTasks: (tasks: FileNode[]) => void;
  openTab: (path: string) => void;
  closeTab: (path: string) => void;
  setActiveTask: (path: string | null) => void;
  setEditorContent: (content: string) => void;
  setIsRunning: (isRunning: boolean) => void;
  addConsoleLog: (log: { type: string; text: string }) => void;
  clearConsoleLogs: () => void;
  showToast: (message: string, type?: Toast['type']) => void;
  hideToast: (id: string) => void;
}

export const useStore = create<AppState>((set) => ({
  workspace: null,
  tasks: [],
  openTabs: [],
  activeTask: null,
  editorContent: '',
  isRunning: false,
  consoleLogs: [],
  toasts: [],

  setWorkspace: (path) => set({ workspace: path, openTabs: [], activeTask: null, editorContent: '' }),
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
}));
