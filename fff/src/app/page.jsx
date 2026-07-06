"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, MapPin, Star, ShieldCheck, Heart, Sparkles, Navigation } from "lucide-react";
import AnimatedCounter from "@/components/AnimatedCounter";
import InstitutionCard from "@/components/InstitutionCard";
import { institutions } from "@/data/institutions";
import { useState } from "react";

export default function Home() {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 1000], [0, 200]);
  const y2 = useTransform(scrollY, [0, 1000], [0, -100]);
  
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  
  const topInstitutions = institutions
    .sort((a, b) => {
      const ratingA = a.reviews?.reduce((acc, curr) => acc + curr.rating, 0) / (a.reviews?.length || 1);
      const ratingB = b.reviews?.reduce((acc, curr) => acc + curr.rating, 0) / (b.reviews?.length || 1);
      return ratingB - ratingA;
    })
    .slice(0, 4);

  const districts = [
    { name: "Мирзо-Улугбекский", count: institutions.filter(i => i.district === "Мирзо-Улугбекский").length, color: "bg-blue-50 text-blue-600" },
    { name: "Юнусабадский", count: institutions.filter(i => i.district === "Юнусабадский").length, color: "bg-green-50 text-green-600" },
    { name: "Мирабадский", count: institutions.filter(i => i.district === "Мирабадский").length, color: "bg-orange-50 text-orange-600" },
    { name: "Шайхантахурский", count: institutions.filter(i => i.district === "Шайхантахурский").length, color: "bg-purple-50 text-purple-600" },
  ];

  return (
    <div className="pt-24 pb-12">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-[#FCFBF8]">
        {/* Animated Background Elements */}
        <motion.div style={{ y: y1 }} className="absolute top-20 left-10 w-64 h-64 bg-orange-200/40 rounded-full blur-3xl" />
        <motion.div style={{ y: y2 }} className="absolute bottom-20 right-10 w-96 h-96 bg-teal-200/30 rounded-full blur-3xl" />
        
        <div className="container mx-auto px-4 z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-orange-100 text-[#E67E22] font-medium text-sm mb-6">
              <Sparkles size={16} /> Лучшие заведения Ташкента
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-balance text-[#1C2833]">
              Будущее вашего ребенка <br className="hidden md:block" />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#E67E22] to-[#F1C40F]">начинается здесь</span>
            </h1>
            <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto text-balance">
              Найдите идеальный частный детский сад или школу. Читайте отзывы, сравнивайте цены и выбирайте лучшее для вашего малыша.
            </p>
          </motion.div>

          {/* Search Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="max-w-4xl mx-auto bg-white p-4 md:p-6 rounded-[2rem] shadow-xl border border-gray-100 relative"
          >
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
                <input 
                  type="text" 
                  placeholder="Название или район..." 
                  className="w-full pl-12 pr-4 py-4 rounded-xl bg-gray-50 border-none focus:ring-2 focus:ring-[#E67E22] outline-none text-lg transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => setActiveTab("school")}
                  className={`flex-1 md:w-32 py-4 rounded-xl font-medium transition-all ${activeTab === "school" ? "bg-[#1C2833] text-white shadow-md" : "bg-gray-50 text-gray-600 hover:bg-gray-100"}`}
                >
                  Школы
                </button>
                <button 
                  onClick={() => setActiveTab("kindergarten")}
                  className={`flex-1 md:w-32 py-4 rounded-xl font-medium transition-all ${activeTab === "kindergarten" ? "bg-[#1C2833] text-white shadow-md" : "bg-gray-50 text-gray-600 hover:bg-gray-100"}`}
                >
                  Сады
                </button>
              </div>
              <Link 
                href={`/catalog?q=${searchQuery}&type=${activeTab === 'all' ? '' : activeTab}`}
                className="w-full md:w-auto px-8 py-4 bg-[#E67E22] hover:bg-[#D35400] text-white font-bold rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-orange-500/30"
              >
                Найти
                <Navigation size={18} />
              </Link>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap justify-center gap-8 md:gap-16 mt-16"
          >
            <div className="text-center">
              <p className="text-4xl font-black text-[#1C2833]">
                <AnimatedCounter value={15} prefix=">" />
              </p>
              <p className="text-gray-500 font-medium">Заведений</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-black text-[#1C2833]">
                <AnimatedCounter value={11} />
              </p>
              <p className="text-gray-500 font-medium">Районов</p>
            </div>
            <div className="text-center">
              <p className="text-4xl font-black text-[#1C2833]">
                <AnimatedCounter value={500} prefix="+" />
              </p>
              <p className="text-gray-500 font-medium">Отзывов</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Popular Districts */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Популярные районы</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Выберите район, чтобы найти лучшие образовательные учреждения рядом с домом.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {districts.map((district, i) => (
              <motion.div
                key={district.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <Link href={`/catalog?district=${district.name}`} className="block group">
                  <div className="p-6 rounded-2xl border border-gray-100 hover:border-orange-200 hover:shadow-lg transition-all duration-300 text-center bg-gray-50 group-hover:bg-white group-hover:-translate-y-1">
                    <div className={`w-12 h-12 mx-auto rounded-full ${district.color} flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                      <MapPin size={24} />
                    </div>
                    <h3 className="font-bold text-lg mb-1">{district.name}</h3>
                    <p className="text-sm text-gray-500">{district.count} заведений</p>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Top Rated */}
      <section className="py-20 bg-[#FCFBF8]">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Топ по рейтингу</h2>
              <p className="text-gray-500 max-w-xl">Заведения с самыми высокими оценками от родителей.</p>
            </div>
            <Link href="/catalog" className="hidden md:inline-flex text-[#E67E22] font-medium hover:underline items-center gap-1">
              Смотреть все <Navigation size={16} className="rotate-90" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {topInstitutions.map((institution, i) => (
              <InstitutionCard key={institution.id} institution={institution} index={i} />
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Link href="/catalog" className="inline-flex px-6 py-3 bg-white border border-gray-200 rounded-full font-medium hover:bg-gray-50 transition-colors">
              Смотреть все заведения
            </Link>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-24 bg-white border-t border-gray-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Почему нам доверяют</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Мы создали самый удобный инструмент для выбора школы или сада.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { icon: Search, title: "Удобный поиск", desc: "Фильтры по районам, ценам, языкам обучения и возрасту.", color: "text-blue-500", bg: "bg-blue-50" },
              { icon: Star, title: "Честные отзывы", desc: "Реальные мнения родителей, которые помогают сделать выбор.", color: "text-orange-500", bg: "bg-orange-50" },
              { icon: ShieldCheck, title: "Проверенные данные", desc: "Мы регулярно обновляем информацию о каждом заведении.", color: "text-green-500", bg: "bg-green-50" }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.2 }}
                className="text-center"
              >
                <div className={`w-20 h-20 mx-auto rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-6 rotate-3 hover:rotate-0 transition-transform duration-300`}>
                  <feature.icon size={36} />
                </div>
                <h3 className="font-bold text-xl mb-3">{feature.title}</h3>
                <p className="text-gray-500">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
