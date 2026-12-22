import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/lumpsum-calculator/index.html  (preview address /calculators/lumpsum-calculator/)
export const metadata: Metadata = {
  title: "Lumpsum Calculator: One-Time Investment Returns | Indiabulls",
  description: "Free lumpsum calculator: see what a one-time investment could grow to. Enter the amount, expected yearly return and years for the value and a yearly chart.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/lumpsum-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/lumpsum-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/lumpsum-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Lumpsum Calculator: One-Time Investment Returns | Indiabulls Securities",
    description: "Free lumpsum calculator: see what a one-time investment could grow to. Enter the amount, expected yearly return and years for the value and a yearly chart.",
    url: "https://www.indiabullssecurities.com/calculators/lumpsum-calculator",
  },
  twitter: {
    card: "summary",
    title: "Lumpsum Calculator: One-Time Investment Returns | Indiabulls Securities",
    description: "Free lumpsum calculator: see what a one-time investment could grow to. Enter the amount, expected yearly return and years for the value and a yearly chart.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/lumpsum-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/lumpsum-calculator\",\n   \"name\": \"Lumpsum Calculator: One-Time Investment Returns | Indiabulls\",\n   \"description\": \"Free lumpsum calculator: see what a one-time investment could grow to. Enter the amount, expected yearly return and years for the value and a yearly chart.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/lumpsum-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/lumpsum-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/lumpsum-calculator#app\",\n   \"name\": \"Lumpsum Calculator\",\n   \"description\": \"Estimate what a one-time investment could be worth after some years. Change any number and the answer updates.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/lumpsum-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/lumpsum-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Lumpsum Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/lumpsum-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is a lumpsum investment?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Investing the whole amount at once, for example putting ₹1 lakh into a mutual fund in one go, instead of splitting it into monthly instalments.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is the lumpsum return calculated?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The amount is multiplied by (1 + yearly return) once for every year: A = P × (1 + r)^t. The calculator also shows the value at the end of each year.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is a lumpsum better than a SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Neither always wins. A lumpsum puts all the money to work from day one, but the entry price matters a great deal. A SIP spreads the entry over many months. Which suits you depends on when the money is available.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Are the returns guaranteed?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. The calculator assumes the same return every year. Market-linked investments do not earn a steady rate.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What return rate should I use?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Use a rate you can defend, and test a lower one as well. Past returns do not guarantee future ones.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does the result include tax and charges?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. It is the growth before tax, exit load and the fund’s expenses.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate lumpsum returns?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Use A = P × (1 + r)^t, where P is the amount invested, r the yearly return as a decimal and t the years. ₹1,00,000 at 12% for 10 years is ₹1,00,000 × 1.12^10 = ₹3,10,585.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is a lumpsum the same as compound interest?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A lumpsum calculator uses the same compounding as compound interest: each year’s gain is added to the amount, so the next year’s gain is on a larger base. The difference is that a fund’s return is not fixed, so the yearly return you enter is an assumption.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"When should I choose a lumpsum over a SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A lumpsum fits when a sum arrives together, such as a bonus or sale proceeds, and you can invest it for many years. A SIP suits investing from your monthly income. Many investors use both. The SIP Calculator shows the SIP side.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What do I enter in a lumpsum calculator?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Three numbers: the amount you invest, the yearly return you expect and the number of years. The calculator shows the invested amount, the estimated gain and the total value, and a chart for each year.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is a lumpsum calculator accurate?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The arithmetic is exact for the numbers you enter. The result is only as good as the return you assume, and a real fund’s return changes every year. Try a cautious, a middle and a hopeful rate.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I use a lumpsum calculator for goal planning?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. Change the amount, return and years until the total value reaches your goal, then see what that needs. The Goal Planning Calculator adds inflation to the goal.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How long does a lumpsum take to double?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"At 12% a year a one-time investment doubles in about 6.1 years, at 10% in about 7.3 years and at 8% in about 9 years. Divide 72 by the yearly return for a quick estimate. These are estimates, not promises: returns on market-linked investments vary.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I invest a lumpsum and a SIP together?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. Many investors start with a lumpsum and add a SIP. Work each out separately and add the two results.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Lumpsum Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Lumpsum Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Lumpsum Calculator
                  {' '}
                  <span>for One-Time Investments</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/sip-calculator">SIP</a>
              <a href="/calculators/step-up-sip-calculator">Step-Up SIP</a>
              <a href="/calculators/lumpsum-calculator" aria-current="page">Lumpsum</a>
              <a href="/calculators/swp-calculator">SWP</a>
              <a href="/calculators/cagr-calculator">CAGR</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Lumpsum Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is a lumpsum calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#returns-table">Returns table</a>
                  <a href="#double">Time to double</a>
                  <a href="#vs">Lumpsum vs SIP</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">Lumpsum Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="lumpsum">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Total value after 10 years</span>
                        <b data-o="head">₹3,10,585</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      A one-time investment of ₹1,00,000 for 10 years at 12% a year grows to about ₹3,10,585, a gain of ₹2,10,585.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-legend-card" data-ds-linked="">
                        <div className="ds-donut ds-donut--lg" role="img" aria-label="Invested amount ₹1,00,000, Est. returns ₹2,10,585">
                          <svg viewBox="0 0 36 36" aria-hidden="true">
                            <circle className="ds-donut-track" cx="18" cy="18" r="15.9155" pathLength="100" />
                            <circle className="ds-donut-slice ds-donut-slice--1" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "32.20", "--o": "0.00"}} />
                            <circle className="ds-donut-slice ds-donut-slice--2" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "67.80", "--o": "32.20"}} />
                          </svg>
                          <div className="ds-donut-label">
                            <b data-o="share">67.8%</b>
                            <span data-o="dn">est. returns</span>
                          </div>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="n-0">Invested amount</span>
                            <b className="ds-legend-value" data-o="v-0">₹1,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="n-1">Est. returns</span>
                            <b className="ds-legend-value" data-o="v-1">₹2,10,585</b>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Total investment</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹1 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="5000" max="10000000" defaultValue="100000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Total investment, slider" min="0" max="1000" step="1" defaultValue="394" data-log="" aria-valuetext="100000" style={{"--p": "39.40%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹5,000</span>
                        <span>₹1,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rate">Expected return rate (p.a.)</label>
                      <div className="ds-field-control">
                        <input id="c-rate" type="number" inputMode="decimal" step="any" min="1" max="30" defaultValue="12" data-in="rate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Expected return rate (p.a.), slider" min="1" max="30" step="0.5" defaultValue="12" style={{"--p": "37.93%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1%</span>
                        <span>30%</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-yrs">Time period</label>
                      <div className="ds-field-control">
                        <input id="c-yrs" type="number" inputMode="decimal" step="any" min="1" max="40" defaultValue="10" data-in="yrs" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Time period, slider" min="1" max="40" step="1" defaultValue="10" style={{"--p": "23.08%"}} />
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
                          <b>Year 10</b>
                          {' '}
                          · ₹, K = thousand, L = lakh, Cr = crore
                        </p>
                      </div>
                      <div className="ds-bar-chart-keys">
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--rev" data-series="a" aria-pressed="true">
                          <span data-o="kn-a">Invested</span>
                          <div>
                            <b data-o="k-a">₹1L</b>
                          </div>
                        </button>
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--pro" data-series="b" aria-pressed="true">
                          <span data-o="kn-b">Returns</span>
                          <div>
                            <b data-o="k-b">₹2.11L</b>
                          </div>
                        </button>
                        <p className="ds-bar-chart-margin">
                          <span>Total value</span>
                          <span>
                            <b data-o="k-t">₹3.11L</b>
                          </span>
                        </p>
                      </div>
                      <div className="ds-bar-chart-plot" role="group" aria-label="Invested and estimated returns by year, by year">
                        <div className="ds-bar-chart-grid" aria-hidden="true" data-o="grid">
                          <span style={{"--i": "0"}}>0</span>
                          <span style={{"--i": "1"}}>1L</span>
                          <span style={{"--i": "2"}}>2L</span>
                          <span style={{"--i": "3"}}>3L</span>
                          <span style={{"--i": "4"}}>4L</span>
                        </div>
                        <div className="ds-bar-chart-cols" data-o="bars">
                          <button type="button" aria-pressed="false" aria-label="Year 2: Invested amount ₹1,00,000, Est. returns ₹25,440" style={{"--r": "0.2500", "--p": "0.0636"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 2</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 4: Invested amount ₹1,00,000, Est. returns ₹57,352" style={{"--r": "0.2500", "--p": "0.1434"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 4</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 6: Invested amount ₹1,00,000, Est. returns ₹97,382" style={{"--r": "0.2500", "--p": "0.2435"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 6</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 8: Invested amount ₹1,00,000, Est. returns ₹1,47,596" style={{"--r": "0.2500", "--p": "0.3690"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 8</span>
                          </button>
                          <button type="button" aria-pressed="true" aria-label="Year 10: Invested amount ₹1,00,000, Est. returns ₹2,10,585" style={{"--r": "0.2500", "--p": "0.5265"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 10</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    <details className="ds-accordion">
                      <summary>Year-by-year table</summary>
                      <div className="ds-accordion-body">
                        <div className="ds-card ds-card--flush">
                          <div className="ds-table ds-table--even" role="region" aria-label="Lumpsum Calculator: year by year" tabIndex={0}>
                            <table>
                              <caption className="ds-sr-only">Lumpsum Calculator: year by year</caption>
                              <thead>
                                <tr>
                                  <th scope="col">Year</th>
                                  <th scope="col">Invested</th>
                                  <th scope="col" data-o="th-2">Est. returns</th>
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
                                    <span className="ds-web-only">₹12,000</span>
                                    <span className="ds-phone-only">₹12K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,12,000</span>
                                    <span className="ds-phone-only">₹1.12L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">2</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹25,440</span>
                                    <span className="ds-phone-only">₹25.44K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,25,440</span>
                                    <span className="ds-phone-only">₹1.25L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">3</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹40,493</span>
                                    <span className="ds-phone-only">₹40.49K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,40,493</span>
                                    <span className="ds-phone-only">₹1.4L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">4</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹57,352</span>
                                    <span className="ds-phone-only">₹57.35K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,57,352</span>
                                    <span className="ds-phone-only">₹1.57L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">5</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹76,234</span>
                                    <span className="ds-phone-only">₹76.23K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,76,234</span>
                                    <span className="ds-phone-only">₹1.76L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">6</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹97,382</span>
                                    <span className="ds-phone-only">₹97.38K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,97,382</span>
                                    <span className="ds-phone-only">₹1.97L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">7</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,21,068</span>
                                    <span className="ds-phone-only">₹1.21L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,21,068</span>
                                    <span className="ds-phone-only">₹2.21L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">8</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,47,596</span>
                                    <span className="ds-phone-only">₹1.48L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,47,596</span>
                                    <span className="ds-phone-only">₹2.48L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">9</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,77,308</span>
                                    <span className="ds-phone-only">₹1.77L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,77,308</span>
                                    <span className="ds-phone-only">₹2.77L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">10</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,10,585</span>
                                    <span className="ds-phone-only">₹2.11L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹3,10,585</span>
                                    <span className="ds-phone-only">₹3.11L</span>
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
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"lumpsum\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":5000,\"max\":10000000,\"val\":100000},{\"k\":\"rate\",\"f\":\"pct\",\"min\":1,\"max\":30,\"val\":12},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":40,\"val\":10}],\"head\":\"Total value after {yrs}\",\"hf\":\"inr\",\"sentence\":\"A one-time investment of {amt} for {yrs} at {rate} a year grows to about {head}, a gain of {b}.\",\"names\":[\"Invested amount\",\"Est. returns\"],\"bars\":\"Invested and estimated returns by year\",\"k3\":[\"Total value\",3],\"dn\":\"est. returns\",\"cols\":[\"Year\",\"Invested\",\"Est. returns\",\"Value\"],\"kn\":[\"Invested\",\"Returns\"]}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. Returns are not guaranteed and the rate is your assumption. Taxes and fund expenses are not included. Mutual fund investments are subject to market risks. Read all scheme related documents carefully. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Estimate what a one-time investment could be worth after some years. Change any number and the answer updates.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is a Lumpsum Calculator?</h2>
              <p className="ds-prose">
                A lumpsum investment puts the whole amount in at once, instead of in monthly instalments as a SIP does. A lumpsum calculator estimates what that amount could grow to after a number of years at a yearly return you choose.
              </p>
              <p className="ds-prose">
                It is useful when a sum arrives together, such as a bonus, maturing deposit or sale proceeds, and you want to see how different return rates and time periods change the result. At 12% a year, ₹1 lakh becomes about
                {' '}
                <b>₹3,10,585</b>
                {' '}
                in 10 years.
              </p>
              <p className="ds-asof">
                The figure is a projection at a fixed rate. Market-linked returns change every year, so the actual value can be lower or higher.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the Lumpsum Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the amount</b>
                    <p>The one-time sum you plan to invest.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the yearly return</b>
                    <p>The rate you want to test. Try more than one.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Choose the period</b>
                    <p>The number of years you will stay invested.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      The invested amount, the estimated returns, the total value and the value for each year.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>Lumpsum Formula: How to Calculate Returns</h2>
              <p className="ds-prose">A lumpsum compounds once a year on its growing balance:</p>
              <p className="ds-card ds-calculator-formula">
                A = P × (1 + r)
                <sup>t</sup>
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>A</b>
                    {' '}
                    is the value at the end.
                  </li>
                  <li>
                    <b>P</b>
                    {' '}
                    is the amount invested.
                  </li>
                  <li>
                    <b>r</b>
                    {' '}
                    is the yearly return as a decimal, 12% being 0.12.
                  </li>
                  <li>
                    <b>t</b>
                    {' '}
                    is the number of years.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                Worked out: ₹1,00,000 × (1.12)
                <sup>10</sup>
                {' '}
                =
                {' '}
                <b>₹3,10,585</b>
                . The gain is ₹2,10,585, more than twice the amount invested.
              </p>
            </section>
            <section className="ds-section" id="returns-table">
              <h2>What ₹1 Lakh Could Grow To</h2>
              <p className="ds-prose">
                The value of a one-time ₹1 lakh investment at different yearly returns and periods:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Lumpsum value of one lakh rupees at different returns and periods" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Lumpsum value of one lakh rupees at different returns and periods</caption>
                    <thead>
                      <tr>
                        <th scope="col">Period</th>
                        <th scope="col">8% a year</th>
                        <th scope="col">10% a year</th>
                        <th scope="col">12% a year</th>
                        <th scope="col">15% a year</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">5 years</th>
                        <td>₹1,46,933</td>
                        <td>₹1,61,051</td>
                        <td>₹1,76,234</td>
                        <td>₹2,01,136</td>
                      </tr>
                      <tr>
                        <th scope="row">10 years</th>
                        <td>₹2,15,892</td>
                        <td>₹2,59,374</td>
                        <td>₹3,10,585</td>
                        <td>₹4,04,556</td>
                      </tr>
                      <tr>
                        <th scope="row">15 years</th>
                        <td>₹3,17,217</td>
                        <td>₹4,17,725</td>
                        <td>₹5,47,357</td>
                        <td>₹8,13,706</td>
                      </tr>
                      <tr>
                        <th scope="row">20 years</th>
                        <td>₹4,66,096</td>
                        <td>₹6,72,750</td>
                        <td>₹9,64,629</td>
                        <td>₹16,36,654</td>
                      </tr>
                      <tr>
                        <th scope="row">30 years</th>
                        <td>₹10,06,266</td>
                        <td>₹17,44,940</td>
                        <td>₹29,95,992</td>
                        <td>₹66,21,177</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Time matters more than it looks. At 12%, the value after 30 years is about 9.6 times the value after 10, because every year compounds on a bigger balance.
              </p>
            </section>
            <section className="ds-section" id="double">
              <h2>How Long Does a Lumpsum Take to Double?</h2>
              <p className="ds-prose">
                The yearly return decides how quickly an amount multiplies. The years it takes for a one-time investment to double, triple and grow five times at some common rates:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Years for a lumpsum to double, triple and grow five times at different yearly returns" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Years for a lumpsum to double, triple and grow five times at different yearly returns
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Yearly return</th>
                        <th scope="col">To double</th>
                        <th scope="col">To triple</th>
                        <th scope="col">To grow 5 times</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">6%</th>
                        <td>11.9 years</td>
                        <td>18.9 years</td>
                        <td>27.6 years</td>
                      </tr>
                      <tr>
                        <th scope="row">8%</th>
                        <td>9.0 years</td>
                        <td>14.3 years</td>
                        <td>20.9 years</td>
                      </tr>
                      <tr>
                        <th scope="row">10%</th>
                        <td>7.3 years</td>
                        <td>11.5 years</td>
                        <td>16.9 years</td>
                      </tr>
                      <tr>
                        <th scope="row">12%</th>
                        <td>6.1 years</td>
                        <td>9.7 years</td>
                        <td>14.2 years</td>
                      </tr>
                      <tr>
                        <th scope="row">15%</th>
                        <td>5.0 years</td>
                        <td>7.9 years</td>
                        <td>11.5 years</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                A quick check: divide 72 by the yearly return to estimate the years to double. At 12%, 72 ÷ 12 = 6; the exact figure is 6.1.
              </p>
            </section>
            <section className="ds-section" id="vs">
              <h2>Lumpsum vs SIP: Which Is Better?</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="Lumpsum compared with a SIP" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Lumpsum compared with a SIP</caption>
                    <thead>
                      <tr>
                        <th scope="col"></th>
                        <th scope="col">Lumpsum</th>
                        <th scope="col">SIP</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">How you invest</th>
                        <td>The whole amount at once</td>
                        <td>A fixed amount every month</td>
                      </tr>
                      <tr>
                        <th scope="row">Market risk</th>
                        <td>The entry price matters a great deal</td>
                        <td>Spread over many entry prices</td>
                      </tr>
                      <tr>
                        <th scope="row">Best suited to</th>
                        <td>A large sum that is ready now</td>
                        <td>Regular income</td>
                      </tr>
                      <tr>
                        <th scope="row">Time in the market</th>
                        <td>The full amount works from day one</td>
                        <td>Each instalment works from its own date</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Compare them on your own numbers with the
                {' '}
                <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                .
              </p>
            </section>
            <section className="ds-section" id="faq">
              <h2>Lumpsum Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is a lumpsum investment?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Investing the whole amount at once, for example putting ₹1 lakh into a mutual fund in one go, instead of splitting it into monthly instalments.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is the lumpsum return calculated?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The amount is multiplied by (1 + yearly return) once for every year: A = P × (1 + r)^t. The calculator also shows the value at the end of each year.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is a lumpsum better than a SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Neither always wins. A lumpsum puts all the money to work from day one, but the entry price matters a great deal. A SIP spreads the entry over many months. Which suits you depends on when the money is available.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Are the returns guaranteed?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. The calculator assumes the same return every year. Market-linked investments do not earn a steady rate.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What return rate should I use?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Use a rate you can defend, and test a lower one as well. Past returns do not guarantee future ones.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does the result include tax and charges?</summary>
                  <div className="ds-accordion-body">
                    <p>No. It is the growth before tax, exit load and the fund’s expenses.</p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate lumpsum returns?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Use A = P × (1 + r)^t, where P is the amount invested, r the yearly return as a decimal and t the years. ₹1,00,000 at 12% for 10 years is ₹1,00,000 × 1.12^10 = ₹3,10,585.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is a lumpsum the same as compound interest?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A lumpsum calculator uses the same compounding as compound interest: each year’s gain is added to the amount, so the next year’s gain is on a larger base. The difference is that a fund’s return is not fixed, so the yearly return you enter is an assumption.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>When should I choose a lumpsum over a SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A lumpsum fits when a sum arrives together, such as a bonus or sale proceeds, and you can invest it for many years. A SIP suits investing from your monthly income. Many investors use both. The
                      {' '}
                      <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                      {' '}
                      shows the SIP side.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What do I enter in a lumpsum calculator?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Three numbers: the amount you invest, the yearly return you expect and the number of years. The calculator shows the invested amount, the estimated gain and the total value, and a chart for each year.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is a lumpsum calculator accurate?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The arithmetic is exact for the numbers you enter. The result is only as good as the return you assume, and a real fund’s return changes every year. Try a cautious, a middle and a hopeful rate.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I use a lumpsum calculator for goal planning?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. Change the amount, return and years until the total value reaches your goal, then see what that needs. The
                      {' '}
                      <a className="ds-link" href="/calculators/goal-planning-calculator">Goal Planning Calculator</a>
                      {' '}
                      adds inflation to the goal.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How long does a lumpsum take to double?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      At 12% a year a one-time investment doubles in about 6.1 years, at 10% in about 7.3 years and at 8% in about 9 years. Divide 72 by the yearly return for a quick estimate. These are estimates, not promises: returns on market-linked investments vary.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I invest a lumpsum and a SIP together?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. Many investors start with a lumpsum and add a SIP. Work each out separately and add the two results.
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
                    <a href="/calculators/swp-calculator">SWP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/step-up-sip-calculator">Step-Up SIP Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/cagr-calculator">CAGR Calculator</a>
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
                  <a href="/calculators/swp-calculator">SWP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/step-up-sip-calculator">Step-Up SIP Calculator</a>
                </li>
                <li>
                  <a href="/calculators/cagr-calculator">CAGR Calculator</a>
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
                <span aria-current="page">Lumpsum Calculator</span>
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
