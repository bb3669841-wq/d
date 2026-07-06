"use client";

import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertTriangle, Info, X } from "lucide-react";
import { useEffect } from "react";

const ICONS = {
  success: <CheckCircle2 size={18} className="text-green-500" />,
  error: <AlertTriangle size={18} className="text-red-500" />,
  warning: <AlertTriangle size={18} className="text-amber-500" />,
  info: <Info size={18} className="text-blue-500" />,
};

const BG = {
  success: "border-green-200 bg-green-50",
  error: "border-red-200 bg-red-50",
  warning: "border-amber-200 bg-amber-50",
  info: "border-blue-200 bg-blue-50",
};

/**
 * Toast component — use with useToast hook (see below).
 * Place <ToastContainer /> once at the root or page level.
 */
export function ToastContainer({ toasts, remove }) {
  return (
    <div className="fixed top-24 right-4 z-[200] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, x: 60, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 60, scale: 0.9 }}
            transition={{ type: "spring", damping: 20, stiffness: 300 }}
            className={`flex items-start gap-3 px-4 py-3 rounded-2xl border shadow-xl backdrop-blur-sm pointer-events-auto max-w-xs ${BG[t.type] || BG.info}`}
          >
            <div className="shrink-0 mt-0.5">{ICONS[t.type] || ICONS.info}</div>
            <p className="text-sm font-medium text-gray-800 flex-1">{t.message}</p>
            <button
              onClick={() => remove(t.id)}
              className="shrink-0 text-gray-400 hover:text-gray-700 transition-colors"
            >
              <X size={16} />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}

/**
 * useToast hook — returns { toasts, toast, remove }
 * Usage:
 *   const { toasts, toast, remove } = useToast();
 *   toast.success("Скопировано!");
 *   <ToastContainer toasts={toasts} remove={remove} />
 */
import { useState, useCallback } from "react";

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const push = useCallback((message, type = "info", duration = 3000) => {
    const id = `toast_${Date.now()}_${Math.random()}`;
    setToasts((prev) => [...prev, { id, message, type }]);
    if (duration > 0) {
      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, duration);
    }
  }, []);

  const remove = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const toast = {
    success: (msg, dur) => push(msg, "success", dur),
    error: (msg, dur) => push(msg, "error", dur),
    warning: (msg, dur) => push(msg, "warning", dur),
    info: (msg, dur) => push(msg, "info", dur),
  };

  return { toasts, toast, remove };
}
