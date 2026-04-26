import React, { useState, useEffect } from 'react';
import Resizer from './Resizer';
import Sidebar from '../Sidebar/Sidebar';
import ControlBar from './ControlBar';
import EditorView from '../Editor/EditorView';
import Output from '../Console/Output';
import { useStore } from '../../store/useStore';
import { cn } from '../../lib/utils';

const MainLayout: React.FC<{
  onOpenPrompt: (type: any) => void,
  onRename: (path: string) => void,
  onMove: (path: string) => void,
  onDelete: (path: string) => void,
  onSelectTask: (path: string) => void,
  onSelectWorkspace: (path?: string) => void,
  onToggleRun: () => void,
  onSaveContent: (value: string | undefined) => void,
  onSelectTab: (path: string) => void,
  onCloseTab: (path: string) => void
}> = (props) => {
  const [sidebarWidth, setSidebarWidth] = useState(256);
  const [consoleHeight, setConsoleHeight] = useState(200);
  const { workspace, isRunning, activeTask, editorContent } = useStore();

  useEffect(() => {
    if (activeTask && consoleHeight < 100) {
      setConsoleHeight(192); // h-48 is 192px
    }
    if (isRunning && consoleHeight < 192) {
      setConsoleHeight(192);
    }
  }, [activeTask, isRunning]);

  const handleSidebarResize = (delta: number) => {
    setSidebarWidth((prev) => Math.max(150, Math.min(500, prev + delta)));
  };

  const handleConsoleResize = (delta: number) => {
    setConsoleHeight((prev) => Math.max(32, Math.min(600, prev - delta)));
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const files = e.dataTransfer.files;
    if (files && files.length > 0) {
      const file = files[0];
      // Note: In Electron, the path property is available on the file object
      // @ts-ignore
      const path = file.path;
      if (path) {
        props.onSelectWorkspace(path);
      }
    }
  };

  return (
    <div 
      onDragOver={handleDragOver}
      onDrop={handleDrop}
      className="bg-main text-text-primary font-body-md overflow-hidden h-screen flex flex-col p-0.5 gap-0.5"
    >
      {/* Content Area */}
      <div className="flex flex-1 overflow-hidden gap-0.5">
        <div 
          style={{ width: sidebarWidth, willChange: 'width' }} 
          className="flex flex-col shrink-0 bg-sidebar rounded-island shadow-island overflow-hidden border border-border-muted transition-[width] duration-75 ease-out"
        >
          <Sidebar 
            onOpenPrompt={props.onOpenPrompt}
            onRename={props.onRename}
            onMove={props.onMove}
            onDelete={props.onDelete}
            onSelectTask={props.onSelectTask}
            onSelectWorkspace={props.onSelectWorkspace}
          />
        </div>
        <Resizer direction="horizontal" onResize={handleSidebarResize} />

        <main className="flex-1 flex flex-col overflow-hidden relative min-w-0 gap-0.5">
          <div className="flex flex-col flex-1 bg-sidebar rounded-island shadow-island overflow-hidden border border-border-muted">
            <EditorView 
              onSaveContent={props.onSaveContent}
              onOpenPrompt={props.onOpenPrompt}
              onSelectTab={props.onSelectTab}
              onCloseTab={props.onCloseTab}
              onSelectTask={props.onSelectTask}
              onToggleRun={props.onToggleRun}
            />
          </div>
          
          <Resizer direction="vertical" onResize={handleConsoleResize} />

          <div 
            style={{ height: consoleHeight, willChange: 'height' }} 
            className="flex flex-col shrink-0 bg-sidebar rounded-island shadow-island overflow-hidden border border-border-muted transition-[height] duration-75 ease-out"
          >
            <Output />
          </div>
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
