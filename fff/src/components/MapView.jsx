"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, MapPin } from "lucide-react";
import Link from "next/link";
import StarRating from "./StarRating";
import { useState, useEffect } from "react";

export default function MapView({ institutions = [], selectedId, onSelect, className = "" }) {
  const [selectedInst, setSelectedInst] = useState(null);
  
  // Center of Tashkent roughly
  const centerLat = 41.311081;
  const centerLng = 69.240562;

  useEffect(() => {
    if (selectedId) {
      const inst = institutions.find(i => i.id === selectedId);
      if (inst) setSelectedInst(inst);
    }
  }, [selectedId, institutions]);

  // For a purely static frontend without an API key, we use a simple CSS map or an iframe.
  // Here we use a stylized conceptual map container with abstract markers for the "wow" factor
  // since a real interactive map requires Leaflet/GoogleMaps API.
  
  return (
    <div className={`relative bg-[#E8F6F3] rounded-3xl overflow-hidden border border-[#D1F2EB] shadow-inner ${className}`}>
      {/* Decorative Map Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%2316A085' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
      }} />
      
      {/* City "River" graphic */}
      <svg className="absolute inset-0 w-full h-full text-teal-200/50" preserveAspectRatio="none" viewBox="0 0 100 100">
        <path d="M0,50 Q25,30 50,60 T100,40 L100,100 L0,100 Z" fill="currentColor" />
        <path d="M-10,20 Q30,80 70,10 T110,60" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="5,5" />
      </svg>

      {/* Abstract Grid Map (Simulated) */}
      <div className="absolute inset-0">
        {institutions.map((inst, i) => {
          // Normalize coordinates to percentage for the dummy map
          // Tashkent Lat: 41.15 to 41.40
          // Tashkent Lng: 69.10 to 69.40
          const minLat = 41.2; const maxLat = 41.4;
          const minLng = 69.15; const maxLng = 69.4;
          
          const top = 100 - ((inst.coordinates.lat - minLat) / (maxLat - minLat) * 100);
          const left = ((inst.coordinates.lng - minLng) / (maxLng - minLng) * 100);
          
          const isSelected = selectedInst?.id === inst.id;

          return (
            <motion.div
              key={inst.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: i * 0.05, type: "spring" }}
              className="absolute z-10"
              style={{ top: `${Math.max(10, Math.min(90, top))}%`, left: `${Math.max(10, Math.min(90, left))}%` }}
            >
              <button
                onClick={() => {
                  setSelectedInst(inst);
                  if (onSelect) onSelect(inst.id);
                }}
                className={`relative group flex flex-col items-center justify-center -ml-4 -mt-4 transition-all duration-300 ${isSelected ? 'z-20' : 'z-10 hover:z-20'}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shadow-lg transition-transform ${isSelected ? 'bg-[#E67E22] text-white scale-125' : 'bg-white text-[#1C2833] group-hover:scale-110'}`}>
                  <MapPin size={isSelected ? 18 : 16} />
                </div>
                {!isSelected && (
                  <div className="absolute top-10 whitespace-nowrap bg-white/90 backdrop-blur-sm px-2 py-1 rounded shadow-sm text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    {inst.name}
                  </div>
                )}
              </button>
            </motion.div>
          );
        })}
      </div>

      {/* Mini Card Modal */}
      <AnimatePresence>
        {selectedInst && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-80 bg-white rounded-2xl shadow-2xl overflow-hidden z-30 border border-gray-100"
          >
            <button 
              onClick={() => setSelectedInst(null)}
              className="absolute top-3 right-3 z-10 w-8 h-8 bg-black/20 hover:bg-black/40 text-white rounded-full flex items-center justify-center backdrop-blur-sm transition-colors"
            >
              <X size={16} />
            </button>
            <div className="h-32 bg-gray-200 w-full relative">
              <img 
                src={selectedInst.gallery?.[0] || "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b"} 
                alt={selectedInst.name}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-4">
              <span className="text-[10px] font-bold uppercase text-[#E67E22] tracking-wider mb-1 block">
                {selectedInst.type === 'school' ? 'Школа' : 'Детский сад'}
              </span>
              <h4 className="font-bold text-lg leading-tight mb-2 pr-6">{selectedInst.name}</h4>
              <p className="text-xs text-gray-500 flex items-center gap-1 mb-3">
                <MapPin size={12} /> {selectedInst.district} р-н, {selectedInst.address}
              </p>
              
              <div className="flex justify-between items-center mt-4">
                <p className="font-bold text-[#E67E22]">{new Intl.NumberFormat('ru-RU').format(selectedInst.priceRange)} <span className="text-xs text-gray-500 font-normal">UZS</span></p>
                <Link href={`/institution/${selectedInst.id}`} className="px-4 py-2 bg-[#1C2833] text-white text-xs font-bold rounded-lg hover:bg-gray-800 transition-colors">
                  Подробнее
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
