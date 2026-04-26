import React, { useState, useEffect } from 'react';
import { loader } from '@monaco-editor/react';
import * as monaco from 'monaco-editor';
import MainLayout from './components/Layout/MainLayout';
import ToastContainer from './components/UI/ToastContainer';
import { useStore } from './store/useStore';

// Force monaco to load locally, disabling the CDN fetch
loader.config({ monaco });

// Define the window.api types locally for TS
declare global {
  interface Window {
    api: {
      getAppVersion: () => Promise<string>;
      getSettings: () => Promise<{ recentWorkspaces: string[], lastWorkspace?: string }>;
      addRecentWorkspace: (path: string) => Promise<void>;
      clearRecentWorkspaces: () => Promise<void>;
      selectWorkspace: (pathOverride?: string) => Promise<string | null>;
      listTasks: (path: string) => Promise<any[]>;
      saveTask: (path: string, filename: string, content: string) => Promise<boolean>;
      readTask: (path: string, filename: string) => Promise<string>;
      validateTask: (content: string) => Promise<{ success: boolean, errors: string[] }>;
      runTask: (path: string, filename: string) => Promise<boolean>;
      stopTask: () => Promise<boolean>;
      createResource: (path: string, name: string, isFolder: boolean) => Promise<boolean>;
      renameResource: (path: string, oldName: string, newName: string) => Promise<boolean>;
      deleteResource: (path: string, name: string) => Promise<boolean>;
      onConsoleData: (callback: (data: {type: string, text: string}) => void) => void;
    }
  }
}

const generateTaskYaml = (name: string) => `name: "${name}"
description: "Description"
executor: "bash"
workingDirectory: "./"
command: "-c"
arguments:
  - 'echo "Running ${name}..."'
`;

