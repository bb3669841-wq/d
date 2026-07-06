"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Filter as FilterIcon, Map as MapIcon, List as ListIcon, X, Search, SlidersHorizontal } from "lucide-react";
import { institutions as staticInstitutions } from "@/data/institutions";
import { getLocalInstitutions, getSavedFilters, saveFilters, clearSavedFilters } from "@/lib/localStore";
import InstitutionCard from "@/components/InstitutionCard";
import FilterPanel from "@/components/FilterPanel";
import MapView from "@/components/MapView";
import { CardSkeleton, MapSkeleton } from "@/components/Skeletons";
import { useToast, ToastContainer } from "@/components/Toast";

const PAGE_SIZE = 9;

function CatalogContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") || "";
  const initialType = searchParams.get("type") || "";
  const initialDistrict = searchParams.get("district") || "";

  const [isLoading, setIsLoading] = useState(true);
  const [allInstitutions, setAllInstitutions] = useState([]);
  const [viewMode, setViewMode] = useState("list");
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [hoveredInstId, setHoveredInstId] = useState(null);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const { toasts, toast, remove } = useToast();

  const [filters, setFilters] = useState(() => {
    // Priority: URL params > saved filters
    const saved = getSavedFilters();
    return {
      districts: initialDistrict ? [initialDistrict] : saved.districts || [],
      types: initialType ? [initialType] : saved.types || [],
      query: initialQuery || saved.query || "",
    };
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      const localInsts = getLocalInstitutions();
      setAllInstitutions([...staticInstitutions, ...localInsts]);
      setIsLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  // Persist filters to localStorage whenever they change
  useEffect(() => {
    saveFilters(filters);
    setVisibleCount(PAGE_SIZE); // reset pagination on filter change
  }, [filters]);

  // Memoized filtering
  const filteredInstitutions = useMemo(() => {
    return allInstitutions.filter((inst) => {
      if (
        filters.query &&
        !inst.name.toLowerCase().includes(filters.query.toLowerCase()) &&
        !inst.district.toLowerCase().includes(filters.query.toLowerCase())
      )
        return false;
      if (filters.types.length > 0 && !filters.types.includes(inst.type)) return false;
      if (filters.districts.length > 0 && !filters.districts.includes(inst.district)) return false;
      return true;
    });
  }, [allInstitutions, filters]);

  // District counts for filter display
  const districtCounts = useMemo(() => {
    const counts = {};
    allInstitutions.forEach((inst) => {
      // Count with current type filter applied (but not district filter)
      if (filters.types.length === 0 || filters.types.includes(inst.type)) {
        counts[inst.district] = (counts[inst.district] || 0) + 1;
      }
    });
    return counts;
  }, [allInstitutions, filters.types]);

  const hasActiveFilters =
    filters.types.length > 0 || filters.districts.length > 0 || filters.query;

  const handleResetFilters = () => {
    const reset = { districts: [], types: [], query: "" };
    setFilters(reset);
    clearSavedFilters();
  };

  const handleCompareToast = (type, msg) => toast[type]?.(msg);

  const visibleInstitutions = filteredInstitutions.slice(0, visibleCount);
  const canLoadMore = visibleCount < filteredInstitutions.length;

  return (
    <div className="pt-24 pb-12 bg-[#FCFBF8] min-h-screen">
      <ToastContainer toasts={toasts} remove={remove} />

      <div className="container mx-auto px-4">

        {/* Page header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold mb-1">Каталог заведений</h1>
            <p className="text-gray-500 text-sm">
              {isLoading ? "Загрузка..." : `Найдено: ${filteredInstitutions.length}`}
            </p>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-3 w-full md:w-auto">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="md:hidden flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-white border border-gray-200 rounded-xl font-medium shadow-sm"
            >
              <FilterIcon size={18} />
              Фильтры
              {hasActiveFilters && (
                <span className="w-5 h-5 bg-[#E67E22] text-white text-xs rounded-full flex items-center justify-center font-bold">
                  {filters.types.length + filters.districts.length + (filters.query ? 1 : 0)}
                </span>
              )}
            </button>

            {/* View Toggle */}
            <div className="flex bg-white border border-gray-200 rounded-xl p-1 shadow-sm">
              <button
                onClick={() => setViewMode("list")}
                className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${viewMode === "list" ? "bg-[#1C2833] text-white" : "text-gray-600 hover:bg-gray-50"}`}
              >
                <ListIcon size={16} /> <span className="hidden md:inline">Список</span>
              </button>
              <button
                onClick={() => setViewMode("map")}
                className={`flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${viewMode === "map" ? "bg-[#1C2833] text-white" : "text-gray-600 hover:bg-gray-50"}`}
              >
                <MapIcon size={16} /> <span className="hidden md:inline">Карта</span>
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-8 relative">
          {/* Sidebar Filters */}
          <FilterPanel
            filters={filters}
            setFilters={setFilters}
            isOpen={isMobileFilterOpen}
            setIsOpen={setIsMobileFilterOpen}
            districtCounts={districtCounts}
            onReset={handleResetFilters}
            className={`w-full md:w-64 lg:w-72 flex-shrink-0 ${viewMode === "map" ? "hidden lg:block" : "hidden md:block"}`}
          />

          {/* Main */}
          <div className="flex-1 min-w-0 flex flex-col">
            {/* Active filter chips */}
            <AnimatePresence>
              {hasActiveFilters && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="flex flex-wrap gap-2 mb-6"
                >
                  {filters.query && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">
                      🔍 {filters.query}
                      <button onClick={() => setFilters((p) => ({ ...p, query: "" }))}><X size={12} /></button>
                    </span>
                  )}
                  {filters.types.map((t) => (
                    <span key={t} className="inline-flex items-center gap-1 px-3 py-1 bg-orange-100 text-orange-800 rounded-full text-xs font-medium">
                      {t === "school" ? "Школы" : "Детские сады"}
                      <button onClick={() => setFilters((p) => ({ ...p, types: p.types.filter((x) => x !== t) }))}><X size={12} /></button>
                    </span>
                  ))}
                  {filters.districts.map((d) => (
                    <span key={d} className="inline-flex items-center gap-1 px-3 py-1 bg-teal-100 text-teal-800 rounded-full text-xs font-medium">
                      📍 {d}
                      <button onClick={() => setFilters((p) => ({ ...p, districts: p.districts.filter((x) => x !== d) }))}><X size={12} /></button>
                    </span>
                  ))}
                  <button onClick={handleResetFilters} className="inline-flex items-center gap-1 px-3 py-1 bg-gray-200 text-gray-700 rounded-full text-xs font-medium hover:bg-gray-300 transition-colors">
                    Сбросить все
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            {/* List View */}
            {viewMode === "list" && (
              <>
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {isLoading ? (
                    [...Array(6)].map((_, i) => <CardSkeleton key={i} />)
                  ) : visibleInstitutions.length > 0 ? (
                    <AnimatePresence>
                      {visibleInstitutions.map((inst, i) => (
                        <InstitutionCard
                          key={inst.id}
                          institution={inst}
                          index={i}
                          onCompareToast={handleCompareToast}
                        />
                      ))}
                    </AnimatePresence>
                  ) : (
                    <div className="col-span-full py-20 text-center">
                      <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="text-gray-400" size={32} />
                      </div>
                      <h3 className="text-xl font-bold mb-2">Ничего не найдено</h3>
                      <p className="text-gray-500 mb-4">Попробуйте изменить параметры фильтров.</p>
                      <button onClick={handleResetFilters} className="px-5 py-2.5 bg-[#E67E22] text-white font-medium rounded-xl hover:bg-[#D35400] transition-colors">
                        Сбросить фильтры
                      </button>
                    </div>
                  )}
                </motion.div>

                {/* Load More */}
                {canLoadMore && !isLoading && (
                  <div className="mt-10 text-center">
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                      className="px-8 py-3.5 bg-white border border-gray-200 rounded-xl font-semibold text-gray-700 hover:bg-gray-50 hover:shadow-md transition-all shadow-sm"
                    >
                      Показать ещё ({filteredInstitutions.length - visibleCount} осталось)
                    </motion.button>
                  </div>
                )}
              </>
            )}

            {/* Map View */}
            {viewMode === "map" && (
              <div className="flex gap-6 h-[calc(100vh-220px)]">
                <div className="hidden xl:flex flex-col gap-4 w-80 overflow-y-auto pr-2">
                  {isLoading
                    ? [...Array(3)].map((_, i) => <CardSkeleton key={i} />)
                    : filteredInstitutions.slice(0, 20).map((inst, i) => (
                        <div key={inst.id} onMouseEnter={() => setHoveredInstId(inst.id)} onMouseLeave={() => setHoveredInstId(null)}>
                          <InstitutionCard institution={inst} index={i} onCompareToast={handleCompareToast} />
                        </div>
                      ))}
                </div>
                <div className="flex-1 h-full rounded-3xl overflow-hidden shadow-lg border border-gray-200">
                  {isLoading ? (
                    <MapSkeleton />
                  ) : (
                    <MapView
                      institutions={filteredInstitutions}
                      selectedId={hoveredInstId}
                      className="w-full h-full"
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CatalogPage() {
  return (
    <Suspense fallback={<div className="pt-32 pb-12 text-center text-gray-500">Загрузка каталога...</div>}>
      <CatalogContent />
    </Suspense>
  );
}
