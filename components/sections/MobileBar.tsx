'use client';

import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useI18n } from '../i18n';

/** Sticky mobile conversion bar; the desktop equivalent floats bottom-right. */
export function MobileBar() {
  const { t } = useI18n();
  return (
    <>
      <div className="mobile-bar">
        <a className="btn btn-primary" href="#contact">
          {t('nav.talk')}
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <a
          className="icon-btn"
          href={profile.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t('contact.whatsapp')}
        >
          <MessageCircle size={19} aria-hidden="true" />
        </a>
      </div>

      <a className="desktop-float" href="#contact">
        {t('nav.talk')}
        <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </>
  );
}
