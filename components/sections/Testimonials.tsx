'use client';

import { Quote } from 'lucide-react';
import { testimonials } from '../data/portfolio';
import { useI18n } from '../i18n';
import { Reveal } from '../ui/Reveal';

/**
 * PLACEHOLDER BLOCK.
 * Every quote lives in i18n under `testimonials.items.*` and is written as
 * bracketed placeholder copy. Replace with verified, attributable quotes.
 */
export function Testimonials() {
  const { t, lines } = useI18n();
  const title = lines(t('testimonials.title'));

  return (
    <section className="section section--ruled testimonials" aria-labelledby="testimonials-title">
      <div className="shell">
        <div className="testimonial-head">
          <div>
            <p className="eyebrow">{t('testimonials.eyebrow')}</p>
            <h2 id="testimonials-title">
              {title[0]}
              <br />
              {title[1]}
            </h2>
          </div>
          <p className="badge-placeholder">
            <Quote size={12} aria-hidden="true" />
            {t('testimonials.placeholderBadge')}
          </p>
        </div>

        <div className="testimonial-grid">
          {testimonials.map((item, index) => (
            <Reveal key={item.key} index={index} as="figure" className="testimonial">
              <blockquote>
                {t(`testimonials.items.${item.key}.quote` as 'testimonials.items.1.quote')}
              </blockquote>
              <footer>
                <span className="avatar" aria-hidden="true">
                  {item.initials}
                </span>
                <div>
                  <b>{t(`testimonials.items.${item.key}.name` as 'testimonials.items.1.name')}</b>
                  <span>{t(`testimonials.items.${item.key}.role` as 'testimonials.items.1.role')}</span>
                </div>
              </footer>
            </Reveal>
          ))}
        </div>

        <p className="placeholder-note">{t('testimonials.placeholderNote')}</p>
      </div>
    </section>
  );
}
