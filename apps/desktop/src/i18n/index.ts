import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import type { AppLanguage } from "../ipc";
import { en } from "./locales/en";
import { zhCN } from "./locales/zh-CN";

export const DEFAULT_LANGUAGE: AppLanguage = "zh-CN";
export const LANGUAGE_STORAGE_KEY = "pi-gui-language";

export function normalizeLanguage(value: unknown): AppLanguage {
  return value === "en" ? "en" : DEFAULT_LANGUAGE;
}

export function getStoredLanguage(): AppLanguage {
  return normalizeLanguage(localStorage.getItem(LANGUAGE_STORAGE_KEY));
}

export function hasStoredLanguage(): boolean {
  return localStorage.getItem(LANGUAGE_STORAGE_KEY) !== null;
}

void i18n.use(initReactI18next).init({
  resources: {
    en: { translation: en },
    "zh-CN": { translation: zhCN },
  },
  lng: getStoredLanguage(),
  fallbackLng: "en",
  initAsync: false,
  interpolation: { escapeValue: false },
});

document.documentElement.lang = normalizeLanguage(i18n.resolvedLanguage);

export async function changeAppLanguage(language: AppLanguage, notifyMain = true): Promise<void> {
  const normalized = normalizeLanguage(language);
  localStorage.setItem(LANGUAGE_STORAGE_KEY, normalized);
  document.documentElement.lang = normalized;
  await i18n.changeLanguage(normalized);
  if (notifyMain) {
    await window.piApp?.setLanguage(normalized);
  }
}

export function initializeLanguageBridge(): () => void {
  const api = window.piApp;
  if (!api) {
    return () => undefined;
  }
  if (hasStoredLanguage()) {
    void api.setLanguage(getStoredLanguage());
  } else {
    void api.getLanguage().then((language) => changeAppLanguage(language, false));
  }
  return api.onLanguageChanged((language) => {
    if (normalizeLanguage(i18n.resolvedLanguage) !== normalizeLanguage(language)) {
      void changeAppLanguage(language, false);
    }
  });
}

export default i18n;
