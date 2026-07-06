"use client";

// Keys
const REVIEWS_KEY = "tashkent_catalog_reviews";
const INSTITUTIONS_KEY = "tashkent_catalog_institutions";
const FAVORITES_KEY = "tashkent_catalog_favorites";

export const getLocalReviews = (institutionId) => {
  if (typeof window === "undefined") return [];
  try {
    const allReviews = JSON.parse(localStorage.getItem(REVIEWS_KEY) || "{}");
    return allReviews[institutionId] || [];
  } catch (e) {
    console.error("Error reading reviews from localStorage", e);
    return [];
  }
};

export const addLocalReview = (institutionId, review) => {
  if (typeof window === "undefined") return;
  try {
    const allReviews = JSON.parse(localStorage.getItem(REVIEWS_KEY) || "{}");
    if (!allReviews[institutionId]) {
      allReviews[institutionId] = [];
    }
    const newReview = {
      ...review,
      id: `local_${Date.now()}`,
      date: new Date().toISOString(),
      source: "local"
    };
    allReviews[institutionId].unshift(newReview);
    localStorage.setItem(REVIEWS_KEY, JSON.stringify(allReviews));
    return newReview;
  } catch (e) {
    console.error("Error saving review to localStorage", e);
  }
};

export const getLocalInstitutions = () => {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(INSTITUTIONS_KEY) || "[]");
  } catch (e) {
    console.error("Error reading institutions from localStorage", e);
    return [];
  }
};

export const addLocalInstitution = (institutionData) => {
  if (typeof window === "undefined") return;
  try {
    const institutions = getLocalInstitutions();
    const newInstitution = {
      ...institutionData,
      id: `local_inst_${Date.now()}`,
      source: "local",
      reviews: [],
      rating: 0
    };
    institutions.push(newInstitution);
    localStorage.setItem(INSTITUTIONS_KEY, JSON.stringify(institutions));
    return newInstitution;
  } catch (e) {
    console.error("Error saving institution to localStorage", e);
  }
};

export const getFavorites = () => {
  if (typeof window === "undefined") return [];
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
  } catch (e) {
    console.error("Error reading favorites", e);
    return [];
  }
};

export const toggleFavorite = (institutionId) => {
  if (typeof window === "undefined") return [];
  try {
    const favorites = getFavorites();
    let newFavorites;
    if (favorites.includes(institutionId)) {
      newFavorites = favorites.filter((id) => id !== institutionId);
    } else {
      newFavorites = [...favorites, institutionId];
    }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(newFavorites));
    return newFavorites;
  } catch (e) {
    console.error("Error toggling favorite", e);
    return [];
  }
};
