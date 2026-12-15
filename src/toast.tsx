import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { X } from "./components/Icons";

type Notify = (message: string) => void;
const ToastCtx = createContext<Notify>(() => {});
export const useToast = () => useContext(ToastCtx);

/** Small notice at the bottom of the screen. Announced politely to screen readers. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [msg, setMsg] = useState<{ text: string; id: number } | null>(null);
  const timer = useRef<number>();

  const notify = useCallback<Notify>((text) => {
    window.clearTimeout(timer.current);
    setMsg({ text, id: Date.now() });
    timer.current = window.setTimeout(() => setMsg(null), 5000);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return (
    <ToastCtx.Provider value={notify}>
      {children}
      <div className="toast-region" role="status" aria-live="polite">
        {msg && (
          <div className="toast" key={msg.id}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" />
            </svg>
            <span>{msg.text}</span>
            <button aria-label="Dismiss" onClick={() => setMsg(null)}><X size={16} /></button>
          </div>
        )}
      </div>
    </ToastCtx.Provider>
  );
}

export const demoNotice = (name: string) => `${name} links to an internal resource and isn’t available in this demo.`;
export const demoAction = (name: string) => `${name} isn’t available in this demo.`;
