"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Eye, EyeOff, ShieldAlert } from "lucide-react";
import { useRouter } from "next/navigation";

const ADMIN_PASSWORD = "admin1244";

export default function AdminLogin({ onSuccess }) {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState(false);
  const [shaking, setShaking] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password === ADMIN_PASSWORD) {
      onSuccess();
    } else {
      setError(true);
      setShaking(true);
      setTimeout(() => setShaking(false), 500);
      setTimeout(() => setError(false), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-[#FCFBF8] flex items-center justify-center px-4">
      <motion.div
        animate={shaking ? { x: [-10, 10, -10, 10, -8, 8, -5, 5, 0] } : {}}
        transition={{ duration: 0.5 }}
        className="w-full max-w-sm"
      >
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-8 md:p-10">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-[#1C2833] rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <ShieldAlert size={32} className="text-white" />
            </div>
            <h1 className="text-2xl font-extrabold text-[#1C2833]">Панель администратора</h1>
            <p className="text-gray-500 text-sm mt-2">Доступ ограничен. Введите пароль.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Введите пароль"
                className={`w-full pl-12 pr-12 py-3.5 bg-gray-50 border rounded-xl focus:ring-2 focus:ring-[#E67E22] outline-none transition-all ${error ? "border-red-400 bg-red-50 focus:ring-red-400" : "border-gray-200"}`}
                autoFocus
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>

            <AnimatePresence>
              {error && (
                <motion.p
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="text-red-500 text-sm font-medium text-center"
                >
                  Неверный пароль. Попробуйте снова.
                </motion.p>
              )}
            </AnimatePresence>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#1C2833] text-white font-bold rounded-xl hover:bg-gray-800 transition-colors shadow-lg"
            >
              Войти
            </button>
          </form>
        </div>
      </motion.div>
    </div>
  );
}
