import React from 'react';
import { useStore } from '../../store/useStore';
import { cn } from '../../lib/utils';

interface ControlBarProps {
  onSelectTask: (path: string) => void;
  onToggleRun: () => void;
}

const ControlBar: React.FC<ControlBarProps> = ({ onToggleRun }) => {
  const { activeTask, isRunning } = useStore();

  return (
    <div className="flex items-center gap-1">
      {!isRunning ? (
        <button 
          className={cn(
            "flex items-center gap-1.5 px-2.5 h-6 rounded-sm bg-vsc-bg-hover hover:bg-[#37373d] text-vsc-text transition-colors border border-vsc-border shadow-sm group",
            !activeTask && "opacity-40 cursor-not-allowed"
          )}
          onClick={onToggleRun}
          disabled={!activeTask}
          title="Run Task (Ctrl+R)"
        >
          <span className="material-symbols-outlined text-[16px] text-vsc-success" style={{fontVariationSettings: "'FILL' 1"}}>play_arrow</span>
          <span className="text-[12px] font-medium">Run</span>
        </button>
      ) : (
        <button 
          className="flex items-center gap-1.5 px-2.5 h-6 rounded-sm bg-vsc-bg-hover hover:bg-[#37373d] text-vsc-text transition-colors border border-vsc-border shadow-sm group"
          onClick={onToggleRun}
          title="Stop Task (Ctrl+C)"
        >
          <span className="material-symbols-outlined text-[16px] text-vsc-error" style={{fontVariationSettings: "'FILL' 1"}}>stop</span>
          <span className="text-[12px] font-medium">Stop</span>
        </button>
      )}
    </div>
  );
};

export default ControlBar;
