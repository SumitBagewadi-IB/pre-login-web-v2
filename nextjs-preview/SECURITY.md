# Security review (VAPT) of the Next.js preview project

Scope: this project only (`nextjs-preview/`, 159 static pages, no server code, no API routes, no database, no cookies, no secrets).
Method: defensive review of source, build output and behaviour in a headless browser. No scans were run against any live host.
Nothing is deployed from this project.

## Attack surface

The build is a static export (`out/`). There is no server-side code, so injection into a server, SSRF, auth bypass and similar classes do not apply.
What remains is browser-side: XSS, clickjacking, mixed content, third-party content, link abuse, supply chain and hosting headers.

## Findings

| # | Area | Result | Status |
|---|---|---|---|
| 1 | Dependencies | `npm audit` (production and dev): 0 known vulnerabilities. Next.js 16.5.3 is the latest release. 4 direct dependencies plus `axe-core` (dev only). | Pass |
| 2 | DOM XSS in `dist/design-system.js` | No `eval`, `new Function`, `document.write`, `fetch`, XHR or `postMessage`. 12 `innerHTML` and 2 `insertAdjacentHTML` writes: all built from script-formatted numbers or the page's own embedded JSON (calculator and chart values). None uses URL, query string or user-typed text. `location.hash` is only used to pick a tab panel by id. | Pass |
| 3 | Storage | `localStorage` holds only the theme (`ds-theme`; docs pages `dg-theme`). No cookies, no tokens. | Pass |
| 4 | Links | 0 `target=_blank` links without `noopener`/`noreferrer`; 0 `javascript:` or `data:` links; 0 plain `http://` links; `window.open` uses `noopener`. | Pass |
| 5 | Secrets | 0 secret-like strings in source, build output or assets. No source maps in `out/`. No local paths in `out/`. | Pass |
| 6 | Third parties | No third-party scripts, fonts or analytics. External hosts: `*.indiabullssecurities.com` (links, form target), `image.indiabullssecurities.com` and `image.ibullssecurities.com` (company logos), store and social links. | Pass |
| 7 | Forms | 4 forms (phone number only, `type=tel`) POST to `https://stocks-onboarding.indiabullssecurities.com`. No password fields. Validation and abuse protection belong to that service (rate limit, CAPTCHA, CSRF). Not part of this project. | Note for the onboarding team |
| 8 | HTTP headers | Static export cannot set headers itself. Added `security/headers.json` as the single source and generate `public/_headers` (Cloudflare) and `vercel.json` (Vercel): CSP, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP, HSTS, long cache for hashed assets. | Done, needs the host to apply (see below) |
| 9 | CSP | `default-src 'self'`; images only from self and the two image hosts; fonts self; `connect-src 'self'`; `object-src 'none'`; `base-uri 'self'`; `frame-ancestors 'self'` (the docs embed one same-origin frame); `form-action` limited to self and the onboarding host. All 159 pages were run with this policy enforced: 0 violations. | Pass |
| 10 | CSP weakness | `script-src` and `style-src` need `'unsafe-inline'`: the static export writes inline bootstrap data, the theme script and JSON-LD into every page, and the design system sets inline styles. A nonce or hash policy needs a server (middleware) or a per-page hash step. | Open (medium-low; mitigated by finding 2 and no user-controlled input reaching the DOM) |
| 11 | QA tooling in production | `public/tools/audit.js` is loaded by the docs pages when `?audit` is in the URL. It is a same-origin fixed path (not injectable) but it is a developer tool. | Recommend: do not publish `docs/` and `tools/` on the production host (or remove `?audit`). |
| 12 | `?theme=` parameter (docs pages) | Value is only compared against fixed theme names before being set as `data-theme`. | Pass |
| 13 | Preview `noindex` | The preview sends `X-Robots-Tag: noindex` from its host. That is not in this project. Decide indexing when hosting is chosen. | Note |
| 14 | Dead links | About 20 distinct link targets are not pages of the preview (`/blog`, `/stock`, `/support`, `/partner`, `/sitemap`, ...). They are kept as in the preview and 404 there too. Not a vulnerability; a content gap. | Note |

## What the headers file needs from the host

- Cloudflare (Workers static assets or Pages): `public/_headers` is picked up automatically at deploy.
- Vercel: `vercel.json` is picked up automatically.
- HSTS (`preload`) must only be sent from the final production domain over HTTPS; remove `preload` if the domain is not meant to be on the preload list.
- Re-run `python3 scripts/gen_headers.py` after changing `security/headers.json`.

## QA results (all 159 pages)

| Check | Result |
|---|---|
| TypeScript (`tsc --noEmit`), all 159 pages | Pass |
| `next build` | 159 pages plus 404 (161 routes), static export |
| `tests/compare.js` (JS off, original vs Next: metadata, JSON-LD, DOM, text, rendered text with whitespace, exact `<pre>` text, ids, attributes, links, images), all 159 pages | 151 identical; 8 differ only by the logo `onerror` attribute, which `LogoImg` replaces on purpose |
| `tests/runtime.js` (JS on, 1280 and 390 wide, CSP enforced), first 89 pages | All passed: 178 page runs |
| `tests/runtime.js`, all 115 calculator pages (includes the 70 added later) | All passed: 230 page runs. No console or hydration errors, no failed requests, no CSP violations |
| `tests/axe.js` (axe-core WCAG 2 A/AA and best practice) | No regression (same violation counts as the original) on the first 89 pages and on all 115 calculator pages, which together cover all 159 pages |

Note: the 89-page runs were made before the 70 calculators were added; none of those 89 pages changed afterwards (verified byte for byte against the live preview).
Runs were done in batches of 8 pages because the test machine ran short of memory; one batch hit a timeout on the original page and passed when repeated.

## Accessibility

The Next.js pages have exactly the violations the preview already has; the conversion added none. Existing preview issues worth fixing in the design system
(counts are nodes over 159 pages): `label-content-name-mismatch` 388 (serious), `landmark-unique` 87, `region` 542 (3 pages), `empty-table-header` 16,
`aria-required-attr` 9 (critical, 6 pages), plus a few heading and landmark items.

## Bugs found by this QA and fixed

- Whitespace inside `<pre><code>` blocks was collapsed (the docs home code sample ran onto one line). Whitespace is now kept at any depth inside `<pre>` and `<textarea>`.
- A space at the edge of an inline element was dropped (`<span>RELIANCE </span>1320` rendered as `RELIANCE1320` in the F&O tables, 9 pages). Fixed in the converter.
- The text comparison ignored whitespace, which hid both bugs. It now compares rendered text and exact `<pre>` text.
- `docs/frames/bottom-bar` (embedded by `docs/patterns`, not on the preview dashboard) was missing and returned 404. It is now a page.
