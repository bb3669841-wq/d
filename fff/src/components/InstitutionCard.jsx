"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Heart, GitCompare, Sparkles } from "lucide-react";
import StarRating from "./StarRating";
import { toggleFavorite, getFavorites, addToCompare, getCompare } from "@/lib/localStore";
import { useState, useEffect } from "react";

export default function InstitutionCard({ institution, index = 0, onCompareToast }) {
  const [isFavorite, setIsFavorite] = useState(false);
  const [isInCompare, setIsInCompare] = useState(false);

  useEffect(() => {
    setIsFavorite(getFavorites().includes(institution.id));
    setIsInCompare(getCompare().includes(institution.id));
  }, [institution.id]);

  const handleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const next = toggleFavorite(institution.id);
    setIsFavorite(next.includes(institution.id));
  };

  const handleCompare = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const result = addToCompare(institution.id);
    if (result.limitReached) {
      onCompareToast?.("error", "Можно сравнивать не более 3 заведений");
    } else if (result.alreadyAdded) {
      onCompareToast?.("info", "Уже добавлено в сравнение");
    } else {
      setIsInCompare(true);
      onCompareToast?.("success", `«${institution.name}» добавлено в сравнение`);
    }
  };

  const avgRating =
    institution.reviews?.reduce((acc, curr) => acc + curr.rating, 0) /
      (institution.reviews?.length || 1) || 0;

  // "New" badge — added within the last 7 days
  const isNew =
    institution.createdAt &&
    (Date.now() - new Date(institution.createdAt).getTime()) / 86400000 < 7;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.08, 0.4) }}
    >
      <Link href={`/institution/${institution.id}`} className="block h-full">
        <div className="bg-white rounded-[1.5rem] border border-gray-100 overflow-hidden card-hover h-full flex flex-col relative group shadow-sm">

          {/* Action buttons */}
          <div className="absolute top-4 right-4 z-10 flex flex-col gap-2">
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleFavorite}
              className="w-9 h-9 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center hover:bg-white shadow-md transition-all"
              title={isFavorite ? "Убрать из избранного" : "В избранное"}
            >
              <Heart
                size={18}
                className={isFavorite ? "fill-[#E67E22] text-[#E67E22]" : "text-gray-400"}
              />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.85 }}
              onClick={handleCompare}
              className={`w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all ${isInCompare ? "bg-[#1C2833] text-white" : "bg-white/90 backdrop-blur-md text-gray-400 hover:bg-white"}`}
              title="Добавить к сравнению"
            >
              <GitCompare size={16} />
            </motion.button>
          </div>

          {/* Image */}
          <div className="relative h-56 w-full overflow-hidden">
            <div className="absolute top-4 left-4 z-10 flex gap-2 flex-wrap">
              <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-full text-xs font-semibold text-[#E67E22] shadow-sm">
                {institution.type === "school" ? "Школа" : "Детский сад"}
              </span>
              {isNew && (
                <span className="px-3 py-1 bg-[#E67E22] text-white rounded-full text-xs font-bold flex items-center gap-1 shadow-sm">
                  <Sparkles size={12} /> Новое
                </span>
              )}
            </div>
            <img
              src={institution.gallery?.[0] || "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b"}
              alt={institution.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>

          {/* Info */}
          <div className="p-6 flex-1 flex flex-col">
            <h3 className="font-bold text-xl leading-tight line-clamp-2 pr-2 mb-2">
              {institution.name}
            </h3>

            <div className="flex items-center gap-1.5 text-gray-500 text-sm mb-4">
              <MapPin size={15} />
              <span>{institution.district} р-н</span>
            </div>

            <div className="flex flex-wrap gap-2 mb-4 mt-auto">
              {institution.features?.slice(0, 3).map((f, i) => (
                <span key={i} className="px-2.5 py-1 bg-gray-100 rounded-lg text-xs font-medium text-gray-600">
                  {f}
                </span>
              ))}
              {institution.features?.length > 3 && (
                <span className="px-2.5 py-1 bg-gray-50 rounded-lg text-xs font-medium text-gray-400">
                  +{institution.features.length - 3}
                </span>
              )}
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100 mt-2">
              <div className="flex items-center gap-2">
                <StarRating rating={avgRating} size={15} showEmpty={false} />
                <span className="font-bold text-sm">{avgRating.toFixed(1)}</span>
                <span className="text-gray-400 text-xs">({institution.reviews?.length || 0})</span>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-400 mb-0.5">от</p>
                <p className="font-bold text-[#E67E22]">
                  {new Intl.NumberFormat("ru-RU").format(institution.priceRange)}{" "}
                  <span className="text-xs font-normal text-gray-500">UZS</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
