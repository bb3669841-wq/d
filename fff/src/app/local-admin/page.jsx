"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Download, Trash2, Star, Building2, MessageSquare,
  RefreshCw, LogOut, ChevronDown, ChevronRight
} from "lucide-react";
import AdminLogin from "@/components/AdminLogin";
import { exportAllData, getAllReviews, getAllLocalInstitutions } from "@/lib/localStore";

export default function LocalAdminPage() {
  const [authed, setAuthed] = useState(false);
  const [data, setData] = useState({ reviews: {}, institutions: [] });
  const [expandedInst, setExpandedInst] = useState({});
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (authed) loadData();
  }, [authed]);

  const loadData = () => {
    setData({
      reviews: getAllReviews(),
      institutions: getAllLocalInstitutions(),
    });
  };

  const handleExport = () => {
    const json = JSON.stringify(exportAllData(), null, 2);
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `tashkent_catalog_export_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopy = async () => {
    const json = JSON.stringify(exportAllData(), null, 2);
    await navigator.clipboard.writeText(json);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const totalReviews = Object.values(data.reviews).reduce((a, b) => a + b.length, 0);

  if (!authed) return <AdminLogin onSuccess={() => setAuthed(true)} />;

  return (
    <div className="min-h-screen bg-[#0F1923] text-white pt-20 pb-16">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <p className="text-[#E67E22] text-xs font-bold uppercase tracking-widest mb-1">Локальная панель</p>
            <h1 className="text-3xl font-extrabold">Администрирование</h1>
            <p className="text-gray-400 text-sm mt-1">Данные из localStorage браузера. Только для разработчика.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <button onClick={loadData} className="flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-medium transition-colors">
              <RefreshCw size={16} /> Обновить
            </button>
            <button onClick={handleCopy} className="flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-medium transition-colors">
              {copied ? "✓ Скопировано!" : "Копировать JSON"}
            </button>
            <button onClick={handleExport} className="flex items-center gap-2 px-4 py-2.5 bg-[#E67E22] hover:bg-[#D35400] rounded-xl text-sm font-bold transition-colors shadow-lg shadow-orange-900/30">
              <Download size={16} /> Экспорт JSON
            </button>
            <button onClick={() => setAuthed(false)} className="flex items-center gap-2 px-4 py-2.5 bg-red-900/40 hover:bg-red-900/60 rounded-xl text-sm font-medium transition-colors text-red-300">
              <LogOut size={16} /> Выйти
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-10">
          {[
            { icon: <MessageSquare size={20} />, label: "Отзывов", value: totalReviews, color: "text-blue-400" },
            { icon: <Building2 size={20} />, label: "Заявок на заведения", value: data.institutions.length, color: "text-green-400" },
            { icon: <Star size={20} />, label: "Заведений с отзывами", value: Object.keys(data.reviews).length, color: "text-yellow-400" },
          ].map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
              className="bg-white/5 rounded-2xl p-5 border border-white/10">
              <div className={`mb-2 ${s.color}`}>{s.icon}</div>
              <p className="text-3xl font-extrabold mb-1">{s.value}</p>
              <p className="text-gray-400 text-sm">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Institutions */}
        <section className="mb-10">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Building2 size={20} className="text-green-400" /> Заявки на добавление
          </h2>
          {data.institutions.length === 0 ? (
            <div className="bg-white/5 rounded-2xl p-8 text-center text-gray-500 border border-white/10">
              Нет заявок на добавление заведений
            </div>
          ) : (
            <div className="space-y-3">
              {data.institutions.map((inst, i) => (
                <motion.div key={inst.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                  className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setExpandedInst(p => ({ ...p, [inst.id]: !p[inst.id] }))}
                    className="w-full flex justify-between items-center p-5 text-left hover:bg-white/5 transition-colors"
                  >
                    <div>
                      <p className="font-bold">{inst.name}</p>
                      <p className="text-sm text-gray-400">{inst.type === "school" ? "Школа" : "Детский сад"} · {inst.district} · {new Date(inst.createdAt).toLocaleString("ru-RU")}</p>
                    </div>
                    {expandedInst[inst.id] ? <ChevronDown size={18} /> : <ChevronRight size={18} />}
                  </button>
                  <AnimatePresence>
                    {expandedInst[inst.id] && (
                      <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="overflow-hidden">
                        <div className="px-5 pb-5 space-y-2 text-sm text-gray-300 border-t border-white/10 pt-4">
                          <p><span className="text-gray-500">Адрес:</span> {inst.address}</p>
                          <p><span className="text-gray-500">Телефон:</span> {inst.phone}</p>
                          <p><span className="text-gray-500">Описание:</span> {inst.description}</p>
                          <p className="text-xs text-gray-600 font-mono bg-black/20 rounded-lg p-3 mt-3 overflow-auto max-h-36">
                            {JSON.stringify(inst, null, 2)}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* Reviews */}
        <section>
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <MessageSquare size={20} className="text-blue-400" /> Локальные отзывы
          </h2>
          {totalReviews === 0 ? (
            <div className="bg-white/5 rounded-2xl p-8 text-center text-gray-500 border border-white/10">
              Нет локально оставленных отзывов
            </div>
          ) : (
            <div className="space-y-3">
              {Object.entries(data.reviews).map(([instId, reviews]) =>
                reviews.map((rev, i) => (
                  <motion.div key={rev.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}
                    className="bg-white/5 border border-white/10 rounded-2xl p-5">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <p className="font-bold">{rev.author}</p>
                        <p className="text-xs text-gray-500">Заведение ID: {instId} · {new Date(rev.date).toLocaleString("ru-RU")}</p>
                      </div>
                      <div className="flex gap-1">
                        {[...Array(5)].map((_, s) => (
                          <Star key={s} size={14} className={s < rev.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-600"} />
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-300 text-sm">{rev.text}</p>
                  </motion.div>
                ))
              )}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
