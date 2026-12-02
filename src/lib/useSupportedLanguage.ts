import { useTranslation } from 'react-i18next';
import { normalizeLanguage, type SupportedLanguage } from './language';

export function useSupportedLanguage(): SupportedLanguage {
  const { i18n } = useTranslation();
  return normalizeLanguage(i18n.language) ?? 'ja';
}
