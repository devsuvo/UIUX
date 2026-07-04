'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface AppContextType {
  theme: Theme;
  toggleTheme: () => void;
  searchOpen: boolean;
  setSearchOpen: (open: boolean) => void;
  cookieAccepted: boolean;
  acceptCookies: () => void;
  newsletterOpen: boolean;
  setNewsletterOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark'); // Safe default matching SSR
  const [searchOpen, setSearchOpen] = useState(false);
  const [cookieAccepted, setCookieAccepted] = useState<boolean>(true); // Safe default matching SSR
  const [newsletterOpen, setNewsletterOpen] = useState(false);

  useEffect(() => {
    // Load persisted theme
    const savedTheme = localStorage.getItem('suvo-portfolio-theme') as Theme | null;
    if (savedTheme) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setTheme(savedTheme);
    } else {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setTheme(prefersDark ? 'dark' : 'light');
    }

    // Load persisted cookie preference
    const savedCookie = localStorage.getItem('suvo-portfolio-cookie');
    if (savedCookie === null) {
      setCookieAccepted(false);
    }

    // Show newsletter popup after 5 seconds of first load (but only if not subscribed)
    const subscribed = localStorage.getItem('suvo-portfolio-newsletter');
    if (!subscribed) {
      const timer = setTimeout(() => {
        setNewsletterOpen(true);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('suvo-portfolio-theme', theme);
  }, [theme]);

  // Keyboard shortcut for Search (Cmd/Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const acceptCookies = () => {
    localStorage.setItem('suvo-portfolio-cookie', 'accepted');
    setCookieAccepted(true);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        searchOpen,
        setSearchOpen,
        cookieAccepted,
        acceptCookies,
        newsletterOpen,
        setNewsletterOpen,
      }}
    >
      <div className={theme === 'dark' ? 'dark bg-slate-950 text-slate-100 min-h-screen transition-colors duration-300' : 'bg-slate-50 text-slate-900 min-h-screen transition-colors duration-300'}>
        {children}
      </div>
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within a ThemeProvider');
  }
  return context;
}
