'use client';

import { Expand } from 'lucide-react';
import { useState } from 'react';
import type { GalleryImage } from '../data/media';
import { useI18n } from '../i18n';
import { Shot } from '../ui/BrowserFrame';

/** The first screen is present in the prerendered HTML; never flatten portrait shots into landscape crops. */
export function ScreenGallery({ title, images }: { title: string; images: GalleryImage[] }) {
  const { t, language } = useI18n();
  const [active, setActive] = useState(0);
  const selected = images[active];
  const label = (image: GalleryImage) => image.caption?.[language] ?? t(`archive.${image.kind}`);
  return (
    <section className="record-gallery" aria-labelledby="screens-title">
      <div className="panel-title"><h2 id="screens-title">{t('archive.gallery')}</h2><span className="folio-label" dir="ltr">{String(active + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}</span></div>
      <figure>
        <div className="gallery-stage" data-portrait={selected.kind === 'liveMobile'}>
          <div className="gallery-pixels"><Shot key={selected.src} src={selected.src} alt={`${title} — ${label(selected)}`} sizes={selected.kind === 'liveMobile' ? '390px' : '(max-width: 740px) 92vw, 820px'} priority={active === 0} /></div>
        </div>
        <figcaption>
          <div aria-live="polite"><b>{label(selected)}</b>{selected.caption && <small>{t(`archive.${selected.kind}`)}</small>}</div>
          <a href={selected.src} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label={`${t('archive.fullSize')} (${t('common.newTab')})`} title={t('archive.fullSize')}><Expand size={16} aria-hidden="true" /></a>
        </figcaption>
      </figure>
      {images.length > 1 && <div className="gallery-strip" role="group" aria-label={t('archive.gallery')}>
        {images.map((image, i) => <button type="button" key={image.src} aria-label={`${i + 1}. ${label(image)}`} title={label(image)} aria-pressed={i === active} onClick={() => setActive(i)}>
          <Shot src={image.src} alt="" sizes="76px" /><span aria-hidden="true" dir="ltr">{String(i + 1).padStart(2, '0')}</span>
        </button>)}
      </div>}
    </section>
  );
}
