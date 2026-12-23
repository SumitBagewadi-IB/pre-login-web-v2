# Indiabulls pre-login site: Next.js

Next.js 16 (App Router, TypeScript) app with the 159 pages of the preview at https://indiabulls-website.vercel.app/
(115 calculators, gold and silver rates, Reliance and Nifty 50 tabs, indices, pricing, open account, and the design-system documentation).
Static export: `next build` writes plain files to `out/`. Hosting is not decided; nothing is deployed from here.

## Run

```
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in out/ (159 pages + 404)
npm run typecheck
npm run headers      # regenerate public/_headers and vercel.json from security/headers.json
```

## Structure

| Path | What it is |
|---|---|
| `app/(site)/**/page.tsx` | One page per route: `export const metadata` (title, description, robots, canonical, hreflang, Open Graph, Twitter), `viewport`, JSON-LD and the page body as JSX. |
| `app/(docs)/docs/**/page.tsx` | The 8 design-system documentation pages. Own root layout (own theme script, `lang="en"`, no site header). |
| `app/(site)/layout.tsx`, `app/(docs)/layout.tsx` | Root layouts: html and body, stylesheet, font preload, theme script. |
| `components/Header.tsx` | The shared site header (mega-menu, search, theme switch, mobile menu). Stock and index pages pass their own search suggestions as `results`. |
| `components/LogoImg.tsx` | Company logo that falls back to its first letter when the image cannot load. |
| `components/PageScripts.tsx` | Loads the design system's script after React has hydrated. |
| `public/dist` | The design system: `design-system.css`, `design-system.js` (menus, calculators, charts, tabs), fonts and images. |
| `public/docs`, `public/tools` | Assets of the documentation pages (including the `?audit` QA tool, see SECURITY.md). |
| `security/headers.json` | One source for the HTTP security headers; generates `public/_headers` (Cloudflare) and `vercel.json` (Vercel). |

## Routes

Clean routes, no `.html`: `/pricing`, `/calculators/sip-calculator`, `/gold-rates/gold-rate-today-in-mumbai/buying-guide`, `/stock/reliance-industries-ltd/fno`, `/docs`.
Links to pages that do not exist yet (for example `/blog`, `/stock`, `/support`, `/partner`, `/ipo`) are left as they are and return 404 until those pages are added.

## Security and QA

See [SECURITY.md](SECURITY.md): review findings, header policy and open items, and the QA results.

## Current limits

- Links are normal `<a>` tags (full page loads). The design system's script is not router-aware, so `next/link` navigation is not used yet.
- Page behaviour (menus, calculators, charts, tabs) comes from `public/dist/design-system.js`, loaded after hydration; it is not rewritten as React components.
- Static pages only. The preview's `X-Robots-Tag: noindex` is a hosting setting and is not part of this project.
