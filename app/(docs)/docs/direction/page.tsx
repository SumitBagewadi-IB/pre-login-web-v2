import type { Metadata } from 'next';
import { PageScripts } from '@/components/PageScripts';

export const metadata: Metadata = {
  title: "Direction · Indiabulls design system",
};

export default function Page() {
  return (
    <>
      <link rel="stylesheet" href="/docs/docs.css" precedence="default" />
      <a className="ds-skip" href="#main">Skip to content</a>
      <header className="dg-top">
        <a className="dg-brand" href="/docs">Indiabulls design system</a>
        {' '}
        <button className="ds-icon-button" data-ds-theme-toggle="" aria-pressed="false" aria-label="Switch to dark theme">
          <i className="ds-icon ds-icon--dark-mode" aria-hidden="true"></i>
          <i className="ds-icon ds-icon--light-mode" aria-hidden="true"></i>
        </button>
      </header>
      <div className="dg-shell">
        <details className="dg-side" open>
          <summary>Menu</summary>
          <div className="ds-search" role="search">
            <i className="ds-icon ds-icon--search" aria-hidden="true"></i>
            <input type="search" id="dg-filter" placeholder="Find a component" aria-label="Find a component" autoComplete="off" />
            <button type="button" className="ds-icon-button" aria-label="Clear">
              <i className="ds-icon ds-icon--close" aria-hidden="true"></i>
            </button>
          </div>
          <nav className="dg-nav" aria-label="Documentation">
            <p className="dg-navh">Start</p>
            <a href="/docs">Overview</a>
            {' '}
            <a href="/docs/direction" aria-current="page">Direction</a>
            {' '}
            <a href="/docs/process">Process and gates</a>
            {' '}
            <a href="/docs/changelog">Changelog</a>
            {' '}
            <a href="/docs/parity">Old page check</a>
            {' '}
            <a href="/docs/gold-pages">Gold pages</a>
            <p className="dg-navh">Foundations</p>
            <a href="/docs/foundations#colour">Colour</a>
            {' '}
            <a href="/docs/foundations#type">Typography</a>
            {' '}
            <a href="/docs/foundations#space">Spacing</a>
            {' '}
            <a href="/docs/foundations#shape">Shape and elevation</a>
            {' '}
            <a href="/docs/foundations#motion">Motion</a>
            {' '}
            <a href="/docs/foundations#layout">Layout and layers</a>
            {' '}
            <a href="/docs/foundations#icons">Icons</a>
            <p className="dg-navh">Components</p>
            <a href="/docs/component-accordion">accordion</a>
            <a href="/docs/component-asof">asof</a>
            <a href="/docs/component-avatar">avatar</a>
            <a href="/docs/component-bar">bar</a>
            <a href="/docs/component-bar-chart">bar-chart</a>
            <a href="/docs/component-breadcrumbs">breadcrumbs</a>
            <a href="/docs/component-button">button</a>
            <a href="/docs/component-calc">calc</a>
            <a href="/docs/component-calculator">calculator</a>
            <a href="/docs/component-card">card</a>
            <a href="/docs/component-change">change</a>
            <a href="/docs/component-chips">chips</a>
            <a href="/docs/component-clamp">clamp</a>
            <a href="/docs/component-column-chart">column-chart</a>
            <a href="/docs/component-contract">contract</a>
            <a href="/docs/component-cta">cta</a>
            <a href="/docs/component-donut">donut</a>
            <a href="/docs/component-dots">dots</a>
            <a href="/docs/component-event">event</a>
            <a href="/docs/component-features">features</a>
            <a href="/docs/component-field">field</a>
            <a href="/docs/component-gauge">gauge</a>
            <a href="/docs/component-globe">globe</a>
            <a href="/docs/component-icon-button">icon-button</a>
            <a href="/docs/component-illustration">illustration</a>
            <a href="/docs/component-info">info</a>
            <a href="/docs/component-layout">layout</a>
            <a href="/docs/component-legend">legend</a>
            <a href="/docs/component-link">link</a>
            <a href="/docs/component-meter">meter</a>
            <a href="/docs/component-news">news</a>
            <a href="/docs/component-option-chain">option-chain</a>
            <a href="/docs/component-price-chart">price-chart</a>
            <a href="/docs/component-prose">prose</a>
            <a href="/docs/component-range">range</a>
            <a href="/docs/component-scale">scale</a>
            <a href="/docs/component-search">search</a>
            <a href="/docs/component-sparkline">sparkline</a>
            <a href="/docs/component-stat">stat</a>
            <a href="/docs/component-steps">steps</a>
            <a href="/docs/component-table">table</a>
            <a href="/docs/component-tabs">tabs</a>
            <a href="/docs/component-tick">tick</a>
            <a href="/docs/component-to-top">to-top</a>
            <a href="/docs/component-toast">toast</a>
            <p className="dg-navh">Patterns</p>
            <a href="/docs/pattern-bottom-bar">bottom-bar</a>
            <a href="/docs/pattern-footer">footer</a>
            <a href="/docs/pattern-header">header</a>
            <a href="/docs/pattern-hero">hero</a>
            <a href="/docs/pattern-price-block">price-block</a>
            <a href="/docs/pattern-section-bar">section-bar</a>
          </nav>
        </details>
        <main id="main" className="dg-main">
          <h1 id="design-direction">Design direction</h1>
          <p>
            <strong>Status: approved 09 Dec 2026</strong>
            {' '}
            on the owner&apos;s instruction: the new pages must give the same output as the pages built before, and the design system must be organised like the top design systems. So every decision below is
            {' '}
            <strong>keep</strong>
            , and the visual reference is the old site (baseline screenshots in
            {' '}
            <code>reference/baselines/</code>
            ).
          </p>
          <p>
            Draft 09 Dec 2026. Carried from the old design guide where it was right; changed where the pages showed it was not.
          </p>
          <h2 id="who-it-is-for">Who it is for</h2>
          <p>
            Retail investors in India researching a stock or index before they trade: mostly on phones (360 to 390px), often on slow connections, reading numbers quickly. Also search visitors landing on a stock page from Google.
          </p>
          <h2 id="what-it-should-feel-like">What it should feel like</h2>
          <p>
            Calm, exact, trustworthy. Numbers lead; chrome stays quiet. Looks like a modern broker app (Groww, Zerodha, Kite) rather than a marketing site.
          </p>
          <h2 id="owner-instruction-09-dec-2026-later-the-previous-version-s-pages-are-the-design-reference">
            Owner instruction, 09 Dec 2026 (later): the previous version&apos;s pages are the design reference
          </h2>
          <p>
            &quot;Take the design inspiration from our pages built in the previous version, for design and responsiveness.&quot; The components in v2 had been simplified toward a Groww look (soft fills, no borders, plain numbers, no chart axes) and the owner found them worse than the earlier version and not good enough on mobile and web.
            {' '}
            <strong>This instruction outranks the Simplicity rule below wherever the two differ.</strong>
            {' '}
            What it means in practice:
          </p>
          <ul>
            <li>
              The reference is
              {' '}
              <code>../Website/site/stock/reliance-industries-ltd/</code>
              {' '}
              (and
              {' '}
              <code>design-system/</code>
              ), checked at 390px and 1280px, in both themes. A component is not finished until it has been compared with the same thing on that page.
            </li>
            <li>
              <strong>Restore:</strong>
              {' '}
              the large price coloured by direction with its change; outlined round icon buttons; bordered tiles and cards (returns, growth, quick read); the chart axis with two price ticks, faint dashed gridlines and an end-point dot; avatar tiles in tables; a card-style call-to-action with an icon and a divider; green bullets in the takeaways; &quot;See more&quot; with a chevron; the shortcut badge on search; the period row on one line on a phone (3M and 3Y hide) with the line/candle switch beside it.
            </li>
            <li>
              <strong>Keep from the Simplicity rule only what the old page also did:</strong>
              {' '}
              one accent, whitespace before lines, no card inside a card.
            </li>
            <li>
              Responsiveness is judged against the old page&apos;s behaviour, not only by the overflow gate.
            </li>
          </ul>
          <h2 id="simplicity-rule-owner-instruction-09-dec-2026">Simplicity rule (owner instruction, 09 Dec 2026)</h2>
          <p>
            <strong>Less clutter, simple and neat, like Groww.</strong>
            {' '}
            This outranks &quot;keep the old look&quot; wherever the two differ; list each change under &quot;improvements&quot; in the page acceptance. In practice:
          </p>
          <ul>
            <li>
              <strong>Soft fills, not outlines.</strong>
              {' '}
              Controls (secondary button, search, tiles, icon buttons) sit on a quiet grey fill with no border. A border is only for the card and for a table&apos;s row lines.
            </li>
            <li>
              <strong>Fewer variants.</strong>
              {' '}
              Two button looks (primary, secondary). A variant that no page needs is not built.
            </li>
            <li>
              <strong>Fewer lines.</strong>
              {' '}
              No dividers inside a card unless rows need them; no card inside a card; no shadow on cards.
            </li>
            <li>
              <strong>Whitespace over chrome.</strong>
              {' '}
              Group by spacing first, lines second. No decorative hints (shortcut badges, arrows beside every link).
            </li>
            <li>
              <strong>One accent.</strong>
              {' '}
              Green for the primary action and up-moves, red for down-moves. Everything else is grey and black.
            </li>
            <li>
              <strong>Numbers lead.</strong>
              {' '}
              Big, plain values; labels small and grey.
            </li>
          </ul>
          <h2 id="where-we-are-better-owner-question-09-dec-2026-do-not-copy-groww-be-better">
            Where we are better (owner question, 09 Dec 2026: &quot;do not copy Groww, be better&quot;)
          </h2>
          <p>
            Clean and simple is the minimum, not the difference. We do not copy another broker&apos;s layouts, colours or illustrations. We win on five things, and each one is checked, not just claimed:
          </p>
          <ol>
            <li>
              <strong>Honest data.</strong>
              {' '}
              Every data block shows its source and update time in the same place (&quot;As of 1:24 PM IST, NSE, delayed 15 min&quot;). Missing data says &quot;Not available&quot;, never 0. No generated or sample numbers on a live page.
            </li>
            <li>
              <strong>Meaning next to the number.</strong>
              {' '}
              Key ratios carry one plain sentence that compares, never advises: &quot;P/E 18.89, higher than the industry&apos;s 15.10&quot;.
            </li>
            <li>
              <strong>Speed.</strong>
              {' '}
              Static pages, almost no script, small CSS. Budgets fail the build.
            </li>
            <li>
              <strong>Accessible to everyone.</strong>
              {' '}
              AA contrast in both themes, 44px targets, keyboard, reduced motion, a sign on every change, axe with zero violations.
            </li>
            <li>
              <strong>Cost where the decision happens.</strong>
              {' '}
              Next to Buy: &quot;100 shares, about ₹1,33,510 + ₹11 brokerage + statutory charges&quot;.
            </li>
            <li>
              <strong>One signature element of our own</strong>
              {' '}
              (decide when the range scale is built): the 52-week range pointer with its as-of stamp, and our own number typography (Inter 550).
            </li>
          </ol>
          <p>
            Not doing: copying Groww&apos;s look, and decorative extras (badges, hints) that only make the page look rich.
          </p>
          <p>
            <strong>Signature features kept from the old pages (owner, 09 Dec 2026):</strong>
            {' '}
            the dotted-fade price chart, the coloured high/low range bar, and the motion and interactions (chart draw-in, crosshair and tooltip, chip glide, count-up numbers, reveal on scroll, bars and arcs growing in, the theme switch transition). Simple means less chrome, not less character. Motion is purposeful, under half a second, and off for reduced motion.
          </p>
          <h2 id="principles-proposed">Principles (proposed)</h2>
          <ol>
            <li>
              <strong>Mobile first.</strong>
              {' '}
              Design at 390px, then widen. The page never scrolls sideways; wide tables scroll inside their own container.
            </li>
            <li>
              <strong>One style per component.</strong>
              {' '}
              A card, chip, table or button looks the same on every page. Reuse before adding a variant.
            </li>
            <li>
              <strong>Colour means change.</strong>
              {' '}
              Green and red only for gains and losses and buy/sell signals. Plain values use the text colour.
            </li>
          </ol>
          <p>
            3b.
            {' '}
            <strong>Exception: the range scale.</strong>
            {' '}
            The red to amber to green track on today&apos;s and 52-week range is kept from the old pages (owner decision, 09 Dec 2026): colour shows position there, with the numbers written beside it.
          </p>
          <ol>
            <li>
              <strong>Bright green is rare.</strong>
              {' '}
              The bright brand green is for the primary button fill and up-moves only. Links and selected states are neutral text with a thin line (we learned this in dark theme; it applies in light too).
            </li>
            <li>
              <strong>Never colour alone.</strong>
              {' '}
              Changes carry a sign or a word. No up and down arrows except the range pointer.
            </li>
            <li>
              <strong>Quiet structure.</strong>
              {' '}
              One hairline border, one card radius, one bar height. No shadows on cards, no card inside a card.
            </li>
            <li>
              <strong>Honest data.</strong>
              {' '}
              Every data block shows when it was updated. Skeletons while loading, never fake zeros. Chart only what has a real scale.
            </li>
            <li>
              <strong>Reachable for everyone.</strong>
              {' '}
              44px touch targets, WCAG AA contrast in both themes, visible focus, reduced motion respected.
            </li>
          </ol>
          <h2 id="two-rules-that-come-from-the-approval">Two rules that come from the approval</h2>
          <ol>
            <li>
              <strong>Visual parity:</strong>
              {' '}
              a rebuilt page is accepted only when it matches the old page&apos;s screenshots (same layout, spacing, type, colour, content) at 390px and 1280px in light and dark. Differences must be improvements we list, not accidents.
            </li>
            <li>
              <strong>Top-system structure:</strong>
              {' '}
              foundations, components (each with the full template), patterns, versions and changelog, gates, as in
              {' '}
              <code>PROCESS.md</code>
              .
            </li>
          </ol>
          <h2 id="decisions-all-keep-as-approved">Decisions (all keep, as approved)</h2>
          <div className="dg-tw">
            <table>
              <thead>
                <tr>
                  <th scope="col">#</th>
                  <th scope="col">Question</th>
                  <th scope="col">My proposal</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>1</td>
                  <td>
                    Brand colour: keep the current green family (
                    <code>#11B254</code>
                    {' '}
                    family; deep green for light-theme text)?
                  </td>
                  <td>Keep</td>
                </tr>
                <tr>
                  <td>2</td>
                  <td>Typeface: keep Inter with the rupee glyph file?</td>
                  <td>Keep</td>
                </tr>
                <tr>
                  <td>3</td>
                  <td>Density: broker-app compact (rows 36 to 44px, 14px body) or roomier?</td>
                  <td>Compact, 14px body, 16px on phones for reading text</td>
                </tr>
                <tr>
                  <td>4</td>
                  <td>Themes: light and dark both at launch?</td>
                  <td>Both</td>
                </tr>
                <tr>
                  <td>5</td>
                  <td>Corner radius: 12px cards, 8px controls, pill chips?</td>
                  <td>Keep</td>
                </tr>
                <tr>
                  <td>6</td>
                  <td>Which two or three broker apps do you want it to feel closest to?</td>
                  <td>
                    <strong>Groww</strong>
                    , for structure and visual feel (owner, 09 Dec 2026): clean, simple, uncluttered
                  </td>
                </tr>
                <tr>
                  <td>7</td>
                  <td>Anything in the current look you do not want carried over?</td>
                  <td>Tell me; I will list it under &quot;drop&quot;</td>
                </tr>
              </tbody>
            </table>
          </div>
          <h2 id="out-of-scope-for-v2-0">Out of scope for v2.0</h2>
          <p>
            Figma library, framework wrappers (React/Vue), a design-token JSON for native apps. The code is the source of truth first.
          </p>
        </main>
      </div>
      <PageScripts srcs={["/dist/design-system.js", "/docs/docs.js"]} />
    </>
  );
}
