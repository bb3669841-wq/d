"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Menu, X, BookOpen, Heart, GitCompare } from "lucide-react";
import { getFavorites, getCompare } from "@/lib/localStore";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [favCount, setFavCount] = useState(0);
  const [compareCount, setCompareCount] = useState(0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const update = () => {
      setFavCount(getFavorites().length);
      setCompareCount(getCompare().length);
    };
    update();
    // Refresh on storage change (e.g. from another tab or component)
    window.addEventListener("storage", update);
    // Poll for local changes within same tab
    const interval = setInterval(update, 1500);
    return () => {
      window.removeEventListener("storage", update);
      clearInterval(interval);
    };
  }, []);

  const NavBadge = ({ count }) =>
    count > 0 ? (
      <span className="absolute -top-1.5 -right-1.5 w-4 h-4 bg-[#E67E22] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
        {count}
      </span>
    ) : null;

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? "glass shadow-sm py-3" : "bg-transparent py-5"
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="bg-[#E67E22] text-white p-2 rounded-xl group-hover:rotate-12 transition-transform duration-300">
            <BookOpen size={24} />
          </div>
          <span className="font-bold text-xl md:text-2xl text-foreground tracking-tight">
            Tashkent<span className="text-[#E67E22]">Kids</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6">
          <Link href="/catalog?type=school" className="font-medium text-foreground hover:text-[#E67E22] transition-colors">
            Школы
          </Link>
          <Link href="/catalog?type=kindergarten" className="font-medium text-foreground hover:text-[#E67E22] transition-colors">
            Детские сады
          </Link>
          <Link href="/catalog" className="font-medium text-foreground hover:text-[#E67E22] transition-colors">
            Каталог
          </Link>

          <div className="h-6 w-px bg-gray-200 mx-1" />

          {/* Favorites icon */}
          <Link href="/favorites" className="relative p-2 hover:bg-gray-100 rounded-xl transition-colors" title="Избранное">
            <Heart size={22} className={favCount > 0 ? "fill-[#E67E22] text-[#E67E22]" : "text-gray-500"} />
            <NavBadge count={favCount} />
          </Link>

          {/* Compare icon */}
          <Link href="/compare" className="relative p-2 hover:bg-gray-100 rounded-xl transition-colors" title="Сравнение">
            <GitCompare size={22} className={compareCount > 0 ? "text-[#1C2833]" : "text-gray-500"} />
            <NavBadge count={compareCount} />
          </Link>

          <Link
            href="/add"
            className="px-5 py-2.5 bg-[#E67E22] text-white font-medium rounded-full hover:bg-[#D35400] transition-all hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
          >
            Добавить заведение
          </Link>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-white z-50 flex flex-col p-6"
          >
            <div className="flex justify-between items-center mb-10">
              <span className="font-bold text-2xl">Меню</span>
              <button onClick={() => setMobileMenuOpen(false)} className="p-2 bg-gray-100 rounded-full">
                <X size={24} />
              </button>
            </div>

            <nav className="flex flex-col gap-6 text-xl font-medium">
              <Link href="/catalog?type=school" onClick={() => setMobileMenuOpen(false)} className="border-b pb-4 border-gray-100">
                Школы
              </Link>
              <Link href="/catalog?type=kindergarten" onClick={() => setMobileMenuOpen(false)} className="border-b pb-4 border-gray-100">
                Детские сады
              </Link>
              <Link href="/catalog" onClick={() => setMobileMenuOpen(false)} className="border-b pb-4 border-gray-100">
                Каталог
              </Link>
              <Link href="/favorites" onClick={() => setMobileMenuOpen(false)} className="border-b pb-4 border-gray-100 flex items-center gap-2">
                <Heart size={20} className="text-[#E67E22]" /> Избранное
                {favCount > 0 && <span className="ml-auto text-sm font-bold text-[#E67E22]">{favCount}</span>}
              </Link>
              <Link href="/compare" onClick={() => setMobileMenuOpen(false)} className="border-b pb-4 border-gray-100 flex items-center gap-2">
                <GitCompare size={20} /> Сравнение
                {compareCount > 0 && <span className="ml-auto text-sm font-bold">{compareCount}</span>}
              </Link>
              <Link href="/add" onClick={() => setMobileMenuOpen(false)} className="text-[#E67E22] mt-4">
                + Добавить заведение
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
