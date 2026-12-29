import { useContext } from "react";
import { ToastContext } from "../components/ui/ToastContext";

// Omogucava stranicama da prikazuju toast poruke.
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast mora biti koriscen unutar ToastProvider komponente.");
  }
  return context;
}
