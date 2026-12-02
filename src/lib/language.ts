export const LANGUAGE_STORAGE_KEY = 'disaster-quiz-language';

export type SupportedLanguage = 'ja' | 'en';

export function normalizeLanguage(value: string | null | undefined): SupportedLanguage | null {
  if (!value) return null;
  if (value.toLowerCase().startsWith('ja')) return 'ja';
  if (value.toLowerCase().startsWith('en')) return 'en';
  return null;
}

export function detectInitialLanguage(): SupportedLanguage {
  if (typeof window === 'undefined') return 'ja';

  const stored = normalizeLanguage(window.localStorage.getItem(LANGUAGE_STORAGE_KEY));
  if (stored) return stored;

  return normalizeLanguage(window.navigator.language) ?? 'ja';
}

export function persistLanguage(language: SupportedLanguage) {
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  }
}
