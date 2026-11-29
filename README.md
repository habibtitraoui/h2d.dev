# H2D.dev — portfolio

Personal portfolio for Habib Titraoui, independent software engineer.
Next.js 16 (App Router) · React 19 · TypeScript · no UI framework, no CSS framework.

```sh
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint     # tsc --noEmit
npm run shots    # capture project screenshots (needs Playwright, see below)
```

## Structure

```
app/
  layout.tsx        metadata, fonts, theme + language bootstrap, Person JSON-LD
  page.tsx          server component: resolves which captures exist on disk
  globals.css       design tokens, layout, components, motion, breakpoints
  rtl.css           Arabic type + direction corrections
  fonts/            self-hosted woff2 (Bricolage Grotesque, DM Sans, Cairo)
  sitemap.ts, robots.ts
components/
  PortfolioPage.tsx language provider + page shell
  data/portfolio.ts single source of truth for projects, claims and contact details
  data/media.ts     server-only: does the screenshot exist yet?
  i18n.tsx          EN / FR / AR copy, typed keys, language switcher
  ProjectCard.tsx   one card component for featured and compact variants
  ui/               BrowserFrame, Reveal, ThemeControls
  sections/         Header, Hero, Services, Projects, Approach, About,
                    Testimonials, Contact, ContactForm, MobileBar, Footer
scripts/
  capture-shots.mjs real desktop + mobile captures, 16:10, WebP
```

## Adding a project

1. Add an entry to `projects` in `components/data/portfolio.ts`:

   ```ts
   {
     slug: 'my-project',            // also the folder name under public/assets/
     title: 'My Project',
     category: 'product',           // 'product' | 'commerce' | 'systems' — drives the filters
     key: 14,                       // i18n key suffix: work.types.14, work.descriptions.14
     status: 'live',                // 'live' | 'case-study' | 'local'
     tags: ['Next.js', 'Prisma'],   // from the repo's package.json, not guesswork
     metricKey: 'projectOutcome14', // only when a real, verified number exists
     href: 'https://…',             // omit for private/internal work
     code: 'https://github.com/…',  // omit when the repo is private
     mediaKind: 'screenshot',       // 'screenshot' | 'product-photo' | 'pending'
     featured: false,               // the three best projects only
   }
   ```

2. Add the copy in **all three** languages under `work.types.14` and
   `work.descriptions.14` in `components/i18n.tsx`.
3. Add the capture: `public/assets/my-project/desktop.webp` (+ optional `mobile.webp`).
4. Nothing else. Cards, filters, counts, the hero strip and the proof row follow from
   the data.

The featured cards are simply the projects with `featured: true` (currently three).
Order in the array is the display order: strongest first.

## Screenshots

`npm run shots` visits each pending project at 1440×900 and 390×844, waits for
network idle, scrolls through the page to trigger lazy content, and writes 16:10
WebP captures to `public/assets/<slug>/`.

```sh
npm i -D playwright
npx playwright install chromium
npm run shots                 # only projects without a desktop.webp
npm run shots -- amaya-dz     # one project
npm run shots -- --all        # re-capture everything
```

`app/page.tsx` checks the filesystem at build time. A project renders the honest
"No capture yet" placeholder until its file exists, then upgrades itself — no code
change, no fake mockups in the meantime. The placeholder is a neutral skeleton wash
with the project name, never a fabricated interface. Playwright is intentionally **not** a project
dependency; it is only needed to run the script locally.

## Design system

All tokens live at the top of `app/globals.css`:

- **Accent**: burnt copper (`--accent`) for links and highlights; primary action buttons
  use a separate blue token (`--button-primary`). `--accent-text` is the AA-safe variant
  used for text on the page background.
- **Type**: `--font-display` (Bricolage Grotesque) for headings, `--font-body`
  (DM Sans) for text, `--font-arabic` (Cairo) applied automatically under `[dir="rtl"]`.
  All three are self-hosted through `next/font/local`, so there are no external font
  requests and no layout shift.
- **Space**: `--s-1 … --s-10` (4px scale) plus `--section-y` for section rhythm.
- **Radius**: `--r-xs … --r-xl`.
- **Themes**: light and dark, chosen from tokens. With no JavaScript the page follows
  `prefers-color-scheme`; the toggle cycles system → light → dark and stores the choice.
- **Motion**: one reveal pattern (fade + 20px, 360ms, ease-out, `--i` stagger) and one
  card-in pattern for filtering. Everything is disabled under
  `prefers-reduced-motion: reduce`, including the hero rotation.

## Accessibility

- Landmarks and a skip link, one `h1`, ordered headings, `aria-labelledby` on sections.
- Filters and language options are `aria-pressed` buttons; the hero carousel has
  labelled previous/next/slide controls and an explicit pause button (WCAG 2.2.2).
- Visible focus rings on every interactive element (`:focus-visible`, 2px + offset).
- Every text/background pair in both themes was checked against WCAG AA
  (body text ≥ 4.5:1, large text and UI ≥ 3:1).
- Decorative SVG is `aria-hidden`; screenshots have descriptive alt text; external
  links announce that they open in a new tab.
- RTL uses logical properties (`inset-inline`, `margin-inline`, `padding-inline`) plus
  `rtl.css` for type, mirrored arrows and numerals.

## SEO

`metadataBase`, title template, description, canonical, `hreflang` alternates,
Open Graph and Twitter cards (`public/opengraph-image.png`, 1200×630), `Person` +
`WebSite` + `ItemList` JSON-LD, `sitemap.xml` and `robots.txt`.

## Legacy files

`index.html`, `styles.css`, `script.js` and `build.mjs` are the pre-Next.js static
version. They are no longer served (Next.js only serves `app/` and `public/`) and are
kept only for reference. Safe to delete once you are happy with the new site.

## Before going live

- Replace the three placeholder testimonials (`testimonials.items.*` in
  `components/i18n.tsx`). They are labelled as placeholders in the UI on purpose.
- Confirm the project metrics shown on cards and in the hero proof row.
- Run `npm run shots` for the four projects waiting on captures.
- Confirm the contact email address and the project links.

See `AUDIT.md` for the Vercel project review, the chosen additions and what was skipped.
