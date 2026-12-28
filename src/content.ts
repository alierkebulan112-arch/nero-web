import en, { type Dictionary } from "./i18n/en";

/** The 27 languages of Nero (nero/i18n/languages.json), in the same order. `rtl` marks right-to-left scripts. */
export const languages = [
  { code: "en", name: "English", rtl: false },
  { code: "kk", name: "Қазақша", rtl: false },
  { code: "ru", name: "Русский", rtl: false },
  { code: "uk", name: "Українська", rtl: false },
  { code: "tr", name: "Türkçe", rtl: false },
  { code: "uz", name: "Oʻzbekcha", rtl: false },
  { code: "ky", name: "Кыргызча", rtl: false },
  { code: "az", name: "Azərbaycanca", rtl: false },
  { code: "tg", name: "Тоҷикӣ", rtl: false },
  { code: "tk", name: "Türkmençe", rtl: false },
  { code: "de", name: "Deutsch", rtl: false },
  { code: "fr", name: "Français", rtl: false },
  { code: "es", name: "Español", rtl: false },
  { code: "pt", name: "Português", rtl: false },
  { code: "it", name: "Italiano", rtl: false },
  { code: "pl", name: "Polski", rtl: false },
  { code: "nl", name: "Nederlands", rtl: false },
  { code: "ar", name: "العربية", rtl: true },
  { code: "fa", name: "فارسی", rtl: true },
  { code: "hi", name: "हिन्दी", rtl: false },
  { code: "id", name: "Bahasa Indonesia", rtl: false },
  { code: "vi", name: "Tiếng Việt", rtl: false },
  { code: "th", name: "ไทย", rtl: false },
  { code: "zh", name: "简体中文", rtl: false },
  { code: "zh-TW", name: "繁體中文", rtl: false },
  { code: "ja", name: "日本語", rtl: false },
  { code: "ko", name: "한국어", rtl: false },
] as const;

/** What Pro costs a month; the texts write it as {price}. The accounts server has the same sum (NERO_PRICE_KZT):
    change both together. The spaces do not break, so the price stays whole on every line and in right-to-left text. */
export const PRICE = "1\u00a0990\u00a0₸";

export type Language = (typeof languages)[number]["code"];
export type Page = { language: Language; t: Dictionary };

export function isLanguage(value: string | null): value is Language {
  return languages.some((item) => item.code === value);
}

/* English is part of the main bundle; every other language is a separate file, loaded only when it is chosen. */
const files: Record<Exclude<Language, "en">, () => Promise<{ default: Dictionary }>> = {
  kk: () => import("./i18n/kk"),
  ru: () => import("./i18n/ru"),
  uk: () => import("./i18n/uk"),
  tr: () => import("./i18n/tr"),
  uz: () => import("./i18n/uz"),
  ky: () => import("./i18n/ky"),
  az: () => import("./i18n/az"),
  tg: () => import("./i18n/tg"),
  tk: () => import("./i18n/tk"),
  de: () => import("./i18n/de"),
  fr: () => import("./i18n/fr"),
  es: () => import("./i18n/es"),
  pt: () => import("./i18n/pt"),
  it: () => import("./i18n/it"),
  pl: () => import("./i18n/pl"),
  nl: () => import("./i18n/nl"),
  ar: () => import("./i18n/ar"),
  fa: () => import("./i18n/fa"),
  hi: () => import("./i18n/hi"),
  id: () => import("./i18n/id"),
  vi: () => import("./i18n/vi"),
  th: () => import("./i18n/th"),
  zh: () => import("./i18n/zh"),
  "zh-TW": () => import("./i18n/zh-TW"),
  ja: () => import("./i18n/ja"),
  ko: () => import("./i18n/ko"),
};

/** The page in one language. If its file cannot be loaded, the page is shown in English. */
export async function loadPage(language: Language): Promise<Page> {
  if (language !== "en") {
    try {
      return { language, t: (await files[language]()).default };
    } catch {
      /* offline or a stale tab after a new deploy: English is always here */
    }
  }
  return { language: "en", t: en };
}

const STORAGE_KEY = "nero-language";

/** ?lang=kk in the address wins, then the visitor's last choice, then English. */
export function firstLanguage(): Language {
  const asked = new URLSearchParams(window.location.search).get("lang");
  if (isLanguage(asked)) return asked;
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isLanguage(saved)) return saved;
  } catch {
    /* storage is blocked: English */
  }
  return "en";
}

/** Keeps the choice for the next visit and in the address, so a copied link opens in the same language. */
export function rememberLanguage(language: Language) {
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    /* storage is blocked: the choice lives only in the address */
  }
  const url = new URL(window.location.href);
  if (language === "en") url.searchParams.delete("lang");
  else url.searchParams.set("lang", language);
  window.history.replaceState(null, "", url);
}
