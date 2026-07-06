"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, MapPin, Phone, Mail, CheckCircle, ArrowRight } from "lucide-react";
import { addLocalInstitution } from "@/lib/localStore";
import Link from "next/link";

export default function AddInstitution() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    name: "",
    type: "school",
    district: "Мирзо-Улугбекский",
    address: "",
    phone: "",
    email: "",
    description: ""
  });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Artificial delay to simulate network request and show loading state
    await new Promise(r => setTimeout(r, 1500));
    
    const newInst = {
      name: formData.name,
      type: formData.type,
      district: formData.district,
      address: formData.address,
      phone: formData.phone,
      coordinates: { lat: 41.311, lng: 69.240 }, // Default center roughly
      hours: "Пн-Пт: 08:00 - 18:00",
      ageGroups: formData.type === 'school' ? "Классы 1-11" : "2-7 лет",
      language: "Русский, Узбекский",
      priceRange: 2000000, // placeholder
      shortDescription: formData.description.substring(0, 100) + "...",
      description: formData.description,
      features: ["Новое заведение"],
      gallery: ["https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=800&q=80"],
    };
    
    addLocalInstitution(newInst);
    
    setIsSubmitting(false);
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="pt-32 pb-20 min-h-[80vh] flex items-center justify-center bg-[#FCFBF8]">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white p-10 md:p-16 rounded-[2rem] shadow-2xl border border-green-100 text-center max-w-lg mx-4"
        >
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 relative">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
            >
              <CheckCircle size={48} className="text-green-500" />
            </motion.div>
            <motion.div 
              className="absolute inset-0 border-4 border-green-500 rounded-full"
              initial={{ scale: 0.8, opacity: 1 }}
              animate={{ scale: 1.5, opacity: 0 }}
              transition={{ duration: 1, repeat: Infinity }}
            />
          </div>
          <h2 className="text-3xl font-bold mb-4">Заявка отправлена!</h2>
          <p className="text-gray-500 mb-8 leading-relaxed">
            Спасибо! Ваша заявка на добавление заведения &quot;{formData.name}&quot; успешно сохранена в локальной базе данных.
          </p>
          <div className="flex flex-col gap-3">
            <Link href="/catalog" className="w-full py-4 bg-[#1C2833] text-white font-bold rounded-xl hover:bg-gray-800 transition-colors">
              Перейти в каталог
            </Link>
            <button onClick={() => setIsSuccess(false)} className="w-full py-4 bg-gray-100 text-gray-700 font-bold rounded-xl hover:bg-gray-200 transition-colors">
              Добавить еще одно
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-20 bg-[#FCFBF8] min-h-screen">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-4 text-[#1C2833]">Добавить заведение</h1>
          <p className="text-gray-500">Заполните форму ниже, чтобы добавить вашу школу или детский сад в наш каталог.</p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white p-6 md:p-10 rounded-[2rem] shadow-xl border border-gray-100 relative overflow-hidden"
        >
          {isSubmitting && (
            <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
              <div className="w-12 h-12 border-4 border-[#E67E22] border-t-transparent rounded-full animate-spin mb-4" />
              <p className="font-medium text-[#E67E22]">Отправка данных...</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Название заведения</label>
                <div className="relative">
                  <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E67E22] outline-none transition-all" placeholder="Например: Smart Kids" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Тип заведения</label>
                <select name="type" value={formData.type} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E67E22] outline-none transition-all appearance-none cursor-pointer">
                  <option value="school">Частная школа</option>
                  <option value="kindergarten">Детский сад</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Район</label>
                <select name="district" value={formData.district} onChange={handleChange} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E67E22] outline-none transition-all appearance-none cursor-pointer">
                  <option value="Мирзо-Улугбекский">Мирзо-Улугбекский</option>
                  <option value="Юнусабадский">Юнусабадский</option>
                  <option value="Мирабадский">Мирабадский</option>
                  <option value="Чиланзарский">Чиланзарский</option>
                  <option value="Шайхантахурский">Шайхантахурский</option>
                  <option value="Яккасарайский">Яккасарайский</option>
                  <option value="Яшнабадский">Яшнабадский</option>
                  <option value="Алмазарский">Алмазарский</option>
                  <option value="Учтепинский">Учтепинский</option>
                  <option value="Сергелийский">Сергелийский</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Точный адрес</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input required type="text" name="address" value={formData.address} onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E67E22] outline-none transition-all" placeholder="Улица, дом" />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Телефон</label>
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E67E22] outline-none transition-all" placeholder="+998 90 000 00 00" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email (опционально)</label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                  <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E67E22] outline-none transition-all" placeholder="info@example.com" />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Описание заведения</label>
              <textarea required name="description" value={formData.description} onChange={handleChange} rows={5} className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E67E22] outline-none transition-all resize-none" placeholder="Расскажите о ваших преимуществах..." />
            </div>

            <button type="submit" className="w-full py-4 bg-[#E67E22] hover:bg-[#D35400] text-white font-bold rounded-xl transition-all shadow-lg shadow-orange-500/30 flex items-center justify-center gap-2">
              Оставить заявку <ArrowRight size={18} />
            </button>
            <p className="text-xs text-gray-400 text-center mt-4">
              Нажимая кнопку, вы соглашаетесь с условиями обработки данных. Заявка будет сохранена в localStorage вашего браузера.
            </p>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
