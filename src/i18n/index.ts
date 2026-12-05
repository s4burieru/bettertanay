import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpBackend from 'i18next-http-backend';
import { DEFAULT_LANGUAGE } from './languages';

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: DEFAULT_LANGUAGE,
    debug: import.meta.env.DEV,
    defaultNS: 'common',
    ns: ['common'],

    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },

    interpolation: {
      escapeValue: false,
    },

    // English is the default language. Only honor an explicit saved
    // preference (localStorage); do not auto-detect the browser language,
    // and fall back to `fallbackLng` otherwise.

    detection: {
      order: ['localStorage'],
      caches: ['localStorage'],
    },
  });

const syncDocumentLanguage = (language: string) => {
  document.documentElement.lang = language.split('-')[0];
};

syncDocumentLanguage(i18n.language || DEFAULT_LANGUAGE);
i18n.on('languageChanged', syncDocumentLanguage);

export default i18n;
