import { useCallback, useState } from "react";
import { CheckCircle2, Info, X, XCircle } from "lucide-react";
import { ToastContext, type ToastType } from "./ToastContext";

interface ToastMessage { id: number; message: string; type: ToastType }

// Provider prikazuje notifikacije na bilo kojoj stranici aplikacije.
export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const showToast = useCallback((message: string, type: ToastType = "success") => {
    const id = Date.now() + Math.random();
    setToasts((current) => [...current, { id, message, type }]);
    // Automatski uklanjamo notifikaciju nakon 3.5 sekunde.
    window.setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, 3500);
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed right-4 top-4 z-[100] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-3" aria-live="polite">
        {toasts.map((toast) => {
          const Icon = toast.type === "success" ? CheckCircle2 : toast.type === "error" ? XCircle : Info;
          const color = toast.type === "success" ? "text-emerald-400" : toast.type === "error" ? "text-red-400" : "text-sky-400";
          return (
            <div key={toast.id} className="flex items-center gap-3 rounded-xl border border-slate-700 bg-slate-900 p-4 shadow-2xl">
              <Icon size={20} className={color} />
              <p className="flex-1 text-sm text-white">{toast.message}</p>
              <button type="button" aria-label="Zatvori notifikaciju" onClick={() => setToasts((current) => current.filter((item) => item.id !== toast.id))} className="text-slate-400 hover:text-white">
                <X size={16} />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}
