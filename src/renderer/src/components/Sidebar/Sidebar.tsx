import React from 'react';
import { useStore } from '../../store/useStore';
import { cn } from '../../lib/utils';
import * as ContextMenu from '@radix-ui/react-context-menu';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

interface FileNode {
  name: string;
  path: string;
  isDirectory: boolean;
  children?: FileNode[];
}

interface TreeItemProps {
  node: FileNode;
  depth?: number;
  onSelectTask: (path: string) => void;
  onRename: (path: string) => void;
  onMove: (path: string) => void;
  onDelete: (path: string) => void;
}

const TreeItem: React.FC<TreeItemProps> = ({ node, depth = 0, onSelectTask, onRename, onMove, onDelete }) => {
  const activeTask = useStore((state) => state.activeTask);
  const expandedFolders = useStore((state) => state.expandedFolders);
  const toggleFolder = useStore((state) => state.toggleFolder);
  const [isDragOver, setIsDragOver] = React.useState(false);
  
  const isOpen = expandedFolders.includes(node.path);
  const isActive = activeTask === node.path;
  const isYaml = node.name.endsWith('.yaml') || node.name.endsWith('.yml');

  const paddingLeft = depth * 12 + 16;

  const handleDragStart = (e: React.DragEvent) => {
    e.dataTransfer.setData('text/plain', node.path);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    if (!node.isDirectory) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDragEnter = (e: React.DragEvent) => {
    if (!node.isDirectory) return;
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    if (!node.isDirectory) return;
    e.preventDefault();
    setIsDragOver(false);
    const sourcePath = e.dataTransfer.getData('text/plain');
    if (sourcePath && sourcePath !== node.path) {
      onMove(sourcePath, node.path);
    }
  };

  return (
    <div className="flex flex-col">
      <ContextMenu.Root>
        <ContextMenu.Trigger asChild>
          <div 
            draggable
            onDragStart={handleDragStart}
            onDragOver={handleDragOver}
            onDragEnter={handleDragEnter}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => {
               if (node.isDirectory) toggleFolder(node.path)
               else onSelectTask(node.path)
            }}
            style={{ paddingLeft: `${paddingLeft}px` }}
            className={cn(
              "group relative flex items-center h-[22px] cursor-pointer transition-colors duration-75 select-none text-[13px]",
              isActive 
                ? "bg-surface-active text-white" 
                : isDragOver 
                  ? "bg-accent/20 border-y border-accent/30"
                  : "hover:bg-vsc-bg-hover text-vsc-text-sec hover:text-vsc-text"
            )}
          >
            <div className="flex items-center w-full min-w-0 pr-2">
              {node.isDirectory ? (
                <span className="material-symbols-outlined mr-1 text-vsc-text-sec text-[16px]">
                  {isOpen ? 'expand_more' : 'chevron_right'}
                </span>
              ) : (
                <div className="w-5" />
              )}
              
              <span className={cn(
                "material-symbols-outlined mr-1.5 text-[16px]",
                node.isDirectory ? (isOpen ? "text-vsc-accent" : "text-vsc-text-sec") : (isYaml ? "text-vsc-warning" : "text-vsc-text-sec")
              )}>
                {node.isDirectory ? (isOpen ? 'folder_open' : 'folder') : 'description'}
              </span>
              
              <span className="truncate flex-1">{node.name}</span>
              
              <DropdownMenu.Root>
                <DropdownMenu.Trigger asChild>
                  <button 
                    onClick={(e) => e.stopPropagation()} 
                    className="opacity-0 group-hover:opacity-100 p-0.5 hover:bg-white/10 rounded-sm text-vsc-text-sec hover:text-vsc-text transition-opacity"
                  >
                    <span className="material-symbols-outlined text-[16px]">more_horiz</span>
                  </button>
                </DropdownMenu.Trigger>
                <DropdownMenu.Portal>
                  <DropdownMenu.Content onClick={(e) => e.stopPropagation()} className="min-w-[160px] bg-vsc-bg-panel text-vsc-text border border-vsc-border rounded-sm p-1 shadow-xl z-50">
                    <DropdownMenu.Item className="flex items-center gap-2 px-2 py-1 text-[12px] hover:bg-vsc-accent hover:text-white rounded-sm cursor-pointer outline-none" onSelect={() => onRename(node.path)}>
                      <span className="material-symbols-outlined text-[14px]">edit</span> Rename
                    </DropdownMenu.Item>
                    <DropdownMenu.Item className="flex items-center gap-2 px-2 py-1 text-[12px] hover:bg-vsc-accent hover:text-white rounded-sm cursor-pointer outline-none" onSelect={() => onMove(node.path)}>
                      <span className="material-symbols-outlined text-[14px]">drive_file_move</span> Move To...
                    </DropdownMenu.Item>
                    <DropdownMenu.Separator className="h-px bg-vsc-border my-1" />
                    <DropdownMenu.Item className="flex items-center gap-2 px-2 py-1 text-[12px] hover:bg-vsc-error hover:text-white rounded-sm cursor-pointer outline-none" onSelect={() => onDelete(node.path)}>
                      <span className="material-symbols-outlined text-[14px]">delete</span> Delete
                    </DropdownMenu.Item>
                  </DropdownMenu.Content>
                </DropdownMenu.Portal>
              </DropdownMenu.Root>
            </div>
          </div>
        </ContextMenu.Trigger>
        <ContextMenu.Portal>
          <ContextMenu.Content className="min-w-[160px] bg-vsc-bg-panel text-vsc-text border border-vsc-border rounded-sm p-1 shadow-xl z-50">
            <ContextMenu.Item className="flex items-center gap-2 px-2 py-1 text-[12px] hover:bg-vsc-accent hover:text-white rounded-sm cursor-pointer outline-none" onSelect={() => onRename(node.path)}>
              <span className="material-symbols-outlined text-[14px]">edit</span> Rename
            </ContextMenu.Item>
            <ContextMenu.Item className="flex items-center gap-2 px-2 py-1 text-[12px] hover:bg-vsc-accent hover:text-white rounded-sm cursor-pointer outline-none" onSelect={() => onMove(node.path)}>
              <span className="material-symbols-outlined text-[14px]">drive_file_move</span> Move To...
            </ContextMenu.Item>
            <ContextMenu.Separator className="h-px bg-vsc-border my-1" />
            <ContextMenu.Item className="flex items-center gap-2 px-2 py-1 text-[12px] hover:bg-vsc-error hover:text-white rounded-sm cursor-pointer outline-none" onSelect={() => onDelete(node.path)}>
              <span className="material-symbols-outlined text-[14px]">delete</span> Delete
            </ContextMenu.Item>
          </ContextMenu.Content>
        </ContextMenu.Portal>
      </ContextMenu.Root>
      
      {node.isDirectory && isOpen && node.children && (
        <div className="flex flex-col">
          {node.children.map((child) => (
            <TreeItem 
              key={child.path} 
              node={child} 
              depth={depth + 1}
              onSelectTask={onSelectTask}
              onRename={onRename}
              onMove={onMove}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  )
}

const Sidebar: React.FC<{ 
  onOpenPrompt: (type: any) => void, 
  onRename: (path: string) => void, 
  onMove: (path: string) => void, 
  onDelete: (path: string) => void, 
  onSelectTask: (path: string) => void,
  onSelectWorkspace: (path?: string) => void 
}> = ({ onOpenPrompt, onRename, onMove, onDelete, onSelectTask, onSelectWorkspace }) => {
  const { workspace, recentWorkspaces, tasks, appVersion } = useStore();

  const handleClearRecents = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await window.api.clearRecentWorkspaces();
    useStore.getState().setRecentWorkspaces([]);
  };

  return (
    <div className="flex flex-col h-full bg-sidebar">
      {/* Sidebar Header */}
      <div className="h-9 px-3 flex items-center justify-between shrink-0 border-b border-border-muted bg-sidebar/50">
        <div className="flex items-center gap-1 overflow-hidden group">
          <DropdownMenu.Root>
            <DropdownMenu.Trigger asChild>
              <button className="flex items-center gap-1.5 px-2 py-1 rounded-sm hover:bg-white/10 transition-colors outline-none max-w-full overflow-hidden">
                <span className="text-[11px] font-bold text-text-primary uppercase tracking-wider truncate">
                  {workspace ? workspace.split(/[/\\]/).pop() : 'No Workspace'}
                </span>
                <span className="material-symbols-outlined text-[16px] text-text-tertiary group-hover:text-text-primary transition-colors">expand_more</span>
              </button>
            </DropdownMenu.Trigger>
            <DropdownMenu.Portal>
              <DropdownMenu.Content align="start" className="min-w-[200px] bg-sidebar border border-border-muted rounded-md p-1 shadow-2xl z-50">
                <DropdownMenu.Item 
                  className="flex items-center gap-2 px-2 py-1.5 text-[12px] text-text-primary hover:bg-surface-active hover:text-white rounded-sm cursor-pointer outline-none"
                  onSelect={() => onSelectWorkspace()}
                >
                  <span className="material-symbols-outlined text-[18px]">folder_open</span>
                  Open Folder...
                </DropdownMenu.Item>
                
                <DropdownMenu.Sub>
                  <DropdownMenu.SubTrigger className="flex items-center justify-between w-full px-2 py-1.5 text-[12px] text-text-primary hover:bg-surface-active hover:text-white rounded-sm cursor-pointer outline-none">
                    <div className="flex items-center gap-2">
                      <span className="material-symbols-outlined text-[18px]">history</span>
                      Open Recent
                    </div>
                    <span className="material-symbols-outlined text-[14px]">chevron_right</span>
                  </DropdownMenu.SubTrigger>
                  <DropdownMenu.Portal>
                    <DropdownMenu.SubContent className="min-w-[220px] bg-sidebar border border-border-muted rounded-md p-1 shadow-2xl z-50 ml-1">
                      {recentWorkspaces.length > 0 ? (
                        <>
                          {recentWorkspaces.map((path) => (
                            <DropdownMenu.Item 
                              key={path}
                              className="flex flex-col px-2 py-1.5 text-[11px] hover:bg-surface-active hover:text-white rounded-sm cursor-pointer outline-none mb-0.5"
                              onSelect={() => onSelectWorkspace(path)}
                            >
                              <span className="truncate font-bold">{path.split(/[/\\]/).pop()}</span>
                              <span className="truncate opacity-50 text-[9px]">{path}</span>
                            </DropdownMenu.Item>
                          ))}
                          <DropdownMenu.Separator className="h-px bg-border-muted my-1" />
                          <DropdownMenu.Item 
                            className="flex items-center gap-2 px-2 py-1.5 text-[11px] text-error hover:bg-error/10 rounded-sm cursor-pointer outline-none"
                            onSelect={(e) => handleClearRecents(e as any)}
                          >
                            <span className="material-symbols-outlined text-[14px]">delete_sweep</span>
                            Clear Recently Opened
                          </DropdownMenu.Item>
                        </>
                      ) : (
                        <div className="px-3 py-2 text-[11px] text-text-secondary italic">No recent folders</div>
                      )}
                    </DropdownMenu.SubContent>
                  </DropdownMenu.Portal>
                </DropdownMenu.Sub>

                {workspace && (
                  <>
                    <DropdownMenu.Separator className="h-px bg-border-muted my-1" />
                    <DropdownMenu.Item 
                      className="flex items-center gap-2 px-2 py-1.5 text-[12px] text-text-primary hover:bg-surface-active hover:text-white rounded-sm cursor-pointer outline-none"
                      onSelect={() => onOpenPrompt('task')}
                    >
                      <span className="material-symbols-outlined text-[18px]">note_add</span>
                      New Task
                    </DropdownMenu.Item>
                    <DropdownMenu.Item 
                      className="flex items-center gap-2 px-2 py-1.5 text-[12px] text-text-primary hover:bg-surface-active hover:text-white rounded-sm cursor-pointer outline-none"
                      onSelect={() => onOpenPrompt('folder')}
                    >
                      <span className="material-symbols-outlined text-[18px]">create_new_folder</span>
                      New Folder
                    </DropdownMenu.Item>
                  </>
                )}
              </DropdownMenu.Content>
            </DropdownMenu.Portal>
          </DropdownMenu.Root>
        </div>

        {workspace && (
          <div className="flex items-center gap-0.5">
            <button className="p-1 hover:bg-white/10 rounded-sm text-text-tertiary hover:text-text-primary transition-colors" onClick={() => onOpenPrompt('task')} title="New Task">
               <span className="material-symbols-outlined text-[16px]">add</span>
            </button>
            <button className="p-1 hover:bg-white/10 rounded-sm text-text-tertiary hover:text-text-primary transition-colors" onClick={() => onOpenPrompt('folder')} title="New Folder">
               <span className="material-symbols-outlined text-[16px]">create_new_folder</span>
            </button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-hide py-1">
        {!workspace ? (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <span className="material-symbols-outlined text-[64px] text-text-quaternary mb-4 opacity-20">folder_open</span>
            <h3 className="text-[14px] font-bold text-text-secondary mb-1">No Workspace Open</h3>
            <p className="text-[11px] text-text-tertiary mb-6">Open a folder to start managing tasks</p>
            
            <button 
              onClick={() => onSelectWorkspace()} 
              className="w-full flex justify-center items-center gap-2 py-2 px-4 bg-vsc-accent text-white hover:bg-vsc-accent/90 rounded-md transition-colors text-[13px] font-bold shadow-lg mb-8"
            >
              <span className="material-symbols-outlined text-[18px]">add_link</span>
              Open Folder
            </button>

            <div className="w-full flex flex-col items-start">
              <div className="flex justify-between items-center w-full mb-3 px-1 border-b border-border-subtle pb-1">
                <h3 className="text-text-secondary font-bold text-[10px] uppercase tracking-widest">Recent Workspaces</h3>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={async () => {
                      const settings = await window.api.getSettings();
                      useStore.getState().setRecentWorkspaces(settings.recentWorkspaces || []);
                    }} 
                    className="material-symbols-outlined text-[14px] text-text-tertiary hover:text-accent transition-colors"
                    title="Refresh List"
                  >
                    refresh
                  </button>
                  {recentWorkspaces.length > 0 && (
                    <button onClick={handleClearRecents} className="text-[9px] text-text-tertiary hover:text-error transition-colors font-bold uppercase">Clear All</button>
                  )}
                </div>
              </div>
              
              {recentWorkspaces.length > 0 ? (
                <div className="flex flex-col gap-1 w-full">
                  {recentWorkspaces.map(path => (
                    <button 
                      key={path}
                      onClick={() => onSelectWorkspace(path)}
                      className="group flex flex-col p-2.5 bg-white/5 hover:bg-surface-active rounded-md transition-all text-left border border-transparent hover:border-accent/20"
                    >
                      <span className="text-[12px] text-text-primary group-hover:text-white truncate font-bold mb-0.5">{path.split(/[/\\]/).pop()}</span>
                      <span className="text-[9px] text-text-tertiary group-hover:text-white/70 truncate">{path}</span>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="w-full py-4 border-2 border-dashed border-border-subtle rounded-lg text-text-tertiary text-[11px] italic">
                  No recent folders to show
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="flex flex-col h-full min-h-0">
            <ContextMenu.Root>
              <ContextMenu.Trigger className="flex flex-col flex-1 h-full min-h-[100px]">
                {tasks.length === 0 ? (
                  <div className="text-center py-8 px-4 text-vsc-text-sec text-[12px]">
                     <p className="mb-4">No tasks found in this workspace.</p>
                     <button 
                       className="w-full py-1.5 bg-vsc-accent text-white hover:bg-vsc-accent/90 rounded-sm font-medium transition-colors" 
                       onClick={() => onOpenPrompt('task')}
                     >
                       Create Task
                     </button>
                  </div>
                ) : (
                  <div 
                    onDragOver={(e) => { e.preventDefault(); e.dataTransfer.dropEffect = 'move'; }}
                    onDrop={(e) => {
                      e.preventDefault();
                      const sourcePath = e.dataTransfer.getData('text/plain');
                      if (sourcePath && !sourcePath.includes('/')) return; // already at root
                      if (sourcePath) onMove(sourcePath, '.');
                    }}
                    className="flex flex-col pb-4 min-h-full"
                  >
                    {tasks.map(node => (
                      <TreeItem 
                        key={node.path} 
                        node={node} 
                        depth={0}
                        onSelectTask={onSelectTask}
                        onRename={onRename}
                        onMove={onMove}
                        onDelete={onDelete}
                      />
                    ))}
                  </div>
                )}
              </ContextMenu.Trigger>
              <ContextMenu.Portal>
                <ContextMenu.Content className="min-w-[160px] bg-vsc-bg-panel text-vsc-text border border-vsc-border rounded-sm p-1 shadow-xl z-50">
                  <ContextMenu.Item className="flex items-center gap-2 px-2 py-1 text-[12px] hover:bg-vsc-accent hover:text-white rounded-sm cursor-pointer outline-none" onSelect={() => onOpenPrompt('task')}>
                    <span className="material-symbols-outlined text-[14px]">note_add</span> New Task
                  </ContextMenu.Item>
                  <ContextMenu.Item className="flex items-center gap-2 px-2 py-1 text-[12px] hover:bg-vsc-accent hover:text-white rounded-sm cursor-pointer outline-none" onSelect={() => onOpenPrompt('folder')}>
                    <span className="material-symbols-outlined text-[14px]">create_new_folder</span> New Folder
                  </ContextMenu.Item>
                </ContextMenu.Content>
              </ContextMenu.Portal>
            </ContextMenu.Root>
          </div>
        )}
      </div>

      <div className="h-6 bg-sidebar flex items-center px-gutter gap-md border-t border-border-muted shrink-0">
        <span className="text-label-caps text-vsc-text-sec font-label-caps flex items-center gap-xs">
          <span className="material-symbols-outlined text-[10px]">terminal</span>
          V{appVersion}
        </span>
      </div>
    </div>
  );
};

export default Sidebar;
