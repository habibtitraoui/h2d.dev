# Vercel project audit — November 2026

> Historical inventory. The new `/works` archive, current scope and actual live screenshot provenance are documented in [README.md](README.md#real-project-screenshots). The former capture limitations below describe the earlier release.

Read-only review of the Vercel account (`habibtitraoui`, team `habibtitraouis-projects`).
No Vercel project, setting, domain or deployment was changed, redeployed or deleted.

> Note on the connector: its `list_projects` response inlines every project's
> environment variables (encrypted blobs, keys and all). Nothing from those payloads is
> reproduced here, and no secret was decrypted. Live `*.vercel.app` URLs could not be
> opened from the build sandbox (outbound access is limited to GitHub/npm), so
> screenshots and any "what the site does" claim below come from the repositories'
> README/package files, not from viewing the deployed pages.

## 1. All deployed projects

| Vercel project | Framework | Production URL | GitHub repo | Last production deploy | In portfolio before |
| --- | --- | --- | --- | --- | --- |
| amaya-dz | Next.js | amaya-dz.vercel.app | amaya_dz (public) | 29 Nov 2026 | no |
| brahim-cremaillere | Next.js | brahim-cremaillere.vercel.app | automative (**private**) | 17 Nov 2026 | no |
| classy-house | Next.js | classy-house.vercel.app | classy-house (public) | 10 Aug 2026 | yes (#03) |
| mercus-ai | Next.js | mercus-ai-lime.vercel.app | mercus.ai (public) | Jun 2026 | yes (#04) |
| voilee | Vite + React | voilee.vercel.app | voilee (public) | 31 Oct 2026 | yes (#09) |
| dental-clinic | static | dentalclinic-nine-swart.vercel.app | dental_clinic (public) | 31 Oct 2026 | yes (#08) |
| outreach-dashboard | static + middleware | outreach-dashboard-one-lime.vercel.app | outreach-dashboard (public) | 8 Oct 2026 | partial — the portfolio showed the *local* Python tool |
| edu-formation | Vite static | edu-formation.vercel.app | EduFormation (public) | 18 Nov 2026 | partial — the platform was shown, this landing page was not |
| h2d-dev | Next.js | h2d-dev.vercel.app | h2d.dev (public) | 31 Oct 2026 | this site |

Domains on the account: `h2d.dev` only (external DNS, verified). Every other project is
reachable through its `*.vercel.app` alias.

Five GitHub repositories have **no** Vercel deployment and are out of scope:
`P0`, `ecommerce`, `gst`, `Click_Tour`, `tmdb` (learning/experiment repos).

## 2. Existing portfolio vs. deployed projects

Nine projects were listed in the portfolio. Deployed and missing from it:

1. **amaya-dz** — not listed anywhere.
2. **brahim-cremaillere** — not listed anywhere.
3. **edu-formation** (the brand landing page) — the EduFormation *platform* was listed
   but this separate deployed product was not.
4. **outreach-dashboard** (the hosted, password-gated snapshot) — only the local Python
   tool was listed.

## 3. Candidates, and my recommendation

**Recommended to add (approved):**

| Project | Why | Category |
| --- | --- | --- |
| amaya-dz | The most complete piece of work in the account: multi-tier pricing, staff and customer roles, order lifecycle, AR/FR/EN with RTL-first UI, invoices. Strongest new card, promoted to featured. | Commerce |
| edu-formation landing | A second, distinct shipped product for the same brand; shows marketing-page craft. | Product |
| outreach-dashboard | Proves the internal tool was shipped, and documents the honest limit (read-only snapshot, sending stays local). | Systems |
| brahim-cremaillere | Live client app; repo is private, so it appears **without a Source link**. | Systems |

**Recommended to skip:**

| Project | Reason |
| --- | --- |
| h2d-dev | This site. Self-referential. |
| P0, ecommerce, gst, Click_Tour, tmdb | Learning/experiment repos, no deployment, nothing shippable to show. |
| Any preview deployment | Never linked: preview URLs are excluded on purpose. |
| brahim-cremaillere **repository** | Private. The live app is shown, the repo link is omitted. |
| outreach-dashboard **sending flow** | The hosted snapshot is read-only and password-gated; describing it as a working sender would be false. |

Result: **13 projects** in the portfolio, which is the number used in the hero proof row.

## 4. What each new project claims

Descriptions are limited to what the repositories actually document.

- **AMAYA** — Algerian e-commerce platform for mobile accessories: three price tiers
  (retail / wholesale / super-wholesale), staff-created accounts, order lifecycle
  tracking, A4 invoices generated in French, Arabic-first RTL interface with FR/EN.
- **EduFormation — brand site** — a landing page presenting the EduFormation platform
  and inviting academies and companies to request their own tailored version.
- **Outreach dashboard** — a protected, read-only web snapshot of the outreach
  workspace: lead list, search, filters and generated email previews; the editing and
  sending pieces stay in the local tool.
- **Brahim Cremaillère** — a workshop management app for a garage: repair request
  intake, customer and vehicle records, day-to-day job tracking.

No metric, client name or outcome was invented for any of them. The four projects that
already carried metrics kept exactly the same numbers.

## 5. Screenshots for the new projects

Not captured: the build environment cannot open `*.vercel.app` pages or launch a
browser without system libraries that are unavailable here.

Instead:

- `scripts/capture-shots.mjs` (Playwright) captures 1440×900 desktop and 390×844 mobile
  shots at 16:10, WebP, into `public/assets/<slug>/desktop.webp` and `mobile.webp`.
- `app/page.tsx` checks the filesystem at build time. Until a file exists, the card
  shows a plainly labelled "No capture yet" placeholder with the project name and a
  link to the live site. The moment the file lands, the card renders the real
  screenshot in the same browser frame as every other project.

Run `npm run shots` after installing Playwright, then commit the generated files.

### What shipped without a browser

The build sandbox has no working headless browser and no egress to `*.vercel.app`,
so `npm run shots` could not run here. Two of the four missing cards were filled
from assets the projects already publish in their own repositories:

| Card | Source | Note |
| --- | --- | --- |
| AMAYA | Rebuilt home-page view | Not a live capture — the site could not be reached. Composed to match AMAYA's own source: `#0c0d10` ground, `#f56600` brand buttons, real copy from `(storefront)/page.tsx`, and the store's own catalogue photos. Regenerate with `npm run shots` for the real thing. |
| EduFormation landing | `public/og.png` from `EduFormation` | The landing page's own OG hero art, inset on a neutral canvas. |

Still pending, with reasons:

| Card | Why |
| --- | --- |
| Outreach dashboard | The repo's only screenshot, `uploads/image-1.png`, is not a sanitised demo: it is a full-page spreadsheet of real prospects — names, work emails, phone numbers, locations and email drafts. Publishing it would leak personal data. `mediaKind` therefore stays `pending`; the card links to the live app instead. Replace with a blurred or seeded demo capture before promoting it. |
| Brahim Cremaillère | Client project: the repo is private and no imagery is published anywhere reachable. Needs a manual capture. |

`mobile.webp` is not rendered anywhere yet (no component reads it), so no mobile
shots were produced.

## 6. Classy House

The old card had no image and fell back to an abstract placeholder. It now uses a real
product photograph taken from the project's own `src/assets` (`public/assets/classy-house/product.webp`),
cropped to 16:10 and shown **without** browser chrome, because it is a product photo
rather than a UI capture. There is no capturable UI state for this single-product
storefront in the repo, so this is the most honest real visual available. Replace it
with a live-page capture from `npm run shots` (add the slug to the script) if you
prefer a browser-framed shot.
