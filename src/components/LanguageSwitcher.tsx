import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { persistLanguage, type SupportedLanguage } from '../lib/language';

export function LanguageSwitcher() {
  const { i18n, t } = useTranslation();
  const language = i18n.language.startsWith('en') ? 'en' : 'ja';

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
      <span>{t('language.label')}</span>
      <select
        className="min-h-11 rounded-lg border border-slate-300 bg-white px-3 py-2 text-base text-slate-900 shadow-sm"
        value={language}
        onChange={(event) => {
          const nextLanguage = event.target.value as SupportedLanguage;
          void i18n.changeLanguage(nextLanguage);
          persistLanguage(nextLanguage);
        }}
      >
        <option value="ja">{t('language.ja')}</option>
        <option value="en">{t('language.en')}</option>
      </select>
    </label>
  );
}
