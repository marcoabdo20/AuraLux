import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';

let notifyFn = null;
export const notify = (msg, type = 'success') => notifyFn?.(msg, type);

export default function Notification() {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    notifyFn = (msg, type) => {
      const id = Date.now();
      setToasts(prev => [...prev, { id, msg, type }]);
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
    };
  }, []);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-emerald-400" />,
    error:   <XCircle className="w-5 h-5 text-red-400" />,
    info:    <Info className="w-5 h-5 text-blue-400" />,
  };

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col gap-3">
      {toasts.map(t => (
        <div key={t.id}
          className="flex items-center gap-3 bg-card border border-border px-5 py-3 rounded-xl shadow-2xl animate-fade-up"
          style={{ borderLeftColor: t.type === 'success' ? '#10b981' : t.type === 'error' ? '#ef4444' : '#3b82f6', borderLeftWidth: 3 }}
        >
          {icons[t.type]}
          <span className="text-sm font-medium text-foreground">{t.msg}</span>
          <button onClick={() => setToasts(p => p.filter(x => x.id !== t.id))} className="ml-2 text-muted-foreground hover:text-foreground">
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
}