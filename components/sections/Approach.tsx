'use client';

import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '../i18n';
import { Reveal } from '../ui/Reveal';

export function Approach() {
  const { t, lines, list } = useI18n();
  const title = lines(t('process.title'));

  const steps = ([1, 2, 3, 4] as const).map((index) => {
    const [heading, text] = list(`process.steps.${index}` as 'process.steps.1');
    return { index, heading, text };
  });

  return (
    <section className="section section--ruled process" id="process">
      <div className="shell process-inner">
        <div>
          <p className="eyebrow">{t('process.eyebrow')}</p>
          <h2>
            {title[0]}
            <br />
            {title[1]}
          </h2>
          <p className="process-intro">{t('process.text')}</p>
          <p className="process-fit">
            <a className="link-arrow" href="#contact">
              {t('process.fit')}
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </p>
        </div>

        <div className="steps">
          {steps.map((step, index) => (
            <Reveal key={step.index} index={index} as="article" className="step">
              <b dir="ltr">{String(step.index).padStart(2, '0')}</b>
              <div>
                <h3>{step.heading}</h3>
                <p>{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
