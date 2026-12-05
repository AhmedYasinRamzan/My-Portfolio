import { Check, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="chrome-glass-dark fixed right-5 bottom-5 z-[60] flex max-w-sm items-start gap-3 rounded-2xl px-4 py-3.5 text-[#F5F4F0] sm:right-8 sm:bottom-8"
    >
      {toast.tone === 'info' ? (
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E6482E]" aria-hidden="true" />
      ) : (
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" aria-hidden="true" />
      )}
      <p className="text-xs leading-relaxed font-medium text-[#F5F4F0]">
        {toast.text}
      </p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[#A1A7B3] hover:bg-white/10 hover:text-white cursor-pointer"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
