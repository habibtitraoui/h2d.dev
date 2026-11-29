'use client';

import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';
import { profile } from '../data/portfolio';
import { useI18n } from '../i18n';
import { ContactForm } from './ContactForm';

export function Contact() {
  const { t, lines } = useI18n();
  const title = lines(t('contact.title'));

  return (
    <section className="section section--ruled contact" id="contact">
      <div className="shell contact-grid">
        <div>
          <p className="eyebrow">{t('contact.eyebrow')}</p>
          <h2>
            {title[0]}
            <br />
            <span className="hl">{title[1]}</span>
          </h2>
          <p className="contact-copy">{t('contact.text')}</p>

          <div className="contact-direct">
            <span className="label">{t('contact.directEmail')}</span>
            <a href={`mailto:${profile.email}`}>
              <Mail size={15} aria-hidden="true" />
              {profile.email}
            </a>
            <a
              href={`${profile.whatsapp}?text=${encodeURIComponent(t('contact.subject'))}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle size={15} aria-hidden="true" />
              {t('contact.whatsapp')}
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="form-card">
          <h3>{t('contact.formTitle')}</h3>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
