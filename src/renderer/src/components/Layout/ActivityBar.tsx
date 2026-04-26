import React from 'react';
import { cn } from '../../lib/utils';

interface ActivityBarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const ActivityBar: React.FC<ActivityBarProps> = ({ activeView, onViewChange }) => {
  const items = [
    { id: 'explorer', icon: 'file_copy', label: 'Explorer' },
  ];

  return (
    <div className="w-12 bg-sidebar flex flex-col items-center py-2 z-20 shrink-0">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onViewChange(item.id)}
          className={cn(
            "w-12 h-12 flex items-center justify-center relative transition-colors",
            activeView === item.id 
              ? "text-white" 
              : "text-vsc-text-sec hover:text-white"
          )}
          title={item.label}
        >
          {activeView === item.id && (
            <div className="absolute left-0 top-0 bottom-0 w-0.5 bg-vsc-accent" />
          )}
          <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>
            {item.icon}
          </span>
        </button>
      ))}
    </div>
  );
};

export default ActivityBar;
