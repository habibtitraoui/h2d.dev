#!/usr/bin/env node
/**
 * Capture real desktop + mobile screenshots for portfolio projects.
 *
 *   npm i -D playwright && npx playwright install chromium
 *   npm run shots                 # every pending project
 *   npm run shots -- amaya-dz     # just one
 *   npm run shots -- --all        # re-capture everything, including existing shots
 *
 * Output (16:10, WebP, saved where the site expects them):
 *   public/assets/<slug>/desktop.webp
 *   public/assets/<slug>/mobile.webp
 *
 * The site upgrades a card automatically as soon as the desktop file exists
 * (see components/data/media.ts), so no code change is needed after a capture.
 * Nothing here runs at build time — it is a local, manual step.
 */
import { mkdir, access } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const outputRoot = path.join(root, 'public', 'assets');

/** Keep this list in sync with components/data/portfolio.ts. */
const targets = [
  { slug: 'amaya-dz', url: 'https://amaya-dz.vercel.app', waitFor: 2500 },
  { slug: 'edu-formation-landing', url: 'https://edu-formation.vercel.app', waitFor: 2000 },
  { slug: 'outreach-dashboard', url: 'https://outreach-dashboard-one-lime.vercel.app', waitFor: 2500 },
  { slug: 'brahim-cremaillere', url: 'https://brahim-cremaillere.vercel.app', waitFor: 2500 },
];

const args = process.argv.slice(2);
const all = args.includes('--all');
const only = args.filter((arg) => !arg.startsWith('--'));

async function exists(file) {
  try {
    await access(file);
    return true;
  } catch {
    return false;
  }
}

async function loadPlaywright() {
  try {
    return await import('playwright');
  } catch {
    console.error(
      '\nPlaywright is not installed. Run:\n\n  npm i -D playwright\n  npx playwright install chromium\n',
    );
    process.exit(1);
  }
}

/** Accept cookie/consent banners where they exist, without guessing selectors too hard. */
const DISMISS = [
  'button:has-text("Accept")',
  'button:has-text("Accepter")',
  'button:has-text("قبول")',
  'button:has-text("Tout accepter")',
  '[aria-label="Close"]',
];

async function capture(browser, target) {
  const dir = path.join(outputRoot, target.slug);
  const desktopFile = path.join(dir, 'desktop.webp');
  const mobileFile = path.join(dir, 'mobile.webp');

  if (!all && (await exists(desktopFile))) {
    console.log(`· ${target.slug}: desktop shot already exists, skipping (use --all to re-capture)`);
    return;
  }

  await mkdir(dir, { recursive: true });
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    locale: 'en-US',
    colorScheme: 'light',
  });

  try {
    console.log(`→ ${target.slug}: ${target.url}`);
    const response = await page.goto(target.url, { waitUntil: 'networkidle', timeout: 60_000 });
    if (response && response.status() >= 400) {
      throw new Error(`HTTP ${response.status()}`);
    }

    for (const selector of DISMISS) {
      try {
        const el = page.locator(selector).first();
        if (await el.isVisible({ timeout: 400 })) await el.click({ timeout: 1000 });
      } catch {
        /* no banner matching this selector */
      }
    }

    await page.evaluate(async () => {
      await new Promise((resolve) => {
        let y = 0;
        const step = () => {
          y += window.innerHeight * 0.8;
          window.scrollTo(0, y);
          if (y < document.body.scrollHeight) setTimeout(step, 120);
          else {
            window.scrollTo(0, 0);
            setTimeout(resolve, 500);
          }
        };
        step();
      });
    });
    await page.waitForTimeout(target.waitFor ?? 1500);

    // 16:10 crop anchored to the top of the page — matches the site's frame ratio.
    await page.screenshot({ path: desktopFile, type: 'webp', quality: 82, clip: { x: 0, y: 0, width: 1440, height: 900 } });

    await page.setViewportSize({ width: 390, height: 844 });
    await page.waitForTimeout(800);
    await page.screenshot({ path: mobileFile, type: 'webp', quality: 82, clip: { x: 0, y: 0, width: 390, height: 244 } });

    console.log(`  ✓ ${path.relative(root, desktopFile)} + mobile`);
  } catch (error) {
    console.error(`  ✗ ${target.slug}: ${error.message}`);
  } finally {
    await page.close();
  }
}

const queue = only.length > 0 ? targets.filter((t) => only.includes(t.slug)) : targets;
if (queue.length === 0) {
  console.error(`No matching project. Known slugs: ${targets.map((t) => t.slug).join(', ')}`);
  process.exit(1);
}

const { chromium } = await loadPlaywright();
const browser = await chromium.launch();

try {
  for (const target of queue) {
    await capture(browser, target);
  }
} finally {
  await browser.close();
}

console.log('\nDone. Refresh the site — captured cards upgrade themselves.');
