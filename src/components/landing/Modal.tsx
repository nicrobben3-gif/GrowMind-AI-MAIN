import React, { useEffect } from 'react';
import { X } from 'lucide-react';

const Modal: React.FC<{ open: boolean; onClose: () => void; children: React.ReactNode; maxWidth?: string }> = ({
  open, onClose, children, maxWidth = 'max-w-md',
}) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 animate-fade-in" role="dialog" aria-modal="true">
      <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={onClose} />
      <div className={`relative w-full ${maxWidth} max-h-[92vh] overflow-y-auto rounded-2xl border border-white/10 bg-gradient-to-b from-indigo-950 to-slate-950 p-6 sm:p-8 shadow-2xl shadow-violet-900/40 animate-slide-in`}>
        <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 rounded-lg p-1.5 text-indigo-200 hover:bg-white/10 hover:text-white">
          <X className="h-5 w-5" />
        </button>
        {children}
      </div>
    </div>
  );
};

export default Modal;
