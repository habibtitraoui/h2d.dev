import { cp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';

/**
 * Legacy static build helper, kept for reference only.
 * The site is a Next.js app now: `npm run build` is the real build.
 * This script only copies whatever of the old static files still exists.
 */
const root = new URL('./', import.meta.url);
const output = new URL('./dist/', import.meta.url);
const legacyFiles = ['index.html', 'styles.css', 'script.js', 'favicon.svg'];

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });

for (const file of legacyFiles) {
  const source = new URL(file, root);
  if (existsSync(source)) await cp(source, new URL(file, output));
}

const legacyAssets = new URL('./assets/', root);
if (existsSync(legacyAssets)) {
  await cp(legacyAssets, new URL('./assets/', output), { recursive: true });
}

console.log('Legacy static snapshot written to dist/ (the Next.js build is `npm run build`).');
