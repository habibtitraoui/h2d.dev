#!/usr/bin/env node
/** Photograph only reviewed public landing pages. Never sign in, click CTAs or submit forms. */
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../', import.meta.url));
const sites = JSON.parse(await readFile(new URL('../components/data/public-sites.json', import.meta.url), 'utf8'));
const output = process.env.SHOTS_OUTPUT_DIR || path.join(root, 'public/assets');
const args = process.argv.slice(2);
const slugs = args.filter((arg) => arg !== '--all');
for (const slug of slugs) {
  if (!Object.hasOwn(sites, slug)) throw new Error(`Not a reviewed public page: ${slug}`);
}
const viewports = { desktop: { width: 1440, height: 900 }, mobile: { width: 390, height: 844 } };
const queue = (slugs.length ? slugs : Object.keys(sites)).filter((slug) => args.includes('--all') ||
  Object.keys(viewports).some((name) => !existsSync(path.join(output, slug, `live-${name}.webp`))));

async function photograph(browser, site, viewport, isMobile) {
  const page = await browser.newPage({ viewport, isMobile, hasTouch: isMobile, deviceScaleFactor: 1,
    colorScheme: 'light', reducedMotion: 'reduce', serviceWorkers: 'block', acceptDownloads: false });
  try {
    await page.route('**/*', (route) => ['GET', 'HEAD'].includes(route.request().method()) ? route.continue() : route.abort());
    const response = await page.goto(site.url, { waitUntil: 'domcontentloaded', timeout: 30000 });
    if (!response?.ok()) throw new Error(`HTTP ${response?.status() ?? 'unavailable'}`);
    const url = new URL(page.url());
    if (url.protocol !== 'https:' || url.hostname.replace(/^www\./, '') !== new URL(site.url).hostname || /login|sign-in|admin|dashboard/i.test(url.pathname)) {
      throw new Error('Not the public landing page');
    }
    await page.waitForFunction((identity) => {
      const text = document.body.innerText;
      return text.trim().length > 100 && new RegExp(identity, 'i').test(document.title + ' ' + text);
    }, site.identity, { timeout: 8000 });
    if (await page.locator('input[type=password]:visible').count() ||
        /just a moment|security checkpoint|access denied|deployment not found|application error|domain (is )?for sale/i.test(await page.title())) {
      throw new Error('Sign-in, challenge or error page — not captured');
    }
    await page.waitForLoadState('load', { timeout: 7000 }).catch(() => {});
    await page.waitForTimeout(1200); // let fonts, above-the-fold images and entrance motion settle
    // Playwright writes PNG or JPEG, not WebP. Encode the actual browser pixels.
    return await sharp(await page.screenshot({ type: 'png', animations: 'disabled', timeout: 12000 })).webp({ quality: 84 }).toBuffer();
  } finally {
    await page.close();
  }
}

if (queue.length) {
  const browser = await chromium.launch();
  try {
    for (const slug of queue) {
      try {
        const captures = [];
        for (const [name, viewport] of Object.entries(viewports)) {
          captures.push([name, await photograph(browser, sites[slug], viewport, name === 'mobile')]);
        }
        const dir = path.join(output, slug);
        await mkdir(dir, { recursive: true });
        for (const [name, buffer] of captures) await writeFile(path.join(dir, `live-${name}.webp`), buffer);
        console.log(`Captured ${slug}: desktop + mobile`);
      } catch (error) {
        console.error(`Skipped ${slug}: ${error.message.split('\n')[0]}`);
        process.exitCode = 1;
      }
    }
  } finally {
    await browser.close();
  }
} else {
  console.log('All requested captures exist. Use --all to refresh.');
}
