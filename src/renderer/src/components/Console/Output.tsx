import React, { useRef, useEffect, useState, useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { cn } from '../../lib/utils';

// Pure ANSI to React component - relies on stdout providing codes
const AnsiText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const parts = useMemo(() => {
    // Robust regex for ANSI escape sequences
    const ansiRegex = /\u001b\[([0-9;]*)([mK])/g;
    const result: { text: string; styles: React.CSSProperties }[] = [];
    let lastIndex = 0;
    let currentStyles: React.CSSProperties = {};

    const colorMap: Record<string, string> = {
      '30': 'var(--ansi-black)',
      '31': 'var(--ansi-red)',
      '32': 'var(--ansi-green)',
      '33': 'var(--ansi-yellow)',
      '34': 'var(--ansi-blue)',
      '35': 'var(--ansi-magenta)',
      '36': 'var(--ansi-cyan)',
      '37': 'var(--ansi-white)',
      '90': 'var(--ansi-bright-black)',
      '91': 'var(--ansi-bright-red)',
      '92': 'var(--ansi-bright-green)',
      '93': 'var(--ansi-bright-yellow)',
      '94': 'var(--ansi-bright-blue)',
      '95': 'var(--ansi-bright-magenta)',
      '96': 'var(--ansi-bright-cyan)',
      '97': 'var(--ansi-bright-white)',
    };

    let match;
    while ((match = ansiRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        result.push({ text: text.slice(lastIndex, match.index), styles: { ...currentStyles } });
      }

      if (match[2] === 'm') {
        const codes = match[1].split(';');
        codes.forEach(code => {
          if (code === '0' || code === '') {
            currentStyles = {};
          } else if (code === '1') {
            currentStyles.fontWeight = 'bold';
          } else if (code === '3') {
            currentStyles.fontStyle = 'italic';
          } else if (code === '4') {
            currentStyles.textDecoration = 'underline';
          } else if (colorMap[code]) {
            currentStyles.color = colorMap[code];
          } else if (code.startsWith('4')) {
            // Background colors
            const bgCode = (parseInt(code) - 10).toString();
            if (colorMap[bgCode]) currentStyles.backgroundColor = colorMap[bgCode];
          }
        });
      }

      lastIndex = ansiRegex.lastIndex;
    }

    if (lastIndex < text.length) {
      result.push({ text: text.slice(lastIndex), styles: { ...currentStyles } });
    }

    return result.length > 0 ? result : [{ text, styles: {} }];
  }, [text]);

  return (
    <span className={className}>
      {parts.map((part, i) => (
        <span key={i} style={part.styles}>{part.text}</span>
      ))}
    </span>
  );
};

const Output: React.FC = () => {
  const { consoleLogs, clearConsoleLogs, isRunning } = useStore();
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
    <section className="h-full flex flex-col bg-sidebar shrink-0">
      <div className="h-8 bg-sidebar px-gutter flex items-center justify-between border-b border-border-muted">
        <div className="flex h-full items-center">
          <span className="text-label-caps text-accent font-bold tracking-widest px-2">OUTPUT</span>
        </div>
        <div className="flex items-center gap-sm">
          {isRunning ? (
            <span className="text-label-caps text-secondary font-label-caps animate-pulse flex items-center gap-xs">
              <span className="w-1.5 h-1.5 rounded-full bg-secondary"></span>
              STATUS: EXECUTING
            </span>
          ) : (
            <span className="text-label-caps text-muted font-label-caps flex items-center gap-xs">
              STATUS: IDLE
            </span>
          )}
          <span 
            className="material-symbols-outlined text-muted cursor-pointer hover:text-error ml-2 transition-colors" 
            onClick={clearConsoleLogs}
            title="Clear Output"
          >
            delete_sweep
          </span>
          <span 
            className={cn(
              "material-symbols-outlined cursor-pointer ml-1 transition-colors", 
              autoScroll ? "text-accent" : "text-muted"
            )}
            onClick={() => setAutoScroll(!autoScroll)}
            title="Toggle Auto-scroll"
          >
            vertical_align_bottom
          </span>
        </div>
      </div>
      <div 
        ref={consoleRef} 
        className="flex-1 p-3 font-code-md text-[13px] overflow-y-auto text-text-secondary leading-relaxed font-mono"
        onScroll={handleScroll}
      >
         {consoleLogs.length === 0 && (
           <div className="text-text-tertiary mb-2 italic">
             &gt; TaskDen output initialized...
           </div>
         )}
         {consoleLogs.map((log, i) => (
           <div key={i} className="flex gap-2 mb-0.5 whitespace-pre-wrap break-words border-l border-transparent hover:border-border-muted hover:bg-white/[0.02] transition-colors px-1">
             <span className="text-text-tertiary shrink-0 opacity-40 font-mono text-[10px] w-[70px] select-none">
               {new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute:'2-digit', second:'2-digit'})}
             </span>
             <div className="flex-1">
               {log.type === 'error' && <span className="text-error font-bold mr-1.5 uppercase text-[10px] select-none">ERR</span>}
               {log.type === 'system' && <span className="text-accent font-bold mr-1.5 uppercase text-[10px] select-none">SYS</span>}
               {log.type === 'info' && <span className="text-text-secondary font-bold mr-1.5 uppercase text-[10px] select-none">INFO</span>}
               <AnsiText 
                 text={log.text} 
                 className={cn(
                   log.type === 'error' && "text-error",
                   log.type === 'system' && "text-accent opacity-90 font-bold",
                   log.type === 'exit' && "text-text-primary font-bold italic"
                 )}
               />
             </div>
           </div>
         ))}
      </div>
    </section>
  );
};

export default Output;
