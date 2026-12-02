import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { detectInitialLanguage } from '../lib/language';
import en from './locales/en.json';
import ja from './locales/ja.json';

void i18n.use(initReactI18next).init({
  resources: {
    ja: { translation: ja },
    en: { translation: en },
  },
  lng: detectInitialLanguage(),
  fallbackLng: 'ja',
  interpolation: {
    escapeValue: false,
  },
  returnNull: false,
});

export default i18n;
