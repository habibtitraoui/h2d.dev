import type { copy } from './copy';
import publicSites from './public-sites.json';

const whatsappUrl = 'https://wa.me/213797394607';

export const profile = {
  name: 'Habib Titraoui',
  brand: 'H2D.dev',
  role: 'Independent software engineer',
  email: 'titraoui.habibe@gmail.com',
  whatsapp: whatsappUrl,
  availability: 'Available for selected projects',
  social: [
    { label: 'GitHub', href: 'https://github.com/habibtitraoui' },
    { label: 'Instagram', href: 'https://www.instagram.com/h2d.dev/' },
    { label: 'WhatsApp', href: whatsappUrl },
    { label: 'Email', href: 'mailto:titraoui.habibe@gmail.com' },
  ],
} as const;

export const services = ['Web apps & SaaS', 'E-commerce', 'Business automation', 'Product design'] as const;

/** Filters map 1:1 to this type — no more string matching on display copy. */
export type Category = 'product' | 'commerce' | 'systems' | 'lab';

/** Where the card visual comes from. `pending` renders an honest labelled frame. */
export type MediaKind = 'screenshot' | 'product-photo' | 'brand-art' | 'pending';

export type Screen = readonly [file: string, en: string, fr: string, ar: string];

export type Project = {
  slug: string;
  title: string;
  category: Category;
  /** Suffix for the i18n keys: projectType<n>, projectDescription<n>. */
  key: keyof typeof copy.en.work.types;
  status: 'live' | 'case-study' | 'local' | 'restricted' | 'source';
  tags: readonly string[];
  /** i18n key of a verified outcome. Omitted when there is no real metric. */
  metricKey?: string;
  href?: string;
  code?: string;
  mediaKind: MediaKind;
  /** Primary 16:10 visual. */
  image?: string;
  /** Multi-screen galleries already in the repo. */
  screens?: readonly Screen[];
  screensDir?: string;
  /** Featured projects get the large cards. Exactly three are featured. */
  featured?: boolean;
};

/**
 * Order matters: strongest and most polished first.
 * Only the first three with `featured: true` are rendered as large cards.
 */
