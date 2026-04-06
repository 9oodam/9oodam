"use client";

import { createContext, useContext, useState, useCallback, type ReactNode } from "react";
import { en, type Translations } from "@/lib/translations/en";
import { ko } from "@/lib/translations/ko";

export type Locale = "en" | "ko";

const translationMap: Record<Locale, Translations> = { en, ko };

interface I18nContextValue {
  locale: Locale;
  t: Translations;
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");

  const setLocale = useCallback((l: Locale) => setLocaleState(l), []);
  const toggleLocale = useCallback(
    () => setLocaleState((prev) => (prev === "en" ? "ko" : "en")),
    [],
  );

  const t = translationMap[locale];

  return (
    <I18nContext.Provider value={{ locale, t, setLocale, toggleLocale }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within I18nProvider");
  return ctx;
}
