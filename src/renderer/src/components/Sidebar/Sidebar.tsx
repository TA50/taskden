import React, { useState } from 'react';
import { FolderOpen, Folder, FilePlus, FileText, FolderPlus, File as FileIcon, Edit2, Trash2 } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn } from '../../lib/utils';

interface FileNode {
  name: string;
  path: string;
  isDirectory: boolean;
  children?: FileNode[];
}

const TreeItem = ({ node, depth = 0, onSelectTask, onRename, onDelete, hoveredNode, setHoveredNode }: any) => {
  const [isOpen, setIsOpen] = useState(false);
  const activeTask = useStore((state) => state.activeTask);
  const workspace = useStore((state) => state.workspace);
  const isActive = activeTask === node.path;
  const isHovered = hoveredNode === node.path;
  
  const isYaml = node.name.endsWith('.yaml') || node.name.endsWith('.yml');

  return (
    <div>
      <div 
        onClick={() => {
           if (node.isDirectory) setIsOpen(!isOpen)
           else onSelectTask(node.path)
        }}
        onMouseEnter={() => setHoveredNode(node.path)}
        onMouseLeave={() => setHoveredNode(null)}
        style={{ paddingLeft: `${12 + depth * 12}px`, paddingRight: '8px' }}
        className={cn(
          "h-7 cursor-pointer flex items-center justify-between gap-2 border-l-2 border-transparent transition-colors text-xs",
          isActive ? "bg-level2 border-primary" : "hover:bg-level2/50"
        )}
      >
        <div className="flex items-center gap-1.5 overflow-hidden whitespace-nowrap text-ellipsis flex-1">
          {node.isDirectory ? (
            isOpen ? <FolderOpen size={14} className="text-muted-foreground flex-shrink-0" /> : <Folder size={14} className="text-muted-foreground flex-shrink-0" />
          ) : (
            <FileText size={14} className={cn("flex-shrink-0", isYaml ? "text-primary" : "text-muted-foreground")} />
          )}
          <span className={cn("truncate", isActive ? "font-medium text-foreground" : "text-muted-foreground")}>{node.name}</span>
        </div>

        {isHovered && workspace && (
          <div className="flex gap-1 flex-shrink-0">
             <button className="p-0.5 hover:bg-level2/80 rounded" onClick={(e) => { e.stopPropagation(); onRename(node.path); }}>
               <Edit2 size={12} className="text-muted-foreground hover:text-foreground transition-colors" />
             </button>
             <button className="p-0.5 hover:bg-destructive/20 rounded" onClick={(e) => { e.stopPropagation(); onDelete(node.path); }}>
               <Trash2 size={12} className="text-destructive transition-colors" />
             </button>
          </div>
        )}
      </div>
      {node.isDirectory && isOpen && node.children && (
        <div>
          {node.children.map((child: any) => (
            <TreeItem 
              key={child.path} 
              node={child} 
              depth={depth + 1}
              onSelectTask={onSelectTask}
              hoveredNode={hoveredNode}
              setHoveredNode={setHoveredNode}
              onRename={onRename}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}

const Sidebar: React.FC<{ onOpenPrompt: (type: any) => void, onRename: (path: string) => void, onDelete: (path: string) => void, onSelectTask: (path: string) => void }> = ({ onOpenPrompt, onRename, onDelete, onSelectTask }) => {
  const { workspace, tasks, setWorkspace, setTasks } = useStore();
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const handleOpenWorkspace = async () => {
    const path = await window.api.selectWorkspace();
    if (path) {
      setWorkspace(path);
      const taskFiles = await window.api.listTasks(path);
      setTasks(taskFiles);
    }
  };

  return (
    <div className="flex flex-col h-full bg-level1 border-r border-border w-64 flex-shrink-0">
      <div className="h-10 px-3 border-b border-border flex items-center justify-between">
        <span className="font-['Space_Grotesk'] text-[10px] uppercase font-bold tracking-[0.05em] text-foreground">WORKSPACE</span>
        
        {workspace && (
          <div className="flex items-center gap-0.5">
            <button className="p-1 hover:bg-level2 rounded transition-colors text-muted-foreground hover:text-foreground" onClick={() => onOpenPrompt('task')} title="New YAML Task">
               <FilePlus size={14} />
            </button>
            <button className="p-1 hover:bg-level2 rounded transition-colors text-muted-foreground hover:text-foreground" onClick={() => onOpenPrompt('file')} title="New File">
               <FileIcon size={14} />
            </button>
            <button className="p-1 hover:bg-level2 rounded transition-colors text-muted-foreground hover:text-foreground" onClick={() => onOpenPrompt('folder')} title="New Folder">
               <FolderPlus size={14} />
            </button>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 overflow-y-auto py-2 scrollbar-hide">
        {!workspace ? (
          <div className="px-3">
            <button 
              onClick={handleOpenWorkspace} 
              className="w-full flex justify-center items-center py-1.5 px-3 bg-level2 border border-border hover:bg-level2/80 rounded transition-colors text-foreground text-xs font-medium"
            >
              Open Folder
            </button>
          </div>
        ) : (
          <div className="flex flex-col">
            <div className="px-3 mb-2 text-muted-foreground text-[10px] font-mono truncate uppercase tracking-wider" title={workspace}>
              {workspace.split(/[/\\]/).pop() || workspace}
            </div>
            
            {tasks.length === 0 ? (
              <div className="text-center py-4 px-3 text-muted-foreground text-xs">
                 <p className="mb-2">No tasks found.</p>
                 <button 
                   className="w-full flex justify-center items-center gap-1.5 py-1.5 px-3 bg-primary text-primary-foreground hover:bg-primary/90 rounded font-medium transition-colors" 
                   onClick={() => onOpenPrompt('task')}
                 >
                   <FilePlus size={14} /> Create Task
                 </button>
              </div>
            ) : (
              <div className="flex flex-col">
                {tasks.map(node => (
                  <TreeItem 
                    key={node.path} 
                    node={node} 
                    onSelectTask={onSelectTask}
                    hoveredNode={hoveredNode}
                    setHoveredNode={setHoveredNode}
                    onRename={onRename}
                    onDelete={onDelete}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
