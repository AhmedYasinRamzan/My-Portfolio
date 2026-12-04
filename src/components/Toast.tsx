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
      className="fixed right-5 bottom-5 z-50 flex max-w-sm items-start gap-3 border border-[#111111] bg-white px-4 py-3.5 shadow-lg sm:right-8 sm:bottom-8"
    >
      {toast.tone === 'info' ? (
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#E6482E]" aria-hidden="true" />
      ) : (
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" aria-hidden="true" />
      )}
      <p className="text-xs leading-relaxed font-medium text-[#111111]">
        {toast.text}
      </p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ml-1 inline-flex h-5 w-5 shrink-0 items-center justify-center text-[#555555] hover:text-[#111111] cursor-pointer"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
