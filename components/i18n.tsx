'use client';

import { copy } from './data/copy';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type Language = 'en' | 'fr' | 'ar';

export const languages: Language[] = ['en', 'fr', 'ar'];
export const languageNames: Record<Language, string> = { en: 'English', fr: 'Français', ar: 'العربية' };
export const languageShort: Record<Language, string> = { en: 'EN', fr: 'FR', ar: 'AR' };

/** Deep readonly lookup helpers — every string above is reachable with a typed path. */
type Copy = (typeof copy)['en'];
type Keys<T> = keyof T & (string | number);
type Leaves<T, Prefix extends string = ''> = {
  [K in Keys<T>]: T[K] extends readonly unknown[]
    ? `${Prefix}${K}`
    : T[K] extends object
      ? Leaves<T[K], `${Prefix}${K}.`>
      : `${Prefix}${K}`;
}[Keys<T>];

export type CopyKey = Leaves<Copy>;

type I18n = {
  language: Language;
  setLanguage: (language: Language) => void;
  /** Typed path into the copy object, e.g. `t('work.title')`. */
  t: (key: CopyKey) => string;
  /** Same lookup for values that are arrays (footer strips, steps, social labels). */
  list: (key: CopyKey) => readonly string[];
  dir: 'ltr' | 'rtl';
  /** Replaces `|` markers with a line breakable span. */
  lines: (value: string) => string[];
};

const I18nContext = createContext<I18n | null>(null);

function read(source: unknown, path: string): unknown {
  return path.split('.').reduce<unknown>((value, part) => {
    if (value && typeof value === 'object') return (value as Record<string, unknown>)[part];
    return undefined;
  }, source);
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('h2d-language');
      if (saved === 'fr' || saved === 'ar' || saved === 'en') setLanguageState(saved);
    } catch { /* English remains available when storage is blocked. */ }
  }, []);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
    try {
      window.localStorage.setItem('h2d-language', next);
    } catch {
      /* storage can be blocked; the language still applies for this visit */
    }
    const root = document.documentElement;
    root.lang = next;
    root.dir = next === 'ar' ? 'rtl' : 'ltr';
  }, []);

  const value = useMemo<I18n>(() => {
    const dictionary = copy[language];
    return {
      language,
      setLanguage,
      dir: language === 'ar' ? 'rtl' : 'ltr',
      t: (key) => {
        const found = read(dictionary, key);
        return typeof found === 'string' ? found : (read(copy.en, key) as string | undefined) ?? key;
      },
      list: (key) => {
        const found = read(dictionary, key);
        return Array.isArray(found) ? (found as readonly string[]) : [];
      },
      lines: (text) => text.split('|'),
    };
  }, [language, setLanguage]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) throw new Error('useI18n must be used inside LanguageProvider');
  return context;
}

/** Language metadata for the static shell (metadata, JSON-LD, html attributes). */
export function metaFor(language: Language) {
  return copy[language].meta;
}
