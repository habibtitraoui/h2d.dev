'use client';

import { useI18n } from '../i18n';

export function Services() {
  const { t, list } = useI18n();
  const items = list('services.strip');

  return (
    <section className="service-strip" aria-label={t('services.label')}>
      <div className="shell service-inner">
        <p className="eyebrow service-label">{t('services.label')}</p>
        <ul className="service-list">
          {items.map((item, index) => (
            <li key={item}>
              <b dir="ltr">{String(index + 1).padStart(2, '0')}</b>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
