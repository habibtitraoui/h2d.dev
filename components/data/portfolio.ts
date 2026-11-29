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
export type Category = 'product' | 'commerce' | 'systems';

/** Where the card visual comes from. `pending` renders an honest labelled frame. */
export type MediaKind = 'screenshot' | 'product-photo' | 'pending';

export type Screen = readonly [file: string, caption: string];

export type Project = {
  slug: string;
  title: string;
  category: Category;
  /** Suffix for the i18n keys: projectType<n>, projectDescription<n>. */
  key: number;
  status: 'live' | 'case-study' | 'local';
  tags: readonly string[];
  /** i18n key of a verified outcome. Omitted when there is no real metric. */
  metricKey?: string;
  href?: string;
  code?: string;
  mediaKind: MediaKind;
  /** Primary 16:10 visual. */
  image?: string;
  /** Secondary mobile capture, shown inside the same browser frame on hover. */
  mobile?: string;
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
export const projects: readonly Project[] = [
  {
    slug: 'eduformation',
    title: 'EduFormation',
    category: 'product',
    key: 1,
    status: 'live',
    tags: ['Corporate learning', 'Learning paths', 'Live events'],
    href: 'https://edu-formation.vercel.app',
    mediaKind: 'screenshot',
    image: '/assets/formation-agency/screen-01.webp',
    screensDir: 'formation-agency',
    screens: [
      ['screen-01.webp', 'Platform home'],
      ['screen-02.webp', 'Live events'],
      ['screen-03.webp', 'Learner progress'],
      ['screen-04.webp', 'Admin dashboard'],
      ['screen-05.webp', 'Learning paths'],
      ['screen-06.webp', 'Course management'],
      ['screen-07.webp', 'Live-event management'],
      ['screen-08.webp', 'Learner analytics'],
      ['screen-09.webp', 'Account management'],
      ['screen-10.webp', 'Certificate settings'],
      ['screen-11.webp', 'Certificate preview'],
      ['screen-12.webp', 'My certificates'],
      ['screen-13.webp', 'Profile settings'],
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
    tags: ['React', 'TypeScript', 'REST APIs'],
    href: 'https://mercus-ai-lime.vercel.app/',
    code: 'https://github.com/habibtitraoui/mercus.ai',
    mediaKind: 'screenshot',
    image: '/assets/mercus-ai/screen-01.webp',
    screensDir: 'mercus-ai',
    screens: [
      ['screen-01.webp', 'Hero & product value'],
      ['screen-02.webp', 'Problem framing'],
      ['screen-03.webp', 'AI workforce'],
      ['screen-04.webp', 'Onboarding flow'],
      ['screen-05.webp', 'Demo contact flow'],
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
      ['screen-01.webp', 'CRM dashboard'],
      ['screen-02.webp', 'Tasks & content calendar'],
      ['screen-03.webp', 'Leads management'],
      ['screen-04.webp', 'Manager dashboard'],
      ['screen-05.webp', 'Sales Kanban'],
      ['screen-06.webp', 'Content Kanban'],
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
    href: 'https://amaya-dz.vercel.app',
    code: 'https://github.com/habibtitraoui/amaya_dz',
    mediaKind: 'pending',
    image: '/assets/amaya-dz/desktop.webp',
    mobile: '/assets/amaya-dz/mobile.webp',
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
      ['leads-dashboard.webp', 'Leads overview'],
      ['lead-list.webp', 'Lead list'],
      ['email-templates.webp', 'Email templates'],
      ['activity.webp', 'Activity log'],
    ],
  },
  {
    slug: 'classy-house',
    title: 'Classy House',
    category: 'commerce',
    key: 3,
    status: 'live',
    tags: ['React', 'TypeScript', 'RTL'],
    href: 'https://classy-house.vercel.app',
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
    href: 'https://legendailia.com/',
    mediaKind: 'screenshot',
    image: '/assets/legenda-ilia/storefront.webp',
  },
  {
    slug: 'maysem-al-sharq',
    title: 'Maysem Al Sharq',
    category: 'commerce',
    key: 7,
    status: 'live',
    metricKey: 'projectOutcome07',
    tags: ['WordPress', 'WooCommerce', 'Custom theming'],
    href: 'https://maysemalsharq.com/',
    mediaKind: 'screenshot',
    image: '/assets/maysem-al-sharq/storefront.webp',
  },
  {
    slug: 'puresmile-dental',
    title: 'PureSmile Dental Studio',
    category: 'product',
    key: 8,
    status: 'live',
    tags: ['Responsive design', 'Dental care', 'Appointment booking'],
    href: 'https://dentalclinic-nine-swart.vercel.app/',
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
    href: 'https://voilee.vercel.app/',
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
    href: 'https://edu-formation.vercel.app',
    code: 'https://github.com/habibtitraoui/EduFormation',
    mediaKind: 'pending',
    image: '/assets/edu-formation-landing/desktop.webp',
    mobile: '/assets/edu-formation-landing/mobile.webp',
  },
  {
    slug: 'outreach-dashboard',
    title: 'Outreach dashboard',
    category: 'systems',
    key: 12,
    status: 'live',
    tags: ['Node.js', 'Vercel Blob', 'Google APIs'],
    href: 'https://outreach-dashboard-one-lime.vercel.app',
    code: 'https://github.com/habibtitraoui/outreach-dashboard',
    mediaKind: 'pending',
    image: '/assets/outreach-dashboard/desktop.webp',
    mobile: '/assets/outreach-dashboard/mobile.webp',
  },
  {
    slug: 'brahim-cremaillere',
    title: 'Brahim Cremaillère',
    category: 'systems',
    key: 13,
    status: 'live',
    tags: ['Next.js', 'Prisma', 'ImageKit', 'TypeScript'],
    /** Client project: live URL only, the repository stays private. */
    href: 'https://brahim-cremaillere.vercel.app',
    mediaKind: 'pending',
    image: '/assets/brahim-cremaillere/desktop.webp',
    mobile: '/assets/brahim-cremaillere/mobile.webp',
  },
] as const;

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
