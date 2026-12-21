import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { useNavigate } from 'react-router-dom';
import { VALID_SERVICE_IDS } from '../data/clinicData';

export type Language = 'ar' | 'en';
export type PageView = 'home' | 'services' | 'children' | 'about';

export interface AppContextValue {
  lang: Language;
  isRtl: boolean;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  page: PageView;
  navigateTo: (nextPage: PageView, hash?: string) => void;
  selectedServiceId: string;
  setSelectedServiceId: (serviceId: string) => void;
  selectServiceAndBook: (serviceId: string) => void;
}

const LANG_STORAGE_KEY = 'dr-tharwat-lang';

const AppContext = createContext<AppContextValue | null>(null);

function readInitialLang(): Language {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage restrictions in private browsing
  }
  return 'ar';
}

function readPageFromLocation(): PageView {
  try {
    const path = window.location.pathname.replace(/\/+$/, '');
    if (path === '/services') return 'services';
    if (path === '/children') return 'children';
    if (path === '/about') return 'about';
  } catch {
    // Ignore location errors
  }
  return 'home';
}

function readInitialServiceFromUrl(): string {
  try {
    const params = new URLSearchParams(window.location.search);
    const service = params.get('service');
    if (service && VALID_SERVICE_IDS.has(service)) {
      return service;
    }
  } catch {
    // Ignore URL parsing errors
  }
  return '';
}

export function AppProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate();
  const [lang, setLangState] = useState<Language>(readInitialLang);
  const [page, setPage] = useState<PageView>(readPageFromLocation);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    readInitialServiceFromUrl
  );

  useEffect(() => {
    document.documentElement.classList.add('dark');
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPage(readPageFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage write errors
    }
  }, [lang]);

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang);
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'ar' ? 'en' : 'ar'));
  }, []);

  const navigateTo = useCallback((nextPage: PageView, hash?: string) => {
    const cleanHash = hash ? (hash.startsWith('#') ? hash : `#${hash}`) : '';
    const targetUrl =
      nextPage === 'services'
        ? '/services'
        : nextPage === 'children'
          ? '/children'
          : nextPage === 'about'
            ? '/about'
            : `/${cleanHash}`;

    navigate(targetUrl);
    setPage(nextPage);

    if (nextPage === 'services' || nextPage === 'children' || nextPage === 'about' || !cleanHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetId = cleanHash.slice(1);
    window.requestAnimationFrame(() => {
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }, [navigate]);

  const selectServiceAndBook = useCallback(
    (serviceId: string) => {
      setSelectedServiceId(serviceId);
      if (page === 'services') {
        const bookingEl = document.getElementById('booking');
        if (bookingEl) {
          bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        return;
      }
      if (page !== 'home') {
        navigateTo('home', '#booking');
        return;
      }
      const bookingEl = document.getElementById('booking');
      if (bookingEl) {
        bookingEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [page, navigateTo]
  );

  const value = useMemo<AppContextValue>(
    () => ({
      lang,
      isRtl: lang === 'ar',
      setLang,
      toggleLang,
      page,
      navigateTo,
      selectedServiceId,
      setSelectedServiceId,
      selectServiceAndBook,
    }),
    [
      lang,
      setLang,
      toggleLang,
      page,
      navigateTo,
      selectedServiceId,
      selectServiceAndBook,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return ctx;
}
