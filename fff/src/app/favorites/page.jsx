"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, Trash2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { getFavorites, clearFavorites, toggleFavorite } from "@/lib/localStore";
import { institutions as staticInstitutions } from "@/data/institutions";
import { getLocalInstitutions } from "@/lib/localStore";
import InstitutionCard from "@/components/InstitutionCard";
import { useToast, ToastContainer } from "@/components/Toast";

export default function FavoritesPage() {
  const [favoriteInsts, setFavoriteInsts] = useState(null); // null = loading
  const { toasts, toast, remove } = useToast();

  const loadFavorites = () => {
    const ids = getFavorites();
    const all = [...staticInstitutions, ...getLocalInstitutions()];
    setFavoriteInsts(all.filter((inst) => ids.includes(inst.id)));
  };

  useEffect(() => {
    loadFavorites();
  }, []);

  const handleClearAll = () => {
    clearFavorites();
    setFavoriteInsts([]);
    toast.success("Избранное очищено");
  };

  const handleCompareToast = (type, msg) => toast[type]?.(msg);

  const isLoading = favoriteInsts === null;

  return (
    <div className="pt-24 pb-20 min-h-screen bg-[#FCFBF8]">
      <ToastContainer toasts={toasts} remove={remove} />

      <div className="container mx-auto px-4 max-w-6xl">

        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-orange-100 rounded-xl flex items-center justify-center">
                <Heart size={20} className="fill-[#E67E22] text-[#E67E22]" />
              </div>
              <h1 className="text-3xl font-extrabold text-[#1C2833]">Избранное</h1>
            </div>
            <p className="text-gray-500">
              {isLoading ? "Загрузка..." : `${favoriteInsts.length} ${getFavWord(favoriteInsts.length)} сохранено`}
            </p>
          </div>
          {favoriteInsts?.length > 0 && (
            <button
              onClick={handleClearAll}
              className="flex items-center gap-2 px-5 py-2.5 bg-white border border-red-200 text-red-500 font-medium rounded-xl hover:bg-red-50 transition-colors shadow-sm"
            >
              <Trash2 size={16} /> Очистить всё
            </button>
          )}
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-80 bg-gray-200 rounded-3xl animate-pulse" />
            ))}
          </div>
        )}

        {/* Empty state */}
        {!isLoading && favoriteInsts.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-24"
          >
            <div className="w-28 h-28 bg-orange-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart size={52} className="text-orange-200" />
            </div>
            <h2 className="text-2xl font-bold mb-3 text-[#1C2833]">Пока пусто</h2>
            <p className="text-gray-500 mb-8 max-w-sm mx-auto">
              Нажмите на иконку ❤️ на карточке заведения, чтобы добавить его в избранное.
            </p>
            <Link
              href="/catalog"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#E67E22] text-white font-bold rounded-xl hover:bg-[#D35400] transition-colors shadow-lg shadow-orange-200"
            >
              Перейти в каталог <ArrowRight size={18} />
            </Link>
          </motion.div>
        )}

        {/* Card grid */}
        {!isLoading && favoriteInsts.length > 0 && (
          <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence>
              {favoriteInsts.map((inst, i) => (
                <InstitutionCard
                  key={inst.id}
                  institution={inst}
                  index={i}
                  onCompareToast={handleCompareToast}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function getFavWord(n) {
  if (n === 1) return "заведение";
  if (n >= 2 && n <= 4) return "заведения";
  return "заведений";
}
