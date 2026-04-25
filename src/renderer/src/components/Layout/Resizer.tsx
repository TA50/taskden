import React, { useState, useEffect, useCallback } from 'react';

interface ResizerProps {
  direction: 'horizontal' | 'vertical';
  onResize: (delta: number) => void;
  className?: string;
}

const Resizer: React.FC<ResizerProps> = ({ direction, onResize, className }) => {
  const [isResizing, setIsResizing] = useState(false);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsResizing(true);
  };

  const handleMouseUp = useCallback(() => {
    setIsResizing(false);
  }, []);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isResizing) return;
      onResize(direction === 'horizontal' ? e.movementX : e.movementY);
    },
    [isResizing, direction, onResize]
  );

  useEffect(() => {
    if (isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    } else {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing, handleMouseMove, handleMouseUp]);

  return (
    <div
      onMouseDown={handleMouseDown}
      className={`resizer ${direction} ${isResizing ? 'active' : ''} ${className || ''}`}
      style={{
        cursor: direction === 'horizontal' ? 'col-resize' : 'row-resize',
        backgroundColor: isResizing ? 'var(--color-primary)' : 'transparent',
        zIndex: 10,
        transition: 'background-color 0.2s',
      }}
    />
  );
};

export default Resizer;
