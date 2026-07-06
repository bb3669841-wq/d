"use client";

import { useState } from "react";
import { Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ReviewForm({ onSubmit, isSubmitting }) {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [name, setName] = useState("");
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (rating === 0) {
      setError("Пожалуйста, поставьте оценку");
      return;
    }
    if (name.trim().length < 2) {
      setError("Пожалуйста, введите ваше имя");
      return;
    }
    if (text.trim().length < 10) {
      setError("Отзыв слишком короткий");
      return;
    }

    setError("");
    const review = { author: name, rating, text };
    
    // Simulate submission delay for better UX
    await new Promise(r => setTimeout(r, 600));
    
    onSubmit(review);
    setSuccess(true);
    setRating(0);
    setName("");
    setText("");
    
    setTimeout(() => {
      setSuccess(false);
    }, 3000);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-[1.5rem] border border-gray-100 shadow-sm relative overflow-hidden">
      <AnimatePresence>
        {success && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-0 z-10 bg-[#E8F6F3] flex flex-col items-center justify-center text-center p-6"
          >
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-4 text-[#16A085] shadow-sm">
              <Star size={32} className="fill-current" />
            </div>
            <h4 className="text-xl font-bold text-[#16A085] mb-2">Спасибо за ваш отзыв!</h4>
            <p className="text-[#16A085]/80">Он успешно сохранен и добавлен к рейтингу заведения.</p>
          </motion.div>
        )}
      </AnimatePresence>

      <h3 className="font-bold text-xl mb-6">Оставить отзыв</h3>
      
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ваша оценка</label>
          <div className="flex gap-1" onMouseLeave={() => setHoverRating(0)}>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                className="focus:outline-none transition-transform hover:scale-110"
              >
                <Star 
                  size={32} 
                  className={(hoverRating || rating) >= star ? "fill-[#F1C40F] text-[#F1C40F]" : "text-gray-300"} 
                />
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Ваше имя</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Как к вам обращаться?"
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E67E22] focus:border-transparent outline-none transition-all"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Текст отзыва</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Поделитесь впечатлениями о заведении..."
            rows={4}
            className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[#E67E22] focus:border-transparent outline-none transition-all resize-none"
          />
        </div>

        {error && <p className="text-red-500 text-sm font-medium">{error}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-4 bg-[#1C2833] text-white font-bold rounded-xl hover:bg-gray-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Отправка..." : "Отправить отзыв"}
        </button>
      </form>
    </div>
  );
}
