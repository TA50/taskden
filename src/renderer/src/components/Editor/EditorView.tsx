import React from 'react';
import Editor from '@monaco-editor/react';
import { useStore } from '../../store/useStore';
import { FilePlus, X } from 'lucide-react';
import { setupYamlValidation } from '../../utils/editor';
import { cn } from '../../lib/utils';

interface EditorViewProps {
  onSaveContent: (value: string | undefined) => void;
  onOpenPrompt: (type: any) => void;
  onSelectTab: (path: string) => void;
  onCloseTab: (path: string) => void;
}

const EditorView: React.FC<EditorViewProps> = ({ onSaveContent, onOpenPrompt, onSelectTab, onCloseTab }) => {
  const { activeTask, editorContent, isRunning, workspace, openTabs } = useStore();

  return (
    <div className="flex flex-col flex-1 bg-level2 relative overflow-hidden">
      {openTabs.length > 0 && (
        <div className="flex overflow-x-auto bg-level1 border-b border-border scrollbar-hide shrink-0">
          {openTabs.map((tab) => (
            <div 
              key={tab} 
              className={cn(
                "flex items-center gap-2 px-3 py-2 text-sm cursor-pointer border-r border-border min-w-[120px] max-w-[200px] group transition-colors rounded-none",
                activeTask === tab ? "bg-background text-foreground border-b-0 -mb-[1px] z-10" : "bg-transparent text-muted-foreground hover:bg-level2/50"
              )}
              onClick={() => onSelectTab(tab)}
            >
              <span className="truncate flex-1">{tab.split(/[/\\]/).pop()}</span>
              <button 
                className="opacity-0 group-hover:opacity-100 p-0.5 rounded-sm hover:bg-muted text-muted-foreground hover:text-foreground transition-all" 
                onClick={(e) => {
                  e.stopPropagation();
                  onCloseTab(tab);
                }}
              >
                <X size={12} />
              </button>
            </div>
          ))}
        </div>
      )}

      {isRunning && (
        <div className="h-0.5 w-full bg-primary pulse-border shrink-0 z-20 absolute top-0 left-0" style={openTabs.length > 0 ? { top: '37px' } : {}} />
      )}
      {!activeTask ? (
        <div className="flex flex-col items-center justify-center flex-1 bg-background text-muted-foreground gap-4">
          <div>Open a Task configuration to edit.</div>
          {workspace && (
            <button 
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded text-sm hover:bg-primary/90 transition-colors" 
              onClick={() => onOpenPrompt('task')}
            >
              <FilePlus size={14} /> Create a New Task
            </button>
          )}
        </div>
      ) : (
         <div className="flex-1 p-3 bg-background">
           <Editor
             height="100%"
             defaultLanguage="yaml"
             theme="vs-dark"
             value={editorContent}
             onChange={onSaveContent}
             beforeMount={() => setupYamlValidation()}
             options={{
               minimap: { enabled: false },
               fontSize: 13,
               fontFamily: 'monospace',
               wordWrap: 'on',
               rulers: [80]
             }}
           />
         </div>
      )}
    </div>
  );
};

export default EditorView;