function App() {
  const { 
    workspace, 
    activeTask, 
    isRunning, 
    setIsRunning, 
    setWorkspace, 
    setRecentWorkspaces,
    setAppVersion,
    setTasks, 
    setActiveTask, 
    setEditorContent, 
    addConsoleLog,
    clearConsoleLogs,
    openTab,
    closeTab,
    showToast,
    tasks,
    openTabs,
  } = useStore();
  
  // Prompt Modal State
  const [renameTarget, setRenameTarget] = useState<string | null>(null);
  const [promptContext, setPromptContext] = useState<'task' | 'file' | 'folder' | 'rename' | 'move' | null>(null);
  const [promptValue, setPromptValue] = useState("");

  useEffect(() => {
    // Initialization
    const init = async () => {
      try {
        const version = await window.api.getAppVersion();
        setAppVersion(version);

        const settings = await window.api.getSettings();
        console.log('[renderer:init] Loaded settings:', settings);
        setRecentWorkspaces(settings.recentWorkspaces || []);
        
        if (settings.lastWorkspace) {
          console.log('[renderer:init] Auto-loading last workspace:', settings.lastWorkspace);
          handleSelectWorkspace(settings.lastWorkspace);
        }
      } catch (err) {
        console.error('Initialization failed:', err);
      }
    };
    init();

    window.api.onConsoleData((data) => {
      addConsoleLog(data);
      if (data.type === 'exit') {
        setIsRunning(false);
      }
    });
  }, [addConsoleLog, setIsRunning, setRecentWorkspaces, setAppVersion]);

  const refreshTasks = async (path: string) => {
    try {
      const taskFiles = await window.api.listTasks(path);
      setTasks(taskFiles);
    } catch (err) {
      showToast('Failed to refresh workspace', 'error');
    }
  };

  const handleSelectWorkspace = async (path?: string) => {
    try {
      // Ensure we only pass a string to the API, never an event object
      const pathArg = typeof path === 'string' ? path : undefined;
      console.log('[renderer:handleSelectWorkspace] Requested path:', pathArg);
      
      const selectedPath = await window.api.selectWorkspace(pathArg);
      console.log('[renderer:handleSelectWorkspace] API returned path:', selectedPath);
      
      if (selectedPath) {
        setWorkspace(selectedPath);
        await refreshTasks(selectedPath);
        
        // Update recent list in store from backend
        const settings = await window.api.getSettings();
        console.log('[renderer:handleSelectWorkspace] New settings from backend:', settings);
        setRecentWorkspaces(settings.recentWorkspaces || []);
      } else {
        console.warn('[renderer:handleSelectWorkspace] No path selected or returned.');
      }
    } catch (err) {
      console.error('[renderer:handleSelectWorkspace] Error:', err);
      showToast('Failed to open workspace', 'error');
    }
  };

  const handleOpenPrompt = (type: 'task' | 'file' | 'folder') => setPromptContext(type);

  const handleRenameAction = (name: string) => {
    setRenameTarget(name);
    setPromptValue(name);
    setPromptContext('rename');
  };

  const handleMoveAction = async (oldPath: string, newParentPath: string) => {
    if (!workspace) return;
    try {
      const fileName = oldPath.split(/[/\\]/).pop() || '';
      const newPath = newParentPath === '.' ? fileName : `${newParentPath}/${fileName}`;
      
      const success = await window.api.moveResource(workspace, oldPath, newParentPath);
      if (success) {
        // Sync tabs
        useStore.getState().renameTab(oldPath, newPath);
        await refreshTasks(workspace);
      } else {
        showToast('Failed to move resource', 'error');
      }
    } catch (err) {
      showToast('Error moving resource', 'error');
    }
  };

  const handleDeleteAction = async (name: string) => {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      if (!workspace) return;

      const deletedNode = tasks.find(node => node.path === name);
      const isDirectory = deletedNode ? deletedNode.isDirectory : false;

      // Close the tab if the deleted item is an open file or a parent folder of an open file
      if (!isDirectory) {
        closeTab(name);
      } else {
        // If a folder is deleted, close all tabs that are children of this folder
        openTabs.forEach(tabPath => {
          if (tabPath.startsWith(name + '/') || tabPath === name) {
            closeTab(tabPath);
          }
        });
      }

      await window.api.deleteResource(workspace, name);
      await refreshTasks(workspace);
    }
  };

  const confirmCreate = async () => {
    if (!workspace || !promptContext || !promptValue.trim()) {
      setPromptContext(null);
      return;
    }
    const rawName = promptValue.trim();

    if ((promptContext === 'rename' || promptContext === 'move') && renameTarget) {
      // Calculate new path (simple join for now, should be improved for deep trees)
      // but renameResource handles the absolute path logic in main.
      // We just need to update the tab path which is relative.
      
      const parentDir = renameTarget.includes('/') 
        ? renameTarget.substring(0, renameTarget.lastIndexOf('/') + 1)
        : '';
      const newPath = parentDir + rawName;

      await window.api.renameResource(workspace, renameTarget, rawName);
      
      // Update tabs
      useStore.getState().renameTab(renameTarget, newPath);
      
      await refreshTasks(workspace);
      setPromptContext(null);
      setRenameTarget(null);
      return;
    }
    
    if (promptContext === 'task') {
      const filename = rawName.endsWith('.yaml') || rawName.endsWith('.yml') ? rawName : `${rawName}.yaml`;
      const cleanName = filename.replace(/\.ya?ml$/, '');
      const success = await window.api.saveTask(workspace, filename, generateTaskYaml(cleanName));
      if (success) {
        await refreshTasks(workspace);
        handleSelectTask(filename);
      }
    } else {
      const success = await window.api.createResource(workspace, rawName, promptContext === 'folder');
      if (success) await refreshTasks(workspace);
    }
    
    setPromptContext(null);
    setPromptValue("");
  };

  const handleToggleRun = async () => {
    if (!workspace || !activeTask) return;
    
    if (isRunning) {
      await window.api.stopTask();
      setIsRunning(false);
    } else {
      clearConsoleLogs();
      setIsRunning(true);
      const success = await window.api.runTask(workspace, activeTask);
      if (!success) {
        setIsRunning(false);
      }
    }
  };

  const handleSelectTask = async (filename: string) => {
    if (!workspace) return;
    try {
      const content = await window.api.readTask(workspace, filename);
      setEditorContent(content);
      openTab(filename);
    } catch (e) {
      showToast(`Failed to read file: ${filename}`, 'error');
    }
  };

  const handleSelectTab = async (filename: string) => {
    if (!workspace) return;
    try {
      const content = await window.api.readTask(workspace, filename);
      setEditorContent(content);
      setActiveTask(filename);
    } catch (e) {
      showToast(`Failed to read file: ${filename}`, 'error');
    }
  };

  const handleCloseTab = (filename: string) => {
    closeTab(filename);
  };

  const handleSaveContent = async (value: string | undefined) => {
    if (value !== undefined) {
      setEditorContent(value);
      if (workspace && activeTask) {
        const success = await window.api.saveTask(workspace, activeTask, value);
        if (!success) showToast('Failed to save task', 'error');
      }
    }
  };
  
  return (
    <>
      <ToastContainer />
      <MainLayout 
        onOpenPrompt={handleOpenPrompt}
        onRename={handleRenameAction}
        onMove={handleMoveAction}
        onDelete={handleDeleteAction}
        onSelectTask={handleSelectTask}
        onSelectWorkspace={handleSelectWorkspace}
        onToggleRun={handleToggleRun}
        onSaveContent={handleSaveContent}
        onSelectTab={handleSelectTab}
        onCloseTab={handleCloseTab}
      />

      {/* Prompt Modal */}
      {promptContext && (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-sidebar border border-border-muted p-6 rounded-island shadow-island w-80 shadow-2xl flex flex-col gap-4">
            <h3 className="text-sm font-medium text-text-primary capitalize">
              {promptContext === 'rename' ? 'Rename' : 
               promptContext === 'move' ? 'Move' : 
               `New ${promptContext}`}
            </h3>
            <input 
              autoFocus
              className="w-full bg-surface border border-border-muted rounded-md px-3 py-2 text-sm text-text-primary focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent placeholder:text-text-tertiary"
              type="text" 
              placeholder={promptContext === 'task' ? "e.g. build.yaml" : promptContext === 'folder' ? "e.g. scripts" : "e.g. test.sh"}
              value={promptValue} 
              onChange={(e) => setPromptValue(e.target.value)} 
              onKeyDown={(e) => e.key === 'Enter' && confirmCreate()}
            />
            <div className="flex justify-end gap-2 mt-2">
              <button className="px-3 py-1.5 text-sm text-text-muted hover:text-text-primary hover:bg-surface rounded-md transition-colors" onClick={() => setPromptContext(null)}>Cancel</button>
              <button className="px-3 py-1.5 text-sm bg-accent text-text-on-surface hover:bg-accent-hover rounded-md transition-colors font-medium" onClick={confirmCreate}>
                {promptContext === 'rename' ? 'Rename' : 
                 promptContext === 'move' ? 'Move' : 'Create'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
