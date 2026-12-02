import { CheckCircle2, Info, X } from 'lucide-react';

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;

  const isSuccess = toast.type === 'success';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 right-6 z-50 max-w-sm animate-[fadeIn_0.25s_ease-out]"
    >
      <div
        className={`flex items-start gap-3 rounded-2xl border px-4 py-3.5 shadow-2xl backdrop-blur-xl ${
          isSuccess
            ? 'border-emerald-400/30 bg-navy-900/95 text-emerald-100'
            : 'border-indigo-400/30 bg-navy-900/95 text-slate-100'
        }`}
      >
        {isSuccess ? (
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-400 mt-0.5" />
        ) : (
          <Info className="h-5 w-5 shrink-0 text-indigo-400 mt-0.5" />
        )}
        <p className="text-sm leading-snug">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          className="ml-1 rounded-lg p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
