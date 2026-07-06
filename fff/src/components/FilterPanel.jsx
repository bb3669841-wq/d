"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Filter, X, ChevronDown, ChevronUp, RotateCcw } from "lucide-react";
import { useState } from "react";

export default function FilterPanel({
  filters,
  setFilters,
  isOpen,
  setIsOpen,
  districtCounts = {},
  onReset,
  className = "",
}) {
  const [expandedSections, setExpandedSections] = useState({
    district: true,
    type: true,
  });

  const toggleSection = (section) =>
    setExpandedSections((prev) => ({ ...prev, [section]: !prev[section] }));

  const handleCheckbox = (category, value) => {
    setFilters((prev) => {
      const current = prev[category];
      return {
        ...prev,
        [category]: current.includes(value)
          ? current.filter((item) => item !== value)
          : [...current, value],
      };
    });
  };

  const activeCount =
    filters.types.length + filters.districts.length + (filters.query ? 1 : 0);

  const districts = [
    "Мирзо-Улугбекский",
    "Юнусабадский",
    "Мирабадский",
    "Чиланзарский",
    "Шайхантахурский",
    "Яккасарайский",
    "Яшнабадский",
    "Алмазарский",
    "Учтепинский",
    "Сергелийский",
  ];

  const content = (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-gray-100 p-5">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-lg flex items-center gap-2">
          <Filter size={18} className="text-[#E67E22]" /> Фильтры
          {activeCount > 0 && (
            <span className="w-5 h-5 bg-[#E67E22] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {activeCount}
            </span>
          )}
        </h3>
        <div className="flex gap-2 items-center">
          {activeCount > 0 && (
            <button
              onClick={onReset}
              className="text-xs text-gray-500 hover:text-[#E67E22] transition-colors flex items-center gap-1"
            >
              <RotateCcw size={12} /> Сбросить
            </button>
          )}
          <button
            className="md:hidden p-1 text-gray-400 hover:text-black"
            onClick={() => setIsOpen(false)}
          >
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto pr-1 space-y-6">
        {/* Type */}
        <div>
          <button
            onClick={() => toggleSection("type")}
            className="flex justify-between items-center w-full mb-3 font-semibold text-sm"
          >
            Тип заведения
            {expandedSections.type ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          <AnimatePresence>
            {expandedSections.type && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="space-y-2 overflow-hidden"
              >
                {[
                  { value: "school", label: "Частная школа" },
                  { value: "kindergarten", label: "Детский сад" },
                ].map(({ value, label }) => (
                  <label key={value} className="flex items-center gap-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={filters.types.includes(value)}
                      onChange={() => handleCheckbox("types", value)}
                      className="w-4 h-4 text-[#E67E22] rounded border-gray-300 focus:ring-[#E67E22]"
                    />
                    <span className="text-sm text-gray-700 group-hover:text-black transition-colors">
                      {label}
                    </span>
                  </label>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="h-px bg-gray-100" />

        {/* District */}
        <div>
          <button
            onClick={() => toggleSection("district")}
            className="flex justify-between items-center w-full mb-3 font-semibold text-sm"
          >
            Район
            {expandedSections.district ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
          </button>
          <AnimatePresence>
            {expandedSections.district && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="space-y-2 overflow-hidden max-h-56 overflow-y-auto pr-1"
              >
                {districts.map((district) => (
                  <label key={district} className="flex items-center justify-between gap-2 cursor-pointer group">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={filters.districts.includes(district)}
                        onChange={() => handleCheckbox("districts", district)}
                        className="w-4 h-4 text-[#E67E22] rounded border-gray-300 focus:ring-[#E67E22]"
                      />
                      <span className="text-sm text-gray-700 group-hover:text-black transition-colors">
                        {district}
                      </span>
                    </div>
                    {districtCounts[district] !== undefined && (
                      <span className="text-xs text-gray-400 font-medium shrink-0">
                        {districtCounts[district]}
                      </span>
                    )}
                  </label>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 md:hidden"
            onClick={() => setIsOpen(false)}
          />
        )}
      </AnimatePresence>

      <div
        className={`${className} ${
          isOpen
            ? "fixed inset-y-0 left-0 z-50 w-4/5 max-w-sm pt-20 pb-4 px-4 shadow-2xl bg-[#FCFBF8] md:relative md:p-0 md:bg-transparent md:w-full md:shadow-none md:z-10"
            : ""
        }`}
      >
        {content}
      </div>
    </>
  );
}
