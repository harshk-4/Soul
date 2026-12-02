'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { usePathname } from 'next/navigation';
import {
  DEFAULT_LOCALE,
  LANGUAGE_STORAGE_KEY,
  detectBrowserLocale,
  dictionaries,
  isSupportedLocale,
  type Dictionary,
  type Locale,
} from '@/locales';

interface LanguageContextValue {
  locale: Locale;
  setLocale: (nextLocale: Locale) => void;
  t: Dictionary;
  isHydrated: boolean;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: DEFAULT_LOCALE,
  setLocale: () => {},
  t: dictionaries[DEFAULT_LOCALE],
  isHydrated: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(DEFAULT_LOCALE);
  const [isHydrated, setIsHydrated] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    let initialLocale: Locale = DEFAULT_LOCALE;
    try {
      const saved = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
      if (isSupportedLocale(saved)) {
        initialLocale = saved;
      } else {
        initialLocale = detectBrowserLocale();
      }
    } catch {
      initialLocale = DEFAULT_LOCALE;
    }

    setLocaleState(initialLocale);
    setIsHydrated(true);
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = locale;

    const dict = dictionaries[locale];
    const routeMeta =
      dict.routeMeta[pathname as keyof typeof dict.routeMeta];

    if (routeMeta) {
      document.title = routeMeta.title;
      const metaDescription = document.querySelector('meta[name="description"]');
      if (metaDescription) {
        metaDescription.setAttribute('content', routeMeta.description);
      }
    }
  }, [locale, pathname]);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState(nextLocale);
    try {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLocale);
    } catch {
      // Ignore storage errors (e.g., private browsing restrictions)
    }
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale,
      t: dictionaries[locale],
      isHydrated,
    }),
    [locale, setLocale, isHydrated]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
