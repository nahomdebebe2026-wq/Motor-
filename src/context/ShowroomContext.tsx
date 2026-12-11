import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { INITIAL_VEHICLES } from '../data/vehicles';
import { TRANSLATIONS, TranslationDictionary } from '../i18n/translations';
import { InquiryRecord, Language, Vehicle } from '../types/vehicle';

interface ToastMessage {
  id: string;
  text: string;
  tone: 'neutral' | 'success' | 'warning';
}

interface InquiryModalState {
  isOpen: boolean;
  mode: 'viewing' | 'test-drive';
  vehicleId?: string;
}

interface ShowroomContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  t: TranslationDictionary;
  vehicles: Vehicle[];
  addVehicle: (vehicle: Vehicle) => void;
  updateVehicle: (vehicle: Vehicle) => void;
  deleteVehicle: (id: string) => void;
  resetCatalog: () => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  clearFavorites: () => void;
  compareIds: string[];
  toggleCompare: (id: string) => void;
  clearCompare: () => void;
  toasts: ToastMessage[];
  pushToast: (text: string, tone?: ToastMessage['tone']) => void;
  dismissToast: (id: string) => void;
  inquiryModal: InquiryModalState;
  openInquiryModal: (mode: InquiryModalState['mode'], vehicleId?: string) => void;
  closeInquiryModal: () => void;
}

const STORAGE_KEYS = {
  lang: 'motora_ethiopia_lang',
  vehicles: 'motora_ethiopia_vehicles_v1',
  favorites: 'motora_ethiopia_favorites_v1',
  compare: 'motora_ethiopia_compare_v1',
};

const ShowroomContext = createContext<ShowroomContextValue | undefined>(undefined);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const ShowroomProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLangState] = useState<Language>(() => {
    const saved = readStorage<string>(STORAGE_KEYS.lang, 'en');
    return saved === 'am' ? 'am' : 'en';
  });

  const [vehicles, setVehicles] = useState<Vehicle[]>(() =>
    readStorage<Vehicle[]>(STORAGE_KEYS.vehicles, INITIAL_VEHICLES)
  );
  const [favorites, setFavorites] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.favorites, [])
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.compare, [])
  );

  const [toasts, setToasts] = useState<ToastMessage[]>([]);
  const [inquiryModal, setInquiryModal] = useState<InquiryModalState>({
    isOpen: false,
    mode: 'viewing',
  });

  useEffect(() => {
    document.documentElement.lang = lang === 'am' ? 'am' : 'en';
  }, [lang]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.vehicles, JSON.stringify(vehicles));
  }, [vehicles]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
  }, [compareIds]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (text: string, tone: ToastMessage['tone'] = 'neutral') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-3), { id, text, tone }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 3400);
    },
    [dismissToast]
  );

  const t = TRANSLATIONS[lang];

  const setLang = useCallback(
    (nextLang: Language) => {
      setLangState(nextLang);
      localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(nextLang));
      pushToast(TRANSLATIONS[nextLang].toasts.languageChanged, 'success');
    },
    [pushToast]
  );

  const addVehicle = useCallback(
    (vehicle: Vehicle) => {
      setVehicles((prev) => [vehicle, ...prev]);
      pushToast(t.toasts.vehicleAdded, 'success');
    },
    [pushToast, t.toasts.vehicleAdded]
  );

  const updateVehicle = useCallback(
    (updated: Vehicle) => {
      setVehicles((prev) => prev.map((v) => (v.id === updated.id ? updated : v)));
      pushToast(t.toasts.vehicleUpdated, 'success');
    },
    [pushToast, t.toasts.vehicleUpdated]
  );

  const deleteVehicle = useCallback(
    (id: string) => {
      setVehicles((prev) => prev.filter((v) => v.id !== id));
      setFavorites((prev) => prev.filter((fid) => fid !== id));
      setCompareIds((prev) => prev.filter((cid) => cid !== id));
      pushToast(t.toasts.vehicleDeleted, 'neutral');
    },
    [pushToast, t.toasts.vehicleDeleted]
  );

  const resetCatalog = useCallback(() => {
    setVehicles(INITIAL_VEHICLES);
    pushToast(t.toasts.catalogReset, 'success');
  }, [pushToast, t.toasts.catalogReset]);

  const toggleFavorite = useCallback(
    (id: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(id);
        if (exists) {
          pushToast(t.toasts.removedFavorite, 'neutral');
          return prev.filter((item) => item !== id);
        }
        pushToast(t.toasts.addedFavorite, 'success');
        return [...prev, id];
      });
    },
    [pushToast, t.toasts.addedFavorite, t.toasts.removedFavorite]
  );

  const clearFavorites = useCallback(() => {
    setFavorites([]);
  }, []);

  const toggleCompare = useCallback(
    (id: string) => {
      setCompareIds((prev) => {
        if (prev.includes(id)) {
          pushToast(t.toasts.removedCompare, 'neutral');
          return prev.filter((item) => item !== id);
        }
        if (prev.length >= 3) {
          pushToast(t.toasts.compareFull, 'warning');
          return prev;
        }
        pushToast(t.toasts.addedCompare, 'success');
        return [...prev, id];
      });
    },
    [pushToast, t.toasts.addedCompare, t.toasts.compareFull, t.toasts.removedCompare]
  );

  const clearCompare = useCallback(() => {
    setCompareIds([]);
  }, []);

  const openInquiryModal = useCallback(
    (mode: InquiryModalState['mode'], vehicleId?: string) => {
      setInquiryModal({ isOpen: true, mode, vehicleId });
    },
    []
  );

  const closeInquiryModal = useCallback(() => {
    setInquiryModal((prev) => ({ ...prev, isOpen: false }));
  }, []);

  return (
    <ShowroomContext.Provider
      value={{
        lang,
        setLang,
        t,
        vehicles,
        addVehicle,
        updateVehicle,
        deleteVehicle,
        resetCatalog,
        favorites,
        toggleFavorite,
        clearFavorites,
        compareIds,
        toggleCompare,
        clearCompare,
        toasts,
        pushToast,
        dismissToast,
        inquiryModal,
        openInquiryModal,
        closeInquiryModal,
      }}
    >
      {children}
    </ShowroomContext.Provider>
  );
};

export function useShowroom(): ShowroomContextValue {
  const ctx = useContext(ShowroomContext);
  if (!ctx) {
    throw new Error('useShowroom must be used inside ShowroomProvider');
  }
  return ctx;
}
