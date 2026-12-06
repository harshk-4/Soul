import en from './en.json';
import ru from './ru.json';
import sk from './sk.json';
import pagesEn from './pagesEn.json';
import pagesRu from './pagesRu.json';
import pagesSk from './pagesSk.json';
import auditEn from './auditEn.json';
import auditRu from './auditRu.json';
import auditSk from './auditSk.json';
import itineraryEn from './itineraryEn.json';
import itineraryRu from './itineraryRu.json';
import itinerarySk from './itinerarySk.json';

export type Locale = 'en' | 'ru' | 'sk';

const mergedEn = {
  ...en,
  ...pagesEn,
  audit: auditEn,
  quietBloomItinerary: itineraryEn,
};

const mergedRu = {
  ...ru,
  ...pagesRu,
  audit: auditRu,
  quietBloomItinerary: itineraryRu,
};

const mergedSk = {
  ...sk,
  ...pagesSk,
  audit: auditSk,
  quietBloomItinerary: itinerarySk,
};

export type Dictionary = typeof mergedEn;

export interface LanguageOption {
  code: Locale;
  shortCode: string;
  nativeName: string;
  flag: string;
  htmlLang: string;
}

export const DEFAULT_LOCALE: Locale = 'en';

export const LANGUAGE_STORAGE_KEY = 'soulfuli-language';

export const LANGUAGE_OPTIONS: readonly LanguageOption[] = [
  {
    code: 'en',
    shortCode: 'EN',
    nativeName: 'English',
    flag: '🇬🇧',
    htmlLang: 'en',
  },
  {
    code: 'ru',
    shortCode: 'RU',
    nativeName: 'Русский',
    flag: '🇷🇺',
    htmlLang: 'ru',
  },
  {
    code: 'sk',
    shortCode: 'SK',
    nativeName: 'Slovenčina',
    flag: '🇸🇰',
    htmlLang: 'sk',
  },
] as const;

export const dictionaries: Record<Locale, Dictionary> = {
  en: mergedEn,
  ru: mergedRu,
  sk: mergedSk,
};

export function isSupportedLocale(value: unknown): value is Locale {
  return value === 'en' || value === 'ru' || value === 'sk';
}

export function detectBrowserLocale(): Locale {
  if (typeof navigator === 'undefined') return DEFAULT_LOCALE;
  const languages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];

  for (const lang of languages) {
    const normalized = lang.toLowerCase().split('-')[0];
    if (isSupportedLocale(normalized)) {
      return normalized;
    }
  }

  return DEFAULT_LOCALE;
}
