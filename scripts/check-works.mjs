#!/usr/bin/env node
/** Run against a local production build: npm run build && npm start, then npm run check:works. */
import assert from 'node:assert/strict';
import { chromium } from 'playwright';

const base = new URL(process.env.TEST_BASE_URL || 'http://127.0.0.1:3000');
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE_PATH });
const page = await browser.newPage({ baseURL: base.href, viewport: { width: 1280, height: 900 }, reducedMotion: 'reduce' });
const errors = [];
page.on('pageerror', (error) => errors.push(error.message));
try {
  await page.goto('/works');
  const files = await page.locator('.directory a[href^="/works/"]').evaluateAll((links) => links.map((link) => link.getAttribute('href')));
  assert.ok(files.length > 0);
  assert.equal(new Set(files).size, files.length, 'one directory entry per file');
  const sitemap = await (await page.request.get('/sitemap.xml')).text();
  for (const path of files) {
    assert.ok(sitemap.includes(`${path}</loc>`), path);
    const response = await page.request.get(path);
    assert.equal(response.status(), 200, path);
    const html = await response.text();
    for (const mark of ['rel="canonical"', `id="notes-title"`, 'Walkthrough', 'Build notes']) assert.ok(html.includes(mark), `${path}: ${mark}`);
  }
  assert.equal((await page.request.get('/works/not-in-the-index')).status(), 404);

  await page.getByRole('button', { name: 'Lab', exact: true }).click();
  assert.equal(await page.locator('.index-grid').count(), 0);
  assert.ok(await page.locator('.lab li').count() > 0);
  await page.getByRole('searchbox').fill('C#');
  assert.equal(await page.locator('.directory li a').count(), 1);
  await page.getByRole('searchbox').fill('no-such-match');
  assert.equal(await page.locator('.index-empty').isVisible(), true);
  await page.locator('.index-empty button').click();
  assert.equal(await page.locator('.directory li a').count(), files.length);

  await page.locator('.directory a[href="/works/amaya-dz"]').click();
  await page.waitForURL('**/works/amaya-dz');
  await page.locator('.gallery-pixels img').evaluate((img) => img.decode());
  await page.getByRole('button', { name: '2. Live site · mobile' }).click();
  await page.locator('.gallery-pixels img').evaluate((img) => img.decode());
  assert.match(await page.locator('.record-gallery figcaption a').getAttribute('href'), /live-mobile\.webp$/);

  await page.setViewportSize({ width: 390, height: 844 });
  await page.getByRole('button', { name: 'العربية' }).click();
  assert.equal(await page.locator('html').getAttribute('dir'), 'rtl');
  assert.ok(await page.getByRole('heading', { name: 'توثيق المشروع' }).isVisible());
  // A portrait screenshot stays entirely inside the stage, including in RTL.
  const fits = await page.locator('.gallery-pixels').evaluate((el) => {
    const box = el.getBoundingClientRect(); const stage = el.closest('figure').getBoundingClientRect();
    return box.left >= stage.left && box.right <= stage.right;
  });
  assert.ok(fits, 'portrait frame fits mobile viewport');
  await page.getByRole('button', { name: 'Français' }).click();
  await page.locator('.header-actions .icon-btn[data-mode="system"]').click();
  await page.locator('.header-actions .icon-btn[data-mode="light"]').click();
  await page.reload();
  await page.waitForFunction(() => document.documentElement.dataset.theme === 'dark' && document.documentElement.lang === 'fr');
  await page.locator('.nav-toggle').click();
  await page.locator('.mobile-menu a[href="/works"]').click();
  await page.waitForURL('**/works');
  assert.ok(await page.getByRole('heading', { name: 'Réalisations.' }).isVisible());
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);

  for (const slug of ['outreach-dashboard', 'brahim-cremaillere', 'gst']) {
    await page.goto(`/works/${slug}`);
    assert.equal(await page.locator('.screen-note').count(), 1);
    assert.equal(await page.locator('.record-gallery').count(), 0);
  }
  assert.deepEqual(errors, [], 'no browser runtime errors');
  console.log(`PASS: ${files.length} documented routes, sitemap, 404, filters/search, gallery, mobile navigation, RTL and saved preferences.`);
} finally {
  await browser.close();
}
