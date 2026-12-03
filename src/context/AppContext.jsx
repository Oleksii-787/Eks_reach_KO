import { createContext, useContext, useState } from "react";

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [user, setUser] = useState(null);
  const [watchlist, setWatchlist] = useState([]);

  function login(name) {
    const cleanName = name.trim() || "Глядач";
    setUser({ name: cleanName });
  }

  function logout() {
    setUser(null);
  }

  function isInWatchlist(filmId) {
    return watchlist.some((item) => item.id === filmId);
  }

  function toggleWatchlist(film) {
    setWatchlist((prev) => {
      const exists = prev.some((item) => item.id === film.id);
      if (exists) {
        return prev.filter((item) => item.id !== film.id);
      }
      return [...prev, film];
    });
  }

  function removeFromWatchlist(filmId) {
    setWatchlist((prev) => prev.filter((item) => item.id !== filmId));
  }

  return (
    <AppContext.Provider
      value={{
        user,
        login,
        logout,
        watchlist,
        isInWatchlist,
        toggleWatchlist,
        removeFromWatchlist,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}