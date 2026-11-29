'use client';

import { ArrowDownRight, ArrowLeft, ArrowRight, ArrowUpRight, ImageOff, Pause, Play } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { proof } from '../data/portfolio';
import { useI18n } from '../i18n';
import { BrowserFrame, Shot } from '../ui/BrowserFrame';
import type { CardProject } from '../data/media';

function hostFor(href?: string) {
  if (!href) return 'local build';
  try {
    return new URL(href).host;
  } catch {
    return 'local build';
  }
}

export function Hero({ projects }: { projects: CardProject[] }) {
  const { t, lines } = useI18n();
  /** Every project, strongest first. Ones without a capture show their labelled
   *  placeholder in the frame instead of being dropped from the carousel. */
  const strip = [...projects].sort(
    (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  );
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);

  const advance = useCallback(
    (direction: number) => setActive((current) => (current + direction + strip.length) % strip.length),
    [strip.length],
  );

  // Auto-rotate, but never while hovered, focused, or when reduced motion is requested.
  useEffect(() => {
    if (reduced || paused) return;
    const id = window.setInterval(() => advance(1), 4600);
    return () => window.clearInterval(id);
  }, [advance, paused, reduced]);

  const current = strip[active];
  const hasCapture = Boolean(current?.media?.ready && current.media.src);
  const title = lines(t('hero.title'));

  if (strip.length === 0) return null;

  return (
    <section className="hero shell" id="top">
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="hero-status">
            <i aria-hidden="true" />
            {t('nav.available')}
          </p>

          <h1>
            {title.slice(0, 2).map((line) => (
              <span key={line}>{line}</span>
            ))}
            <span className="accent-line">{title[2]}</span>
          </h1>

          <p className="hero-intro">{t('hero.intro')}</p>

          <div className="hero-cta">
            <a className="btn btn-primary" href="#contact">
              {t('hero.primary')}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <a className="btn btn-ghost" href="#work">
              {t('hero.secondary')}
              <ArrowDownRight size={16} aria-hidden="true" />
            </a>
          </div>

          <div className="proof">
            <div className="proof-item">
              <b dir="ltr">{proof.projectCount}</b>
              <span>{t('hero.proofProjects')}</span>
            </div>
            <div className="proof-item">
              <b dir="ltr">30%</b>
              <span>{t('hero.proofLead')}</span>
            </div>
            <div className="proof-item">
              <b dir="ltr">15%</b>
              <span>{t('hero.proofConversion')}</span>
            </div>
          </div>
          <p className="proof-note">{t('hero.proofNote')}</p>
        </div>

        <div
          className="hero-visual"
          role="group"
          aria-roledescription={t('common.carousel')}
          aria-label={t('hero.visualLabel')}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
        >
          <BrowserFrame
            label={hostFor(current.href)}
            overlay={<span className="frame-tag">{current.title}</span>}
          >
            {hasCapture ? (
              <Shot
                key={current.slug}
                src={current.media!.src!}
                alt={`${current.title} — ${t(`work.types.${current.key}` as 'work.types.1')}`}
                sizes="(max-width: 1080px) 92vw, 560px"
                priority={active === 0}
              />
            ) : (
              <div className="hero-frame-pending">
                <p className="pending-badge">
                  <ImageOff size={12} aria-hidden="true" />
                  {t('work.noCapture')}
                </p>
                <p className="pending-copy">
                  <strong>{current.title}</strong>
                  <span>{t('work.mockupNote')}</span>
                </p>
              </div>
            )}
          </BrowserFrame>

          <div className="hero-strip-bar">
            <div className="hero-caption">
              <span>
                {t('hero.slide')} <strong dir="ltr">{active + 1}</strong> {t('hero.of')}{' '}
                <strong dir="ltr">{strip.length}</strong>
              </span>
              <span className="hero-caption-name" dir="ltr">
                {current.title}
              </span>
            </div>
            <div className="hero-nav">
              <button
                type="button"
                className="icon-btn"
                onClick={() => setPaused((value) => !value)}
                aria-label={paused ? t('hero.play') : t('hero.pause')}
                aria-pressed={paused}
              >
                {paused ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => advance(-1)}
                aria-label={t('hero.prevScreen')}
              >
                <ArrowLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                className="icon-btn"
                onClick={() => advance(1)}
                aria-label={t('hero.nextScreen')}
              >
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="filmstrip" role="group" aria-label={t('hero.visualLabel')}>
            {strip.map((project, index) => {
              const thumb = project.media?.ready ? project.media.src : undefined;
              return (
                <button
                  key={project.slug}
                  type="button"
                  aria-pressed={index === active}
                  aria-label={`${t('common.showScreen')}: ${project.title}`}
                  onClick={() => setActive(index)}
                >
                  {thumb ? (
                    <Shot src={thumb} alt="" sizes="(max-width: 640px) 14vw, 96px" />
                  ) : (
                    <span className="filmstrip-fallback" aria-hidden="true">
                      {project.title.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
