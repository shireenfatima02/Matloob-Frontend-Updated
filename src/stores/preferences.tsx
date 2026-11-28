import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { messages, type Locale, type MessageKey } from "../i18n/messages";
type Theme = "light";
function read(key: string) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* Preference persistence is optional. */
  }
}
const PreferencesContext = createContext<{
  locale: Locale;
  setLocale: (value: Locale) => void;
  theme: Theme;
  setTheme: (value: Theme) => void;
  t: (key: MessageKey) => string;
} | null>(null);
export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [locale, updateLocale] = useState<Locale>(() => {
    try {
      const search = window.location.search;
      if (search.includes("lang=ar") || search.includes("locale=ar")) return "ar";
      if (search.includes("lang=en") || search.includes("locale=en")) return "en";
    } catch {
      /* ignore */
    }
    return (read("preferred_locale") || read("matloob-language")) === "ar"
      ? "ar"
      : "en";
  });
  const [theme] = useState<Theme>("light");
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);
  useEffect(() => {
    document.documentElement.dataset.theme = "light";
    try {
      localStorage.removeItem("matloob-theme");
    } catch {
      /* ignore */
    }
  }, []);
  return (
    <PreferencesContext.Provider
      value={{
        locale,
        theme,
        setLocale: (value) => {
          updateLocale(value);
          write("matloob-language", value);
          write("preferred_locale", value);
        },
        setTheme: () => { },
        t: (key) => messages[key][locale === "ar" ? 1 : 0],
      }}
    >
      {children}
    </PreferencesContext.Provider>
  );
}
export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) throw new Error("Preferences provider missing");
  return context;
}
