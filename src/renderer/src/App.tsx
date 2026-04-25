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
      selectWorkspace: () => Promise<string | null>;
      listTasks: (path: string) => Promise<any[]>;
      saveTask: (path: string, filename: string, content: string) => Promise<boolean>;
      readTask: (path: string, filename: string) => Promise<string>;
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
    setTasks, 
    setActiveTask, 
    setEditorContent, 
    addConsoleLog,
    clearConsoleLogs,
    openTab,
    closeTab,
    showToast
  } = useStore();
  
  // Prompt Modal State
  const [renameTarget, setRenameTarget] = useState<string | null>(null);
  const [promptContext, setPromptContext] = useState<'task' | 'file' | 'folder' | 'rename' | null>(null);
  const [promptValue, setPromptValue] = useState("");

  useEffect(() => {
    window.api.onConsoleData((data) => {
      addConsoleLog(data);
      if (data.type === 'exit') {
        setIsRunning(false);
      }
    });
  }, [addConsoleLog, setIsRunning]);

  const refreshTasks = async (path: string) => {
    const taskFiles = await window.api.listTasks(path);
    setTasks(taskFiles);
  };

  const handleOpenPrompt = (type: 'task' | 'file' | 'folder') => setPromptContext(type);

  const handleRenameAction = (name: string) => {
    setRenameTarget(name);
    setPromptValue(name);
    setPromptContext('rename');
  };

  const handleDeleteAction = async (name: string) => {
    if (confirm(`Are you sure you want to delete ${name}?`)) {
      await window.api.deleteResource(workspace!, name);
      if (activeTask === name) setActiveTask(null);
      refreshTasks(workspace!);
    }
  };

  const confirmCreate = async () => {
    if (!workspace || !promptContext || !promptValue.trim()) {
      setPromptContext(null);
      return;
    }
    const rawName = promptValue.trim();

    if (promptContext === 'rename' && renameTarget) {
      await window.api.renameResource(workspace, renameTarget, rawName);
      if (activeTask === renameTarget) setActiveTask(rawName);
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
      showToast('Task execution stopped', 'info');
    } else {
      clearConsoleLogs();
      setIsRunning(true);
      const success = await window.api.runTask(workspace, activeTask);
      if (!success) {
        setIsRunning(false);
        showToast('Failed to start task execution', 'error');
      } else {
        showToast('Task execution started', 'success');
      }
    }
  };

  const handleSelectTask = async (filename: string) => {
    if (!workspace) return;
    openTab(filename);
    try {
      const content = await window.api.readTask(workspace, filename);
      setEditorContent(content);
    } catch (e) {
      showToast(`Failed to read file: ${filename}`, 'error');
    }
  };

  const handleSelectTab = async (filename: string) => {
    setActiveTask(filename);
    if (workspace) {
      try {
        const content = await window.api.readTask(workspace, filename);
        setEditorContent(content);
      } catch (e) {
        showToast(`Failed to read file: ${filename}`, 'error');
      }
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
        onDelete={handleDeleteAction}
        onSelectTask={handleSelectTask}
        onToggleRun={handleToggleRun}
        onSaveContent={handleSaveContent}
        onSelectTab={handleSelectTab}
        onCloseTab={handleCloseTab}
      />

      {/* Prompt Modal */}
      {promptContext && (
        <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center">
          <div className="bg-level1 border border-border p-6 rounded-md w-80 shadow-2xl flex flex-col gap-4">
            <h3 className="text-sm font-medium text-foreground capitalize">New {promptContext} Name</h3>
            <input 
              autoFocus
              className="w-full bg-level2 border border-border rounded px-3 py-2 text-sm text-foreground focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
              type="text" 
              placeholder={promptContext === 'task' ? "e.g. build.yaml" : promptContext === 'folder' ? "e.g. scripts" : "e.g. test.sh"}
              value={promptValue} 
              onChange={(e) => setPromptValue(e.target.value)} 
              onKeyDown={(e) => e.key === 'Enter' && confirmCreate()}
            />
            <div className="flex justify-end gap-2 mt-2">
              <button className="px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:bg-level2 rounded transition-colors" onClick={() => setPromptContext(null)}>Cancel</button>
              <button className="px-3 py-1.5 text-sm bg-primary text-primary-foreground hover:bg-primary/90 rounded transition-colors font-medium" onClick={confirmCreate}>Create</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
