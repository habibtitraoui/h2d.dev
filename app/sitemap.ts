import type { MetadataRoute } from 'next';
import { siteUrl as base } from '@/components/data/site';
import { projects } from '@/components/data/portfolio';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, changeFrequency: 'monthly', priority: 1 },
    { url: `${base}/works`, changeFrequency: 'monthly', priority: 0.9 },
    ...projects.map(({ slug }) => ({ url: `${base}/works/${slug}`, changeFrequency: 'monthly' as const, priority: 0.7 })),
  ];
}
