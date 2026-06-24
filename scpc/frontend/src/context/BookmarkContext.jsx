import { createContext, useContext, useEffect, useState, useCallback } from 'react';

const BookmarkContext = createContext(null);
const STORAGE_KEY = 'scpc_saved_jobs';

export function BookmarkProvider({ children }) {
  const [savedJobs, setSavedJobs] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setSavedJobs(JSON.parse(raw));
    } catch {
      setSavedJobs([]);
    }
  }, []);

  const persist = useCallback((jobs) => {
    setSavedJobs(jobs);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(jobs));
  }, []);

  const isSaved = useCallback((jobId) => savedJobs.some((j) => j._id === jobId), [savedJobs]);

  const toggleSave = useCallback((job) => {
    setSavedJobs((prev) => {
      const exists = prev.some((j) => j._id === job._id);
      const next = exists ? prev.filter((j) => j._id !== job._id) : [...prev, job];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clearAll = useCallback(() => persist([]), [persist]);

  return (
    <BookmarkContext.Provider value={{ savedJobs, isSaved, toggleSave, clearAll }}>
      {children}
    </BookmarkContext.Provider>
  );
}

export function useBookmarks() {
  const ctx = useContext(BookmarkContext);
  if (!ctx) throw new Error('useBookmarks must be used within BookmarkProvider');
  return ctx;
}
