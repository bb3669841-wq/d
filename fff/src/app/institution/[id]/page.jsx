"use client";

import { useState, useEffect, useMemo } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  MapPin, Phone, Globe, Camera, Clock, Users,
  GraduationCap, CheckCircle2, ChevronLeft, ArrowLeft,
  GitCompare, Share2, Heart,
} from "lucide-react";
import { institutions as staticInstitutions } from "@/data/institutions";
import {
  getLocalInstitutions, getLocalReviews, addLocalReview,
  addToCompare, getCompare, toggleFavorite, getFavorites,
} from "@/lib/localStore";
import Gallery from "@/components/Gallery";
import StarRating from "@/components/StarRating";
import ReviewList from "@/components/ReviewList";
import ReviewForm from "@/components/ReviewForm";
import InstitutionCard from "@/components/InstitutionCard";
import { useToast, ToastContainer } from "@/components/Toast";

export default function InstitutionDetail() {
  const params = useParams();
  const router = useRouter();
  const id = params.id;
  const { toasts, toast, remove } = useToast();

  const [institution, setInstitution] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [similarInstitutions, setSimilarInstitutions] = useState([]);
  const [isSubmittingReview, setIsSubmittingReview] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const [isInCompare, setIsInCompare] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      let inst = staticInstitutions.find((i) => i.id === id);
      if (!inst) inst = getLocalInstitutions().find((i) => i.id === id);

      if (inst) {
        const localReviews = getLocalReviews(id);
        const allReviews = [...localReviews, ...(inst.reviews || [])];
        setInstitution(inst);
        setReviews(allReviews);

        const all = [...staticInstitutions, ...getLocalInstitutions()];
        setSimilarInstitutions(all.filter((i) => i.id !== id && i.district === inst.district).slice(0, 3));
        setIsFavorite(getFavorites().includes(id));
        setIsInCompare(getCompare().includes(id));
      }
      setLoading(false);
    }, 700);
    return () => clearTimeout(timer);
  }, [id]);

  const handleReviewSubmit = async (review) => {
    setIsSubmittingReview(true);
    const saved = addLocalReview(id, review);
    if (saved) setReviews((prev) => [saved, ...prev]);
    setIsSubmittingReview(false);
  };

  const handleFavorite = () => {
    const next = toggleFavorite(id);
    const nowFav = next.includes(id);
    setIsFavorite(nowFav);
    toast[nowFav ? "success" : "info"](nowFav ? "Добавлено в избранное" : "Удалено из избранного");
  };

  const handleCompare = () => {
    const result = addToCompare(id);
    if (result.limitReached) {
      toast.error("Можно сравнивать не более 3 заведений");
    } else if (result.alreadyAdded) {
      toast.info("Уже добавлено в сравнение");
    } else {
      setIsInCompare(true);
      toast.success("Добавлено в сравнение");
    }
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Ссылка скопирована в буфер обмена!");
    } catch {
      toast.error("Не удалось скопировать ссылку");
    }
  };

  const handleCompareToast = (type, msg) => toast[type]?.(msg);

  // Live average rating from current reviews array
  const avgRating = useMemo(() => {
    if (!reviews.length) return 0;
    return reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length;
  }, [reviews]);

  if (loading) {
    return (
      <div className="pt-32 pb-20 container mx-auto px-4 max-w-5xl">
        <div className="h-10 w-32 bg-gray-200 rounded animate-pulse mb-8" />
        <div className="h-[400px] w-full bg-gray-200 rounded-3xl animate-pulse mb-10" />
        <div className="h-12 w-3/4 bg-gray-200 rounded animate-pulse mb-4" />
        <div className="h-6 w-1/2 bg-gray-200 rounded animate-pulse" />
      </div>
    );
  }

  if (!institution) {
    return (
      <div className="pt-40 pb-20 text-center min-h-[60vh] flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4">Заведение не найдено</h1>
        <button onClick={() => router.push("/catalog")} className="text-[#E67E22] hover:underline flex items-center gap-2">
          <ArrowLeft size={16} /> Вернуться в каталог
        </button>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-[#FCFBF8]">
      <ToastContainer toasts={toasts} remove={remove} />

      <div className="container mx-auto px-4 max-w-5xl">

        {/* Back */}
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-gray-500 hover:text-black mb-6 transition-colors group"
        >
          <div className="w-8 h-8 rounded-full bg-white border border-gray-200 flex items-center justify-center group-hover:bg-gray-50">
            <ChevronLeft size={18} />
          </div>
          <span className="font-medium text-sm">Назад</span>
        </button>

        {/* Header */}
        <div className="mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <span className="px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-semibold text-[#E67E22]">
              {institution.type === "school" ? "Школа" : "Детский сад"}
            </span>
            <div className="flex items-center gap-1.5 px-3 py-1 bg-white border border-gray-200 rounded-full text-xs font-medium text-gray-600">
              <MapPin size={14} /> {institution.district} р-н
            </div>

            {/* Action buttons */}
            <div className="ml-auto flex gap-2">
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleFavorite}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-medium transition-all ${isFavorite ? "bg-orange-50 border-orange-200 text-[#E67E22]" : "bg-white border-gray-200 text-gray-600 hover:border-orange-200 hover:text-[#E67E22]"}`}
                title="В избранное"
              >
                <Heart size={16} className={isFavorite ? "fill-[#E67E22]" : ""} />
                <span className="hidden sm:inline">{isFavorite ? "В избранном" : "Избранное"}</span>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleCompare}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-sm font-medium transition-all ${isInCompare ? "bg-gray-900 border-gray-900 text-white" : "bg-white border-gray-200 text-gray-600 hover:border-gray-400"}`}
                title="Сравнить"
              >
                <GitCompare size={16} />
                <span className="hidden sm:inline">{isInCompare ? "В сравнении" : "Сравнить"}</span>
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleShare}
                className="flex items-center gap-1.5 px-3 py-2 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:border-gray-400 transition-all"
                title="Поделиться"
              >
                <Share2 size={16} />
                <span className="hidden sm:inline">Поделиться</span>
              </motion.button>
            </div>
          </div>

          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 text-[#1C2833]">
            {institution.name}
          </h1>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 text-gray-600">
            <div className="flex items-center gap-2">
              <StarRating rating={avgRating} size={20} showEmpty={false} animated={true} />
              <span className="font-bold text-black text-lg">{avgRating.toFixed(1)}</span>
              <span className="text-sm">({reviews.length} отзывов)</span>
            </div>
            <div className="hidden sm:block w-1.5 h-1.5 rounded-full bg-gray-300" />
            <div className="font-medium">
              от <span className="text-[#E67E22] font-bold text-lg">{new Intl.NumberFormat("ru-RU").format(institution.priceRange)}</span> UZS / мес
            </div>
          </div>
        </div>

        {/* Gallery */}
        <div className="mb-12">
          <Gallery images={institution.gallery} />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 mb-16">
          <div className="lg:col-span-2 space-y-10">
            <section>
              <h2 className="text-2xl font-bold mb-4">О заведении</h2>
              <p className="text-gray-600 leading-relaxed">{institution.description}</p>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-6">Особенности</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {institution.features?.map((feature, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="flex items-center gap-3 bg-white p-4 rounded-2xl border border-gray-100 shadow-sm"
                  >
                    <CheckCircle2 size={20} className="text-[#16A085] shrink-0" />
                    <span className="font-medium">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold mb-6">Отзывы родителей</h2>
              <div className="mb-8">
                <ReviewForm onSubmit={handleReviewSubmit} isSubmitting={isSubmittingReview} />
              </div>
              <ReviewList reviews={reviews} />
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-[1.5rem] border border-gray-100 shadow-sm sticky top-28">
              <h3 className="font-bold text-xl mb-6">Краткая информация</h3>
              <ul className="space-y-5 mb-8">
                <li className="flex gap-3 text-gray-600"><MapPin size={20} className="text-[#E67E22] shrink-0" /><span className="text-sm">{institution.address}</span></li>
                <li className="flex items-center gap-3 text-gray-600"><Clock size={20} className="text-[#E67E22] shrink-0" /><span className="text-sm">{institution.hours}</span></li>
                <li className="flex items-center gap-3 text-gray-600"><Users size={20} className="text-[#E67E22] shrink-0" /><span className="text-sm">{institution.ageGroups}</span></li>
                <li className="flex items-center gap-3 text-gray-600"><GraduationCap size={20} className="text-[#E67E22] shrink-0" /><span className="text-sm">{institution.language}</span></li>
              </ul>
              <div className="space-y-3">
                <a href={`tel:${institution.phone?.replace(/[^0-9+]/g, "")}`} className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#E67E22] text-white font-bold rounded-xl hover:bg-[#D35400] transition-colors shadow-lg shadow-orange-500/20">
                  <Phone size={18} /> {institution.phone}
                </a>
                {institution.website && (
                  <a href={institution.website} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3.5 bg-gray-100 text-gray-800 font-bold rounded-xl hover:bg-gray-200 transition-colors">
                    <Globe size={18} /> Перейти на сайт
                  </a>
                )}
                {institution.socials?.instagram && (
                  <a href={`https://instagram.com/${institution.socials.instagram.replace("@", "")}`} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3.5 bg-pink-50 text-pink-600 font-bold rounded-xl hover:bg-pink-100 transition-colors">
                    <Camera size={18} /> {institution.socials.instagram}
                  </a>
                )}
              </div>
            </div>

            {/* Mini map */}
            <div className="bg-white p-2 rounded-[1.5rem] border border-gray-100 shadow-sm h-64 overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                frameBorder="0"
                scrolling="no"
                src={`https://www.openstreetmap.org/export/embed.html?bbox=${institution.coordinates?.lng - 0.01},${institution.coordinates?.lat - 0.01},${institution.coordinates?.lng + 0.01},${institution.coordinates?.lat + 0.01}&layer=mapnik&marker=${institution.coordinates?.lat},${institution.coordinates?.lng}`}
                className="rounded-xl filter contrast-125 saturate-50"
              />
            </div>
          </div>
        </div>

        {/* Similar */}
        {similarInstitutions.length > 0 && (
          <section className="pt-10 border-t border-gray-200">
            <h2 className="text-2xl font-bold mb-8">Похожие в районе {institution.district}</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarInstitutions.map((inst, i) => (
                <InstitutionCard key={inst.id} institution={inst} index={i} onCompareToast={handleCompareToast} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
