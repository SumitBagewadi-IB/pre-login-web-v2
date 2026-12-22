import type { Metadata, Viewport } from 'next';
import { PageScripts } from '@/components/PageScripts';

// Source: docs/process.html  (preview address /docs/process.html)
export const metadata: Metadata = {
  title: "Process and gates · Indiabulls design system",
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
            <a href="/docs/direction">Direction</a>
            {' '}
            <a href="/docs/process" aria-current="page">Process and gates</a>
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
          <h1 id="process">Process</h1>
          <p>
            Version 0.1, 09 Dec 2026. How a top design system is run (Material, Carbon, Polaris, Atlassian, Primer), sized for one site.
          </p>
          <h2 id="principles-of-the-process">Principles of the process</h2>
          <ol>
            <li>
              <strong>One source of truth.</strong>
              {' '}
              The code in
              {' '}
              <code>foundations/</code>
              {' '}
              and
              {' '}
              <code>components/</code>
              {' '}
              is the design system. Docs are generated from it. There is no second copy.
            </li>
            <li>
              <strong>Design system first, pages after.</strong>
              {' '}
              A page cannot use a component that is not finished.
            </li>
            <li>
              <strong>Pull, not guess.</strong>
              {' '}
              Components are built when a page in the plan needs them, so nothing is built blind and nothing is built twice.
            </li>
            <li>
              <strong>Every change goes through the system.</strong>
              {' '}
              A page that needs something new stops; the component is added, documented and released; the page continues.
            </li>
            <li>
              <strong>Gates, not memory.</strong>
              {' '}
              Rules are enforced by the build.
            </li>
          </ol>
          <h2 id="lifecycle-of-a-component">Lifecycle of a component</h2>
          <p>
            Inventory, Design, Build, Test, Document, Release. A component is *done* only when every item below is true.
          </p>
          <h3 id="definition-of-done-component">Definition of done (component)</h3>
          <ul>
            <li>
              [ ]
              {' '}
              <strong>Overview:</strong>
              {' '}
              what it is and when to use it (and when not to).
            </li>
            <li>
              [ ]
              {' '}
              <strong>Anatomy:</strong>
              {' '}
              labelled parts.
            </li>
            <li>
              [ ]
              {' '}
              <strong>Variants and sizes:</strong>
              {' '}
              each named, each used by at least one planned page.
            </li>
            <li>
              [ ]
              {' '}
              <strong>State matrix:</strong>
              {' '}
              default, hover, focus-visible, pressed, disabled, loading, error, selected where they apply.
            </li>
            <li>
              [ ]
              {' '}
              <strong>Spec:</strong>
              {' '}
              every measurement and colour is a token. 4px grid. No raw values.
            </li>
            <li>
              [ ]
              {' '}
              <strong>Themes:</strong>
              {' '}
              light and dark both pass contrast (4.5:1 text, 3:1 UI).
            </li>
            <li>
              [ ]
              {' '}
              <strong>Responsive:</strong>
              {' '}
              behaviour at phone (390px) and web (1280px) is specified and checked.
            </li>
            <li>
              [ ]
              {' '}
              <strong>Accessibility:</strong>
              {' '}
              keyboard operation, focus order, roles and labels, 44px touch targets (24px minimum), reduced motion.
            </li>
            <li>
              [ ]
              {' '}
              <strong>Content guidance:</strong>
              {' '}
              label length, number format, empty and error text.
            </li>
            <li>
              [ ]
              {' '}
              <strong>Do and don't:</strong>
              {' '}
              at least three each, with pictures.
            </li>
            <li>
              [ ]
              {' '}
              <strong>Code:</strong>
              {' '}
              markup, classes, and any script contract.
            </li>
            <li>
              [ ]
              {' '}
              <strong>Real data demo:</strong>
              {' '}
              shown with real values, not placeholder text.
            </li>
            <li>
              [ ]
              {' '}
              <strong>Screenshot baseline:</strong>
              {' '}
              light and dark, phone and web, every variant and state.
            </li>
            <li>
              [ ]
              {' '}
              <strong>Status and version:</strong>
              {' '}
              <code>stable</code>
              ,
              {' '}
              <code>beta</code>
              {' '}
              or
              {' '}
              <code>deprecated</code>
              , plus the version it shipped in.
            </li>
            <li>
              [ ]
              {' '}
              <strong>Gates pass:</strong>
              {' '}
              tokens, grid, contrast, class check, accessibility.
            </li>
          </ul>
          <h3 id="definition-of-done-pattern">Definition of done (pattern)</h3>
          <p>
            Built only from finished components, no new CSS except layout spacing from tokens. Documented with markup, data shape it expects, and screenshots at both widths and both themes.
          </p>
          <h3 id="definition-of-done-page">Definition of done (page)</h3>
          <p>
            Built only from patterns. Content parity and SEO parity with the reference spec. Zero page-only classes. Screenshots at both widths and both themes. Interactions tested.
          </p>
          <h2 id="versioning-and-change-control">Versioning and change control</h2>
          <ul>
            <li>
              Semantic versions: major (breaking change to markup or tokens), minor (new component or variant), patch (fix).
            </li>
            <li>
              <code>CHANGELOG.md</code>
              {' '}
              entry for every release, with date and time (IST).
            </li>
            <li>Deprecated items stay for one minor version with a replacement named.</li>
            <li>
              Who decides: the owner approves direction and new components; every change is reviewed against the definition of done.
            </li>
          </ul>
          <h2 id="batches">Batches</h2>
          <p>
            Components are built in batches of about five, in the order the pages need them. A batch ends with a release; the next batch starts after.
          </p>
          <ol>
            <li>
              Actions and inputs. 2. Data display. 3. Navigation. 4. Feedback and overlays. 5. Patterns. 6. Pages.
            </li>
          </ol>
          <h2 id="gates-run-on-every-build">Gates (run on every build)</h2>
          <p>
            Token and contrast check, 4px grid lint, no raw values, no
            {' '}
            <code>!important</code>
            , unknown-class check, page-only-class check (must be zero here), accessibility (axe), screenshot comparison.
          </p>
          <h3 id="gate-status-09-dec-2026">Gate status (09 Dec 2026)</h3>
          <div className="dg-tw">
            <table>
              <thead>
                <tr>
                  <th scope="col">Gate</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    Tokens and contrast, 4px grid, no raw values, no
                    {' '}
                    <code>!important</code>
                  </td>
                  <td>running</td>
                </tr>
                <tr>
                  <td>
                    Markup: unknown classes, icon-only buttons need a label, inline style = custom properties only
                  </td>
                  <td>running</td>
                </tr>
                <tr>
                  <td>
                    Pages and system in sync (
                    <code>ds_check</code>
                    , 0.20.0): pages use only ds- and state classes; every class and
                    {' '}
                    <code>data-ds-*</code>
                    {' '}
                    hook a page uses is shown in a demo and every hook is named in a spec; no CSS class without a page, demo, script or docs use. For now the pages are the reference: fix a failure by updating the demo or spec to match the page
                  </td>
                  <td>running</td>
                </tr>
                <tr>
                  <td>Size budget: gzipped CSS under 35 KB</td>
                  <td>running</td>
                </tr>
                <tr>
                  <td>Every data block shows an update time; no sample numbers on a live page</td>
                  <td>pending: needs pages</td>
                </tr>
                <tr>
                  <td>Page weight and fast load on 4G (budget to be set by measuring the first page)</td>
                  <td>pending: needs pages</td>
                </tr>
                <tr>
                  <td>
                    Text contrast audit in a real browser (
                    <code>tools/audit.py</code>
                    ), light and dark
                  </td>
                  <td>running (interim; part of the build when Chrome is present)</td>
                </tr>
                <tr>
                  <td>
                    Tap targets at phone width: every control has a 44px hit area (labelled controls in a row: 44 high, 24 wide minimum). Inline text links exempt
                  </td>
                  <td>
                    running (in
                    {' '}
                    <code>tools/audit.py</code>
                    )
                  </td>
                </tr>
                <tr>
                  <td>Accessibility (axe, zero violations): roles, names, focus order</td>
                  <td>pending: needs Node; not available here yet</td>
                </tr>
                <tr>
                  <td>Screenshot comparison</td>
                  <td>pending</td>
                </tr>
              </tbody>
            </table>
          </div>
        </main>
      </div>
      <PageScripts srcs={["/dist/design-system.js", "/docs/docs.js"]} />
    </>
  );
}
