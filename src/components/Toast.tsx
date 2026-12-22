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
      className="fixed right-4 bottom-4 z-[60] flex max-w-sm items-center gap-3 rounded-[8px] border border-[rgba(92,255,203,0.3)] bg-[#070713]/95 px-4 py-3 text-[#EDEDF8] shadow-[0_14px_40px_rgba(0,0,0,0.65)] backdrop-blur-md sm:right-6 sm:bottom-6"
    >
      {toast.tone === 'info' ? (
        <Info className="h-4 w-4 shrink-0 text-[#9EB7F8]" aria-hidden="true" />
      ) : (
        <Check className="h-4 w-4 shrink-0 text-[#5CFFCB]" aria-hidden="true" />
      )}
      <p className="text-xs leading-relaxed font-medium text-[#EDEDF8]">
        {toast.text}
      </p>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="aigent-transition ml-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded text-[#8B94A7] hover:text-[#EDEDF8] cursor-pointer"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
