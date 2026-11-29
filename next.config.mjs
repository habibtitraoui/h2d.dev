import { fileURLToPath } from 'node:url';

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  turbopack: {
    root: fileURLToPath(new URL('.', import.meta.url)),
  },
  images: {
    // AVIF first, WebP fallback — every project capture goes through next/image.
    formats: ['image/avif', 'image/webp'],
    // Long cache for immutable screenshots.
    minimumCacheTTL: 2678400,
  },
};

export default nextConfig;
