import { describe, expect, it } from 'vitest';
import {
  DEFAULT_LOCALE,
  LANGUAGE_OPTIONS,
  dictionaries,
  isSupportedLocale,
} from '@/locales';

function collectKeyPaths(obj: unknown, prefix = ''): string[] {
  if (Array.isArray(obj)) {
    return obj.flatMap((item, index) =>
      collectKeyPaths(item, `${prefix}[${index}]`)
    );
  }
  if (obj !== null && typeof obj === 'object') {
    return Object.entries(obj as Record<string, unknown>).flatMap(
      ([key, value]) => {
        const nextPrefix = prefix ? `${prefix}.${key}` : key;
        return collectKeyPaths(value, nextPrefix);
      }
    );
  }
  return [prefix];
}

function collectStringValues(obj: unknown): string[] {
  if (Array.isArray(obj)) {
    return obj.flatMap(collectStringValues);
  }
  if (obj !== null && typeof obj === 'object') {
    return Object.values(obj as Record<string, unknown>).flatMap(
      collectStringValues
    );
  }
  return typeof obj === 'string' ? [obj] : [];
}

describe('Multilingual locale dictionaries', () => {
  it('supports exactly English, Russian, and Slovak with English default', () => {
    expect(DEFAULT_LOCALE).toBe('en');
    expect(LANGUAGE_OPTIONS.map((o) => o.code)).toEqual(['en', 'ru', 'sk']);
    expect(isSupportedLocale('en')).toBe(true);
    expect(isSupportedLocale('ru')).toBe(true);
    expect(isSupportedLocale('sk')).toBe(true);
    expect(isSupportedLocale('fr')).toBe(false);
    expect(isSupportedLocale(null)).toBe(false);
  });

  it('has identical translation key structures across en, ru, and sk', () => {
    const enKeys = collectKeyPaths(dictionaries.en).sort();
    const ruKeys = collectKeyPaths(dictionaries.ru).sort();
    const skKeys = collectKeyPaths(dictionaries.sk).sort();

    expect(ruKeys).toEqual(enKeys);
    expect(skKeys).toEqual(enKeys);
  });

  it('contains non-empty translated strings for every key in en, ru, and sk', () => {
    for (const locale of ['en', 'ru', 'sk'] as const) {
      const values = collectStringValues(dictionaries[locale]);
      expect(values.length).toBeGreaterThan(50);
      for (const value of values) {
        expect(value.trim().length).toBeGreaterThan(0);
      }
    }
  });
});
