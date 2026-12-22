import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: index.html  (preview address /)
export const metadata: Metadata = {
  title: "Preview dashboard | Indiabulls Securities",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: [{
    media: "(prefers-color-scheme: light)",
    color: "#FFFFFF",
  }, {
    media: "(prefers-color-scheme: dark)",
    color: "#131316",
  }],
  viewportFit: "cover",
};

export default function Page() {
  return (
    <>
      <a className="ds-skip" href="#main">Skip to main content</a>
      <Header />
      <div className="ds-wrap">
        <div className="ds-layout ds-layout--full" style={{"--sp": "var(--space-6)"}}>
          <main id="main">
            <section className="ds-section" id="top" aria-label="Preview">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Preview dashboard
                  {' '}
                  <span>pages built so far</span>
                </h1>
                <p className="ds-price-block-lead">
                  Every page built so far. Sort by page or area, filter by area, and open any page.
                </p>
              </div>
            </section>
            <section className="ds-section" id="overview">
              <h2 className="ds-sr-only">Overview</h2>
              <dl className="ds-stats ds-stats--tiles ds-stats--read ds-stats--phone-3 ds-stats--web-3">
                <div className="ds-stat">
                  <dt>Pages</dt>
                  <dd>
                    <span>150</span>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>Calculators</dt>
                  <dd>
                    <span>114</span>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>Markets</dt>
                  <dd>
                    <span>33</span>
                  </dd>
                </div>
              </dl>
            </section>
            <section className="ds-section" id="pages">
              <h2 className="ds-sr-only">All pages</h2>
              <div className="ds-chips" data-ds-chipfilter="#preview-list" role="group" aria-label="Filter pages by area">
                <button type="button" aria-pressed="true" data-value="all">
                  All
                  {' '}
                  <small>157</small>
                </button>
                <button type="button" aria-pressed="false" data-value="product">
                  Product
                  {' '}
                  <small>2</small>
                </button>
                <button type="button" aria-pressed="false" data-value="calculators">
                  Calculators
                  {' '}
                  <small>115</small>
                </button>
                <button type="button" aria-pressed="false" data-value="gold-rates">
                  Gold rates
                  {' '}
                  <small>13</small>
                </button>
                <button type="button" aria-pressed="false" data-value="silver-rates">
                  Silver rates
                  {' '}
                  <small>11</small>
                </button>
                <button type="button" aria-pressed="false" data-value="stocks">
                  Stocks
                  {' '}
                  <small>5</small>
                </button>
                <button type="button" aria-pressed="false" data-value="indices">
                  Indices
                  {' '}
                  <small>4</small>
                </button>
                <button type="button" aria-pressed="false" data-value="design-system">
                  Design system
                  {' '}
                  <small>7</small>
                </button>
              </div>
              <div id="preview-list">
                <div className="ds-card ds-card--flush">
                  <div className="ds-table ds-table--text ds-table--compact" role="region" aria-label="Every page in this preview" tabIndex={0}>
                    <table data-ds-sort="" data-ds-rowlink="">
                      <caption className="ds-sr-only">Every page in this preview, with its area and address</caption>
                      <thead>
                        <tr>
                          <th scope="col" aria-sort="none">
                            <button type="button" data-key="n">Page</button>
                          </th>
                          <th scope="col" aria-sort="none">
                            <button type="button" data-key="a">Area</button>
                          </th>
                          <th scope="col" aria-sort="none" className="ds-web-only">
                            <button type="button" data-key="u">Address</button>
                          </th>
                          <th scope="col">
                            <span className="ds-sr-only">Open</span>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr data-filter="product" data-n="Open Demat Account" data-a="Product" data-u="/open-demat-account">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/open-demat-account">Open Demat Account</a>
                              </span>
                            </span>
                          </td>
                          <td>Product</td>
                          <td className="ds-web-only">/open-demat-account</td>
                          <td>
                            <a className="ds-link" href="/open-demat-account" aria-label="Open Open Demat Account">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="product" data-n="Pricing" data-a="Product" data-u="/pricing">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/pricing">Pricing</a>
                              </span>
                            </span>
                          </td>
                          <td>Product</td>
                          <td className="ds-web-only">/pricing</td>
                          <td>
                            <a className="ds-link" href="/pricing" aria-label="Open Pricing">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="All calculators" data-a="Calculators" data-u="/calculators">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators">All calculators</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators</td>
                          <td>
                            <a className="ds-link" href="/calculators" aria-label="Open All calculators">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Aditya Birla SIP Calculator" data-a="Calculators" data-u="/calculators/aditya-birla-sip-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/aditya-birla-sip-calculator">Aditya Birla SIP Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/aditya-birla-sip-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/aditya-birla-sip-calculator" aria-label="Open Aditya Birla SIP Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Axis Bank FD Calculator" data-a="Calculators" data-u="/calculators/axis-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/axis-bank-fd-calculator">Axis Bank FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/axis-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/axis-bank-fd-calculator" aria-label="Open Axis Bank FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Axis Bank PPF Calculator" data-a="Calculators" data-u="/calculators/axis-bank-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/axis-bank-ppf-calculator">Axis Bank PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/axis-bank-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/axis-bank-ppf-calculator" aria-label="Open Axis Bank PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Axis Bank RD Calculator" data-a="Calculators" data-u="/calculators/axis-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/axis-bank-rd-calculator">Axis Bank RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/axis-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/axis-bank-rd-calculator" aria-label="Open Axis Bank RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Axis Mutual Fund SIP Calculator" data-a="Calculators" data-u="/calculators/axis-sip-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/axis-sip-calculator">Axis Mutual Fund SIP Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/axis-sip-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/axis-sip-calculator" aria-label="Open Axis Mutual Fund SIP Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Bank of Baroda FD Calculator" data-a="Calculators" data-u="/calculators/bank-of-baroda-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/bank-of-baroda-fd-calculator">Bank of Baroda FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/bank-of-baroda-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/bank-of-baroda-fd-calculator" aria-label="Open Bank of Baroda FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Bank of Baroda PPF Calculator" data-a="Calculators" data-u="/calculators/bank-of-baroda-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/bank-of-baroda-ppf-calculator">Bank of Baroda PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/bank-of-baroda-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/bank-of-baroda-ppf-calculator" aria-label="Open Bank of Baroda PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Bank of Baroda RD Calculator" data-a="Calculators" data-u="/calculators/bank-of-baroda-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/bank-of-baroda-rd-calculator">Bank of Baroda RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/bank-of-baroda-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/bank-of-baroda-rd-calculator" aria-label="Open Bank of Baroda RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Bank of India FD Calculator" data-a="Calculators" data-u="/calculators/bank-of-india-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/bank-of-india-fd-calculator">Bank of India FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/bank-of-india-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/bank-of-india-fd-calculator" aria-label="Open Bank of India FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Bank of India PPF Calculator" data-a="Calculators" data-u="/calculators/bank-of-india-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/bank-of-india-ppf-calculator">Bank of India PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/bank-of-india-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/bank-of-india-ppf-calculator" aria-label="Open Bank of India PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Bank of India RD Calculator" data-a="Calculators" data-u="/calculators/bank-of-india-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/bank-of-india-rd-calculator">Bank of India RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/bank-of-india-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/bank-of-india-rd-calculator" aria-label="Open Bank of India RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Bank of Maharashtra PPF Calculator" data-a="Calculators" data-u="/calculators/bank-of-maharashtra-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/bank-of-maharashtra-ppf-calculator">Bank of Maharashtra PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/bank-of-maharashtra-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/bank-of-maharashtra-ppf-calculator" aria-label="Open Bank of Maharashtra PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Brokerage Calculator" data-a="Calculators" data-u="/calculators/brokerage-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/brokerage-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/brokerage-calculator" aria-label="Open Brokerage Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="CAGR Calculator" data-a="Calculators" data-u="/calculators/cagr-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/cagr-calculator">CAGR Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/cagr-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/cagr-calculator" aria-label="Open CAGR Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Canara Bank FD Calculator" data-a="Calculators" data-u="/calculators/canara-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/canara-bank-fd-calculator">Canara Bank FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/canara-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/canara-bank-fd-calculator" aria-label="Open Canara Bank FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Canara Bank PPF Calculator" data-a="Calculators" data-u="/calculators/canara-bank-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/canara-bank-ppf-calculator">Canara Bank PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/canara-bank-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/canara-bank-ppf-calculator" aria-label="Open Canara Bank PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Canara Bank RD Calculator" data-a="Calculators" data-u="/calculators/canara-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/canara-bank-rd-calculator">Canara Bank RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/canara-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/canara-bank-rd-calculator" aria-label="Open Canara Bank RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Car Loan EMI Calculator" data-a="Calculators" data-u="/calculators/car-loan-emi-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/car-loan-emi-calculator">Car Loan EMI Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/car-loan-emi-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/car-loan-emi-calculator" aria-label="Open Car Loan EMI Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Central Bank of India FD Calculator" data-a="Calculators" data-u="/calculators/central-bank-of-india-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/central-bank-of-india-fd-calculator">Central Bank of India FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/central-bank-of-india-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/central-bank-of-india-fd-calculator" aria-label="Open Central Bank of India FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Central Bank of India PPF Calculator" data-a="Calculators" data-u="/calculators/central-bank-of-india-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/central-bank-of-india-ppf-calculator">Central Bank of India PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/central-bank-of-india-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/central-bank-of-india-ppf-calculator" aria-label="Open Central Bank of India PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Central Bank of India RD Calculator" data-a="Calculators" data-u="/calculators/central-bank-of-india-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/central-bank-of-india-rd-calculator">Central Bank of India RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/central-bank-of-india-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/central-bank-of-india-rd-calculator" aria-label="Open Central Bank of India RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Compound Interest Calculator" data-a="Calculators" data-u="/calculators/compound-interest-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/compound-interest-calculator">Compound Interest Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/compound-interest-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/compound-interest-calculator" aria-label="Open Compound Interest Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="ELSS Tax Saving Calculator" data-a="Calculators" data-u="/calculators/elss-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/elss-calculator">ELSS Tax Saving Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/elss-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/elss-calculator" aria-label="Open ELSS Tax Saving Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="EMI Calculator" data-a="Calculators" data-u="/calculators/emi-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/emi-calculator">EMI Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/emi-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/emi-calculator" aria-label="Open EMI Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="EPF Calculator" data-a="Calculators" data-u="/calculators/epf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/epf-calculator">EPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/epf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/epf-calculator" aria-label="Open EPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Equitas Bank FD Calculator" data-a="Calculators" data-u="/calculators/equitas-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/equitas-bank-fd-calculator">Equitas Bank FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/equitas-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/equitas-bank-fd-calculator" aria-label="Open Equitas Bank FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Equitas Bank RD Calculator" data-a="Calculators" data-u="/calculators/equitas-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/equitas-bank-rd-calculator">Equitas Bank RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/equitas-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/equitas-bank-rd-calculator" aria-label="Open Equitas Bank RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="FD Calculator" data-a="Calculators" data-u="/calculators/fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/fd-calculator">FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/fd-calculator" aria-label="Open FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="FIRE Calculator" data-a="Calculators" data-u="/calculators/fire-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/fire-calculator">FIRE Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/fire-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/fire-calculator" aria-label="Open FIRE Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Flat vs Reducing Rate Calculator" data-a="Calculators" data-u="/calculators/flat-vs-reducing-rate-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/flat-vs-reducing-rate-calculator">Flat vs Reducing Rate Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/flat-vs-reducing-rate-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/flat-vs-reducing-rate-calculator" aria-label="Open Flat vs Reducing Rate Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Future Value Calculator" data-a="Calculators" data-u="/calculators/future-value-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/future-value-calculator">Future Value Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/future-value-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/future-value-calculator" aria-label="Open Future Value Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Goal Planning Calculator" data-a="Calculators" data-u="/calculators/goal-planning-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/goal-planning-calculator">Goal Planning Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/goal-planning-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/goal-planning-calculator" aria-label="Open Goal Planning Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Gratuity Calculator" data-a="Calculators" data-u="/calculators/gratuity-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/gratuity-calculator">Gratuity Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/gratuity-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/gratuity-calculator" aria-label="Open Gratuity Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Greeks Calculator" data-a="Calculators" data-u="/calculators/greeks-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/greeks-calculator">Greeks Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/greeks-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/greeks-calculator" aria-label="Open Greeks Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="GST Calculator" data-a="Calculators" data-u="/calculators/gst-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/gst-calculator">GST Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/gst-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/gst-calculator" aria-label="Open GST Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="HDFC Bank FD Calculator" data-a="Calculators" data-u="/calculators/hdfc-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/hdfc-bank-fd-calculator">HDFC Bank FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/hdfc-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/hdfc-bank-fd-calculator" aria-label="Open HDFC Bank FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="HDFC Bank PPF Calculator" data-a="Calculators" data-u="/calculators/hdfc-bank-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/hdfc-bank-ppf-calculator">HDFC Bank PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/hdfc-bank-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/hdfc-bank-ppf-calculator" aria-label="Open HDFC Bank PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="HDFC Bank RD Calculator" data-a="Calculators" data-u="/calculators/hdfc-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/hdfc-bank-rd-calculator">HDFC Bank RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/hdfc-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/hdfc-bank-rd-calculator" aria-label="Open HDFC Bank RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="HDFC Mutual Fund SIP Calculator" data-a="Calculators" data-u="/calculators/hdfc-sip-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/hdfc-sip-calculator">HDFC Mutual Fund SIP Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/hdfc-sip-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/hdfc-sip-calculator" aria-label="Open HDFC Mutual Fund SIP Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Home Loan EMI Calculator" data-a="Calculators" data-u="/calculators/home-loan-emi-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/home-loan-emi-calculator">Home Loan EMI Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/home-loan-emi-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/home-loan-emi-calculator" aria-label="Open Home Loan EMI Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="HRA Calculator" data-a="Calculators" data-u="/calculators/hra-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/hra-calculator">HRA Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/hra-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/hra-calculator" aria-label="Open HRA Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="ICICI Bank FD Calculator" data-a="Calculators" data-u="/calculators/icici-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/icici-bank-fd-calculator">ICICI Bank FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/icici-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/icici-bank-fd-calculator" aria-label="Open ICICI Bank FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="ICICI Bank PPF Calculator" data-a="Calculators" data-u="/calculators/icici-bank-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/icici-bank-ppf-calculator">ICICI Bank PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/icici-bank-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/icici-bank-ppf-calculator" aria-label="Open ICICI Bank PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="ICICI Bank RD Calculator" data-a="Calculators" data-u="/calculators/icici-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/icici-bank-rd-calculator">ICICI Bank RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/icici-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/icici-bank-rd-calculator" aria-label="Open ICICI Bank RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="ICICI Prudential SIP Calculator" data-a="Calculators" data-u="/calculators/icici-sip-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/icici-sip-calculator">ICICI Prudential SIP Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/icici-sip-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/icici-sip-calculator" aria-label="Open ICICI Prudential SIP Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="IDBI Bank FD Calculator" data-a="Calculators" data-u="/calculators/idbi-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/idbi-bank-fd-calculator">IDBI Bank FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/idbi-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/idbi-bank-fd-calculator" aria-label="Open IDBI Bank FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="IDBI Bank PPF Calculator" data-a="Calculators" data-u="/calculators/idbi-bank-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/idbi-bank-ppf-calculator">IDBI Bank PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/idbi-bank-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/idbi-bank-ppf-calculator" aria-label="Open IDBI Bank PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="IDBI Bank RD Calculator" data-a="Calculators" data-u="/calculators/idbi-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/idbi-bank-rd-calculator">IDBI Bank RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/idbi-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/idbi-bank-rd-calculator" aria-label="Open IDBI Bank RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="IDFC First Bank FD Calculator" data-a="Calculators" data-u="/calculators/idfc-first-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/idfc-first-bank-fd-calculator">IDFC First Bank FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/idfc-first-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/idfc-first-bank-fd-calculator" aria-label="Open IDFC First Bank FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="IDFC First Bank RD Calculator" data-a="Calculators" data-u="/calculators/idfc-first-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/idfc-first-bank-rd-calculator">IDFC First Bank RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/idfc-first-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/idfc-first-bank-rd-calculator" aria-label="Open IDFC First Bank RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="In-Hand Salary Calculator" data-a="Calculators" data-u="/calculators/in-hand-salary-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/in-hand-salary-calculator">In-Hand Salary Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/in-hand-salary-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/in-hand-salary-calculator" aria-label="Open In-Hand Salary Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Income Tax Calculator" data-a="Calculators" data-u="/calculators/income-tax-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/income-tax-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/income-tax-calculator" aria-label="Open Income Tax Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Indian Bank FD Calculator" data-a="Calculators" data-u="/calculators/indian-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/indian-bank-fd-calculator">Indian Bank FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/indian-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/indian-bank-fd-calculator" aria-label="Open Indian Bank FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Indian Bank PPF Calculator" data-a="Calculators" data-u="/calculators/indian-bank-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/indian-bank-ppf-calculator">Indian Bank PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/indian-bank-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/indian-bank-ppf-calculator" aria-label="Open Indian Bank PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Indian Bank RD Calculator" data-a="Calculators" data-u="/calculators/indian-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/indian-bank-rd-calculator">Indian Bank RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/indian-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/indian-bank-rd-calculator" aria-label="Open Indian Bank RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="IndusInd Bank FD Calculator" data-a="Calculators" data-u="/calculators/indusind-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/indusind-bank-fd-calculator">IndusInd Bank FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/indusind-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/indusind-bank-fd-calculator" aria-label="Open IndusInd Bank FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="IndusInd Bank RD Calculator" data-a="Calculators" data-u="/calculators/indusind-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/indusind-bank-rd-calculator">IndusInd Bank RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/indusind-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/indusind-bank-rd-calculator" aria-label="Open IndusInd Bank RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Inflation Calculator" data-a="Calculators" data-u="/calculators/inflation-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/inflation-calculator">Inflation Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/inflation-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/inflation-calculator" aria-label="Open Inflation Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="IOB FD Calculator" data-a="Calculators" data-u="/calculators/iob-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/iob-fd-calculator">IOB FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/iob-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/iob-fd-calculator" aria-label="Open IOB FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="IOB PPF Calculator" data-a="Calculators" data-u="/calculators/iob-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/iob-ppf-calculator">IOB PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/iob-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/iob-ppf-calculator" aria-label="Open IOB PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="IOB RD Calculator" data-a="Calculators" data-u="/calculators/iob-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/iob-rd-calculator">IOB RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/iob-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/iob-rd-calculator" aria-label="Open IOB RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="IRR Calculator" data-a="Calculators" data-u="/calculators/irr-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/irr-calculator">IRR Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/irr-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/irr-calculator" aria-label="Open IRR Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Kotak Bank FD Calculator" data-a="Calculators" data-u="/calculators/kotak-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/kotak-bank-fd-calculator">Kotak Bank FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/kotak-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/kotak-bank-fd-calculator" aria-label="Open Kotak Bank FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Kotak Bank PPF Calculator" data-a="Calculators" data-u="/calculators/kotak-bank-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/kotak-bank-ppf-calculator">Kotak Bank PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/kotak-bank-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/kotak-bank-ppf-calculator" aria-label="Open Kotak Bank PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Kotak Bank RD Calculator" data-a="Calculators" data-u="/calculators/kotak-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/kotak-bank-rd-calculator">Kotak Bank RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/kotak-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/kotak-bank-rd-calculator" aria-label="Open Kotak Bank RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Kotak Mutual Fund SIP Calculator" data-a="Calculators" data-u="/calculators/kotak-sip-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/kotak-sip-calculator">Kotak Mutual Fund SIP Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/kotak-sip-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/kotak-sip-calculator" aria-label="Open Kotak Mutual Fund SIP Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Lumpsum Calculator" data-a="Calculators" data-u="/calculators/lumpsum-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/lumpsum-calculator">Lumpsum Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/lumpsum-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/lumpsum-calculator" aria-label="Open Lumpsum Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n={"F&O Margin Calculator"} data-a="Calculators" data-u="/calculators/margin-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/margin-calculator">{"F&O Margin Calculator"}</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/margin-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/margin-calculator" aria-label={"Open F&O Margin Calculator"}>Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Mirae Asset SIP Calculator" data-a="Calculators" data-u="/calculators/mirae-asset-sip-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/mirae-asset-sip-calculator">Mirae Asset SIP Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/mirae-asset-sip-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/mirae-asset-sip-calculator" aria-label="Open Mirae Asset SIP Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="MTF Calculator" data-a="Calculators" data-u="/calculators/mtf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/mtf-calculator">MTF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/mtf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/mtf-calculator" aria-label="Open MTF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Mutual Fund Returns Calculator" data-a="Calculators" data-u="/calculators/mutual-fund-returns-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/mutual-fund-returns-calculator">Mutual Fund Returns Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/mutual-fund-returns-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/mutual-fund-returns-calculator" aria-label="Open Mutual Fund Returns Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Nippon India SIP Calculator" data-a="Calculators" data-u="/calculators/nippon-india-sip-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/nippon-india-sip-calculator">Nippon India SIP Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/nippon-india-sip-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/nippon-india-sip-calculator" aria-label="Open Nippon India SIP Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="NPS Calculator" data-a="Calculators" data-u="/calculators/nps-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/nps-calculator">NPS Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/nps-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/nps-calculator" aria-label="Open NPS Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="NSC Calculator" data-a="Calculators" data-u="/calculators/nsc-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/nsc-calculator">NSC Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/nsc-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/nsc-calculator" aria-label="Open NSC Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Option Value Calculator" data-a="Calculators" data-u="/calculators/option-value-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/option-value-calculator">Option Value Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/option-value-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/option-value-calculator" aria-label="Open Option Value Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Personal Loan EMI Calculator" data-a="Calculators" data-u="/calculators/personal-loan-emi-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/personal-loan-emi-calculator">Personal Loan EMI Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/personal-loan-emi-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/personal-loan-emi-calculator" aria-label="Open Personal Loan EMI Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="PNB FD Calculator" data-a="Calculators" data-u="/calculators/pnb-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/pnb-fd-calculator">PNB FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/pnb-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/pnb-fd-calculator" aria-label="Open PNB FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="PNB PPF Calculator" data-a="Calculators" data-u="/calculators/pnb-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/pnb-ppf-calculator">PNB PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/pnb-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/pnb-ppf-calculator" aria-label="Open PNB PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="PNB RD Calculator" data-a="Calculators" data-u="/calculators/pnb-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/pnb-rd-calculator">PNB RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/pnb-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/pnb-rd-calculator" aria-label="Open PNB RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Position Size Calculator" data-a="Calculators" data-u="/calculators/position-size-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/position-size-calculator">Position Size Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/position-size-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/position-size-calculator" aria-label="Open Position Size Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Post Office FD Calculator" data-a="Calculators" data-u="/calculators/post-office-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/post-office-fd-calculator">Post Office FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/post-office-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/post-office-fd-calculator" aria-label="Open Post Office FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Post Office MIS Calculator" data-a="Calculators" data-u="/calculators/post-office-mis-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/post-office-mis-calculator">Post Office MIS Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/post-office-mis-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/post-office-mis-calculator" aria-label="Open Post Office MIS Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Post Office PPF Calculator" data-a="Calculators" data-u="/calculators/post-office-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/post-office-ppf-calculator">Post Office PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/post-office-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/post-office-ppf-calculator" aria-label="Open Post Office PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Post Office RD Calculator" data-a="Calculators" data-u="/calculators/post-office-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/post-office-rd-calculator">Post Office RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/post-office-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/post-office-rd-calculator" aria-label="Open Post Office RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="PPF Calculator" data-a="Calculators" data-u="/calculators/ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/ppf-calculator">PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/ppf-calculator" aria-label="Open PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="RBL Bank FD Calculator" data-a="Calculators" data-u="/calculators/rbl-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/rbl-bank-fd-calculator">RBL Bank FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/rbl-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/rbl-bank-fd-calculator" aria-label="Open RBL Bank FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="RBL Bank RD Calculator" data-a="Calculators" data-u="/calculators/rbl-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/rbl-bank-rd-calculator">RBL Bank RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/rbl-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/rbl-bank-rd-calculator" aria-label="Open RBL Bank RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="RD Calculator" data-a="Calculators" data-u="/calculators/rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/rd-calculator">RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/rd-calculator" aria-label="Open RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Retirement Calculator" data-a="Calculators" data-u="/calculators/retirement-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/retirement-calculator">Retirement Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/retirement-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/retirement-calculator" aria-label="Open Retirement Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="ROI Calculator" data-a="Calculators" data-u="/calculators/roi-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/roi-calculator">ROI Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/roi-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/roi-calculator" aria-label="Open ROI Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="SBI FD Calculator" data-a="Calculators" data-u="/calculators/sbi-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/sbi-fd-calculator">SBI FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/sbi-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/sbi-fd-calculator" aria-label="Open SBI FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="SBI PPF Calculator" data-a="Calculators" data-u="/calculators/sbi-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/sbi-ppf-calculator">SBI PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/sbi-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/sbi-ppf-calculator" aria-label="Open SBI PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="SBI RD Calculator" data-a="Calculators" data-u="/calculators/sbi-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/sbi-rd-calculator">SBI RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/sbi-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/sbi-rd-calculator" aria-label="Open SBI RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="SBI Mutual Fund SIP Calculator" data-a="Calculators" data-u="/calculators/sbi-sip-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/sbi-sip-calculator">SBI Mutual Fund SIP Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/sbi-sip-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/sbi-sip-calculator" aria-label="Open SBI Mutual Fund SIP Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="SCSS Calculator" data-a="Calculators" data-u="/calculators/scss-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/scss-calculator">SCSS Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/scss-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/scss-calculator" aria-label="Open SCSS Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Simple Interest Calculator" data-a="Calculators" data-u="/calculators/simple-interest-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/simple-interest-calculator">Simple Interest Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/simple-interest-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/simple-interest-calculator" aria-label="Open Simple Interest Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="SIP Calculator" data-a="Calculators" data-u="/calculators/sip-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/sip-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/sip-calculator" aria-label="Open SIP Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Step-Up SIP Calculator" data-a="Calculators" data-u="/calculators/step-up-sip-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/step-up-sip-calculator">Step-Up SIP Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/step-up-sip-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/step-up-sip-calculator" aria-label="Open Step-Up SIP Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Stock Average Calculator" data-a="Calculators" data-u="/calculators/stock-average-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/stock-average-calculator">Stock Average Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/stock-average-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/stock-average-calculator" aria-label="Open Stock Average Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Sukanya Samriddhi Yojana Calculator" data-a="Calculators" data-u="/calculators/sukanya-samriddhi-yojana-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/sukanya-samriddhi-yojana-calculator">Sukanya Samriddhi Yojana Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/sukanya-samriddhi-yojana-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/sukanya-samriddhi-yojana-calculator" aria-label="Open Sukanya Samriddhi Yojana Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="SWP Calculator" data-a="Calculators" data-u="/calculators/swp-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/swp-calculator">SWP Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/swp-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/swp-calculator" aria-label="Open SWP Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Tata Mutual Fund SIP Calculator" data-a="Calculators" data-u="/calculators/tata-sip-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/tata-sip-calculator">Tata Mutual Fund SIP Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/tata-sip-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/tata-sip-calculator" aria-label="Open Tata Mutual Fund SIP Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="TDS Calculator" data-a="Calculators" data-u="/calculators/tds-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/tds-calculator">TDS Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/tds-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/tds-calculator" aria-label="Open TDS Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="UCO Bank FD Calculator" data-a="Calculators" data-u="/calculators/uco-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/uco-bank-fd-calculator">UCO Bank FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/uco-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/uco-bank-fd-calculator" aria-label="Open UCO Bank FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="UCO Bank PPF Calculator" data-a="Calculators" data-u="/calculators/uco-bank-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/uco-bank-ppf-calculator">UCO Bank PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/uco-bank-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/uco-bank-ppf-calculator" aria-label="Open UCO Bank PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="UCO Bank RD Calculator" data-a="Calculators" data-u="/calculators/uco-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/uco-bank-rd-calculator">UCO Bank RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/uco-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/uco-bank-rd-calculator" aria-label="Open UCO Bank RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Union Bank of India FD Calculator" data-a="Calculators" data-u="/calculators/union-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/union-bank-fd-calculator">Union Bank of India FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/union-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/union-bank-fd-calculator" aria-label="Open Union Bank of India FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Union Bank of India PPF Calculator" data-a="Calculators" data-u="/calculators/union-bank-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/union-bank-ppf-calculator">Union Bank of India PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/union-bank-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/union-bank-ppf-calculator" aria-label="Open Union Bank of India PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Union Bank of India RD Calculator" data-a="Calculators" data-u="/calculators/union-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/union-bank-rd-calculator">Union Bank of India RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/union-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/union-bank-rd-calculator" aria-label="Open Union Bank of India RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="UTI Mutual Fund SIP Calculator" data-a="Calculators" data-u="/calculators/uti-sip-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/uti-sip-calculator">UTI Mutual Fund SIP Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/uti-sip-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/uti-sip-calculator" aria-label="Open UTI Mutual Fund SIP Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="XIRR Calculator" data-a="Calculators" data-u="/calculators/xirr-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/xirr-calculator">XIRR Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/xirr-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/xirr-calculator" aria-label="Open XIRR Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Yes Bank FD Calculator" data-a="Calculators" data-u="/calculators/yes-bank-fd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/yes-bank-fd-calculator">Yes Bank FD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/yes-bank-fd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/yes-bank-fd-calculator" aria-label="Open Yes Bank FD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Yes Bank PPF Calculator" data-a="Calculators" data-u="/calculators/yes-bank-ppf-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/yes-bank-ppf-calculator">Yes Bank PPF Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/yes-bank-ppf-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/yes-bank-ppf-calculator" aria-label="Open Yes Bank PPF Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="calculators" data-n="Yes Bank RD Calculator" data-a="Calculators" data-u="/calculators/yes-bank-rd-calculator/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/calculators/yes-bank-rd-calculator">Yes Bank RD Calculator</a>
                              </span>
                            </span>
                          </td>
                          <td>Calculators</td>
                          <td className="ds-web-only">/calculators/yes-bank-rd-calculator/</td>
                          <td>
                            <a className="ds-link" href="/calculators/yes-bank-rd-calculator" aria-label="Open Yes Bank RD Calculator">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="gold-rates" data-n="Gold Rate Today in India" data-a="Gold rates" data-u="/gold-rates/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/gold-rates">Gold Rate Today in India</a>
                                <small>Rates, chart, tables and FAQs</small>
                              </span>
                            </span>
                          </td>
                          <td>Gold rates</td>
                          <td className="ds-web-only">/gold-rates/</td>
                          <td>
                            <a className="ds-link" href="/gold-rates" aria-label="Open Gold Rate Today in India">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="gold-rates" data-n="Gold Rate Today in Mumbai" data-a="Gold rates" data-u="/gold-rates/gold-rate-today-in-mumbai/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai">Gold Rate Today in Mumbai</a>
                                <small>Overview, with 4 tabs</small>
                              </span>
                            </span>
                          </td>
                          <td>Gold rates</td>
                          <td className="ds-web-only">/gold-rates/gold-rate-today-in-mumbai/</td>
                          <td>
                            <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai" aria-label="Open Gold Rate Today in Mumbai">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="gold-rates" data-n="Gold Buying Guide for Mumbai" data-a="Gold rates" data-u="/gold-rates/gold-rate-today-in-mumbai/buying-guide.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai/buying-guide">Gold Buying Guide for Mumbai</a>
                                <small>Tab: Buying guide</small>
                              </span>
                            </span>
                          </td>
                          <td>Gold rates</td>
                          <td className="ds-web-only">/gold-rates/gold-rate-today-in-mumbai/buying-guide.html</td>
                          <td>
                            <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai/buying-guide" aria-label="Open Gold Buying Guide for Mumbai">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="gold-rates" data-n="Gold Price Calculator for Mumbai" data-a="Gold rates" data-u="/gold-rates/gold-rate-today-in-mumbai/calculator.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai/calculator">Gold Price Calculator for Mumbai</a>
                                <small>Tab: Calculator</small>
                              </span>
                            </span>
                          </td>
                          <td>Gold rates</td>
                          <td className="ds-web-only">/gold-rates/gold-rate-today-in-mumbai/calculator.html</td>
                          <td>
                            <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai/calculator" aria-label="Open Gold Price Calculator for Mumbai">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="gold-rates" data-n="Ways to Invest in Gold from Mumbai" data-a="Gold rates" data-u="/gold-rates/gold-rate-today-in-mumbai/invest-in-gold.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai/invest-in-gold">Ways to Invest in Gold from Mumbai</a>
                                <small>Tab: Invest in gold</small>
                              </span>
                            </span>
                          </td>
                          <td>Gold rates</td>
                          <td className="ds-web-only">/gold-rates/gold-rate-today-in-mumbai/invest-in-gold.html</td>
                          <td>
                            <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai/invest-in-gold" aria-label="Open Ways to Invest in Gold from Mumbai">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="gold-rates" data-n="Gold Price History in Mumbai" data-a="Gold rates" data-u="/gold-rates/gold-rate-today-in-mumbai/price-history.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai/price-history">Gold Price History in Mumbai</a>
                                <small>Tab: Price history</small>
                              </span>
                            </span>
                          </td>
                          <td>Gold rates</td>
                          <td className="ds-web-only">/gold-rates/gold-rate-today-in-mumbai/price-history.html</td>
                          <td>
                            <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai/price-history" aria-label="Open Gold Price History in Mumbai">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="gold-rates" data-n="Gold Rate Today in Pune" data-a="Gold rates" data-u="/gold-rates/gold-rate-today-in-pune/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/gold-rates/gold-rate-today-in-pune">Gold Rate Today in Pune</a>
                                <small>Overview, with 1 tabs</small>
                              </span>
                            </span>
                          </td>
                          <td>Gold rates</td>
                          <td className="ds-web-only">/gold-rates/gold-rate-today-in-pune/</td>
                          <td>
                            <a className="ds-link" href="/gold-rates/gold-rate-today-in-pune" aria-label="Open Gold Rate Today in Pune">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="gold-rates" data-n="Gold Buying Guide for Pune" data-a="Gold rates" data-u="/gold-rates/gold-rate-today-in-pune/buying-guide.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/gold-rates/gold-rate-today-in-pune/buying-guide">Gold Buying Guide for Pune</a>
                                <small>Tab: Buying guide</small>
                              </span>
                            </span>
                          </td>
                          <td>Gold rates</td>
                          <td className="ds-web-only">/gold-rates/gold-rate-today-in-pune/buying-guide.html</td>
                          <td>
                            <a className="ds-link" href="/gold-rates/gold-rate-today-in-pune/buying-guide" aria-label="Open Gold Buying Guide for Pune">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="gold-rates" data-n="Gold Rate Today in Goa" data-a="Gold rates" data-u="/gold-rates/gold-rate-today-in-goa/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/gold-rates/gold-rate-today-in-goa">Gold Rate Today in Goa</a>
                                <small>Rates, chart, tables and FAQs</small>
                              </span>
                            </span>
                          </td>
                          <td>Gold rates</td>
                          <td className="ds-web-only">/gold-rates/gold-rate-today-in-goa/</td>
                          <td>
                            <a className="ds-link" href="/gold-rates/gold-rate-today-in-goa" aria-label="Open Gold Rate Today in Goa">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="gold-rates" data-n="Gold Rate Today in Lucknow" data-a="Gold rates" data-u="/gold-rates/gold-rate-today-in-lucknow/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/gold-rates/gold-rate-today-in-lucknow">Gold Rate Today in Lucknow</a>
                                <small>Rates, chart, tables and FAQs</small>
                              </span>
                            </span>
                          </td>
                          <td>Gold rates</td>
                          <td className="ds-web-only">/gold-rates/gold-rate-today-in-lucknow/</td>
                          <td>
                            <a className="ds-link" href="/gold-rates/gold-rate-today-in-lucknow" aria-label="Open Gold Rate Today in Lucknow">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="gold-rates" data-n="Gold Rate Today in Maharashtra" data-a="Gold rates" data-u="/gold-rates/gold-rate-today-in-maharashtra/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/gold-rates/gold-rate-today-in-maharashtra">Gold Rate Today in Maharashtra</a>
                                <small>Rates, chart, tables and FAQs</small>
                              </span>
                            </span>
                          </td>
                          <td>Gold rates</td>
                          <td className="ds-web-only">/gold-rates/gold-rate-today-in-maharashtra/</td>
                          <td>
                            <a className="ds-link" href="/gold-rates/gold-rate-today-in-maharashtra" aria-label="Open Gold Rate Today in Maharashtra">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="gold-rates" data-n="Gold Rate Today in Tamil Nadu" data-a="Gold rates" data-u="/gold-rates/gold-rate-today-in-tamil-nadu/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/gold-rates/gold-rate-today-in-tamil-nadu">Gold Rate Today in Tamil Nadu</a>
                                <small>Rates, chart, tables and FAQs</small>
                              </span>
                            </span>
                          </td>
                          <td>Gold rates</td>
                          <td className="ds-web-only">/gold-rates/gold-rate-today-in-tamil-nadu/</td>
                          <td>
                            <a className="ds-link" href="/gold-rates/gold-rate-today-in-tamil-nadu" aria-label="Open Gold Rate Today in Tamil Nadu">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="gold-rates" data-n="Gold Rate Today in Thiruvananthapuram" data-a="Gold rates" data-u="/gold-rates/gold-rate-today-in-thiruvananthapuram/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/gold-rates/gold-rate-today-in-thiruvananthapuram">Gold Rate Today in Thiruvananthapuram</a>
                                <small>Rates, chart, tables and FAQs</small>
                              </span>
                            </span>
                          </td>
                          <td>Gold rates</td>
                          <td className="ds-web-only">/gold-rates/gold-rate-today-in-thiruvananthapuram/</td>
                          <td>
                            <a className="ds-link" href="/gold-rates/gold-rate-today-in-thiruvananthapuram" aria-label="Open Gold Rate Today in Thiruvananthapuram">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="silver-rates" data-n="Silver Rate Today in India" data-a="Silver rates" data-u="/silver-rates/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/silver-rates">Silver Rate Today in India</a>
                                <small>Rates, chart, tables and FAQs</small>
                              </span>
                            </span>
                          </td>
                          <td>Silver rates</td>
                          <td className="ds-web-only">/silver-rates/</td>
                          <td>
                            <a className="ds-link" href="/silver-rates" aria-label="Open Silver Rate Today in India">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="silver-rates" data-n="Silver Rate Today in Mumbai" data-a="Silver rates" data-u="/silver-rates/silver-rate-today-in-mumbai/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai">Silver Rate Today in Mumbai</a>
                                <small>Overview, with 4 tabs</small>
                              </span>
                            </span>
                          </td>
                          <td>Silver rates</td>
                          <td className="ds-web-only">/silver-rates/silver-rate-today-in-mumbai/</td>
                          <td>
                            <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai" aria-label="Open Silver Rate Today in Mumbai">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="silver-rates" data-n="Silver Buying Guide for Mumbai" data-a="Silver rates" data-u="/silver-rates/silver-rate-today-in-mumbai/buying-guide.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/buying-guide">Silver Buying Guide for Mumbai</a>
                                <small>Tab: Buying guide</small>
                              </span>
                            </span>
                          </td>
                          <td>Silver rates</td>
                          <td className="ds-web-only">/silver-rates/silver-rate-today-in-mumbai/buying-guide.html</td>
                          <td>
                            <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/buying-guide" aria-label="Open Silver Buying Guide for Mumbai">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="silver-rates" data-n="Silver Price Calculator for Mumbai" data-a="Silver rates" data-u="/silver-rates/silver-rate-today-in-mumbai/calculator.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/calculator">Silver Price Calculator for Mumbai</a>
                                <small>Tab: Calculator</small>
                              </span>
                            </span>
                          </td>
                          <td>Silver rates</td>
                          <td className="ds-web-only">/silver-rates/silver-rate-today-in-mumbai/calculator.html</td>
                          <td>
                            <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/calculator" aria-label="Open Silver Price Calculator for Mumbai">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="silver-rates" data-n="Ways to Invest in Silver from Mumbai" data-a="Silver rates" data-u="/silver-rates/silver-rate-today-in-mumbai/invest-in-silver.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/invest-in-silver">Ways to Invest in Silver from Mumbai</a>
                                <small>Tab: Invest in silver</small>
                              </span>
                            </span>
                          </td>
                          <td>Silver rates</td>
                          <td className="ds-web-only">/silver-rates/silver-rate-today-in-mumbai/invest-in-silver.html</td>
                          <td>
                            <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/invest-in-silver" aria-label="Open Ways to Invest in Silver from Mumbai">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="silver-rates" data-n="Silver Price History in Mumbai" data-a="Silver rates" data-u="/silver-rates/silver-rate-today-in-mumbai/price-history.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/price-history">Silver Price History in Mumbai</a>
                                <small>Tab: Price history</small>
                              </span>
                            </span>
                          </td>
                          <td>Silver rates</td>
                          <td className="ds-web-only">/silver-rates/silver-rate-today-in-mumbai/price-history.html</td>
                          <td>
                            <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/price-history" aria-label="Open Silver Price History in Mumbai">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="silver-rates" data-n="Silver Rate Today in Pune" data-a="Silver rates" data-u="/silver-rates/silver-rate-today-in-pune/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/silver-rates/silver-rate-today-in-pune">Silver Rate Today in Pune</a>
                                <small>Overview, with 1 tabs</small>
                              </span>
                            </span>
                          </td>
                          <td>Silver rates</td>
                          <td className="ds-web-only">/silver-rates/silver-rate-today-in-pune/</td>
                          <td>
                            <a className="ds-link" href="/silver-rates/silver-rate-today-in-pune" aria-label="Open Silver Rate Today in Pune">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="silver-rates" data-n="Silver Buying Guide for Pune" data-a="Silver rates" data-u="/silver-rates/silver-rate-today-in-pune/buying-guide.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/silver-rates/silver-rate-today-in-pune/buying-guide">Silver Buying Guide for Pune</a>
                                <small>Tab: Buying guide</small>
                              </span>
                            </span>
                          </td>
                          <td>Silver rates</td>
                          <td className="ds-web-only">/silver-rates/silver-rate-today-in-pune/buying-guide.html</td>
                          <td>
                            <a className="ds-link" href="/silver-rates/silver-rate-today-in-pune/buying-guide" aria-label="Open Silver Buying Guide for Pune">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="silver-rates" data-n="Silver Rate Today in Goa" data-a="Silver rates" data-u="/silver-rates/silver-rate-today-in-goa/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/silver-rates/silver-rate-today-in-goa">Silver Rate Today in Goa</a>
                                <small>Rates, chart, tables and FAQs</small>
                              </span>
                            </span>
                          </td>
                          <td>Silver rates</td>
                          <td className="ds-web-only">/silver-rates/silver-rate-today-in-goa/</td>
                          <td>
                            <a className="ds-link" href="/silver-rates/silver-rate-today-in-goa" aria-label="Open Silver Rate Today in Goa">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="silver-rates" data-n="Silver Rate Today in Maharashtra" data-a="Silver rates" data-u="/silver-rates/silver-rate-today-in-maharashtra/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/silver-rates/silver-rate-today-in-maharashtra">Silver Rate Today in Maharashtra</a>
                                <small>Rates, chart, tables and FAQs</small>
                              </span>
                            </span>
                          </td>
                          <td>Silver rates</td>
                          <td className="ds-web-only">/silver-rates/silver-rate-today-in-maharashtra/</td>
                          <td>
                            <a className="ds-link" href="/silver-rates/silver-rate-today-in-maharashtra" aria-label="Open Silver Rate Today in Maharashtra">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="silver-rates" data-n="Silver Rate Today in Tamil Nadu" data-a="Silver rates" data-u="/silver-rates/silver-rate-today-in-tamil-nadu/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/silver-rates/silver-rate-today-in-tamil-nadu">Silver Rate Today in Tamil Nadu</a>
                                <small>Rates, chart, tables and FAQs</small>
                              </span>
                            </span>
                          </td>
                          <td>Silver rates</td>
                          <td className="ds-web-only">/silver-rates/silver-rate-today-in-tamil-nadu/</td>
                          <td>
                            <a className="ds-link" href="/silver-rates/silver-rate-today-in-tamil-nadu" aria-label="Open Silver Rate Today in Tamil Nadu">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="stocks" data-n="Reliance Industries Share Price" data-a="Stocks" data-u="/stock/reliance-industries-ltd/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/stock/reliance-industries-ltd">Reliance Industries Share Price</a>
                                <small>Overview, with 4 tabs</small>
                              </span>
                            </span>
                          </td>
                          <td>Stocks</td>
                          <td className="ds-web-only">/stock/reliance-industries-ltd/</td>
                          <td>
                            <a className="ds-link" href="/stock/reliance-industries-ltd" aria-label="Open Reliance Industries Share Price">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="stocks" data-n={"Reliance Industries Dividends & Events"} data-a="Stocks" data-u="/stock/reliance-industries-ltd/events.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/stock/reliance-industries-ltd/events">{"Reliance Industries Dividends & Events"}</a>
                                <small>Tab: Events</small>
                              </span>
                            </span>
                          </td>
                          <td>Stocks</td>
                          <td className="ds-web-only">/stock/reliance-industries-ltd/events.html</td>
                          <td>
                            <a className="ds-link" href="/stock/reliance-industries-ltd/events" aria-label={"Open Reliance Industries Dividends & Events"}>Open</a>
                          </td>
                        </tr>
                        <tr data-filter="stocks" data-n={"Reliance Industries Futures & Options"} data-a="Stocks" data-u="/stock/reliance-industries-ltd/fno.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/stock/reliance-industries-ltd/fno">{"Reliance Industries Futures & Options"}</a>
                                <small>Tab: Futures and options</small>
                              </span>
                            </span>
                          </td>
                          <td>Stocks</td>
                          <td className="ds-web-only">/stock/reliance-industries-ltd/fno.html</td>
                          <td>
                            <a className="ds-link" href="/stock/reliance-industries-ltd/fno" aria-label={"Open Reliance Industries Futures & Options"}>Open</a>
                          </td>
                        </tr>
                        <tr data-filter="stocks" data-n="Reliance Industries News" data-a="Stocks" data-u="/stock/reliance-industries-ltd/news.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/stock/reliance-industries-ltd/news">Reliance Industries News</a>
                                <small>Tab: News</small>
                              </span>
                            </span>
                          </td>
                          <td>Stocks</td>
                          <td className="ds-web-only">/stock/reliance-industries-ltd/news.html</td>
                          <td>
                            <a className="ds-link" href="/stock/reliance-industries-ltd/news" aria-label="Open Reliance Industries News">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="stocks" data-n="Reliance Industries Technical Analysis" data-a="Stocks" data-u="/stock/reliance-industries-ltd/technicals.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/stock/reliance-industries-ltd/technicals">Reliance Industries Technical Analysis</a>
                                <small>Tab: Technicals</small>
                              </span>
                            </span>
                          </td>
                          <td>Stocks</td>
                          <td className="ds-web-only">/stock/reliance-industries-ltd/technicals.html</td>
                          <td>
                            <a className="ds-link" href="/stock/reliance-industries-ltd/technicals" aria-label="Open Reliance Industries Technical Analysis">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="indices" data-n={"All Indices Indian & Global Today"} data-a="Indices" data-u="/indices/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/indices">{"All Indices Indian & Global Today"}</a>
                                <small>Indian and global indices</small>
                              </span>
                            </span>
                          </td>
                          <td>Indices</td>
                          <td className="ds-web-only">/indices/</td>
                          <td>
                            <a className="ds-link" href="/indices" aria-label={"Open All Indices Indian & Global Today"}>Open</a>
                          </td>
                        </tr>
                        <tr data-filter="indices" data-n="Nifty 50 Index" data-a="Indices" data-u="/indices/nifty-50/">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/indices/nifty-50">Nifty 50 Index</a>
                                <small>Overview, with 2 tabs</small>
                              </span>
                            </span>
                          </td>
                          <td>Indices</td>
                          <td className="ds-web-only">/indices/nifty-50/</td>
                          <td>
                            <a className="ds-link" href="/indices/nifty-50" aria-label="Open Nifty 50 Index">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="indices" data-n={"Nifty 50 Futures & Options"} data-a="Indices" data-u="/indices/nifty-50/fno.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/indices/nifty-50/fno">{"Nifty 50 Futures & Options"}</a>
                                <small>Tab: Futures and options</small>
                              </span>
                            </span>
                          </td>
                          <td>Indices</td>
                          <td className="ds-web-only">/indices/nifty-50/fno.html</td>
                          <td>
                            <a className="ds-link" href="/indices/nifty-50/fno" aria-label={"Open Nifty 50 Futures & Options"}>Open</a>
                          </td>
                        </tr>
                        <tr data-filter="indices" data-n="Nifty 50 Technical Analysis" data-a="Indices" data-u="/indices/nifty-50/technicals.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/indices/nifty-50/technicals">Nifty 50 Technical Analysis</a>
                                <small>Tab: Technicals</small>
                              </span>
                            </span>
                          </td>
                          <td>Indices</td>
                          <td className="ds-web-only">/indices/nifty-50/technicals.html</td>
                          <td>
                            <a className="ds-link" href="/indices/nifty-50/technicals" aria-label="Open Nifty 50 Technical Analysis">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="design-system" data-n="Documentation home" data-a="Design system" data-u="/docs/index.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/docs">Documentation home</a>
                              </span>
                            </span>
                          </td>
                          <td>Design system</td>
                          <td className="ds-web-only">/docs/index.html</td>
                          <td>
                            <a className="ds-link" href="/docs" aria-label="Open Documentation home">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="design-system" data-n="All components" data-a="Design system" data-u="/docs/components.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/docs/components">All components</a>
                              </span>
                            </span>
                          </td>
                          <td>Design system</td>
                          <td className="ds-web-only">/docs/components.html</td>
                          <td>
                            <a className="ds-link" href="/docs/components" aria-label="Open All components">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="design-system" data-n="Patterns" data-a="Design system" data-u="/docs/patterns.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/docs/patterns">Patterns</a>
                              </span>
                            </span>
                          </td>
                          <td>Design system</td>
                          <td className="ds-web-only">/docs/patterns.html</td>
                          <td>
                            <a className="ds-link" href="/docs/patterns" aria-label="Open Patterns">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="design-system" data-n="Foundations" data-a="Design system" data-u="/docs/foundations.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/docs/foundations">Foundations</a>
                              </span>
                            </span>
                          </td>
                          <td>Design system</td>
                          <td className="ds-web-only">/docs/foundations.html</td>
                          <td>
                            <a className="ds-link" href="/docs/foundations" aria-label="Open Foundations">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="design-system" data-n="Design direction" data-a="Design system" data-u="/docs/direction.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/docs/direction">Design direction</a>
                              </span>
                            </span>
                          </td>
                          <td>Design system</td>
                          <td className="ds-web-only">/docs/direction.html</td>
                          <td>
                            <a className="ds-link" href="/docs/direction" aria-label="Open Design direction">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="design-system" data-n="Process and checks" data-a="Design system" data-u="/docs/process.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/docs/process">Process and checks</a>
                              </span>
                            </span>
                          </td>
                          <td>Design system</td>
                          <td className="ds-web-only">/docs/process.html</td>
                          <td>
                            <a className="ds-link" href="/docs/process" aria-label="Open Process and checks">Open</a>
                          </td>
                        </tr>
                        <tr data-filter="design-system" data-n="Changelog" data-a="Design system" data-u="/docs/changelog.html">
                          <td>
                            <span className="ds-table-name">
                              <span>
                                <a className="ds-link" href="/docs/changelog">Changelog</a>
                              </span>
                            </span>
                          </td>
                          <td>Design system</td>
                          <td className="ds-web-only">/docs/changelog.html</td>
                          <td>
                            <a className="ds-link" href="/docs/changelog" aria-label="Open Changelog">Open</a>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <p className="ds-asof" data-ds-empty="" hidden>No pages match this filter.</p>
            </section>
            <p className="ds-asof">
              Preview of commit a6a55cc. Figures are estimates for the inputs entered, not advice. Investments in the securities market are subject to market risks.
            </p>
          </main>
        </div>
      </div>
      <a className="ds-icon-button ds-icon-button--floating ds-to-top" href="#top" aria-label="Back to top" data-ds-top="">
        <i className="ds-icon ds-icon--arrow-upward" aria-hidden="true"></i>
      </a>
      <PageScripts srcs={["/dist/design-system.js"]} />
    </>
  );
}
