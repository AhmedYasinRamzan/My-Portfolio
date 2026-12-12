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
      className="liquid-glass-pill fixed right-4 bottom-4 z-[60] flex max-w-sm items-center gap-3 px-4 py-3 text-[#F5F3EE] sm:right-6 sm:bottom-6"
    >
      {toast.tone === 'info' ? (
        <Info className="h-4 w-4 shrink-0 text-[#FF6A33]" aria-hidden="true" />
      ) : (
        <Check className="h-4 w-4 shrink-0 text-[#FF6A33]" aria-hidden="true" />
      )}
      <p className="text-xs leading-relaxed font-medium text-[#F5F3EE]">
        {toast.text}
      </p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 inline-flex h-5 w-5 shrink-0 items-center justify-center text-[#949AA6] hover:text-[#F5F3EE] cursor-pointer"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
