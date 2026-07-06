"use client";

import { motion } from "framer-motion";
import StarRating from "./StarRating";
import { CheckCircle2, MessageSquare } from "lucide-react";

export default function ReviewList({ reviews = [] }) {
  if (reviews.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-2xl border border-gray-100">
        <MessageSquare size={48} className="mx-auto text-gray-300 mb-4" />
        <h4 className="text-lg font-medium text-gray-900 mb-1">Пока нет отзывов</h4>
        <p className="text-gray-500 text-sm">Будьте первым, кто поделится своим мнением!</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {reviews.map((review, index) => (
        <motion.div
          key={review.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: index * 0.1 }}
          className={`p-6 rounded-2xl border ${review.source === 'local' ? 'bg-[#FCFBF8] border-orange-100' : 'bg-white border-gray-100'}`}
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-bold text-lg">{review.author}</h4>
                {review.verified && (
                  <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                    <CheckCircle2 size={12} /> Проверен
                  </span>
                )}
                {review.source === 'local' && (
                  <span className="flex items-center gap-1 text-[10px] uppercase tracking-wider font-bold text-[#E67E22] bg-orange-50 px-2 py-0.5 rounded-full">
                    Новый
                  </span>
                )}
              </div>
              <div className="text-xs text-gray-400">
                {new Date(review.date).toLocaleDateString("ru-RU", { year: 'numeric', month: 'long', day: 'numeric' })}
              </div>
            </div>
            <StarRating rating={review.rating} size={16} showEmpty={true} animated={false} />
          </div>
          <p className="text-gray-700 leading-relaxed">{review.text}</p>
        </motion.div>
      ))}
    </div>
  );
}
