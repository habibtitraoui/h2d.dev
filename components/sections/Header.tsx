'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';
import { LanguageSwitcher, ThemeToggle } from '../ui/ThemeControls';

const links = [
  { href: '/works', key: 'nav.work' },
  { href: '/#process', key: 'nav.process' },
  { href: '/#about', key: 'nav.about' },
] as const;

export function Header() {
  const { t } = useI18n();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 860) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      document.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  return (
    <header className="site-header" data-scrolled={scrolled}>
      <div className="header-inner shell">
        <Link className="brand" href="/" onClick={() => setOpen(false)} aria-label="H2D.dev — home">
          H2D<span className="dot">.</span>
          <small>dev</small>
        </Link>

        <nav className="nav" aria-label={t('nav.mainNav')}>
          {links.map((link) => (
            <Link key={link.href} className="nav-link" aria-current={link.href === path ? 'page' : path.startsWith(`${link.href}/`) ? 'location' : undefined} href={link.href}>
              {t(link.key)}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <LanguageSwitcher />
          <ThemeToggle />
          <Link className="btn btn-primary" href="/#contact">
            {t('nav.talk')}
            <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <button
            type="button"
            className="icon-btn nav-toggle"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={t(open ? 'nav.closeNav' : 'nav.openNav')}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>

      <div className="mobile-menu" id="mobile-menu" data-open={open}>
        <nav aria-label={t('nav.mainNav')}>
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
              {t(link.key)}
            </Link>
          ))}
          <Link href="/#contact" onClick={() => setOpen(false)}>
            {t('nav.talk')} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          <div className="menu-foot">
            <span className="eyebrow" style={{ margin: 0 }}>
              {t('nav.available')}
            </span>
          </div>
        </nav>
      </div>
    </header>
  );
}
