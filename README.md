# Indiabulls pre-login site: Next.js

Next.js 16 (App Router, TypeScript) app with the 159 pages of the preview at https://indiabulls-website.vercel.app/
(115 calculators, gold and silver rates, Reliance and Nifty 50 tabs, indices, pricing, open account, and the design-system documentation).
Static export: `next build` writes plain files to `out/`. Hosting is not decided; nothing is deployed from here.

## Run

Node 20.9 or newer.

```
npm install
npm run dev          # http://localhost:3000
npm run build        # static site in out/ (159 pages, 404.html, robots.txt, sitemap.xml)
npm start            # serve out/ locally (serve, a dev dependency)
npm run lint         # ESLint (eslint-config-next, core-web-vitals + TypeScript)
npm run typecheck
npm run headers      # regenerate public/_headers and vercel.json from security/headers.json
```

## Structure

Follows the Next.js project-structure conventions (https://nextjs.org/docs/app/getting-started/project-structure):
`app/` for routing, `public/` for static assets, shared code outside `app/`, config files at the root.

| Path | What it is |
|---|---|
| `app/(site)/**/page.tsx` | Site pages (route group `(site)`, not part of the URL). One page per route: `export const metadata` (title, description, robots, canonical, hreflang, Open Graph, Twitter), `viewport`, JSON-LD and the page body as JSX. |
| `app/(docs)/docs/**/page.tsx` | The 8 design-system documentation pages (route group `(docs)`). |
| `app/(site)/layout.tsx`, `app/(docs)/layout.tsx` | The two root layouts (`<html>` and `<body>`), as the docs describe for multiple root layouts: stylesheet, font preload, theme script. |
| `app/global-not-found.tsx` | The 404 page (needed because there are two root layouts; enabled by `experimental.globalNotFound` in `next.config.ts`). |
| `app/robots.ts`, `app/sitemap.ts` | Metadata files, written to `out/robots.txt` and `out/sitemap.xml`. Same content as the preview: closed to search engines, 150 URLs in the sitemap. |
| `components/Header.tsx` | The shared site header (mega-menu, search, theme switch, mobile menu). Stock and index pages pass their own search suggestions as `results`. |
| `components/LogoImg.tsx`, `components/PageScripts.tsx` | Company logo with a letter fallback; loader for the design system's script after hydration (client components). |
| `public/dist` | The design system: `design-system.css`, `design-system.js` (menus, calculators, charts, tabs), fonts, images. |
| `public/docs`, `public/tools` | Assets of the documentation pages (including the `?audit` QA tool, see SECURITY.md). |
| `public/_headers`, `vercel.json` | Generated HTTP headers (a static export cannot set headers in `next.config`). Source: `security/headers.json`, script: `scripts/gen-headers.mjs`. |
| `types/` | Type declarations (CSS custom properties in style objects). |
| `next.config.ts`, `tsconfig.json`, `eslint.config.mjs` | Configuration. |

## Routes

Clean routes, no `.html`: `/pricing`, `/calculators/sip-calculator`, `/gold-rates/gold-rate-today-in-mumbai/buying-guide`, `/stock/reliance-industries-ltd/fno`, `/docs`.
Links to pages that do not exist yet (for example `/blog`, `/stock`, `/support`, `/partner`, `/ipo`) are left as they are and return 404 until those pages are added.

## Security and QA

See [SECURITY.md](SECURITY.md): review findings, header policy and open items, and the QA results.

## Current limits

- Links are normal `<a>` tags (full page loads). The design system's script is not router-aware, so `next/link` navigation is not used yet.
- Page behaviour (menus, calculators, charts, tabs) comes from `public/dist/design-system.js`, loaded after hydration; it is not rewritten as React components.
- The site is closed to search engines on purpose, like the preview: `Disallow: /` in `app/robots.ts` and `X-Robots-Tag: noindex` in `security/headers.json`. At launch remove both and submit the sitemap.
- No favicon or app icons: the preview has none. Add `app/icon.png` and `app/apple-icon.png` when the brand files are available.
- Plain `<a>` and `<img>` are used on purpose (ESLint rules for `next/link` and `next/image` are off, with the reasons in `eslint.config.mjs`).
