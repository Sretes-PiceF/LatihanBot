"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { getDictionary } from "@/lib/i18n";

const LangCtx = createContext();

// Helper untuk nested key
function getValue(obj, path) {
  return path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj) || path;
}

export function LanguageProvider({ children }) {
  const [locale, setLocale] = useState("id");
  const [dict, setDict] = useState(getDictionary("id"));

  useEffect(() => {
    const saved = localStorage.getItem("lang");
    if (saved && saved !== locale) {
      setTimeout(() => {
        setLocale(saved);
        setDict(getDictionary(saved));
      }, 0);
    }
  }, []);

  const changeLanguage = (lang) => {
    setLocale(lang);
    setDict(getDictionary(lang));
    localStorage.setItem("lang", lang);
  };

  return (
    <LangCtx.Provider
      value={{
        t: (key) => getValue(dict, key),
        locale,
        changeLanguage,
      }}
    >
      {children}
    </LangCtx.Provider>
  );
}

export const useLang = () => useContext(LangCtx);
