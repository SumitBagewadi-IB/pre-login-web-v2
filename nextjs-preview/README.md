# Indiabulls preview site: Next.js

The 159 pages of the preview at https://indiabulls-website.vercel.app/ (115 calculators, gold and silver rates, Reliance and Nifty 50 tabs,
pricing, open account, and the design-system documentation), converted from static HTML to a Next.js 16 app
(App Router, TypeScript). **The preview is the only source.** Nothing is taken from any other site or from the other folders of this project.
Hosting is not decided; nothing is deployed from here.

## Layout

| Path | What it is |
|---|---|
| `source-html/` | The preview exactly as downloaded (`scripts/fetch_preview.py`): 159 pages plus `dist/`, `docs/` and `tools/` assets. Input of the converter. |
| `scripts/html_to_next.py` | Converts every HTML page into a page file. Re-run after the source changes: `npm run convert`. |
| `app/(site)/**/page.tsx` | One real Next.js page per preview page: `export const metadata` (title, description, robots, canonical, hreflang, Open Graph, Twitter), `viewport`, JSON-LD scripts and the body as JSX. |
| `app/(docs)/docs/**/page.tsx` | The 8 design-system documentation pages (7 listed on the preview dashboard plus the `docs/frames/bottom-bar` page that `docs/patterns` embeds in an iframe). Own root layout (its own theme script, `lang="en"`, no site header). |
| `app/(site)/layout.tsx`, `app/(docs)/layout.tsx` | Root layouts: html and body, stylesheet, font preload, theme script. |
| `components/Header.tsx` | The shared site header (mega-menu, search, theme switch, mobile menu) as one React component. Pages whose search suggestions differ (stock and index pages) pass them as `results`. |
| `components/LogoImg.tsx` | Company logo that falls back to its first letter when the image cannot load (the preview used an inline `onerror`). |
| `components/PageScripts.tsx` | Loads the design system's script after React has hydrated. |
| `public/dist`, `public/docs`, `public/tools` | The preview's own CSS, JS, font and images, unchanged. |
| `lib/routes.json` | Route to source file, used by the tests. |

## Routes

Preview addresses become clean routes: `/pricing/` is `/pricing`, `/calculators/sip-calculator/` is `/calculators/sip-calculator`,
`/gold-rates/gold-rate-today-in-mumbai/buying-guide.html` is `/gold-rates/gold-rate-today-in-mumbai/buying-guide`,
`/docs/index.html` is `/docs`. Links between the 159 pages are rewritten to these routes. Links to anything else
(for example `/blog`, `/stock`, `/support`, or `https://www.indiabullssecurities.com/...`) are left exactly as the preview has them.

## Commands

```
npm install
npm run build        # next build -> out/ (static files, 159 pages)
npm run convert      # regenerate app/ and components/Header.tsx from source-html/
npm run fetch        # download the preview again into source-html/
python3 scripts/gen_headers.py   # regenerate public/_headers and vercel.json from security/headers.json
```

## Tests (`tests/`)

Playwright scripts. They serve `out/` and `source-html/` through request interception (no local server) and need `playwright-core`
and a Chromium binary (`. tests/env.sh`; set `NODE_PATH` if playwright-core is installed elsewhere).

- `node tests/compare.js [pages]`: original vs Next with JavaScript off. Metadata, JSON-LD, DOM structure, text, ids, attributes and links.
- `node tests/axe.js [pages]`: accessibility. axe-core (WCAG 2 A/AA and best-practice rules) on the original and on the Next page; fails only if the Next page has more violations of a rule than the original.
- `node tests/runtime.js [pages]`: JavaScript on, with the security headers from `security/headers.json` (including the CSP) applied to the Next pages; a CSP violation is reported as an error. No console or hydration errors, no failed requests, the design-system script enhances the page the same way (counts of charts, tabs, expanded and selected items), header menu and theme switch work, no sideways scroll at 1280 and 390.

## Security

See [SECURITY.md](SECURITY.md) for the review, the header policy (`security/headers.json` → `public/_headers` for Cloudflare, `vercel.json` for Vercel) and open items.

## Current limits

- Links are normal `<a>` tags (full page loads). The design system's script is not router-aware, so `next/link` navigation is not used yet.
- Static pages only. The preview's HTTP headers (`X-Robots-Tag: noindex` and caching) are hosting settings and are not part of this project.
- The documentation pages link to component pages that the preview does not contain (for example `/docs/pattern-header`); those links 404 as they do on the preview.
