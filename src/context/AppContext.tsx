import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  Lang,
  RoutePath,
  SeatingZoneId,
  GameId,
  MenuItem,
  NAV_ITEMS,
} from '../data/brandData';

export interface ShortlistItem {
  item: MenuItem;
  quantity: number;
}

export interface ReservationRecord {
  id: string;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  zone: SeatingZoneId;
  game: GameId | 'none';
  kidsArea: boolean;
  highChair: boolean;
  notes: string;
  createdAt: string;
}

export interface ReservationPrefill {
  zone?: SeatingZoneId;
  game?: GameId | 'none';
}

interface AppContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggleLang: () => void;
  route: RoutePath;
  navigate: (path: RoutePath) => void;
  shortlist: ShortlistItem[];
  shortlistCount: number;
  addToShortlist: (item: MenuItem) => void;
  updateShortlistQty: (itemId: string, delta: number) => void;
  removeFromShortlist: (itemId: string) => void;
  clearShortlist: () => void;
  isShortlistOpen: boolean;
  setIsShortlistOpen: (open: boolean) => void;
  reservations: ReservationRecord[];
  saveReservation: (record: Omit<ReservationRecord, 'id' | 'createdAt'>) => ReservationRecord;
  deleteReservation: (id: string) => void;
  isReservationModalOpen: boolean;
  reservationPrefill: ReservationPrefill;
  openReservationModal: (prefill?: ReservationPrefill) => void;
  closeReservationModal: () => void;
}

const VALID_ROUTES = new Set<RoutePath>(NAV_ITEMS.map((item) => item.path));

const STORAGE_KEYS = {
  lang: 'updown_lang',
  shortlist: 'updown_shortlist',
  reservations: 'updown_reservations',
};

function parseRoute(pathname: string): RoutePath {
  const clean = pathname.replace(/\/+$/, '') || '/';
  return VALID_ROUTES.has(clean as RoutePath) ? (clean as RoutePath) : '/';
}

const AppContext = createContext<AppContextValue | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.lang);
      return saved === 'en' ? 'en' : 'ar';
    } catch {
      return 'ar';
    }
  });

  const [route, setRoute] = useState<RoutePath>(() => {
    if (typeof window !== 'undefined') {
      return parseRoute(window.location.pathname);
    }
    return '/';
  });

  const [shortlist, setShortlist] = useState<ShortlistItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.shortlist);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [reservations, setReservations] = useState<ReservationRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.reservations);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [isShortlistOpen, setIsShortlistOpen] = useState(false);
  const [isReservationModalOpen, setIsReservationModalOpen] = useState(false);
  const [reservationPrefill, setReservationPrefill] = useState<ReservationPrefill>({});

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(STORAGE_KEYS.lang, lang);
    } catch {
      // ignore storage quota errors
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.shortlist, JSON.stringify(shortlist));
    } catch {
      // ignore storage quota errors
    }
  }, [shortlist]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.reservations, JSON.stringify(reservations));
    } catch {
      // ignore storage quota errors
    }
  }, [reservations]);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRoute(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((path: RoutePath) => {
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggleLang = useCallback(() => setLangState((prev) => (prev === 'ar' ? 'en' : 'ar')), []);

  const addToShortlist = useCallback((item: MenuItem) => {
    setShortlist((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  }, []);

  const updateShortlistQty = useCallback((itemId: string, delta: number) => {
    setShortlist((prev) =>
      prev
        .map((entry) =>
          entry.item.id === itemId ? { ...entry, quantity: entry.quantity + delta } : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  }, []);

  const removeFromShortlist = useCallback((itemId: string) => {
    setShortlist((prev) => prev.filter((entry) => entry.item.id !== itemId));
  }, []);

  const clearShortlist = useCallback(() => setShortlist([]), []);

  const saveReservation = useCallback(
    (data: Omit<ReservationRecord, 'id' | 'createdAt'>): ReservationRecord => {
      const newRecord: ReservationRecord = {
        ...data,
        id: `res_${Date.now()}`,
        createdAt: new Date().toISOString(),
      };
      setReservations((prev) => [newRecord, ...prev]);
      return newRecord;
    },
    []
  );

  const deleteReservation = useCallback((id: string) => {
    setReservations((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const openReservationModal = useCallback((prefill?: ReservationPrefill) => {
    setReservationPrefill(prefill ?? {});
    setIsReservationModalOpen(true);
  }, []);

  const closeReservationModal = useCallback(() => {
    setIsReservationModalOpen(false);
  }, []);

  const shortlistCount = shortlist.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        route,
        navigate,
        shortlist,
        shortlistCount,
        addToShortlist,
        updateShortlistQty,
        removeFromShortlist,
        clearShortlist,
        isShortlistOpen,
        setIsShortlistOpen,
        reservations,
        saveReservation,
        deleteReservation,
        isReservationModalOpen,
        reservationPrefill,
        openReservationModal,
        closeReservationModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