const catalog = [
  {
    slug: 'eduformation',
    title: 'EduFormation',
    category: 'product',
    key: 1,
    status: 'case-study',
    tags: ['Corporate learning', 'Learning paths', 'Live events'],
    mediaKind: 'screenshot',
    image: '/assets/formation-agency/screen-01.webp',
    screensDir: 'formation-agency',
    screens: [
      ['screen-01.webp', 'Platform home', 'Accueil de la plateforme', 'الصفحة الرئيسية للمنصة'],
      ['screen-02.webp', 'Live events', 'Sessions en direct', 'اللقاءات المباشرة'],
      ['screen-05.webp', 'Learning paths', 'Parcours de formation', 'مسارات التعلّم'],
      ['screen-06.webp', 'Course management', 'Gestion des cours', 'إدارة الدورات'],
      ['screen-07.webp', 'Live-event management', 'Gestion des sessions', 'إدارة اللقاءات'],
      ['screen-10.webp', 'Certificate settings', 'Réglages des certificats', 'إعدادات الشهادات'],
      ['screen-11.webp', 'Certificate preview', 'Aperçu du certificat', 'معاينة الشهادة'],
      ['screen-12.webp', 'My certificates', 'Mes certificats', 'شهاداتي'],
    ],
    featured: true,
  },
  {
    slug: 'mercus-ai',
    title: 'Mercus.ai',
    category: 'product',
    key: 4,
    status: 'live',
    metricKey: 'projectOutcome04',
    tags: ['React', 'TypeScript', 'Vite'],
    href: publicSites['mercus-ai'].url,
    code: 'https://github.com/habibtitraoui/mercus.ai',
    mediaKind: 'screenshot',
    image: '/assets/mercus-ai/screen-01.webp',
    screensDir: 'mercus-ai',
    screens: [
      ['screen-01.webp', 'Hero & product value', 'Présentation du produit', 'تقديم المنتج'],
      ['screen-02.webp', 'Problem framing', 'Besoins des équipes', 'احتياجات الفِرق'],
      ['screen-03.webp', 'AI workforce', 'Équipe d’agents IA', 'فريق وكلاء الذكاء الاصطناعي'],
      ['screen-04.webp', 'Onboarding flow', 'Premiers pas', 'خطوات البدء'],
      ['screen-05.webp', 'Demo contact flow', 'Demande de démo', 'طلب عرض توضيحي'],
    ],
    featured: true,
  },
  {
    slug: 'littoral-crm',
    title: 'Littoral Immobilier CRM',
    category: 'systems',
    key: 5,
    status: 'case-study',
    metricKey: 'projectOutcome05',
    tags: ['Airtable', 'No-code architecture', 'CRM design'],
    mediaKind: 'screenshot',
    image: '/assets/littoral-crm/screen-01.webp',
    screensDir: 'littoral-crm',
    screens: [
      ['screen-01.webp', 'CRM dashboard', 'Vue du pipeline commercial', 'نظرة عامة على مسار المبيعات'],
      ['screen-02.webp', 'Tasks & content calendar', 'Calendrier des tâches', 'تقويم المهام والمحتوى'],
      ['screen-04.webp', 'Manager dashboard', 'Vue responsable', 'لوحة المدير'],
    ],
    featured: true,
  },
  {
    slug: 'amaya-dz',
    title: 'AMAYA',
    category: 'commerce',
    key: 10,
    status: 'live',
    tags: ['Next.js', 'Prisma', 'Arabic RTL', 'Tailwind CSS', 'Zod'],
    href: publicSites['amaya-dz'].url,
    code: 'https://github.com/habibtitraoui/amaya_dz',
    mediaKind: 'pending',
  },
  {
    slug: 'outreach-workspace',
    title: 'Outreach workspace',
    category: 'systems',
    key: 2,
    status: 'local',
    tags: ['Python', 'Dashboard', 'Gmail workflow'],
    mediaKind: 'screenshot',
    image: '/assets/outreach-workspace/leads-dashboard.webp',
    screensDir: 'outreach-workspace',
    screens: [
      ['leads-dashboard.webp', 'Leads overview', 'Vue d’ensemble des prospects', 'نظرة عامة على العملاء المحتملين'],
    ],
  },
  {
    slug: 'classy-house',
    title: 'Classy House',
    category: 'commerce',
    key: 3,
    status: 'live',
    tags: ['React', 'TypeScript', 'RTL'],
    href: publicSites['classy-house'].url,
    code: 'https://github.com/habibtitraoui/classy-house',
    mediaKind: 'product-photo',
    image: '/assets/classy-house/product.webp',
  },
  {
    slug: 'legenda-ilia',
    title: 'Legenda Ilia',
    category: 'commerce',
    key: 6,
    status: 'live',
    metricKey: 'projectOutcome06',
    tags: ['Shopify', 'Liquid', 'E-commerce'],
    href: publicSites['legenda-ilia'].url,
    mediaKind: 'screenshot',
    image: '/assets/legenda-ilia/storefront.webp',
  },
  {
    slug: 'maysem-al-sharq',
    title: 'Maysem Al Sharq',
    category: 'commerce',
    key: 7,
    status: 'case-study',
    metricKey: 'projectOutcome07',
    tags: ['WordPress', 'WooCommerce', 'Custom theming'],
    href: publicSites['maysem-al-sharq'].url,
    mediaKind: 'screenshot',
    image: '/assets/maysem-al-sharq/storefront.webp',
  },
  {
    slug: 'puresmile-dental',
    title: 'PureSmile Dental Studio',
    category: 'product',
    key: 8,
    status: 'live',
    tags: ['HTML', 'CSS', 'JavaScript'],
    href: publicSites['puresmile-dental'].url,
    code: 'https://github.com/habibtitraoui/dental_clinic',
    mediaKind: 'screenshot',
    image: '/assets/puresmile-dental/homepage.webp',
  },
  {
    slug: 'voilee',
    title: 'VOILÉE',
    category: 'commerce',
    key: 9,
    status: 'live',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
    href: publicSites['voilee'].url,
    code: 'https://github.com/habibtitraoui/voilee',
    mediaKind: 'screenshot',
    image: '/assets/voilee/storefront.webp',
  },
  {
    slug: 'edu-formation-landing',
    title: 'EduFormation — brand site',
    category: 'product',
    key: 11,
    status: 'live',
    tags: ['React', 'Vite', 'Tailwind CSS', 'TypeScript'],
    href: publicSites['edu-formation-landing'].url,
    code: 'https://github.com/habibtitraoui/EduFormation',
    mediaKind: 'brand-art',
    image: '/assets/edu-formation-landing/desktop.webp',
  },
  {
    slug: 'outreach-dashboard',
    title: 'Outreach dashboard',
    category: 'systems',
    key: 12,
    status: 'restricted',
    tags: ['Node.js', 'Vercel Blob', 'Google APIs'],
    href: 'https://outreach-dashboard-one-lime.vercel.app',
    mediaKind: 'pending',
  },
  {
    slug: 'brahim-cremaillere',
    title: 'Brahim Cremaillère',
    category: 'systems',
    key: 13,
    status: 'restricted',
    tags: ['Next.js', 'Prisma', 'ImageKit', 'TypeScript'],
    /** Client project: live URL only, the repository stays private. */
    href: 'https://brahim-cremaillere.vercel.app',
    mediaKind: 'pending',
  },
  {
    slug: 'h2d-portfolio', title: 'H2D.dev', category: 'product', key: 14, status: 'live',
    tags: ['Next.js', 'React', 'TypeScript'], href: publicSites['h2d-portfolio'].url,
    code: 'https://github.com/habibtitraoui/h2d.dev', mediaKind: 'pending',
  },
  {
    slug: 'click-tour', title: 'Click Tour', category: 'lab', key: 15, status: 'source',
    tags: ['HTML', 'CSS', 'JavaScript'], code: 'https://github.com/habibtitraoui/Click_Tour', mediaKind: 'pending',
  },
  {
    slug: 'gst', title: 'Gestion de Stock', category: 'lab', key: 16, status: 'source',
    tags: ['C#', 'Windows Forms', 'SQL'], code: 'https://github.com/habibtitraoui/gst', mediaKind: 'pending',
  },
  {
    slug: 'tmdb', title: 'TMDB explorer', category: 'lab', key: 17, status: 'source',
    tags: ['React', 'TypeScript', 'Vite'], code: 'https://github.com/habibtitraoui/tmdb', mediaKind: 'pending',
  },
  {
    slug: 'ecommerce', title: 'E-commerce lab', category: 'lab', key: 18, status: 'source',
    tags: ['React', 'Express', 'Mongoose'], code: 'https://github.com/habibtitraoui/ecommerce', mediaKind: 'pending',
  },
  {
    slug: 'p0', title: 'P0 · Solo Leveling Arc', category: 'lab', key: 19, status: 'source',
    tags: ['Python', 'JavaScript', 'C++'], code: 'https://github.com/habibtitraoui/P0', mediaKind: 'pending',
  },
] as const satisfies readonly Project[];

export type ProjectSlug = (typeof catalog)[number]['slug'];
export const projects: readonly (Project & { slug: ProjectSlug })[] = catalog;

export const featuredProjects = projects.filter((project) => project.featured);
export const remainingProjects = projects.filter((project) => !project.featured);

/** Headline numbers for the hero proof row. The count follows `projects`. */
export const proof = {
  projectCount: projects.length,
} as const;

export const process = [
  ['01', 'Understand the friction', 'We get specific about the people, workflow and outcome that matter.'],
  ['02', 'Shape the useful version', 'We prioritize what creates value now and make the scope easy to follow.'],
  ['03', 'Build in the open', 'You see real progress early, test it and steer the important decisions.'],
  ['04', 'Ship with confidence', 'Deployment, handover and a practical plan for what comes next.'],
] as const;

/**
 * PLACEHOLDER CONTENT — replace with real, attributable quotes before launch.
 * Nothing here is a real client statement; the UI labels the block as a placeholder.
 */
export const testimonials = [
  { key: 1, initials: 'PL' },
  { key: 2, initials: 'PL' },
  { key: 3, initials: 'PL' },
] as const;
