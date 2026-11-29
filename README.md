# H2D.dev — portfolio

Habib Titraoui’s software portfolio. Next.js 16 App Router, React 19, TypeScript and self-hosted fonts. The home page features selected work; **[/works](https://h2ddev.vercel.app/works)** is the full, searchable project index.

```sh
npm ci
npm run dev            # development server
npm run build          # includes HTML for every documented project
npm start              # serve the production build
npm run lint           # TypeScript
```

## Project files

`/works/[slug]` contains a walkthrough, build notes, tools and access information, plus links and screenshots when available. English, French and Arabic share the same URLs; the saved language, direction and colour theme apply across navigation. The index, notes, links and first gallery image are rendered in the initial HTML. The gallery can switch between views or open the original WebP at full size.

The November 2026 index covers **19 projects**: the 13 previous portfolio entries, the portfolio itself, and five public source-only studies (Click Tour, GST, TMDB, E-commerce lab and P0). Source-only studies are grouped under **Lab**, not described as live deployments. The EduFormation learning platform is distinct from its public brand site, and the local outreach tool is distinct from the hosted snapshot.

| Where | Responsibility |
| --- | --- |
| `components/data/portfolio.ts` | Stable slugs, titles, types, status, tags, approved links, archive screens, home selection |
| `components/data/project-notes.ts` | Authored walkthrough and implementation notes in EN / FR / AR. TypeScript requires notes for every slug. |
| `components/data/copy.ts` | Translated UI, short descriptions and project types; shared with server-generated metadata |
| `components/data/public-sites.json` | Allowlist of reviewed public homepages and expected brand identifiers for photography |
| `components/data/media.ts` | Resolves files on disk during the build; labels live captures, archive screenshots, product photos and brand art separately |
| `app/works/` | Archive and static detail routes, page-specific SEO, archive styling |
| `components/works/` | Directory filters and search, project files, accessible screen gallery |
| `components/SiteShell.tsx` | Shared navigation, language provider, skip link and footer |

### Adding a project

1. Add a catalogue entry with a unique slug and numeric copy key. Only include public, intentional links: project pages link to live deployments, never to source repositories. Use `restricted` for non-public workspaces and `source` for repository-only studies.
2. Add its type and short description to each language in `copy.ts`, and its two documentation sections to `project-notes.ts`. Use public README/implementation evidence, not assumed features. Related projects can link to one another by slug.
3. For a reviewed public homepage, add it to `public-sites.json` and capture it as described below. For existing case-study imagery, declare an archive gallery with translated captions. **Do not add private records or credentials.**
4. Build and run the checks. Routes, links, sitemap entries and counts follow the catalogue. An unknown slug returns 404; missing images do not produce broken image URLs.

## Real project screenshots

The [capture run](https://github.com/habibtitraoui/h2d.dev/actions/runs/46272045967) on **29 November 2026** produced the desktop and mobile images shipped with these pages:

| Project | Public capture origin |
| --- | --- |
| AMAYA | `amaya-dz.vercel.app` |
| Classy House | `classy-house.vercel.app` |
| EduFormation brand site | `edu-formation.vercel.app` |
| H2D.dev | `h2ddev.vercel.app` |
| Legenda Ilia | `legendailia.com` |
| Mercus.ai | `mercus-ai-lime.vercel.app` |
| PureSmile | `dentalclinic-nine-swart.vercel.app` |
| VOILÉE | `voilee.vercel.app` |

Each pair is a signed-out Chromium viewport (1440×900 and 390×844), encoded as WebP and served locally from `public/assets/<slug>/live-{desktop,mobile}.webp`. These are not AI renderings. Maysem Al Sharq did not yield a validated live capture in this run; its existing storefront screenshot is labelled **Archive screenshot**. Existing reviewed platform/CRM views remain archival, and the outreach workspace overview is cropped to exclude contact data. The hosted outreach and garage workspaces are not capture targets. No sign-in, source dataset, customer/vehicle record or private repository link is needed to build this site.

### Refresh images

On a machine with a browser and network access to the public sites:

```sh
npm ci
npx playwright install --with-deps chromium
npm run shots                      # only missing pairs
npm run shots -- --all amaya-dz    # refresh one pair
npm run shots -- --all             # refresh all approved public pages
```

Or run **Capture public project screens** under GitHub Actions (manual dispatch once the workflow is on the default branch). By default it returns an artifact for review. Optionally save the images to the **requesting non-production branch**; the workflow never pushes to the default branch or deploys the site. `SHOTS_OUTPUT_DIR` overrides the local output directory for staging.

The script uses fresh browser contexts, makes no form submissions, checks the response, origin and page identity, and rejects authentication/error pages. Both viewports must succeed before replacing a pair. A failed site is reported and does not discard successful captures. Review images before publishing. No browser, GitHub/Vercel credentials or screenshot service is needed at build or request time.

## Hero portrait

The home hero carries a decorative silhouette plate behind the headline. `public/assets/hero/portrait-mask.webp` is the supplied photograph, cropped at the empty studio margin and converted to an alpha mask: the near-white backdrop becomes transparent, so CSS can tint the figure with the active theme's ink colour instead of shipping a separate dark-mode copy. It is one local 11 KB request, `aria-hidden`, and it sits behind the copy with `z-index: -1`, fading into the page rather than ending on a hard crop. Size, position and strength live in `app/globals.css` (`.hero-portrait`, `--portrait-strength`).

## Verification and deployment

```sh
# With a local production server already running:
npx playwright install chromium
npm run check:works
```

The smoke check verifies every directory route and sitemap entry, the 404, filters/search, gallery selection, private/source fallbacks, mobile navigation, Arabic RTL and preference persistence. `TEST_BASE_URL` and `CHROMIUM_EXECUTABLE_PATH` can override the local test origin and browser executable.

Vercel uses the existing Next.js project and its normal `npm run build`. Canonical and sitemap URLs use the verified production alias by default; set `SITE_URL` if a custom domain is assigned. Screenshots are versioned alongside the pages. No runtime sync to private repos or deployments is performed.

`app/globals.css` and `app/rtl.css` hold the shared design system; `app/works/works.css` is scoped to the archive. `index.html`, `styles.css`, `script.js` and `build.mjs` are the older static site and are not served by Next.js. `AUDIT.md` records the earlier inventory. The home page still labels its placeholder testimonials; replace these with approved quotes before using them as endorsements.
