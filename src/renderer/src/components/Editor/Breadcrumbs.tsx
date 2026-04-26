import React from 'react';
import { useStore } from '../../store/useStore';

const Breadcrumbs: React.FC = () => {
  const activeTask = useStore((state) => state.activeTask);
  
  if (!activeTask) return <div className="h-6" />;

  const parts = activeTask.split(/[/\\]/);

  return (
    <div className="h-6 flex items-center px-4 bg-sidebar text-[12px] text-text-secondary border-b border-border-muted overflow-hidden">
      {parts.map((part, index) => (
        <React.Fragment key={index}>
          <div className="flex items-center hover:text-white cursor-pointer transition-colors px-1 rounded">
            {part}
          </div>
          {index < parts.length - 1 && (
            <span className="material-symbols-outlined text-[14px] mx-0.5 opacity-50">chevron_right</span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

export default Breadcrumbs;
