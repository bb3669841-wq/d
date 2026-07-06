"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { GitCompare, Trash2, ArrowRight, X, Star, MapPin, DollarSign, Users, Globe } from "lucide-react";
import Link from "next/link";
import { getCompare, removeFromCompare, clearCompare } from "@/lib/localStore";
import { institutions as staticInstitutions } from "@/data/institutions";
import { getLocalInstitutions } from "@/lib/localStore";

const ROWS = [
  { key: "type", label: "Тип", render: (v) => (v === "school" ? "Школа" : "Детский сад") },
  { key: "district", label: "Район", render: (v) => `${v} р-н` },
  {
    key: "priceRange",
    label: "Стоимость (UZS / мес)",
    render: (v) => new Intl.NumberFormat("ru-RU").format(v),
  },
  { key: "language", label: "Язык обучения", render: (v) => v || "—" },
  { key: "ageGroups", label: "Возрастные группы", render: (v) => v || "—" },
  { key: "hours", label: "Часы работы", render: (v) => v || "—" },
];

export default function ComparePage() {
  const [compareInsts, setCompareInsts] = useState(null);

  const load = () => {
    const ids = getCompare();
    const all = [...staticInstitutions, ...getLocalInstitutions()];
    setCompareInsts(all.filter((i) => ids.includes(i.id)));
  };

  useEffect(() => { load(); }, []);

  const handleRemove = (id) => {
    removeFromCompare(id);
    setCompareInsts((prev) => prev.filter((i) => i.id !== id));
  };

  const handleClear = () => {
    clearCompare();
    setCompareInsts([]);
  };

  const isLoading = compareInsts === null;

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#FCFBF8]">
      <div className="container mx-auto px-4 max-w-6xl">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center">
                <GitCompare size={20} className="text-blue-600" />
              </div>
              <h1 className="text-3xl font-extrabold text-[#1C2833]">Сравнение</h1>
            </div>
            <p className="text-gray-500">
              {isLoading ? "Загрузка..." : `${compareInsts.length} из 3 заведений`}
            </p>
          </div>
          {compareInsts?.length > 0 && (
            <button onClick={handleClear} className="flex items-center gap-2 px-5 py-2.5 bg-white border border-red-200 text-red-500 font-medium rounded-xl hover:bg-red-50 transition-colors shadow-sm">
              <Trash2 size={16} /> Очистить всё
            </button>
          )}
        </div>

        {/* Empty */}
        {!isLoading && compareInsts.length === 0 && (
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="text-center py-24">
            <div className="w-28 h-28 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <GitCompare size={52} className="text-blue-200" />
            </div>
            <h2 className="text-2xl font-bold mb-3">Нет заведений для сравнения</h2>
            <p className="text-gray-500 mb-8 max-w-sm mx-auto">
              Нажмите иконку <GitCompare size={16} className="inline" /> на карточке заведения, чтобы добавить его сюда (максимум 3).
            </p>
            <Link href="/catalog" className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E67E22] text-white font-bold rounded-xl hover:bg-[#D35400] transition-colors shadow-lg shadow-orange-200">
              Перейти в каталог <ArrowRight size={18} />
            </Link>
          </motion.div>
        )}

        {/* Table */}
        {!isLoading && compareInsts.length > 0 && (
          <div className="overflow-x-auto rounded-3xl border border-gray-200 shadow-sm">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#1C2833] text-white">
                  <th className="text-left p-5 w-36 font-semibold text-gray-300">Параметр</th>
                  <AnimatePresence>
                    {compareInsts.map((inst) => (
                      <motion.th
                        key={inst.id}
                        layout
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="p-4 text-left min-w-[200px]"
                      >
                        <div className="relative">
                          <button
                            onClick={() => handleRemove(inst.id)}
                            className="absolute -top-1 -right-1 w-6 h-6 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center transition-colors"
                            title="Убрать из сравнения"
                          >
                            <X size={12} />
                          </button>
                          <div className="h-24 rounded-xl overflow-hidden mb-3">
                            <img src={inst.gallery?.[0] || "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b"} alt={inst.name} className="w-full h-full object-cover" />
                          </div>
                          <p className="font-bold leading-snug pr-6">{inst.name}</p>
                        </div>
                      </motion.th>
                    ))}
                  </AnimatePresence>
                </tr>
              </thead>
              <tbody>
                {/* Rating row */}
                <tr className="border-b border-gray-100 bg-white">
                  <td className="p-5 font-semibold text-gray-600">Рейтинг</td>
                  <AnimatePresence>
                    {compareInsts.map((inst) => {
                      const avg = inst.reviews?.reduce((a, b) => a + b.rating, 0) / (inst.reviews?.length || 1) || 0;
                      return (
                        <motion.td key={inst.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-5">
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-lg">{avg.toFixed(1)}</span>
                            <div className="flex gap-0.5">
                              {[...Array(5)].map((_, s) => (
                                <Star key={s} size={14} className={s < Math.round(avg) ? "fill-yellow-400 text-yellow-400" : "text-gray-200"} />
                              ))}
                            </div>
                            <span className="text-gray-400 text-xs">({inst.reviews?.length || 0})</span>
                          </div>
                        </motion.td>
                      );
                    })}
                  </AnimatePresence>
                </tr>
                {/* Dynamic rows */}
                {ROWS.map((row, ri) => (
                  <tr key={row.key} className={`border-b border-gray-100 ${ri % 2 === 0 ? "bg-gray-50/60" : "bg-white"}`}>
                    <td className="p-5 font-semibold text-gray-600">{row.label}</td>
                    <AnimatePresence>
                      {compareInsts.map((inst) => (
                        <motion.td key={inst.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-5 text-gray-700">
                          {row.render(inst[row.key])}
                        </motion.td>
                      ))}
                    </AnimatePresence>
                  </tr>
                ))}
                {/* Features row */}
                <tr className="bg-white">
                  <td className="p-5 font-semibold text-gray-600">Особенности</td>
                  <AnimatePresence>
                    {compareInsts.map((inst) => (
                      <motion.td key={inst.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="p-5">
                        <div className="flex flex-wrap gap-1.5">
                          {(inst.features || []).map((f, i) => (
                            <span key={i} className="px-2.5 py-1 bg-orange-50 text-[#E67E22] rounded-lg text-xs font-medium">{f}</span>
                          ))}
                        </div>
                      </motion.td>
                    ))}
                  </AnimatePresence>
                </tr>
                {/* Link row */}
                <tr className="bg-gray-50/60">
                  <td className="p-5 font-semibold text-gray-600"></td>
                  {compareInsts.map((inst) => (
                    <td key={inst.id} className="p-5">
                      <Link href={`/institution/${inst.id}`} className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1C2833] text-white text-sm font-bold rounded-xl hover:bg-gray-800 transition-colors">
                        Подробнее <ArrowRight size={14} />
                      </Link>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
