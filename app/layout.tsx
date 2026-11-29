import './globals.css';
import './rtl.css';
import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { siteUrl } from '@/components/data/site';
import { SiteShell } from '@/components/SiteShell';
import { LANGUAGE_BOOTSTRAP } from '@/components/data/language-bootstrap';
import { profile, projects } from '@/components/data/portfolio';

const display = localFont({
  src: './fonts/bricolage-grotesque-latin.woff2',
  weight: '200 800',
  display: 'swap',
  variable: '--font-bricolage',
  preload: true,
  fallback: ['Georgia', 'Times New Roman', 'serif'],
  adjustFontFallback: false,
});

const body = localFont({
  src: './fonts/dm-sans-latin.woff2',
  weight: '100 1000',
  display: 'swap',
  variable: '--font-dm-sans',
  preload: true,
  fallback: ['system-ui', 'Segoe UI', 'Arial', 'sans-serif'],
  adjustFontFallback: false,
});

const arabic = localFont({
  src: './fonts/cairo-arabic.woff2',
  weight: '200 1000',
  display: 'swap',
  variable: '--font-cairo',
  /* Only downloaded when Arabic glyphs are actually rendered. */
  preload: false,
  fallback: ['Segoe UI', 'Tahoma', 'Arial', 'sans-serif'],
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'H2D.dev — Habib Titraoui, independent software engineer',
    template: '%s · H2D.dev',
  },
  description:
    'Habib Titraoui builds useful web apps, e-commerce and business automation for real workflows. Independent engineer, working in English, French and Arabic.',
  applicationName: 'H2D.dev',
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  publisher: profile.name,
  keywords: [
    'Habib Titraoui',
    'H2D.dev',
    'freelance software engineer',
    'web app development',
    'SaaS development',
    'e-commerce development',
    'business automation',
    'Next.js developer Algeria',
  ],
  alternates: {
    canonical: '/',
    languages: { en: '/', fr: '/', ar: '/' },
  },
  openGraph: {
    type: 'website',
    url: siteUrl,
    siteName: 'H2D.dev',
    title: 'H2D.dev — I make useful software real.',
    description:
      'Independent software engineering by Habib Titraoui: web apps, SaaS, e-commerce and business automation, built around real workflows.',
    locale: 'en_US',
    alternateLocale: ['fr_FR', 'ar_DZ'],
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'H2D.dev — Habib Titraoui, independent software engineer',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'H2D.dev — I make useful software real.',
    description: 'Web apps, SaaS, e-commerce and business automation, built around real workflows.',
    images: ['/opengraph-image.png'],
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  category: 'technology',
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#faf8f5' },
    { media: '(prefers-color-scheme: dark)', color: '#0d0b0a' },
  ],
  colorScheme: 'light dark',
};

/** Applies the saved theme before first paint so there is no flash. */
const THEME_BOOTSTRAP = `
(function(){try{
  var t=localStorage.getItem('h2d-theme');
  if(t!=='light'&&t!=='dark')t=null;
  if(t)document.documentElement.dataset.theme=t;
}catch(e){}})();
`;

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': `${siteUrl}/#person`,
      name: profile.name,
      alternateName: 'H2D.dev',
      url: siteUrl,
      email: `mailto:${profile.email}`,
      jobTitle: 'Independent software engineer',
      description:
        'Independent software engineer building web apps, SaaS products, e-commerce and business automation for real workflows.',
      knowsAbout: ['Web application development', 'SaaS', 'E-commerce', 'Business automation', 'Product design'],
      knowsLanguage: ['en', 'fr', 'ar'],
      sameAs: ['https://github.com/habibtitraoui', 'https://www.instagram.com/h2d.dev/'],
      address: { '@type': 'PostalAddress', addressCountry: 'DZ' },
    },
    {
      '@type': 'WebSite',
      '@id': `${siteUrl}/#website`,
      url: siteUrl,
      name: 'H2D.dev',
      inLanguage: ['en', 'fr', 'ar'],
      publisher: { '@id': `${siteUrl}/#person` },
    },
    {
      '@type': 'ItemList',
      name: 'Works',
      url: `${siteUrl}/works`,
      numberOfItems: projects.length,
      itemListElement: projects.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: project.title,
        url: `${siteUrl}/works/${project.slug}`,
      })),
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html suppressHydrationWarning lang="en" dir="ltr" className={`${display.variable} ${body.variable} ${arabic.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP }} />
        <script dangerouslySetInnerHTML={{ __html: LANGUAGE_BOOTSTRAP }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
