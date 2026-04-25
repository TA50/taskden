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
  onDelete: (path: string) => void,
  onSelectTask: (path: string) => void,
  onToggleRun: () => void,
  onSaveContent: (value: string | undefined) => void,
  onSelectTab: (path: string) => void,
  onCloseTab: (path: string) => void
}> = (props) => {
  const [sidebarWidth, setSidebarWidth] = useState(250);
  const [consoleHeight, setConsoleHeight] = useState(200);
  const { workspace, isRunning, activeTask } = useStore();

  useEffect(() => {
    // Ensure console is visible when a task is opened or running
    if (activeTask && consoleHeight < 100) {
      setConsoleHeight(200);
    }
    if (isRunning && consoleHeight < 200) {
      setConsoleHeight(250);
    }
  }, [activeTask, isRunning]);

  const handleSidebarResize = (delta: number) => {
    setSidebarWidth((prev) => Math.max(150, Math.min(500, prev + delta)));
  };

  const handleConsoleResize = (delta: number) => {
    setConsoleHeight((prev) => Math.max(30, Math.min(600, prev - delta)));
  };

  return (
    <div className="flex flex-col h-screen w-full bg-background text-foreground overflow-hidden font-sans">
      <div className="flex flex-1 overflow-hidden">
        <div style={{ width: sidebarWidth }} className="flex flex-col bg-level1 border-r border-border shrink-0">
          <Sidebar 
            onOpenPrompt={props.onOpenPrompt}
            onRename={props.onRename}
            onDelete={props.onDelete}
            onSelectTask={props.onSelectTask}
          />
        </div>
        
        <Resizer direction="horizontal" onResize={handleSidebarResize} />

        <div className="flex flex-col flex-1 min-w-0 bg-level2">
          <ControlBar 
            onSelectTask={props.onSelectTask}
            onToggleRun={props.onToggleRun}
          />

          <div className="flex flex-col flex-1 overflow-hidden">
            <EditorView 
              onSaveContent={props.onSaveContent}
              onOpenPrompt={props.onOpenPrompt}
              onSelectTab={props.onSelectTab}
              onCloseTab={props.onCloseTab}
            />
            
            <Resizer direction="vertical" onResize={handleConsoleResize} />

            <div style={{ height: consoleHeight }} className="flex flex-col shrink-0">
              <Output />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Status Bar */}
      <div className="flex items-center h-6 px-3 bg-level1 border-t border-border text-[10px] uppercase font-bold tracking-wider text-muted-foreground shrink-0 gap-4">
         <span>TaskDen Runtime Environment</span>
         <span className={cn("flex items-center gap-2 px-2 py-0.5 rounded-sm", isRunning ? "bg-primary/20 text-primary" : "")}>
           {isRunning && <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />}
           {isRunning ? 'Execution Active' : 'Ready'}
         </span>
         <div className="flex-1" />
         {workspace && <span className="opacity-70">{workspace}</span>}
      </div>
    </div>
  );
};

export default MainLayout;
