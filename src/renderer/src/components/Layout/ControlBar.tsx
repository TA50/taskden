import React from 'react';
import { Play, Square } from 'lucide-react';
import { useStore } from '../../store/useStore';
import { cn } from '../../lib/utils';

interface ControlBarProps {
  onSelectTask: (path: string) => void;
  onToggleRun: () => void;
}

const flattenFiles = (nodes: any[]): any[] => {
  let result: any[] = [];
  for (const node of nodes) {
    if (node.isDirectory && node.children) result = result.concat(flattenFiles(node.children));
    else if (!node.isDirectory) result.push(node);
  }
  return result;
};

const ControlBar: React.FC<ControlBarProps> = ({ onSelectTask, onToggleRun }) => {
  const { tasks, activeTask, isRunning } = useStore();
  const allFiles = flattenFiles(tasks);

  return (
    <div className="flex items-center justify-between px-4 h-12 border-b border-border bg-level2 shrink-0">
      <div className="flex items-center gap-2">
        <select 
          className="bg-background border border-border rounded text-sm px-3 py-1.5 min-w-[200px] text-foreground outline-none focus:ring-1 focus:ring-primary appearance-none cursor-pointer"
          value={activeTask || ''}
          onChange={(e) => onSelectTask(e.target.value)}
        >
           <option value="" className="bg-background text-muted-foreground">Select a File...</option>
           {allFiles.map(t => <option key={t.path} value={t.path} className="bg-background text-foreground">{t.path}</option>)}
        </select>
      </div>
      
      <button 
        className={cn(
          "flex items-center gap-2 px-4 py-1.5 rounded text-sm font-medium transition-colors border",
          !activeTask && "opacity-50 cursor-not-allowed border-transparent bg-muted text-muted-foreground",
          activeTask && isRunning && "border-destructive text-destructive bg-transparent hover:bg-destructive/10 active:bg-destructive active:text-destructive-foreground",
          activeTask && !isRunning && "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/90"
        )}
        onClick={onToggleRun}
        disabled={!activeTask}
      >
        {isRunning ? <Square size={14} className={cn(isRunning ? "" : "fill-current")} /> : <Play size={14} className="fill-current" />}
        {isRunning ? 'Stop' : 'Run'}
      </button>
    </div>
  );
};

export default ControlBar;
