import type { Metadata } from 'next';

export function workMetadata(path: string, title: string, description: string, image = '/opengraph-image.png'): Metadata {
  return {
    title, description, alternates: { canonical: path },
    openGraph: { type: 'website', siteName: 'H2D.dev', url: path, title, description, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}
