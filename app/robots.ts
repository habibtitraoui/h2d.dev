import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: 'https://h2d.dev/sitemap.xml',
    host: 'https://h2d.dev',
  };
}
