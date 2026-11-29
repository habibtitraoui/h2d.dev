'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { languageNames, languageShort, languages, type Language, useI18n } from '../i18n';

type Mode = 'light' | 'dark' | 'system';
const STORAGE_KEY = 'h2d-theme';

const order: Mode[] = ['system', 'light', 'dark'];

function applyMode(mode: Mode) {
  const root = document.documentElement;
  if (mode === 'system') delete root.dataset.theme;
  else root.dataset.theme = mode;
}

function systemsPrefersDark() {
  return window.matchMedia('(prefers-color-scheme: dark)').matches;
}

/**
 * One button that cycles system → light → dark.
 * The first state is "system", so a fresh visitor gets exactly what their OS asks for.
 */
export function ThemeToggle() {
  const { t } = useI18n();
  const [mode, setMode] = useState<Mode>('system');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    const initial: Mode = stored === 'light' || stored === 'dark' ? stored : 'system';
    setMode(initial);
    setMounted(true);
  }, []);

  const cycle = useCallback(() => {
    setMode((current) => {
      const next = order[(order.indexOf(current) + 1) % order.length];
      applyMode(next);
      try {
        if (next === 'system') window.localStorage.removeItem(STORAGE_KEY);
        else window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        /* ignore blocked storage */
      }
      return next;
    });
  }, []);

  // Follow the OS while in "system" mode.
  useEffect(() => {
    if (mode !== 'system') return;
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => {
      /* nothing to store — CSS media query already handles it */
      document.documentElement.dataset.theme = media.matches ? 'dark' : 'light';
    };
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, [mode]);

  const resolved = mode === 'system' && mounted ? (systemsPrefersDark() ? 'dark' : 'light') : mode;
  const Icon = mode === 'system' ? Monitor : resolved === 'dark' ? Sun : Moon;

  const label =
    mode === 'system'
      ? t('nav.theme')
      : mode === 'dark'
        ? t('nav.themeLight')
        : t('nav.themeDark');

  return (
    <button
      type="button"
      className="icon-btn"
      onClick={cycle}
      aria-label={label}
      title={label}
      data-mode={mode}
    >
      <Icon size={17} aria-hidden="true" />
    </button>
  );
}

/** Always-visible three-option language switch. */
export function LanguageSwitcher() {
  const { language, setLanguage } = useI18n();
  return (
    <div className="lang" role="group" aria-label={languageNames[language]}>
      {languages.map((option: Language) => (
        <button
          key={option}
          type="button"
          lang={option}
          aria-pressed={language === option}
          aria-label={languageNames[option]}
          onClick={() => setLanguage(option)}
        >
          {languageShort[option]}
        </button>
      ))}
    </div>
  );
}
