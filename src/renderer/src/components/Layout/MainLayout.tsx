import React, { useState } from 'react';
import Resizer from './Resizer';
import Sidebar from '../Sidebar/Sidebar';
import ControlBar from './ControlBar';
import EditorView from '../Editor/EditorView';
import ConsoleView from '../Console/ConsoleView';
import { useStore } from '../../store/useStore';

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
  const [activeTab, setActiveTab] = useState<'console' | 'terminal' | 'debug'>('console');
  const { workspace, isRunning } = useStore();

  const handleSidebarResize = (delta: number) => {
    setSidebarWidth((prev) => Math.max(150, Math.min(500, prev + delta)));
  };

  const handleConsoleResize = (delta: number) => {
    setConsoleHeight((prev) => Math.max(100, Math.min(600, prev - delta)));
  };

  return (
    <div className="layout-container" style={{ flexDirection: 'column' }}>
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        <div style={{ width: sidebarWidth, display: 'flex', flexDirection: 'column' }}>
          <Sidebar 
            onOpenPrompt={props.onOpenPrompt}
            onRename={props.onRename}
            onDelete={props.onDelete}
            onSelectTask={props.onSelectTask}
          />
        </div>
        
        <Resizer direction="horizontal" onResize={handleSidebarResize} />

        <div className="main-area">
          <ControlBar 
            onSelectTask={props.onSelectTask}
            onToggleRun={props.onToggleRun}
          />

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
            <EditorView 
              onSaveContent={props.onSaveContent}
              onOpenPrompt={props.onOpenPrompt}
              onSelectTab={props.onSelectTab}
              onCloseTab={props.onCloseTab}
            />
            
            <Resizer direction="vertical" onResize={handleConsoleResize} />

            <div style={{ height: consoleHeight, display: 'flex', flexDirection: 'column' }}>
              <ConsoleView 
                activeTab={activeTab}
                setActiveTab={setActiveTab}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Footer Status Bar */}
      <div className="status-bar">
         <span>TaskDen Runtime Environment</span>
         <span className={`status-pill ${isRunning ? 'active' : ''}`}>
           {isRunning && <span className="status-dot" />}
           {isRunning ? 'Execution Active' : 'Ready'}
         </span>
         <div style={{ flex: 1 }} />
         {workspace && <span className="workspace-path">{workspace}</span>}
      </div>
    </div>
  );
};

export default MainLayout;
