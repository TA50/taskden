import React from 'react';
import { Play, Square } from 'lucide-react';
import { useStore } from '../../store/useStore';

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
    <div className="utility-bar">
      <select 
        className="task-selector"
        value={activeTask || ''}
        onChange={(e) => onSelectTask(e.target.value)}
      >
         <option value="">Select a File...</option>
         {allFiles.map(t => <option key={t.path} value={t.path}>{t.path}</option>)}
      </select>
      
      <button 
        className={isRunning ? 'danger' : 'primary'}
        onClick={onToggleRun}
        disabled={!activeTask}
      >
        {isRunning ? <Square size={14} /> : <Play size={14} />}
        {isRunning ? 'Stop' : 'Run'}
      </button>
    </div>
  );
};

export default ControlBar;
