import React from 'react';
import Editor from '@monaco-editor/react';
import { useStore } from '../../store/useStore';
import { setupYamlValidation } from '../../utils/editor';
import { cn } from '../../lib/utils';
import Breadcrumbs from './Breadcrumbs';
import ControlBar from '../Layout/ControlBar';

interface EditorViewProps {
  onSaveContent: (value: string | undefined) => void;
  onOpenPrompt: (type: any) => void;
  onSelectTab: (path: string) => void;
  onCloseTab: (path: string) => void;
  onSelectTask: (path: string) => void;
  onToggleRun: () => void;
}

const EditorView: React.FC<EditorViewProps> = ({ 
  onSaveContent, 
  onOpenPrompt, 
  onSelectTab, 
  onCloseTab,
  onSelectTask,
  onToggleRun
}) => {
  const { activeTask, editorContent, isRunning, workspace, openTabs } = useStore();

  const getLanguage = (filename: string | null) => {
    if (!filename) return 'plaintext';
    const ext = filename.split('.').pop()?.toLowerCase();
    if (ext === 'yaml' || ext === 'yml') return 'yaml';
    if (ext === 'json') return 'json';
    if (ext === 'sh' || ext === 'bash') return 'shell';
    return 'plaintext';
  };

  return (
    <div className="flex-1 flex flex-col bg-sidebar overflow-hidden relative">
      {isRunning && (
        <div className="absolute top-0 left-0 w-full h-[2px] bg-accent animate-pulse z-20"></div>
      )}
      
      {/* Editor Header: Tabs & ControlBar */}
      <div className="flex bg-sidebar border-b border-border-muted shrink-0">
        <div className="flex-1 flex items-center overflow-x-auto scrollbar-hide">
          {openTabs.map((tab) => (
            <div 
              key={tab} 
              className={cn(
                "h-9 px-3 flex items-center gap-2 cursor-pointer group relative min-w-[120px] max-w-[200px] border-r border-border-muted transition-colors",
                activeTask === tab 
                  ? "bg-surface-active text-white" 
                  : "bg-sidebar text-text-secondary hover:bg-surface-hover"
              )}
              onClick={() => onSelectTab(tab)}
            >
              {activeTask === tab && (
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-accent" />
              )}
              <span className="material-symbols-outlined text-warning text-[14px]">description</span>
              <span className="text-[13px] truncate flex-1">
                {tab.split(/[/\\]/).pop()}
              </span>
              <span 
                className="material-symbols-outlined hover:bg-white/10 rounded-sm p-0.5 text-[14px] opacity-0 group-hover:opacity-100 transition-opacity" 
                onClick={(e) => {
                  e.stopPropagation();
                  onCloseTab(tab);
                }}
              >
                close
              </span>
            </div>
          ))}
        </div>
        
        <div className="px-2 flex items-center border-l border-border-muted bg-sidebar">
          <ControlBar 
            onSelectTask={onSelectTask}
            onToggleRun={onToggleRun}
          />
        </div>
      </div>

      <Breadcrumbs />

      {!activeTask ? (
        <div className="flex flex-col items-center justify-center flex-1 bg-main text-text-secondary gap-4 font-body-md">
          <div className="text-[18px] opacity-20">
            <span className="material-symbols-outlined text-[120px]">terminal</span>
          </div>
          <div className="text-[14px]">Open a Task configuration to edit.</div>
          {workspace && (
            <button 
              className="flex items-center gap-2 px-4 py-1.5 bg-accent text-white rounded-md hover:bg-accent-hover transition-colors text-[13px] font-medium" 
              onClick={() => onOpenPrompt('task')}
            >
              <span className="material-symbols-outlined text-[16px]">add</span> New Task
            </button>
          )}
        </div>
      ) : (
         <div className="flex-1 flex overflow-hidden bg-sidebar">
           <Editor
             key={activeTask}
             height="100%"
             language={getLanguage(activeTask)}
             theme="vs-dark"
             value={editorContent}
             onChange={onSaveContent}
             beforeMount={() => setupYamlValidation()}
             options={{
               minimap: { enabled: false },
               fontSize: 14,
               fontFamily: "'Fira Code', 'JetBrains Mono', monospace",
               wordWrap: 'on',
               padding: { top: 16 },
               lineNumbersMinChars: 3,
               renderLineHighlight: 'all',
               scrollbar: {
                 vertical: 'auto',
                 horizontal: 'auto',
                 useShadows: false,
                 verticalScrollbarSize: 10,
                 horizontalScrollbarSize: 10
               },
               overviewRulerBorder: false,
               hideCursorInOverviewRuler: true,
               renderLineHighlightOnlyWhenFocus: true,
             }}
           />
         </div>
      )}
    </div>
  );
};

export default EditorView;
