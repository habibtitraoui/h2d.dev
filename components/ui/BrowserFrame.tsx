import Image from 'next/image';
import type { ReactNode } from 'react';

type BrowserFrameProps = {
  /** Shown in the URL pill. Kept short; it is environment chrome, not a real path. */
  label: string;
  children: ReactNode;
  /** Overlay rendered inside the screen area (badges, controls). */
  overlay?: ReactNode;
  className?: string;
};

/**
 * The one browser frame used by every screenshot on the site.
 * Keeping it in a single component is what makes the mockups consistent.
 */
export function BrowserFrame({ label, children, overlay, className = '' }: BrowserFrameProps) {
  return (
    <div className={`frame ${className}`.trim()}>
      <div className="frame-bar" aria-hidden="true">
        <span className="frame-dots">
          <i />
          <i />
          <i />
        </span>
        <span className="frame-url">{label}</span>
      </div>
      <div className="frame-screen">
        {children}
        {overlay}
      </div>
    </div>
  );
}

type ShotProps = {
  src: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  position?: string;
};

/** A screenshot inside the frame. next/image serves AVIF/WebP automatically. */
export function Shot({ src, alt, sizes, priority = false, position }: ShotProps) {
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      quality={75}
      priority={priority}
      loading={priority ? undefined : 'lazy'}
      decoding="async"
      style={position ? { objectPosition: position } : undefined}
    />
  );
}
