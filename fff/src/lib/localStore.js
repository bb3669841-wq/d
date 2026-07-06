// lib/localStore.js — Единый слой работы с localStorage
// Все функции проверяют window перед доступом (SSR-безопасно)

const KEYS = {
  REVIEWS: "tschknt_reviews",
  INSTITUTIONS: "tschknt_institutions",
  FAVORITES: "tschknt_favorites",
  COMPARE: "tschknt_compare",
  FILTERS: "tschknt_filters",
};

// ─── Базовые утилиты ────────────────────────────────────────────────────────

const get = (key, fallback) => {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

const set = (key, value) => {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.error("localStore.set error", e);
  }
};

const remove = (key) => {
  if (typeof window === "undefined") return;
  localStorage.removeItem(key);
};

// ─── Отзывы ─────────────────────────────────────────────────────────────────

export const getLocalReviews = (institutionId) => {
  const all = get(KEYS.REVIEWS, {});
  return all[institutionId] || [];
};

export const addLocalReview = (institutionId, review) => {
  const all = get(KEYS.REVIEWS, {});
  if (!all[institutionId]) all[institutionId] = [];
  const newReview = {
    ...review,
    id: `rev_${Date.now()}`,
    date: new Date().toISOString(),
    source: "local",
  };
  all[institutionId].unshift(newReview);
  set(KEYS.REVIEWS, all);
  return newReview;
};

export const getAllReviews = () => get(KEYS.REVIEWS, {});

// ─── Заведения (добавленные пользователями) ──────────────────────────────────

export const getLocalInstitutions = () => get(KEYS.INSTITUTIONS, []);

export const addLocalInstitution = (data) => {
  const list = getLocalInstitutions();
  const newInst = {
    ...data,
    id: `linst_${Date.now()}`,
    source: "local",
    createdAt: new Date().toISOString(),
    reviews: [],
    rating: 0,
  };
  list.push(newInst);
  set(KEYS.INSTITUTIONS, list);
  return newInst;
};

export const getAllLocalInstitutions = () => get(KEYS.INSTITUTIONS, []);

// ─── Избранное ───────────────────────────────────────────────────────────────

export const getFavorites = () => get(KEYS.FAVORITES, []);

export const toggleFavorite = (id) => {
  const favs = getFavorites();
  const next = favs.includes(id) ? favs.filter((f) => f !== id) : [...favs, id];
  set(KEYS.FAVORITES, next);
  return next;
};

export const clearFavorites = () => remove(KEYS.FAVORITES);

// ─── Сравнение ───────────────────────────────────────────────────────────────

export const getCompare = () => get(KEYS.COMPARE, []);

export const addToCompare = (id) => {
  const list = getCompare();
  if (list.includes(id)) return { list, alreadyAdded: true };
  if (list.length >= 3) return { list, limitReached: true };
  const next = [...list, id];
  set(KEYS.COMPARE, next);
  return { list: next };
};

export const removeFromCompare = (id) => {
  const next = getCompare().filter((c) => c !== id);
  set(KEYS.COMPARE, next);
  return next;
};

export const clearCompare = () => remove(KEYS.COMPARE);

// ─── Фильтры каталога ────────────────────────────────────────────────────────

export const getSavedFilters = () =>
  get(KEYS.FILTERS, { districts: [], types: [], query: "" });

export const saveFilters = (filters) => set(KEYS.FILTERS, filters);

export const clearSavedFilters = () => remove(KEYS.FILTERS);

// ─── Экспорт (для adminки) ───────────────────────────────────────────────────

export const exportAllData = () => ({
  reviews: get(KEYS.REVIEWS, {}),
  institutions: get(KEYS.INSTITUTIONS, []),
  exportedAt: new Date().toISOString(),
});
