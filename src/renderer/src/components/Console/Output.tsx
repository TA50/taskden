import React, { useRef, useEffect, useState } from 'react';
import { useStore } from '../../store/useStore';
import { Trash2, ArrowDown } from 'lucide-react';
import { cn } from '../../lib/utils';

const Output: React.FC = () => {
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
    <div className="flex flex-col h-full bg-background border-t border-border">
      <div className="flex items-center justify-between px-4 py-2 border-b border-border bg-level1">
        <div className="text-sm font-semibold tracking-wider text-muted-foreground uppercase font-['Space_Grotesk']">
          Output
        </div>
        <div className="flex gap-2">
           <button 
             className={cn("p-1 rounded hover:bg-level2 transition-colors", autoScroll ? "text-primary" : "text-muted-foreground")} 
             onClick={() => setAutoScroll(!autoScroll)}
             title="Toggle Auto-scroll"
           >
             <ArrowDown size={14} />
           </button>
           <button 
             className="p-1 rounded hover:bg-level2 transition-colors text-muted-foreground hover:text-destructive" 
             onClick={clearConsoleLogs}
             title="Clear Output"
           >
             <Trash2 size={14} />
           </button>
        </div>
      </div>
      <div 
        ref={consoleRef} 
        className="flex-1 overflow-y-auto p-4 font-mono text-sm text-foreground bg-background"
        onScroll={handleScroll}
      >
         <div className="text-muted-foreground mb-2">
           &gt; TaskDen Output initialized...
         </div>
         {consoleLogs.map((log, i) => (
           <span key={i} className={cn(
             "block whitespace-pre-wrap break-words leading-relaxed",
             log.type === 'error' && "text-destructive",
             log.type === 'system' && "text-primary opacity-80"
           )}>
             {log.text}
           </span>
         ))}
      </div>
    </div>
  );
};

export default Output;
