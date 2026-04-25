import React, { useState } from 'react';
import { FolderOpen, FilePlus, FileText, FolderPlus, File as FileIcon, Edit2, Trash2 } from 'lucide-react';
import { useStore } from '../../store/useStore';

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
  
  return (
    <div>
      <div 
        onClick={() => {
           if (node.isDirectory) setIsOpen(!isOpen)
           else onSelectTask(node.path)
        }}
        onMouseEnter={() => setHoveredNode(node.path)}
        onMouseLeave={() => setHoveredNode(null)}
        style={{ 
          padding: `8px 8px 8px ${8 + depth * 12}px`, 
          cursor: 'pointer', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'space-between',
          gap: '8px',
          backgroundColor: activeTask === node.path ? 'var(--color-surface-container-highest)' : 'transparent',
          borderLeft: activeTask === node.path ? '2px solid var(--color-primary)' : '2px solid transparent'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
          {node.isDirectory ? <FolderOpen size={14} color="var(--color-secondary)" /> : <FileText size={14} color={node.name.endsWith('.yaml') || node.name.endsWith('.yml') ? "var(--color-primary)" : "var(--color-on-surface-variant)"} />}
          {node.name}
        </div>

        {hoveredNode === node.path && workspace && (
          <div style={{ display: 'flex', gap: '4px' }}>
             <button className="icon-btn" onClick={(e) => { e.stopPropagation(); onRename(node.path); }}>
               <Edit2 size={12} color="var(--color-on-surface-variant)" />
             </button>
             <button className="icon-btn" onClick={(e) => { e.stopPropagation(); onDelete(node.path); }}>
               <Trash2 size={12} color="var(--color-error)" />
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
    <div className="sidebar">
      <div className="sidebar-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <FolderOpen size={16} />
          Workspace
        </div>
        {workspace && (
          <div style={{ display: 'flex', gap: '4px' }}>
            <button className="icon-btn" onClick={() => onOpenPrompt('task')} title="New YAML Task">
               <FilePlus size={16} color="var(--color-primary)" />
            </button>
            <button className="icon-btn" onClick={() => onOpenPrompt('file')} title="New File">
               <FileIcon size={16} color="var(--color-on-surface-variant)" />
            </button>
            <button className="icon-btn" onClick={() => onOpenPrompt('folder')} title="New Folder">
               <FolderPlus size={16} color="var(--color-on-surface-variant)" />
            </button>
          </div>
        )}
      </div>
      <div className="sidebar-content">
        {!workspace ? (
          <button onClick={handleOpenWorkspace} style={{ width: '100%', justifyContent: 'center' }}>Open Folder</button>
        ) : (
          <div>
            <div className="workspace-name" title={workspace}>
              {workspace.split(/[/\\]/).pop() || workspace}
            </div>
            
            {tasks.length === 0 ? (
              <div className="empty-workspace">
                 <p style={{ marginBottom: '8px' }}>No tasks found.</p>
                 <button className="primary" onClick={() => onOpenPrompt('task')} style={{ width: '100%', justifyContent: 'center' }}>
                   <FilePlus size={14} /> Create Task
                 </button>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column' }}>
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
