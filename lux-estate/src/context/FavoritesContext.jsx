import React, { createContext, useContext, useState, useEffect } from 'react';

const FavoritesContext = createContext();

const STORAGE_KEY = 'estatehub_favorites';

export const useFavorites = () => {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within FavoritesProvider');
  }
  return context;
};

export const FavoritesProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(() => {
    // Initialise directly from localStorage to avoid a flicker on first render
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Keep localStorage in sync whenever favorites change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // Silently ignore storage quota errors
    }
  }, [favorites]);

  const addToFavorites = (property) => {
    setFavorites((prev) => {
      const exists = prev.some((p) => p._id === property._id);
      return exists ? prev : [...prev, property];
    });
  };

  const removeFromFavorites = (propertyId) => {
    setFavorites((prev) => prev.filter((p) => p._id !== propertyId));
  };

  const isFavorite = (propertyId) => {
    return favorites.some((p) => p._id === propertyId);
  };

  const clearFavorites = () => setFavorites([]);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};