import React, { useEffect } from 'react';
import { HiCheckCircle, HiTrash, HiInformationCircle, HiXMark } from 'react-icons/hi2';

function Toast({ toast, onClose, onUndo }) {
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [toast, onClose]);

  if (!toast) return null;

  const isDelete = toast.type === 'delete';
  const isComplete = toast.type === 'complete';

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-bounce-in max-w-sm w-full px-4">
      <div className={`
        glass-panel p-4 rounded-2xl shadow-2xl border flex items-center justify-between gap-3
        ${isDelete ? 'border-rose-500/30 bg-rose-950/90 text-rose-200' : 
          isComplete ? 'border-emerald-500/30 bg-emerald-950/90 text-emerald-200' : 
          'border-indigo-500/30 bg-indigo-950/90 text-indigo-200'}
      `}>
        <div className="flex items-center gap-3">
          {isDelete ? (
            <HiTrash className="w-5 h-5 text-rose-400 flex-shrink-0" />
          ) : isComplete ? (
            <HiCheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
          ) : (
            <HiInformationCircle className="w-5 h-5 text-indigo-400 flex-shrink-0" />
          )}
          <span className="text-xs sm:text-sm font-medium">{toast.message}</span>
        </div>

        <div className="flex items-center gap-2">
          {isDelete && toast.undoData && (
            <button
              onClick={() => {
                onUndo(toast.undoData);
                onClose();
              }}
              className="px-2.5 py-1 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 text-xs font-semibold border border-rose-500/30 transition-colors"
            >
              Undo
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
          >
            <HiXMark className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default Toast;
