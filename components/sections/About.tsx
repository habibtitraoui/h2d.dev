'use client';

import { useI18n } from '../i18n';
import { Reveal } from '../ui/Reveal';

export function About() {
  const { t, lines } = useI18n();
  const title = lines(t('about.title'));
  const stamp = lines(t('about.stamp'));

  return (
    <section className="section section--ruled about" id="about">
      <div className="shell about-inner">
        <Reveal>
          <div className="about-stamp" aria-hidden="true">
            <div>
              <strong>
                H<span>.</span>
              </strong>
              <small>
                {stamp[0]}
                <br />
                {stamp[1]}
              </small>
            </div>
          </div>
        </Reveal>

        <div className="about-copy">
          <p className="eyebrow">{t('about.eyebrow')}</p>
          <h2>
            {title.map((line) => (
              <span key={line} className="title-line">
                {line}
              </span>
            ))}
          </h2>
          <p>{t('about.text1')}</p>
          <p>{t('about.text2')}</p>
          <p className="about-langs">
            <span className="eyebrow about-langs-label">{t('about.speak')}</span>
            <b>{t('about.languages')}</b>
          </p>
        </div>
      </div>
    </section>
  );
}
