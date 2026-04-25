import React from 'react';
import { useStore } from '../../store/useStore';
import { X, Info, CheckCircle, AlertCircle, AlertTriangle } from 'lucide-react';

const ToastContainer: React.FC = () => {
  const { toasts, hideToast } = useStore();

  const getIcon = (type: string) => {
    switch (type) {
      case 'success': return <CheckCircle size={16} />;
      case 'error': return <AlertCircle size={16} />;
      case 'warning': return <AlertTriangle size={16} />;
      default: return <Info size={16} />;
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex flex-col gap-2">
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className="relative bg-level1 border border-border shadow-2xl p-4 rounded-md flex items-center gap-3 w-80 text-sm text-foreground"
        >
          <div className={`flex-shrink-0 ${toast.type === 'error' ? 'text-destructive' : toast.type === 'success' ? 'text-secondary' : toast.type === 'warning' ? 'text-accent' : 'text-primary'}`}>
            {getIcon(toast.type)}
          </div>
          <div className="flex-1 truncate">{toast.message}</div>
          <button className="text-muted-foreground hover:text-foreground transition-colors" onClick={() => hideToast(toast.id)}>
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};

export default ToastContainer;
