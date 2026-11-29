'use client';

import { Monitor, Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';
import { languageNames, languageShort, languages, type Language, useI18n } from '../i18n';

type Mode = 'light' | 'dark' | 'system';
const STORAGE_KEY = 'h2d-theme';

const order: Mode[] = ['system', 'light', 'dark'];

function applyMode(mode: Mode) {
  const root = document.documentElement;
  if (mode === 'system') delete root.dataset.theme;
  else root.dataset.theme = mode;
}

/**
 * One button that cycles system → light → dark.
 * The first state is "system", so a fresh visitor gets exactly what their OS asks for.
 */
export function ThemeToggle() {
  const { t } = useI18n();
  const [mode, setMode] = useState<Mode>('system');
  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      const saved: Mode = stored === 'light' || stored === 'dark' ? stored : 'system';
      setMode(saved);
      applyMode(saved);
    } catch { /* The CSS system theme works without storage. */ }
  }, []);

  const next = order[(order.indexOf(mode) + 1) % order.length];
  const cycle = () => {
    setMode(next);
    applyMode(next);
    try {
      if (next === 'system') window.localStorage.removeItem(STORAGE_KEY);
      else window.localStorage.setItem(STORAGE_KEY, next);
    } catch { /* Keep the in-memory choice. */ }
  };
  const Icon = mode === 'system' ? Monitor : mode === 'dark' ? Moon : Sun;
  const label = t(next === 'system' ? 'nav.themeSystem' : next === 'dark' ? 'nav.themeDark' : 'nav.themeLight');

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
