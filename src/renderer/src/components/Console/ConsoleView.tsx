import React, { useRef, useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';
import { Trash2, ArrowDown } from 'lucide-react';

interface ConsoleViewProps {
  activeTab: string;
  setActiveTab: (tab: any) => void;
}

const ConsoleView: React.FC<ConsoleViewProps> = ({ activeTab, setActiveTab }) => {
  const { consoleLogs, clearConsoleLogs } = useStore();
  const consoleRef = useRef<HTMLDivElement>(null);
  const [autoScroll, setAutoScroll] = useState(true);

  useEffect(() => {
    if (autoScroll && consoleRef.current) {
      consoleRef.current.scrollTop = consoleRef.current.scrollHeight;
    }
  }, [consoleLogs, autoScroll]);

  const handleScroll = () => {
    if (!consoleRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = consoleRef.current;
    const isAtBottom = scrollHeight - scrollTop - clientHeight < 10;
    setAutoScroll(isAtBottom);
  };

  return (
    <div className="console-area">
      <div className="console-header">
        <div className="console-tabs">
           {['console', 'terminal', 'debug'].map(tab => (
             <div 
               key={tab}
               onClick={() => setActiveTab(tab as any)}
               className={`console-tab ${activeTab === tab ? 'active' : ''}`}
             >
               {tab}
             </div>
           ))}
        </div>
        <div className="console-actions">
           <button 
             className={`icon-btn ${autoScroll ? 'active' : ''}`} 
             onClick={() => setAutoScroll(!autoScroll)}
             title="Toggle Auto-scroll"
           >
             <ArrowDown size={14} color={autoScroll ? 'var(--color-primary)' : 'var(--color-on-surface-variant)'} />
           </button>
           <button 
             className="icon-btn" 
             onClick={clearConsoleLogs}
             title="Clear Console"
           >
             <Trash2 size={14} color="var(--color-on-surface-variant)" />
           </button>
        </div>
      </div>
      <div 
        ref={consoleRef} 
        className="console-content"
        onScroll={handleScroll}
      >
         {activeTab === 'console' && (
           <>
             <div className="console-init-msg">
               &gt; TaskDen Console initialized...
             </div>
             {consoleLogs.map((log, i) => (
               <span key={i} className={`log-entry ${log.type}`}>
                 {log.text}
               </span>
             ))}
           </>
         )}
         {activeTab !== 'console' && (
           <div className="console-empty-msg">
             No active {activeTab} session running.
           </div>
         )}
      </div>
    </div>
  );
};

export default ConsoleView;
