import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/cagr-calculator/index.html  (preview address /calculators/cagr-calculator/)
export const metadata: Metadata = {
  title: "CAGR Calculator: Compound Annual Growth Rate | Indiabulls",
  description: "Free CAGR calculator: find the compound annual growth rate of a stock, mutual fund or any investment from its initial value, final value and years.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/cagr-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/cagr-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/cagr-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "CAGR Calculator: Compound Annual Growth Rate | Indiabulls Securities",
    description: "Free CAGR calculator: find the compound annual growth rate of a stock, mutual fund or any investment from its initial value, final value and years.",
    url: "https://www.indiabullssecurities.com/calculators/cagr-calculator",
  },
  twitter: {
    card: "summary",
    title: "CAGR Calculator: Compound Annual Growth Rate | Indiabulls Securities",
    description: "Free CAGR calculator: find the compound annual growth rate of a stock, mutual fund or any investment from its initial value, final value and years.",
  },
  other: {
    "og:updated_time": "2026-12-17T10:00:00+05:30",
    "format-detection": "telephone=no",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/cagr-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/cagr-calculator\",\n   \"name\": \"CAGR Calculator: Compound Annual Growth Rate | Indiabulls\",\n   \"description\": \"Free CAGR calculator: find the compound annual growth rate of a stock, mutual fund or any investment from its initial value, final value and years.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/cagr-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/cagr-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/cagr-calculator#app\",\n   \"name\": \"CAGR Calculator\",\n   \"description\": \"CAGR is the steady yearly rate at which an investment would have to grow to get from its starting value to its final value.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/cagr-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/cagr-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"CAGR Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/cagr-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is CAGR?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The compound annual growth rate: the steady yearly rate that links a starting value to a final value over a number of years.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is CAGR different from absolute return?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Absolute return is the total gain as a percentage and ignores time. CAGR spreads that gain over the years, so you can compare investments held for different periods.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is a negative CAGR?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. If the final value is lower than the initial value, the CAGR is negative: the steady yearly fall that would produce the loss.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I use CAGR for a SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Not accurately. A SIP adds money at different dates, so each instalment is invested for a different time. XIRR measures that.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does CAGR show the risk?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. Two investments with the same CAGR can have very different ups and downs on the way.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate the CAGR of a mutual fund?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Take the fund’s value at the start and at the end of the period and use CAGR = (end ÷ start)^(1 ÷ years) − 1. It suits a one-time investment. For a SIP, which adds money at different dates, use XIRR.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate the CAGR of a stock?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Use the price at the start and the end and the number of years. The result ignores dividends unless you add them to the final value, so it can understate what you earned.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How long will it take to double my money?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A quick check is the rule of 72: divide 72 by the yearly return. At 12% it is about 6 years. It is a quick check, not exact; the table above has the exact figures.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between CAGR and XIRR?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"CAGR links two values over a period and suits a one-time investment. XIRR works with several dated cash flows, so it suits a SIP or an investment you add to or withdraw from.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can CAGR be worked out monthly or quarterly?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"CAGR is a yearly rate, and this calculator takes whole years from 1 to 40. For a shorter period, use (end ÷ start)^(1 ÷ years) − 1 with the years as a fraction, such as 0.5 for six months. Over a short period the yearly figure can look very large, so read it with care.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How can I use CAGR to set a financial goal?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Work backwards: enter the amount you have, the amount you want and the years you have, and the calculator shows the yearly rate you need. If it is higher than you can reasonably expect, raise the amount you invest or give it more time.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is a good CAGR?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It depends on the asset, the period and your goal. Compare with a suitable benchmark and with inflation rather than with a fixed number.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
      <a className="ds-skip" href="#main">Skip to main content</a>
      <Header />
      <div className="ds-wrap">
        <div className="ds-layout ds-layout--spacious">
          <main id="main">
            <nav aria-label="Breadcrumb">
              <ol className="ds-crumbs">
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <a href="/calculators">Calculators</a>
                </li>
                <li>
                  <span aria-current="page">CAGR Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="CAGR Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  CAGR Calculator
                  {' '}
                  <span>Compound Annual Growth Rate</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/sip-calculator">SIP</a>
              <a href="/calculators/step-up-sip-calculator">Step-Up SIP</a>
              <a href="/calculators/lumpsum-calculator">Lumpsum</a>
              <a href="/calculators/swp-calculator">SWP</a>
              <a href="/calculators/cagr-calculator" aria-current="page">CAGR</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>CAGR Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is CAGR</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#returns-table">Doubling table</a>
                  <a href="#examples">CAGR examples</a>
                  <a href="#compare">CAGR vs other measures</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">CAGR Calculator</h2>
              <div className="ds-card ds-calculator has-pl" data-ds-calculator="cagr">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">CAGR</span>
                        <b data-o="head">14.87%</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      ₹1,00,000 growing to ₹2,00,000 in 5 years is a compound annual growth rate of 14.87%, a total gain of ₹1,00,000.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-legend-card" data-ds-linked="">
                        <div className="ds-donut ds-donut--lg" role="img" aria-label="Initial value ₹1,00,000, Gain ₹1,00,000">
                          <svg viewBox="0 0 36 36" aria-hidden="true">
                            <circle className="ds-donut-track" cx="18" cy="18" r="15.9155" pathLength="100" />
                            <circle className="ds-donut-slice ds-donut-slice--1" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "50.00", "--o": "0.00"}} />
                            <circle className="ds-donut-slice ds-donut-slice--2" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "50.00", "--o": "50.00"}} />
                          </svg>
                          <div className="ds-donut-label">
                            <b data-o="share">50.0%</b>
                            <span data-o="dn">gain</span>
                          </div>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="n-0">Initial value</span>
                            <b className="ds-legend-value" data-o="v-0">₹1,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="n-1">Gain</span>
                            <b className="ds-legend-value" data-o="v-1">₹1,00,000</b>
                          </li>
                        </ul>
                      </div>
                      <p className="ds-calculator-sum">
                        <span>Final value</span>
                        <b data-o="sum">₹2,00,000</b>
                      </p>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Initial value</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹1 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="1000" max="10000000" defaultValue="100000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Initial value, slider" min="0" max="1000" step="1" defaultValue="500" data-log="" aria-valuetext="100000" style={{"--p": "50.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,000</span>
                        <span>₹1,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-fin">Final value</label>
                      <small className="ds-slider-hint" data-o="hint-fin">₹2 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-fin" type="number" inputMode="decimal" step="any" min="1000" max="100000000" defaultValue="200000" data-in="fin" />
                      </div>
                      <input type="range" aria-label="Final value, slider" min="0" max="1000" step="1" defaultValue="460" data-log="" aria-valuetext="200000" style={{"--p": "46.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,000</span>
                        <span>₹10,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-yrs">Time period</label>
                      <div className="ds-field-control">
                        <input id="c-yrs" type="number" inputMode="decimal" step="any" min="1" max="40" defaultValue="5" data-in="yrs" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Time period, slider" min="1" max="40" step="1" defaultValue="5" style={{"--p": "10.26%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1 Yr</span>
                        <span>40 Yr</span>
                      </small>
                    </div>
                  </div>
                  <div className="ds-calculator-chart">
                    <div className="ds-bar-chart">
                      <div className="ds-bar-chart-top">
                        <p className="ds-bar-chart-cap" data-o="cap">
                          <b>Year 5</b>
                          {' '}
                          · ₹, K = thousand, L = lakh, Cr = crore
                        </p>
                      </div>
                      <div className="ds-bar-chart-keys">
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--rev" data-series="a" aria-pressed="true">
                          <span data-o="kn-a">Initial</span>
                          <div>
                            <b data-o="k-a">₹1L</b>
                          </div>
                        </button>
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--pro" data-series="b" aria-pressed="true">
                          <span data-o="kn-b">Gain</span>
                          <div>
                            <b data-o="k-b">₹1L</b>
                          </div>
                        </button>
                        <p className="ds-bar-chart-margin">
                          <span>Final value</span>
                          <span>
                            <b data-o="k-t">₹2L</b>
                          </span>
                        </p>
                      </div>
                      <div className="ds-bar-chart-plot" role="group" aria-label="Initial value and gain by year, by year">
                        <div className="ds-bar-chart-grid" aria-hidden="true" data-o="grid">
                          <span style={{"--i": "0"}}>0</span>
                          <span style={{"--i": "1"}}>50K</span>
                          <span style={{"--i": "2"}}>1L</span>
                          <span style={{"--i": "3"}}>1.5L</span>
                          <span style={{"--i": "4"}}>2L</span>
                        </div>
                        <div className="ds-bar-chart-cols" data-o="bars">
                          <button type="button" aria-pressed="false" aria-label="Year 1: Initial value ₹1,00,000, Gain ₹14,870" style={{"--r": "0.5000", "--p": "0.0743"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 1</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 2: Initial value ₹1,00,000, Gain ₹31,951" style={{"--r": "0.5000", "--p": "0.1598"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 2</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 3: Initial value ₹1,00,000, Gain ₹51,572" style={{"--r": "0.5000", "--p": "0.2579"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 3</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 4: Initial value ₹1,00,000, Gain ₹74,110" style={{"--r": "0.5000", "--p": "0.3706"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 4</span>
                          </button>
                          <button type="button" aria-pressed="true" aria-label="Year 5: Initial value ₹1,00,000, Gain ₹1,00,000" style={{"--r": "0.5000", "--p": "0.5000"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 5</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    <details className="ds-accordion">
                      <summary>Year-by-year table</summary>
                      <div className="ds-accordion-body">
                        <div className="ds-card ds-card--flush">
                          <div className="ds-table ds-table--even" role="region" aria-label="CAGR Calculator: year by year" tabIndex={0}>
                            <table>
                              <caption className="ds-sr-only">CAGR Calculator: year by year</caption>
                              <thead>
                                <tr>
                                  <th scope="col">Year</th>
                                  <th scope="col">Initial value</th>
                                  <th scope="col" data-o="th-2">Gain</th>
                                  <th scope="col">Value</th>
                                </tr>
                              </thead>
                              <tbody data-o="rows">
                                <tr>
                                  <th scope="row">1</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹14,870</span>
                                    <span className="ds-phone-only">₹14.87K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,14,870</span>
                                    <span className="ds-phone-only">₹1.15L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">2</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹31,951</span>
                                    <span className="ds-phone-only">₹31.95K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,31,951</span>
                                    <span className="ds-phone-only">₹1.32L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">3</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹51,572</span>
                                    <span className="ds-phone-only">₹51.57K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,51,572</span>
                                    <span className="ds-phone-only">₹1.52L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">4</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹74,110</span>
                                    <span className="ds-phone-only">₹74.11K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,74,110</span>
                                    <span className="ds-phone-only">₹1.74L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">5</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,00,000</span>
                                    <span className="ds-phone-only">₹2L</span>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>
                        <button className="ds-button ds-button--secondary ds-button--sm ds-calculator-all" type="button" data-ds-calc-all="" aria-expanded="false" hidden>Show all years</button>
                      </div>
                    </details>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"cagr\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":1000,\"max\":10000000,\"val\":100000},{\"k\":\"fin\",\"f\":\"inr\",\"min\":1000,\"max\":100000000,\"val\":200000},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":40,\"val\":5}],\"head\":\"CAGR\",\"hf\":\"pct\",\"sentence\":\"{amt} growing to {fin} in {yrs} is a compound annual growth rate of {head}, a total gain of {b}.\",\"names\":[\"Initial value\",\"Gain\"],\"bars\":\"Initial value and gain by year\",\"k3\":[\"Final value\",3],\"dn\":\"gain\",\"cols\":[\"Year\",\"Initial value\",\"Gain\",\"Value\"],\"kn\":[\"Initial\",\"Gain\"],\"lo\":{\"names\":[\"Value left\",\"Loss\"],\"dn\":\"loss\",\"cols\":[\"Year\",\"Initial value\",\"Loss\",\"Value\"],\"kn\":[\"Value\",\"Loss\"]},\"alt\":\"{amt} falling to {fin} in {yrs} is a compound annual rate of {head}, a total loss of {b}.\"}" }} />
              </div>
              <p className="ds-asof">
                CAGR smooths growth into a single rate. The path between the two values can be very different from a straight line. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                CAGR is the steady yearly rate at which an investment would have to grow to get from its starting value to its final value.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is a CAGR Calculator?</h2>
              <p className="ds-prose">
                The compound annual growth rate (CAGR) is the yearly rate that would take an investment from its starting value to its final value if it grew by the same percentage every year. It makes investments held for different lengths of time easy to compare.
              </p>
              <p className="ds-prose">
                If ₹1,00,000 became ₹2,00,000 in 5 years, the CAGR is
                {' '}
                <b>14.87%</b>
                , not 20% (which is the total gain of 100% divided by 5). Growth builds on growth, so the yearly rate is lower than the simple average.
              </p>
              <p className="ds-asof">
                CAGR describes the past. It ignores the ups and downs along the way and does not predict what comes next.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the CAGR Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the initial value</b>
                    <p>What the investment was worth at the start.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the final value</b>
                    <p>What it is worth at the end.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the period</b>
                    <p>The number of years between the two.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>The CAGR, the gain, and the value for each year if it grew at that steady rate.</p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>CAGR Formula: How to Calculate CAGR</h2>
              <p className="ds-card ds-calculator-formula">
                CAGR = ( Final value ÷ Initial value )
                <sup>1 ÷ years</sup>
                {' '}
                − 1
              </p>
              <p className="ds-prose">
                Worked out: (2,00,000 ÷ 1,00,000)
                <sup>1/5</sup>
                {' '}
                − 1 = 1.1487 − 1 =
                {' '}
                <b>14.87%</b>
                {' '}
                a year.
              </p>
              <p className="ds-prose">
                CAGR suits a single investment with no money added or taken out. If you invest regularly, as in a SIP, the money was invested for different lengths of time, and XIRR is the better measure.
              </p>
            </section>
            <section className="ds-section" id="returns-table">
              <h2>How Fast Money Grows at Different Rates</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Time to double, and the value of ₹1 lakh after 10 years, at different CAGRs" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Time to double, and the value of ₹1 lakh after 10 years, at different CAGRs</caption>
                    <thead>
                      <tr>
                        <th scope="col">CAGR</th>
                        <th scope="col">To double</th>
                        <th scope="col">After 10 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">6%</th>
                        <td>11.9 years</td>
                        <td>₹1,79,085</td>
                      </tr>
                      <tr>
                        <th scope="row">8%</th>
                        <td>9.0 years</td>
                        <td>₹2,15,892</td>
                      </tr>
                      <tr>
                        <th scope="row">10%</th>
                        <td>7.3 years</td>
                        <td>₹2,59,374</td>
                      </tr>
                      <tr>
                        <th scope="row">12%</th>
                        <td>6.1 years</td>
                        <td>₹3,10,585</td>
                      </tr>
                      <tr>
                        <th scope="row">15%</th>
                        <td>5.0 years</td>
                        <td>₹4,04,556</td>
                      </tr>
                      <tr>
                        <th scope="row">20%</th>
                        <td>3.8 years</td>
                        <td>₹6,19,174</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                A quick rule of thumb: divide 72 by the rate to estimate the years to double. At 12%, 72 ÷ 12 = 6 years; the exact figure is 6.1.
              </p>
            </section>
            <section className="ds-section" id="examples">
              <h2>CAGR for Common Start and End Values</h2>
              <p className="ds-prose">
                The yearly growth rate when ₹1 lakh grows to each of these values over 3, 5 and 10 years:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="CAGR when one lakh rupees grows to different values over different periods" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">CAGR when one lakh rupees grows to different values over different periods</caption>
                    <thead>
                      <tr>
                        <th scope="col">₹1 lakh grows to</th>
                        <th scope="col">3 years</th>
                        <th scope="col">5 years</th>
                        <th scope="col">10 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,50,000</th>
                        <td>14.47%</td>
                        <td>8.45%</td>
                        <td>4.14%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹2,00,000</th>
                        <td>25.99%</td>
                        <td>14.87%</td>
                        <td>7.18%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹3,00,000</th>
                        <td>44.22%</td>
                        <td>24.57%</td>
                        <td>11.61%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>71%</td>
                        <td>37.97%</td>
                        <td>17.46%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,00,000</th>
                        <td>115.44%</td>
                        <td>58.49%</td>
                        <td>25.89%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                The same final value is a much lower yearly rate over a longer period. That is why a return should always be quoted with its period.
              </p>
            </section>
            <section className="ds-section" id="compare">
              <h2>CAGR vs Absolute Return vs XIRR</h2>
              <ul className="ds-features ds-features--web-3 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--bar-chart"></i>
                  </span>
                  <div>
                    <h3>Absolute return</h3>
                    <p>
                      The total gain, with no sense of time. A quick look at how much an investment has gained.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>CAGR</h3>
                    <p>
                      The steady yearly rate between two values. Suits a one-time investment, a fund or an index over a period.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--monitoring"></i>
                  </span>
                  <div>
                    <h3>XIRR</h3>
                    <p>
                      The yearly rate across several dated cash flows. Suits a SIP or any investment with several deposits and withdrawals.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="faq">
              <h2>CAGR Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is CAGR?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The compound annual growth rate: the steady yearly rate that links a starting value to a final value over a number of years.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is CAGR different from absolute return?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Absolute return is the total gain as a percentage and ignores time. CAGR spreads that gain over the years, so you can compare investments held for different periods.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is a negative CAGR?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. If the final value is lower than the initial value, the CAGR is negative: the steady yearly fall that would produce the loss.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I use CAGR for a SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Not accurately. A SIP adds money at different dates, so each instalment is invested for a different time. XIRR measures that.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does CAGR show the risk?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. Two investments with the same CAGR can have very different ups and downs on the way.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate the CAGR of a mutual fund?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Take the fund’s value at the start and at the end of the period and use CAGR = (end ÷ start)^(1 ÷ years) − 1. It suits a one-time investment. For a SIP, which adds money at different dates, use XIRR.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate the CAGR of a stock?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Use the price at the start and the end and the number of years. The result ignores dividends unless you add them to the final value, so it can understate what you earned.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How long will it take to double my money?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A quick check is the rule of 72: divide 72 by the yearly return. At 12% it is about 6 years. It is a quick check, not exact; the table above has the exact figures.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between CAGR and XIRR?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      CAGR links two values over a period and suits a one-time investment. XIRR works with several dated cash flows, so it suits a SIP or an investment you add to or withdraw from.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can CAGR be worked out monthly or quarterly?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      CAGR is a yearly rate, and this calculator takes whole years from 1 to 40. For a shorter period, use (end ÷ start)^(1 ÷ years) − 1 with the years as a fraction, such as 0.5 for six months. Over a short period the yearly figure can look very large, so read it with care.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How can I use CAGR to set a financial goal?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Work backwards: enter the amount you have, the amount you want and the years you have, and the calculator shows the yearly rate you need. If it is higher than you can reasonably expect, raise the amount you invest or give it more time.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is a good CAGR?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It depends on the asset, the period and your goal. Compare with a suitable benchmark and with inflation rather than with a fixed number.
                    </p>
                  </div>
                </details>
              </div>
            </section>
            <aside className="ds-cta ds-cta--inline ds-cta--no-rail" aria-label="Open a demat account">
              <div>
                <h3>Start investing with Indiabulls</h3>
                <p>
                  Open a free Demat account in minutes · paperless KYC · flat ₹11 per executed order
                </p>
              </div>
              <a className="ds-button ds-button--primary" href="https://stocks-onboarding.indiabullssecurities.com" rel="noopener">Open a Demat account</a>
            </aside>
            <div className="ds-calculator-more">
              <div className="ds-card ds-card--flush">
                <div className="ds-card-head">
                  <h3>Popular Calculators</h3>
                </div>
                <ul className="ds-calculator-list">
                  <li>
                    <a href="/calculators/sip-calculator">SIP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/lumpsum-calculator">Lumpsum Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/swp-calculator">SWP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/step-up-sip-calculator">Step-Up SIP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/fd-calculator">FD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/rd-calculator">RD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/ppf-calculator">PPF Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/epf-calculator">EPF Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/nps-calculator">NPS Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/compound-interest-calculator">Compound Interest Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/simple-interest-calculator">Simple Interest Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/gratuity-calculator">Gratuity Calculator</a>
                  </li>
                </ul>
                <a className="ds-card-foot" href="/calculators">All calculators</a>
              </div>
              <div className="ds-card ds-card--flush ds-calculator-side">
                <div className="ds-card-head">
                  <h3>Mutual Fund SIP Calculators</h3>
                </div>
                <ul className="ds-calculator-list">
                  <li>
                    <a href="/calculators/sbi-sip-calculator">SBI Mutual Fund SIP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/hdfc-sip-calculator">HDFC Mutual Fund SIP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/icici-sip-calculator">ICICI Prudential SIP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/axis-sip-calculator">Axis Mutual Fund SIP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/kotak-sip-calculator">Kotak Mutual Fund SIP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/nippon-india-sip-calculator">Nippon India SIP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/tata-sip-calculator">Tata Mutual Fund SIP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/uti-sip-calculator">UTI Mutual Fund SIP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/mirae-asset-sip-calculator">Mirae Asset SIP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/aditya-birla-sip-calculator">Aditya Birla SIP Calculator</a>
                  </li>
                </ul>
              </div>
            </div>
          </main>
          <aside aria-label="Open a demat account">
            <div className="ds-cta">
              <header>
                <span className="ds-cta-icon">
                  <i className="ds-icon ds-icon--apartment" aria-hidden="true"></i>
                </span>
                <div>
                  <h3>Start investing</h3>
                  <p>Open a free account and start investing in minutes.</p>
                </div>
              </header>
              <ul>
                <li>Mutual fund SIPs from ₹100 a month</li>
                <li>100% digital, paperless onboarding</li>
                <li>Flat ₹11 per executed order</li>
              </ul>
              <a className="ds-button ds-button--primary ds-button--block" href="https://stocks-onboarding.indiabullssecurities.com" rel="noopener">Open a Demat account</a>
              {' '}
              <a href="/calculators/brokerage-calculator">Calculate your brokerage</a>
            </div>
            <div className="ds-card ds-card--flush">
              <div className="ds-card-head">
                <h3>Popular Calculators</h3>
              </div>
              <ul className="ds-calculator-list">
                <li>
                  <a href="/calculators/sip-calculator">SIP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/lumpsum-calculator">Lumpsum Calculator</a>
                </li>
                <li>
                  <a href="/calculators/swp-calculator">SWP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/step-up-sip-calculator">Step-Up SIP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/fd-calculator">FD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/rd-calculator">RD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/ppf-calculator">PPF Calculator</a>
                </li>
                <li>
                  <a href="/calculators/epf-calculator">EPF Calculator</a>
                </li>
                <li>
                  <a href="/calculators/nps-calculator">NPS Calculator</a>
                </li>
                <li>
                  <a href="/calculators/compound-interest-calculator">Compound Interest Calculator</a>
                </li>
                <li>
                  <a href="/calculators/simple-interest-calculator">Simple Interest Calculator</a>
                </li>
                <li>
                  <a href="/calculators/gratuity-calculator">Gratuity Calculator</a>
                </li>
              </ul>
              <a className="ds-card-foot" href="/calculators">All calculators</a>
            </div>
            <div className="ds-card ds-card--flush ds-calculator-side">
              <div className="ds-card-head">
                <h3>Mutual Fund SIP Calculators</h3>
              </div>
              <ul className="ds-calculator-list">
                <li>
                  <a href="/calculators/sbi-sip-calculator">SBI Mutual Fund SIP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/hdfc-sip-calculator">HDFC Mutual Fund SIP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/icici-sip-calculator">ICICI Prudential SIP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/axis-sip-calculator">Axis Mutual Fund SIP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/kotak-sip-calculator">Kotak Mutual Fund SIP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/nippon-india-sip-calculator">Nippon India SIP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/tata-sip-calculator">Tata Mutual Fund SIP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/uti-sip-calculator">UTI Mutual Fund SIP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/mirae-asset-sip-calculator">Mirae Asset SIP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/aditya-birla-sip-calculator">Aditya Birla SIP Calculator</a>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
      <footer className="ds-footer">
        <div className="ds-wrap">
          <nav aria-label="Breadcrumb">
            <ol className="ds-crumbs">
              <li>
                <a href="/">Home</a>
              </li>
              <li>
                <a href="/calculators">Calculators</a>
              </li>
              <li>
                <span aria-current="page">CAGR Calculator</span>
              </li>
            </ol>
          </nav>
          <div className="ds-footer-grid">
            <div className="ds-footer-brand">
              <a className="ds-header-logo" href="/" aria-label="Indiabulls Securities home">
                <img src="https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg" data-ds-logo="" alt="" width="150" height="30" />
              </a>
              <p>Equity and demat trading platform for NSE and BSE investors.</p>
              <div className="ds-footer-social">
                <a href="https://www.instagram.com/indiabullssec/" rel="noopener" aria-label="Instagram">IG</a>
                <a href="https://www.linkedin.com/company/indiabullssec" rel="noopener" aria-label="LinkedIn">in</a>
                <a href="https://www.facebook.com/indiabullssec" rel="noopener" aria-label="Facebook">f</a>
                <a href="https://t.me/indiabullssecurities" rel="noopener" aria-label="Telegram">TG</a>
              </div>
            </div>
            <div>
              <h3>Indiabulls</h3>
              <ul>
                <li>
                  <a href="/pricing">Pricing</a>
                </li>
                <li>
                  <a href="/partner">Partner with us</a>
                </li>
                <li>
                  <a href="/blog">Blog</a>
                </li>
                <li>
                  <a href="/support">{"Help & Support"}</a>
                </li>
                <li>
                  <a href="/sitemap">Sitemap</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>Products</h3>
              <ul>
                <li>
                  <a href="/stock">Stocks</a>
                </li>
                <li>
                  <a href="/calculators">Calculators</a>
                </li>
                <li>
                  <a href="/power-indiabulls-exe">Terminal</a>
                </li>
                <li>
                  <a href="https://play.google.com/store/apps/details?id=com.indiabulls.securities" rel="noopener">Android app</a>
                </li>
                <li>
                  <a href="https://apps.apple.com/in/app/indiabulls-securities/id6774553361" rel="noopener">iOS app</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="ds-footer-links">
            <div className="ds-tabs" role="tablist" aria-label="More links">
              <button role="tab" id="ft-t2" aria-selected="true" aria-controls="ft-2" data-value="calc">Calculators</button>
              {' '}
              <button role="tab" id="ft-t3" aria-selected="false" aria-controls="ft-3" tabIndex={-1} data-value="learn">Learn</button>
            </div>
            <div className="ds-footer-panel" role="tabpanel" id="ft-2" aria-labelledby="ft-t2">
              <h4>Calculators</h4>
              <ul>
                <li>
                  <a href="/calculators/sip-calculator">SIP calculator</a>
                </li>
                <li>
                  <a href="/calculators/lumpsum-calculator">Lumpsum calculator</a>
                </li>
                <li>
                  <a href="/calculators/step-up-sip-calculator">Step-up SIP calculator</a>
                </li>
                <li>
                  <a href="/calculators/swp-calculator">SWP calculator</a>
                </li>
                <li>
                  <a href="/calculators/brokerage-calculator">Brokerage calculator</a>
                </li>
                <li>
                  <a href="/calculators/cagr-calculator">CAGR calculator</a>
                </li>
                <li>
                  <a href="/calculators/fd-calculator">FD calculator</a>
                </li>
                <li>
                  <a href="/calculators/ppf-calculator">PPF calculator</a>
                </li>
                <li>
                  <a href="/calculators/emi-calculator">EMI calculator</a>
                </li>
                <li>
                  <a href="/calculators/income-tax-calculator">Income tax calculator</a>
                </li>
                <li>
                  <a href="/calculators/retirement-calculator">Retirement calculator</a>
                </li>
              </ul>
            </div>
            <div className="ds-footer-panel" role="tabpanel" id="ft-3" aria-labelledby="ft-t3">
              <h4>Learn</h4>
              <ul>
                <li>
                  <a href="/blog/what-is-sip-investment-for-beginners">what is SIP investment for beginners</a>
                </li>
                <li>
                  <a href="/blog/difference-between-market-and-limit-orders">difference between market and limit orders</a>
                </li>
                <li>
                  <a href="/blog/market-breadth-sentiment-indicators-guide">market breadth and sentiment indicators</a>
                </li>
                <li>
                  <a href="/blog/investment-behavioural-biases">investor behaviour and biases</a>
                </li>
                <li>
                  <a href="/blog/sensex-vs-nifty-50">sensex vs nifty 50 explained</a>
                </li>
                <li>
                  <a href="/blog/difference-between-nse-and-bse">difference between NSE and BSE</a>
                </li>
                <li>
                  <a href="/blog/what-is-diversification-in-investing">what is diversification in investing</a>
                </li>
                <li>
                  <a href="/blog/what-are-different-types-of-stocks">types of stocks to invest in</a>
                </li>
                <li>
                  <a href="/blog/what-are-blue-chip-stocks-and-why-they-are-popular">what are blue chip stocks</a>
                </li>
                <li>
                  <a href="/blog/candlestick-patterns-for-traders">candlestick patterns for traders</a>
                </li>
                <li>
                  <a href="/blog/what-is-algo-trading">what is algo trading</a>
                </li>
                <li>
                  <a href="/blog/understanding-stock-market-circuit-breakers">stock market circuit breakers explained</a>
                </li>
              </ul>
            </div>
          </div>
          <div className="ds-footer-legal">
            <p>
              Indiabulls Securities Limited | SEBI Registration (Stock Broker): INZ000036136 | Customer Service: 022-61446300
            </p>
            <p>
              Investment in the securities market is subject to market risks. Read all related documents carefully before investing.
            </p>
          </div>
        </div>
      </footer>
      <div className="ds-bottom-bar">
        <div>
          <small>Account opening</small>
          <b>₹0</b>
        </div>
        <a className="ds-button ds-button--primary" href="https://stocks-onboarding.indiabullssecurities.com" rel="noopener">Open account</a>
      </div>
      <a className="ds-icon-button ds-icon-button--floating ds-to-top" href="#top" aria-label="Back to top" data-ds-top="">
        <i className="ds-icon ds-icon--arrow-upward" aria-hidden="true"></i>
      </a>
      <PageScripts srcs={["/dist/design-system.js"]} />
    </>
  );
}
