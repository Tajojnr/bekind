// src/context/language-context.tsx
"use client";

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translations, Language, TranslationType } from "@/lib/i18n/translations";

interface LanguageContextType {
  language: Language;
  t: TranslationType;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  hasChosenLanguage: boolean;
  openWelcomeModal: () => void;
  resetWelcomeModal: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const LANG_COOKIE = "aj_language";
const CHOSEN_COOKIE = "aj_has_chosen_lang";
const ONE_YEAR = 60 * 60 * 24 * 365;

const writeCookie = (name: string, value: string, maxAge = ONE_YEAR) => {
  document.cookie = `${name}=${value}; path=/; max-age=${maxAge}; samesite=lax`;
};

interface ProviderProps {
  children: React.ReactNode;
  /** Read from cookies in layout.tsx so the server renders the right language: no flash */
  initialLanguage?: Language;
  initialHasChosen?: boolean;
}

export function LanguageProvider({
  children,
  initialLanguage = "ha",
  initialHasChosen = false,
}: ProviderProps) {
  const [language, setLanguageState] = useState<Language>(initialLanguage);
  const [hasChosenLanguage, setHasChosenLanguage] = useState(initialHasChosen);

  // One-time migration: visitors who chose a language before cookies existed
  useEffect(() => {
    if (initialHasChosen) return;
    try {
      const saved = localStorage.getItem("aj_language");
      if ((saved === "en" || saved === "ha") && localStorage.getItem("aj_has_chosen_lang") === "true") {
        setLanguageState(saved);
        setHasChosenLanguage(true);
        writeCookie(LANG_COOKIE, saved);
        writeCookie(CHOSEN_COOKIE, "true");
        localStorage.removeItem("aj_language");
        localStorage.removeItem("aj_has_chosen_lang");
      }
    } catch {
      /* storage blocked (private mode): the modal simply shows again */
    }
  }, [initialHasChosen]);

  // Keep <html lang> correct after client-side switches (screen readers, hyphenation, fonts)
  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
    setHasChosenLanguage(true);
    writeCookie(LANG_COOKIE, lang);
    writeCookie(CHOSEN_COOKIE, "true");
  }, []);

  const toggleLanguage = useCallback(
    () => setLanguage(language === "en" ? "ha" : "en"),
    [language, setLanguage]
  );

  const openWelcomeModal = useCallback(() => setHasChosenLanguage(false), []);

  const resetWelcomeModal = useCallback(() => {
    writeCookie(CHOSEN_COOKIE, "", 0);
    setHasChosenLanguage(false);
  }, []);

  const value = useMemo<LanguageContextType>(
    () => ({
      language,
      t: translations[language],
      setLanguage,
      toggleLanguage,
      hasChosenLanguage,
      openWelcomeModal,
      resetWelcomeModal,
    }),
    [language, hasChosenLanguage, setLanguage, toggleLanguage, openWelcomeModal, resetWelcomeModal]
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}