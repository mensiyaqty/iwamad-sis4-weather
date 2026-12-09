import React, { createContext, useContext, useEffect, useState } from 'react';
import { addRecent, removeRecent } from '../lib/recentSearches';
import { loadRecent, saveRecent } from './recentStore';

interface RecentSearchesContextType {
  recent: string[];
  add: (city: string) => void;
  remove: (city: string) => void;
}

const RecentSearchesContext = createContext<RecentSearchesContextType | undefined>(
  undefined
);

export function RecentSearchesProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [recent, setRecent] = useState<string[]>([]);

  useEffect(() => {
    loadRecent().then(setRecent);
  }, []);

  const add = (city: string) => {
    setRecent((prev) => {
      const updated = addRecent(prev, city);
      saveRecent(updated);
      return updated;
    });
  };

  const remove = (city: string) => {
    setRecent((prev) => {
      const updated = removeRecent(prev, city);
      saveRecent(updated);
      return updated;
    });
  };

  return (
    <RecentSearchesContext.Provider value={{ recent, add, remove }}>
      {children}
    </RecentSearchesContext.Provider>
  );
}

export function useRecentSearches() {
  const context = useContext(RecentSearchesContext);
  if (!context) {
    throw new Error(
      'useRecentSearches must be used within a RecentSearchesProvider'
    );
  }
  return context;
}
