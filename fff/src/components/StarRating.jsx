"use client";

import { motion } from "framer-motion";
import { Star, StarHalf } from "lucide-react";

export default function StarRating({ rating = 0, max = 5, size = 18, showEmpty = true, animated = false }) {
  const fullStars = Math.floor(rating);
  const hasHalfStar = rating % 1 >= 0.5;
  const emptyStars = max - fullStars - (hasHalfStar ? 1 : 0);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, scale: 0.5 },
    show: { opacity: 1, scale: 1, transition: { type: "spring", stiffness: 300 } }
  };

  const renderStars = () => (
    <>
      {[...Array(fullStars)].map((_, i) => (
        <motion.div key={`full-${i}`} variants={animated ? item : {}}>
          <Star size={size} className="fill-[#F1C40F] text-[#F1C40F]" />
        </motion.div>
      ))}
      {hasHalfStar && (
        <motion.div key="half" variants={animated ? item : {}}>
          <StarHalf size={size} className="fill-[#F1C40F] text-[#F1C40F]" />
        </motion.div>
      )}
      {showEmpty && [...Array(emptyStars)].map((_, i) => (
        <motion.div key={`empty-${i}`} variants={animated ? item : {}}>
          <Star size={size} className="text-gray-300" />
        </motion.div>
      ))}
    </>
  );

  if (animated) {
    return (
      <motion.div 
        className="flex items-center gap-0.5"
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: "-20px" }}
      >
        {renderStars()}
      </motion.div>
    );
  }

  return <div className="flex items-center gap-0.5">{renderStars()}</div>;
}
