import type { Metadata, Viewport } from 'next';
import { PageScripts } from '@/components/PageScripts';

// Source: docs/index.html  (preview address /docs/index.html)
export const metadata: Metadata = {
  title: "Overview · Indiabulls design system",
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
            <a href="/docs" aria-current="page">Overview</a>
            {' '}
            <a href="/docs/direction">Direction</a>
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
          <h1>Indiabulls Securities design system</h1>
          <p className="dg-lead">
            One set of tokens, components and patterns for the stock pages. Simple and clean, with honest data, meaning next to every number, speed, accessibility, and a few signature features of our own: the dotted price chart, the coloured range scale and the motion. Version 0.28.0.
          </p>
          <div className="dg-stats">
            <div>
              <b>45</b>
              <span>components</span>
            </div>
            <div>
              <b>6</b>
              <span>patterns</span>
            </div>
            <div>
              <b>60</b>
              <span>icons</span>
            </div>
            <div>
              <b>260</b>
              <span>design tokens</span>
            </div>
            <div>
              <b>34.8 KB</b>
              <span>CSS, gzipped (budget 35)</span>
            </div>
          </div>
          <h2 id="start">Start</h2>
          <ul className="dg-links">
            <li>
              <a href="/docs/foundations">Foundations</a>
              : colour, type, spacing, shape, motion, layout, icons
            </li>
            <li>
              <a href="/docs/direction">Direction</a>
              : what the design should feel like, and where we aim to beat other brokers
            </li>
            <li>
              <a href="/docs/process">Process and gates</a>
              : how a component is finished, and the checks that run on every build
            </li>
            <li>
              <a href="/docs/changelog">Changelog</a>
              {' '}
              ·
              {' '}
              <a href="/docs/parity">Old page check</a>
            </li>
          </ul>
          <h2 id="use">Use it in a page</h2>
          <pre>
            <code>
              {"<head>\n  <link rel=\"stylesheet\" href=\"dist/design-system.css\">\n  <script>document.documentElement.classList.add('ds-js')</script>\n</head>\n<body class=\"ds-page\">\n  …\n  <script src=\"dist/design-system.js\"></script>\n</body>"}
            </code>
          </pre>
          <p>
            Everything works without the script; the script adds motion and interaction (chart crosshair, tab and period switching, theme switch, count-up numbers).
          </p>
          <h2 id="status">Everything in the system</h2>
          <div className="dg-tw">
            <table>
              <thead>
                <tr>
                  <th scope="col">Name</th>
                  <th scope="col">Kind</th>
                  <th scope="col">Version</th>
                  <th scope="col">Status</th>
                  <th scope="col">Since</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <a href="/docs/component-accordion">accordion</a>
                  </td>
                  <td>component</td>
                  <td>v1.3.0</td>
                  <td>beta</td>
                  <td>0.8.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-asof">asof</a>
                  </td>
                  <td>component</td>
                  <td>v1.0.0</td>
                  <td>beta</td>
                  <td>0.6.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-avatar">avatar</a>
                  </td>
                  <td>component</td>
                  <td>v1.2.0</td>
                  <td>beta</td>
                  <td>0.4.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-bar">bar</a>
                  </td>
                  <td>component</td>
                  <td>v1.1.1</td>
                  <td>beta</td>
                  <td>0.3.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-bar-chart">bar-chart</a>
                  </td>
                  <td>component</td>
                  <td>v2.5.0</td>
                  <td>beta</td>
                  <td>0.5.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-breadcrumbs">breadcrumbs</a>
                  </td>
                  <td>component</td>
                  <td>v1.1.0</td>
                  <td>beta</td>
                  <td>0.8.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-button">button</a>
                  </td>
                  <td>component</td>
                  <td>v1.1.0</td>
                  <td>beta</td>
                  <td>0.2.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-calc">calc</a>
                  </td>
                  <td>component</td>
                  <td>v1.3.0</td>
                  <td>beta</td>
                  <td>0.24.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-calculator">calculator</a>
                  </td>
                  <td>component</td>
                  <td>v1.4.1</td>
                  <td>beta</td>
                  <td>0.27.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-card">card</a>
                  </td>
                  <td>component</td>
                  <td>v1.3.0</td>
                  <td>beta</td>
                  <td>0.3.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-change">change</a>
                  </td>
                  <td>component</td>
                  <td>v1.0.0</td>
                  <td>beta</td>
                  <td>0.3.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-chips">chips</a>
                  </td>
                  <td>component</td>
                  <td>v1.1.1</td>
                  <td>beta</td>
                  <td>0.2.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-clamp">clamp</a>
                  </td>
                  <td>component</td>
                  <td>v1.0.0</td>
                  <td>beta</td>
                  <td>0.10.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-column-chart">column-chart</a>
                  </td>
                  <td>component</td>
                  <td>v1.4.0</td>
                  <td>beta</td>
                  <td>0.16.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-contract">contract</a>
                  </td>
                  <td>component</td>
                  <td>v1.0.0</td>
                  <td>beta</td>
                  <td>0.16.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-cta">cta</a>
                  </td>
                  <td>component</td>
                  <td>v1.5.2</td>
                  <td>beta</td>
                  <td>0.10.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-donut">donut</a>
                  </td>
                  <td>component</td>
                  <td>v1.3.0</td>
                  <td>beta</td>
                  <td>0.4.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-dots">dots</a>
                  </td>
                  <td>component</td>
                  <td>v1.2.0</td>
                  <td>beta</td>
                  <td>0.26.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-event">event</a>
                  </td>
                  <td>component</td>
                  <td>v1.1.0</td>
                  <td>beta</td>
                  <td>0.16.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-features">features</a>
                  </td>
                  <td>component</td>
                  <td>v1.1.1</td>
                  <td>beta</td>
                  <td>0.21.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-field">field</a>
                  </td>
                  <td>component</td>
                  <td>v1.3.1</td>
                  <td>beta</td>
                  <td>0.22.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-gauge">gauge</a>
                  </td>
                  <td>component</td>
                  <td>v1.2.0</td>
                  <td>beta</td>
                  <td>0.16.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-globe">globe</a>
                  </td>
                  <td>component</td>
                  <td>v1.0.0</td>
                  <td>beta</td>
                  <td>0.19.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-icon-button">icon-button</a>
                  </td>
                  <td>component</td>
                  <td>v1.2.0</td>
                  <td>beta</td>
                  <td>0.2.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-illustration">illustration</a>
                  </td>
                  <td>component</td>
                  <td>v2.2.2</td>
                  <td>beta</td>
                  <td>0.21.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-info">info</a>
                  </td>
                  <td>component</td>
                  <td>v1.0.1</td>
                  <td>beta</td>
                  <td>0.9.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-layout">layout</a>
                  </td>
                  <td>component</td>
                  <td>v1.6.3</td>
                  <td>beta</td>
                  <td>0.11.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-legend">legend</a>
                  </td>
                  <td>component</td>
                  <td>v1.3.1</td>
                  <td>beta</td>
                  <td>0.14.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-link">link</a>
                  </td>
                  <td>component</td>
                  <td>v1.3.0</td>
                  <td>beta</td>
                  <td>0.2.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-meter">meter</a>
                  </td>
                  <td>component</td>
                  <td>v1.2.0</td>
                  <td>beta</td>
                  <td>0.16.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-news">news</a>
                  </td>
                  <td>component</td>
                  <td>v1.1.0</td>
                  <td>beta</td>
                  <td>0.16.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-option-chain">option-chain</a>
                  </td>
                  <td>component</td>
                  <td>v1.2.0</td>
                  <td>beta</td>
                  <td>0.16.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-price-chart">price-chart</a>
                  </td>
                  <td>component</td>
                  <td>v1.5.0</td>
                  <td>beta</td>
                  <td>0.5.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-prose">prose</a>
                  </td>
                  <td>component</td>
                  <td>v1.2.0</td>
                  <td>beta</td>
                  <td>0.10.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-range">range</a>
                  </td>
                  <td>component</td>
                  <td>v1.0.0</td>
                  <td>beta</td>
                  <td>0.10.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-scale">scale</a>
                  </td>
                  <td>component</td>
                  <td>v1.3.0</td>
                  <td>beta</td>
                  <td>0.4.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-search">search</a>
                  </td>
                  <td>component</td>
                  <td>v1.1.0</td>
                  <td>beta</td>
                  <td>0.2.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-sparkline">sparkline</a>
                  </td>
                  <td>component</td>
                  <td>v1.0.0</td>
                  <td>beta</td>
                  <td>0.4.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-stat">stat</a>
                  </td>
                  <td>component</td>
                  <td>v1.5.2</td>
                  <td>beta</td>
                  <td>0.3.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-steps">steps</a>
                  </td>
                  <td>component</td>
                  <td>v1.2.1</td>
                  <td>beta</td>
                  <td>0.8.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-table">table</a>
                  </td>
                  <td>component</td>
                  <td>v1.7.0</td>
                  <td>beta</td>
                  <td>0.3.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-tabs">tabs</a>
                  </td>
                  <td>component</td>
                  <td>v1.3.0</td>
                  <td>beta</td>
                  <td>0.8.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-tick">tick</a>
                  </td>
                  <td>component</td>
                  <td>v1.0.0</td>
                  <td>beta</td>
                  <td>0.9.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-to-top">to-top</a>
                  </td>
                  <td>component</td>
                  <td>v1.0.0</td>
                  <td>beta</td>
                  <td>0.9.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/component-toast">toast</a>
                  </td>
                  <td>component</td>
                  <td>v1.0.0</td>
                  <td>beta</td>
                  <td>0.10.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/pattern-bottom-bar">bottom-bar</a>
                  </td>
                  <td>pattern</td>
                  <td>v1.0.0</td>
                  <td>beta</td>
                  <td>0.11.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/pattern-footer">footer</a>
                  </td>
                  <td>pattern</td>
                  <td>v1.1.0</td>
                  <td>beta</td>
                  <td>0.11.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/pattern-header">header</a>
                  </td>
                  <td>pattern</td>
                  <td>v1.2.0</td>
                  <td>beta</td>
                  <td>0.11.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/pattern-hero">hero</a>
                  </td>
                  <td>pattern</td>
                  <td>v1.10.0</td>
                  <td>beta</td>
                  <td>0.21.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/pattern-price-block">price-block</a>
                  </td>
                  <td>pattern</td>
                  <td>v1.4.1</td>
                  <td>beta</td>
                  <td>0.13.0</td>
                </tr>
                <tr>
                  <td>
                    <a href="/docs/pattern-section-bar">section-bar</a>
                  </td>
                  <td>pattern</td>
                  <td>v1.2.2</td>
                  <td>beta</td>
                  <td>0.16.0</td>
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
