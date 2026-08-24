import { createContext, useContext, useEffect, useState } from "react";
import { translations } from "./translations.js";

const LanguageContext = createContext(null);

const STORAGE_KEY = "ej-portfolio-lang";
const SUPPORTED = ["fr", "en", "es"];
const OG_LOCALE = { fr: "fr_FR", en: "en_US", es: "es_ES" };

/* Priority: ?lang= in the URL (so the hreflang alternates in index.html point at
   something real and shareable), then the last choice, then the browser. */
function getInitialLang() {
  if (typeof window === "undefined") return "fr";

  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (fromUrl && SUPPORTED.includes(fromUrl)) return fromUrl;

  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored && SUPPORTED.includes(stored)) return stored;

  const browserLang = window.navigator.language?.slice(0, 2);
  if (browserLang && SUPPORTED.includes(browserLang)) return browserLang;

  return "fr";
}

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang;

    const url = new URL(window.location.href);
    if (url.searchParams.get("lang") !== lang) {
      url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url);
    }

    document.querySelector('meta[property="og:locale"]')?.setAttribute("content", OG_LOCALE[lang]);
  }, [lang]);

  const t = translations[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
