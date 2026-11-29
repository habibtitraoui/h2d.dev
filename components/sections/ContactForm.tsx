'use client';

import { AlertCircle, Check, Send } from 'lucide-react';
import { useId, useState, type FormEvent } from 'react';
import { profile } from '../data/portfolio';
import { useI18n } from '../i18n';

type Errors = { name?: string; email?: string; message?: string };

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

/**
 * No backend exists, so the form validates locally and hands off to the visitor's
 * mail client with the message prefilled. No secrets, no third-party dependency,
 * and the success state only claims what actually happened.
 */
export function ContactForm() {
  const { t } = useI18n();
  const ids = { name: useId(), email: useId(), message: useId(), note: useId() };
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const [values, setValues] = useState({ name: '', email: '', message: '' });

  const validate = (next: typeof values): Errors => {
    const found: Errors = {};
    if (next.name.trim().length < 2) found.name = t('contact.errorName');
    if (!EMAIL_PATTERN.test(next.email.trim())) found.email = t('contact.errorEmail');
    if (next.message.trim().length < 10) found.message = t('contact.errorMessage');
    return found;
  };

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(ids[first as keyof typeof ids])?.focus();
      return;
    }

    const subject = `${t('contact.subject')} — ${values.name.trim()}`;
    const body = [
      `${t('contact.yourMessage')} ${values.name.trim()} <${values.email.trim()}>`,
      '',
      values.message.trim(),
    ].join('\n');

    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <div className="form-success" role="status">
        <span className="icon" aria-hidden="true">
          <Check size={18} />
        </span>
        <div>
          <p>{t('contact.success')}</p>
          <small>
            {t('contact.successHint')}{' '}
            <a href={`mailto:${profile.email}`} style={{ textDecoration: 'underline' }}>
              {profile.email}
            </a>
          </small>
        </div>
        <button type="button" className="btn btn-ghost" onClick={() => setSent(false)}>
          {t('contact.formTitle')}
        </button>
      </div>
    );
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate aria-describedby={ids.note}>
      <p className="form-note" id={ids.note} style={{ marginTop: 0 }}>
        {t('contact.formNote')}
      </p>

      <div className="field" data-invalid={Boolean(errors.name)}>
        <label htmlFor={ids.name}>
          {t('contact.name')} <span>{t('contact.required')}</span>
        </label>
        <input
          id={ids.name}
          name="name"
          type="text"
          autoComplete="name"
          placeholder={t('contact.namePlaceholder')}
          value={values.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? `${ids.name}-error` : undefined}
          onChange={(event) => setValues((current) => ({ ...current, name: event.target.value }))}
          onBlur={() => setErrors((current) => ({ ...current, name: validate(values).name }))}
        />
        {errors.name && (
          <p className="field-error" id={`${ids.name}-error`}>
            <AlertCircle size={13} aria-hidden="true" />
            {errors.name}
          </p>
        )}
      </div>

      <div className="field" data-invalid={Boolean(errors.email)}>
        <label htmlFor={ids.email}>
          {t('contact.email')} <span>{t('contact.required')}</span>
        </label>
        <input
          id={ids.email}
          name="email"
          type="email"
          autoComplete="email"
          inputMode="email"
          dir="ltr"
          placeholder={t('contact.emailPlaceholder')}
          value={values.email}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${ids.email}-error` : undefined}
          onChange={(event) => setValues((current) => ({ ...current, email: event.target.value }))}
          onBlur={() => setErrors((current) => ({ ...current, email: validate(values).email }))}
        />
        {errors.email && (
          <p className="field-error" id={`${ids.email}-error`}>
            <AlertCircle size={13} aria-hidden="true" />
            {errors.email}
          </p>
        )}
      </div>

      <div className="field" data-invalid={Boolean(errors.message)}>
        <label htmlFor={ids.message}>
          {t('contact.message')} <span>{t('contact.required')}</span>
        </label>
        <textarea
          id={ids.message}
          name="message"
          placeholder={t('contact.messagePlaceholder')}
          value={values.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? `${ids.message}-error` : undefined}
          onChange={(event) => setValues((current) => ({ ...current, message: event.target.value }))}
          onBlur={() => setErrors((current) => ({ ...current, message: validate(values).message }))}
        />
        {errors.message && (
          <p className="field-error" id={`${ids.message}-error`}>
            <AlertCircle size={13} aria-hidden="true" />
            {errors.message}
          </p>
        )}
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">
          {t('contact.submit')}
          <Send size={15} aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
