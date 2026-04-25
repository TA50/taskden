import React from 'react';
import Editor from '@monaco-editor/react';
import { useStore } from '../../store/useStore';
import { FilePlus, X } from 'lucide-react';
import { setupYamlValidation } from '../../utils/editor';

interface EditorViewProps {
  onSaveContent: (value: string | undefined) => void;
  onOpenPrompt: (type: any) => void;
  onSelectTab: (path: string) => void;
  onCloseTab: (path: string) => void;
}

const EditorView: React.FC<EditorViewProps> = ({ onSaveContent, onOpenPrompt, onSelectTab, onCloseTab }) => {
  const { activeTask, editorContent, isRunning, workspace, openTabs } = useStore();

  return (
    <div className="editor-area">
      {openTabs.length > 0 && (
        <div className="tab-bar">
          {openTabs.map((tab) => (
            <div 
              key={tab} 
              className={`tab ${activeTask === tab ? 'active' : ''}`}
              onClick={() => onSelectTab(tab)}
            >
              <span className="tab-name">{tab.split(/[/\\]/).pop()}</span>
              <button 
                className="tab-close" 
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
        <div className="execution-pulse" />
      )}
      {!activeTask ? (
        <div className="empty-editor">
          <div>Open a Task configuration to edit.</div>
          {workspace && (
            <button className="primary" onClick={() => onOpenPrompt('task')}>
              <FilePlus size={14} /> Create a New Task
            </button>
          )}
        </div>
      ) : (
         <div className="monaco-container">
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
