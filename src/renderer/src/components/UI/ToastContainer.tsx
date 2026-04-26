import React from 'react';
import { useStore } from '../../store/useStore';

const ToastContainer: React.FC = () => {
  const { toasts, hideToast } = useStore();

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return 'check_circle';
      case 'error': return 'error';
      case 'warning': return 'warning';
      default: return 'info';
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="relative bg-panel border border-default shadow-2xl p-4 rounded-md flex items-center gap-3 w-80 text-sm text-primary"
        >
          <div className={`flex-shrink-0 flex items-center justify-center ${toast.type === 'error' ? 'text-error' : toast.type === 'success' ? 'text-secondary' : toast.type === 'warning' ? 'text-warning' : 'text-accent'}`}>
            <span className="material-symbols-outlined text-[16px]">{getIcon(toast.type)}</span>
          </div>
          <div className="flex-1 truncate">{toast.message}</div>
          <button className="text-muted hover:text-primary transition-colors flex items-center justify-center" onClick={() => hideToast(toast.id)}>
            <span className="material-symbols-outlined text-[14px]">close</span>
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
