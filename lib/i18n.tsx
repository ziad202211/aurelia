"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useSyncExternalStore,
} from "react";
import enMessages from "@/messages/en.json";
import arMessages from "@/messages/ar.json";

export type Locale = "en" | "ar";
export type Messages = typeof enMessages;

interface LocaleContextValue {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: Messages;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  introKey: number;
}

const STORAGE_KEY = "alsaqr-locale";
const LOCALE_EVENT = "alsaqr-locale-change";

const messagesMap: Record<Locale, Messages> = {
  en: enMessages,
  ar: arMessages,
};

function subscribeLocale(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function getLocaleSnapshot(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "ar" || saved === "en") return saved;
  } catch {
    // Ignore storage access errors
  }
  return "ar";
}

function getServerLocaleSnapshot(): Locale {
  return "ar";
}

const LocaleContext = createContext<LocaleContextValue>({
  locale: "ar",
  dir: "rtl",
  t: arMessages,
  setLocale: () => {},
  toggleLocale: () => {},
  introKey: 0,
});

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot
  );
  const [introKey, setIntroKey] = useState(0);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    const current = getLocaleSnapshot();
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access errors
    }
    if (current !== next) {
      setIntroKey((k) => k + 1);
    }
    window.dispatchEvent(new Event(LOCALE_EVENT));
  }, []);

  const toggleLocale = useCallback(() => {
    setLocale(locale === "en" ? "ar" : "en");
  }, [locale, setLocale]);

  const dir = locale === "ar" ? "rtl" : "ltr";

  return (
    <LocaleContext.Provider
      value={{
        locale,
        dir,
        t: messagesMap[locale],
        setLocale,
        toggleLocale,
        introKey,
      }}
    >
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale() {
  return useContext(LocaleContext);
}
