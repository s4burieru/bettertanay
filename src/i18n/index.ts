import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';
import HttpBackend from 'i18next-http-backend';

i18n
  .use(HttpBackend)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    debug: import.meta.env.DEV,
    defaultNS: 'common',
    ns: ['common'],

    backend: {
      loadPath: '/locales/{{lng}}/{{ns}}.json',
    },

    interpolation: {
      escapeValue: false,
    },

    // Do not force a language here. Let the detector use the saved
    // preference (localStorage) before falling back to the browser
    // language and, finally, `fallbackLng`.

    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage'],
    },
  });

const syncDocumentLanguage = (language: string) => {
  document.documentElement.lang = language.split('-')[0];
};

syncDocumentLanguage(i18n.language || 'en');
i18n.on('languageChanged', syncDocumentLanguage);

export default i18n;
