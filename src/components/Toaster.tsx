import { useSyncExternalStore } from "react";
import { toast } from "@/lib/toast";

export function Toaster() {
  const toasts = useSyncExternalStore(toast.subscribe, toast.getSnapshot);

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast--${t.type}`}>
          <span className="toast__message">{t.message}</span>
          <button
            className="toast__close"
            onClick={() => toast.dismiss(t.id)}
            aria-label="Dismiss"
          >
            &times;
          </button>
        </div>
      ))}
    </div>
  );
}
