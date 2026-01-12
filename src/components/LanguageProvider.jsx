"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { getDictionary } from "@/lib/i18n";

const LangCtx = createContext();

// Helper untuk nested key
function getValue(obj, path) {
  return path.split(".").reduce((o, k) => (o ? o[k] : undefined), obj) || path;
}

export function LanguageProvider({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [locale, setLocale] = useState("id");
  const [dict, setDict] = useState(getDictionary("id"));

  useEffect(() => {
    // Ambil preferensi yang tersimpan
    const saved = localStorage.getItem("lang") || "id";

    // Jika path sudah memiliki locale sebagai segmen pertama, gunakan itu sebagai sumber kebenaran
    const path = pathname || "/";
    const first = path.split("/")[1];

    if (["id", "en"].includes(first)) {
      if (first !== saved) {
        setLocale(first);
        setDict(getDictionary(first));
        localStorage.setItem("lang", first);
      } else if (first !== locale) {
        setLocale(first);
        setDict(getDictionary(first));
      }
    } else {
      // Jika tidak ada locale di path, pindahkan ke path yang memiliki locale
      if (saved && saved !== locale) {
        setLocale(saved);
        setDict(getDictionary(saved));
      }
      // hanya replace sekali untuk menambahkan locale jika path belum memilikinya
      if (!["id", "en"].includes(first)) {
        router.replace(`/${saved}${path}`);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  const changeLanguage = (lang) => {
    setLocale(lang);
    setDict(getDictionary(lang));
    localStorage.setItem("lang", lang);

    const path = pathname || "/";
    const parts = path.split("/");

    if (["id", "en"].includes(parts[1])) {
      parts[1] = lang;
      const newPath = parts.join("/") || `/${lang}`;
      router.push(newPath);
    } else {
      router.push(`/${lang}${path}`);
    }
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
