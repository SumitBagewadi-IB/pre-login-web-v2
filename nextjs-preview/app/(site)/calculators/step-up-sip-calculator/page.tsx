import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/step-up-sip-calculator/index.html  (preview address /calculators/step-up-sip-calculator/)
export const metadata: Metadata = {
  title: "Step-Up SIP Calculator: Returns on a Rising SIP | Indiabulls",
  description: "Free step-up SIP calculator: see what a SIP that rises every year (a top-up SIP) could grow to. Enter the starting amount, yearly step-up, return and years.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/step-up-sip-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/step-up-sip-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/step-up-sip-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Step-Up SIP Calculator: Returns on a Rising SIP | Indiabulls Securities",
    description: "Free step-up SIP calculator: see what a SIP that rises every year (a top-up SIP) could grow to. Enter the starting amount, yearly step-up, return and years.",
    url: "https://www.indiabullssecurities.com/calculators/step-up-sip-calculator",
  },
  twitter: {
    card: "summary",
    title: "Step-Up SIP Calculator: Returns on a Rising SIP | Indiabulls Securities",
    description: "Free step-up SIP calculator: see what a SIP that rises every year (a top-up SIP) could grow to. Enter the starting amount, yearly step-up, return and years.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/step-up-sip-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/step-up-sip-calculator\",\n   \"name\": \"Step-Up SIP Calculator: Returns on a Rising SIP | Indiabulls\",\n   \"description\": \"Free step-up SIP calculator: see what a SIP that rises every year (a top-up SIP) could grow to. Enter the starting amount, yearly step-up, return and years.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/step-up-sip-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/step-up-sip-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/step-up-sip-calculator#app\",\n   \"name\": \"Step-Up SIP Calculator\",\n   \"description\": \"A step-up SIP raises your monthly amount by a set percentage each year. Enter the numbers to see what that does to the total.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/step-up-sip-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/step-up-sip-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Step-Up SIP Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/step-up-sip-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is a step-up SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A SIP whose monthly amount rises by a set percentage at the start of each year. You can raise it by 5%, 10% or any rate that suits your income.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much step-up should I choose?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A common choice is a rate close to your expected yearly pay rise, often 5% to 10%. Pick one you can keep up, because stopping the step-up in a tight year is easy but raising it back is not.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is a step-up SIP different from a normal SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A normal SIP stays the same every month. A step-up SIP rises each year, so you invest more in total and the final value is higher.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Are the returns guaranteed?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. The calculator assumes the return you enter every year. Real returns vary, and the value can be lower than shown.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I change the step-up later?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Usually yes. Most fund houses let you change or stop a SIP, subject to their rules. Check the scheme’s terms.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does the calculator include tax and costs?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. It shows growth at the rate you entered, before tax, exit load and expense ratio.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is a top-up SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Top-up SIP is another name some fund houses use for a step-up SIP: the instalment rises by a set amount or percentage at set intervals. This calculator raises it by a percentage every year.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate a step-up SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Each year the monthly amount is the previous year’s amount increased by the step-up percentage. Each instalment is invested at the start of its month and compounds at the monthly rate that matches the yearly return you enter. The calculator does this for every month and adds the results.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is a step-up SIP better than a regular SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"On the same numbers, ₹25,000 a month for 10 years at 12% grows to ₹56,00,897. With a 10% yearly step-up it grows to ₹81,72,246, because you invest more. It needs your income to rise too, so pick a step you can keep up. These are estimates, not promises: returns on market-linked investments vary.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I change my SIP amount or tenure later?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Usually yes. Fund houses let you stop, change the amount or change the tenure, sometimes by registering a new SIP. Check your scheme’s rules, and enter the new numbers here to see the effect.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What step-up gives the biggest gain?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A higher step-up always gives a higher value, because you invest more. The real question is how much you can afford each year; the table above shows the size of each trade.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Step-Up SIP Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Step-Up SIP Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Step-Up SIP Calculator
                  {' '}
                  <span>with a Yearly Increase</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/sip-calculator">SIP</a>
              <a href="/calculators/step-up-sip-calculator" aria-current="page">Step-Up SIP</a>
              <a href="/calculators/lumpsum-calculator">Lumpsum</a>
              <a href="/calculators/swp-calculator">SWP</a>
              <a href="/calculators/cagr-calculator">CAGR</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Step-Up SIP Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is a step-up SIP</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">How it is worked out</a>
                  <a href="#returns-table">Returns table</a>
                  <a href="#why">Benefits</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">Step-Up SIP Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="grow">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Total value after 10 years</span>
                        <b data-o="head">₹81,72,246</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      A SIP that starts at ₹25,000 a month and rises 10% every year grows to about ₹81,72,246 in 10 years at 12% a year. You invest ₹47,81,227 and earn about ₹33,91,019.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-legend-card" data-ds-linked="">
                        <div className="ds-donut ds-donut--lg" role="img" aria-label="Invested amount ₹47,81,227, Est. returns ₹33,91,019">
                          <svg viewBox="0 0 36 36" aria-hidden="true">
                            <circle className="ds-donut-track" cx="18" cy="18" r="15.9155" pathLength="100" />
                            <circle className="ds-donut-slice ds-donut-slice--1" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "58.51", "--o": "0.00"}} />
                            <circle className="ds-donut-slice ds-donut-slice--2" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "41.49", "--o": "58.51"}} />
                          </svg>
                          <div className="ds-donut-label">
                            <b data-o="share">41.5%</b>
                            <span data-o="dn">est. returns</span>
                          </div>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="n-0">Invested amount</span>
                            <b className="ds-legend-value" data-o="v-0">₹47,81,227</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="n-1">Est. returns</span>
                            <b className="ds-legend-value" data-o="v-1">₹33,91,019</b>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Starting monthly investment</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹25 thousand</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="500" max="100000" defaultValue="25000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Starting monthly investment, slider" min="500" max="100000" step="500" defaultValue="25000" style={{"--p": "24.62%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹500</span>
                        <span>₹1,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-step">Yearly step-up</label>
                      <div className="ds-field-control">
                        <input id="c-step" type="number" inputMode="decimal" step="any" min="0" max="50" defaultValue="10" data-in="step" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Yearly step-up, slider" min="0" max="50" step="1" defaultValue="10" style={{"--p": "20.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>0%</span>
                        <span>50%</span>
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
                            <b data-o="k-a">₹47.81L</b>
                          </div>
                        </button>
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--pro" data-series="b" aria-pressed="true">
                          <span data-o="kn-b">Returns</span>
                          <div>
                            <b data-o="k-b">₹33.91L</b>
                          </div>
                        </button>
                        <p className="ds-bar-chart-margin">
                          <span>Total value</span>
                          <span>
                            <b data-o="k-t">₹81.72L</b>
                          </span>
                        </p>
                      </div>
                      <div className="ds-bar-chart-plot" role="group" aria-label="Invested and estimated returns by year, by year">
                        <div className="ds-bar-chart-grid" aria-hidden="true" data-o="grid">
                          <span style={{"--i": "0"}}>0</span>
                          <span style={{"--i": "1"}}>20L</span>
                          <span style={{"--i": "2"}}>40L</span>
                          <span style={{"--i": "3"}}>60L</span>
                          <span style={{"--i": "4"}}>80L</span>
                        </div>
                        <div className="ds-bar-chart-cols" data-o="bars">
                          <button type="button" aria-pressed="false" aria-label="Year 2: Invested amount ₹6,30,000, Est. returns ₹78,541" style={{"--r": "0.0788", "--p": "0.0098"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 2</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 4: Invested amount ₹13,92,300, Est. returns ₹3,53,828" style={{"--r": "0.1740", "--p": "0.0442"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 4</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 6: Invested amount ₹23,14,683, Est. returns ₹9,13,034" style={{"--r": "0.2893", "--p": "0.1141"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 6</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 8: Invested amount ₹34,30,766, Est. returns ₹18,73,304" style={{"--r": "0.4288", "--p": "0.2342"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 8</span>
                          </button>
                          <button type="button" aria-pressed="true" aria-label="Year 10: Invested amount ₹47,81,227, Est. returns ₹33,91,019" style={{"--r": "0.5977", "--p": "0.4239"}}>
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
                          <div className="ds-table ds-table--even" role="region" aria-label="Step-Up SIP Calculator: year by year" tabIndex={0}>
                            <table>
                              <caption className="ds-sr-only">Step-Up SIP Calculator: year by year</caption>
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
                                    <span className="ds-web-only">₹3,00,000</span>
                                    <span className="ds-phone-only">₹3L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹19,162</span>
                                    <span className="ds-phone-only">₹19.16K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹3,19,162</span>
                                    <span className="ds-phone-only">₹3.19L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">2</th>
                                  <td>
                                    <span className="ds-web-only">₹6,30,000</span>
                                    <span className="ds-phone-only">₹6.3L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹78,541</span>
                                    <span className="ds-phone-only">₹78.54K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹7,08,541</span>
                                    <span className="ds-phone-only">₹7.09L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">3</th>
                                  <td>
                                    <span className="ds-web-only">₹9,93,000</span>
                                    <span className="ds-phone-only">₹9.93L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,86,752</span>
                                    <span className="ds-phone-only">₹1.87L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹11,79,752</span>
                                    <span className="ds-phone-only">₹11.8L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">4</th>
                                  <td>
                                    <span className="ds-web-only">₹13,92,300</span>
                                    <span className="ds-phone-only">₹13.92L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹3,53,828</span>
                                    <span className="ds-phone-only">₹3.54L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹17,46,128</span>
                                    <span className="ds-phone-only">₹17.46L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">5</th>
                                  <td>
                                    <span className="ds-web-only">₹18,31,530</span>
                                    <span className="ds-phone-only">₹18.32L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹5,91,419</span>
                                    <span className="ds-phone-only">₹5.91L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹24,22,949</span>
                                    <span className="ds-phone-only">₹24.23L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">6</th>
                                  <td>
                                    <span className="ds-web-only">₹23,14,683</span>
                                    <span className="ds-phone-only">₹23.15L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹9,13,034</span>
                                    <span className="ds-phone-only">₹9.13L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹32,27,717</span>
                                    <span className="ds-phone-only">₹32.28L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">7</th>
                                  <td>
                                    <span className="ds-web-only">₹28,46,151</span>
                                    <span className="ds-phone-only">₹28.46L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹13,34,307</span>
                                    <span className="ds-phone-only">₹13.34L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹41,80,458</span>
                                    <span className="ds-phone-only">₹41.8L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">8</th>
                                  <td>
                                    <span className="ds-web-only">₹34,30,766</span>
                                    <span className="ds-phone-only">₹34.31L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹18,73,304</span>
                                    <span className="ds-phone-only">₹18.73L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹53,04,071</span>
                                    <span className="ds-phone-only">₹53.04L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">9</th>
                                  <td>
                                    <span className="ds-web-only">₹40,73,843</span>
                                    <span className="ds-phone-only">₹40.74L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹25,50,869</span>
                                    <span className="ds-phone-only">₹25.51L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹66,24,712</span>
                                    <span className="ds-phone-only">₹66.25L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">10</th>
                                  <td>
                                    <span className="ds-web-only">₹47,81,227</span>
                                    <span className="ds-phone-only">₹47.81L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹33,91,019</span>
                                    <span className="ds-phone-only">₹33.91L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹81,72,246</span>
                                    <span className="ds-phone-only">₹81.72L</span>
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
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"grow\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":500,\"max\":100000,\"val\":25000},{\"k\":\"step\",\"f\":\"pct\",\"min\":0,\"max\":50,\"val\":10},{\"k\":\"rate\",\"f\":\"pct\",\"min\":1,\"max\":30,\"val\":12},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":40,\"val\":10}],\"head\":\"Total value after {yrs}\",\"hf\":\"inr\",\"sentence\":\"A SIP that starts at {amt} a month and rises {step} every year grows to about {head} in {yrs} at {rate} a year. You invest {a} and earn about {b}.\",\"names\":[\"Invested amount\",\"Est. returns\"],\"bars\":\"Invested and estimated returns by year\",\"k3\":[\"Total value\",3],\"dn\":\"est. returns\",\"cols\":[\"Year\",\"Invested\",\"Est. returns\",\"Value\"],\"kn\":[\"Invested\",\"Returns\"]}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. Mutual fund returns are not guaranteed and the return rate is your assumption. Taxes, exit loads and fund expenses are not included. Mutual fund investments are subject to market risks. Read all scheme related documents carefully. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                A step-up SIP raises your monthly amount by a set percentage each year. Enter the numbers to see what that does to the total.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is a Step-Up SIP Calculator?</h2>
              <p className="ds-prose">
                A step-up SIP calculator estimates the value of a SIP whose monthly amount rises by a fixed percentage every year. A salary usually grows over the years, and so can your SIP; the calculator shows how much the extra contributions add.
              </p>
              <p className="ds-prose">
                For example, a SIP that starts at ₹25,000 and rises 10% a year pays ₹27,500 a month in year two and ₹30,250 in year three. Over 10 years at 12% it grows to
                {' '}
                <b>₹81,72,246</b>
                , against
                {' '}
                <b>₹56,00,897</b>
                {' '}
                if it stayed at ₹25,000.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the Step-Up SIP Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the starting amount</b>
                    <p>The monthly SIP for the first year.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the yearly step-up</b>
                    <p>
                      The percentage the amount rises by at the start of each new year. Use 0% to see a flat SIP.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Add the return and period</b>
                    <p>The yearly return you want to test and the number of years.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      The invested amount, the estimated returns, and the year-by-year table, where the amount invested rises each year.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>Step-Up SIP Formula: How It Is Calculated</h2>
              <p className="ds-prose">
                Month by month, the calculator adds the instalment for that year, then grows the balance by the monthly rate. The instalment in year
                {' '}
                <i>y</i>
                {' '}
                is:
              </p>
              <p className="ds-card ds-calculator-formula">
                P
                <sub>y</sub>
                {' '}
                = P × (1 + s)
                <sup>y − 1</sup>
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>P</b>
                    {' '}
                    is the starting monthly amount.
                  </li>
                  <li>
                    <b>s</b>
                    {' '}
                    is the yearly step-up.
                  </li>
                  <li>
                    <b>y</b>
                    {' '}
                    is the year of the plan, counted from 1.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                The balance then compounds at the monthly rate that matches your yearly return, the same way as in the
                {' '}
                <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                . The amounts invested in each year are added up to give the total invested.
              </p>
            </section>
            <section className="ds-section" id="returns-table">
              <h2>Step-Up SIP vs Regular SIP: What a Yearly Increase Adds</h2>
              <p className="ds-prose">A ₹10,000 SIP for 15 years at 12% a year, with different yearly step-ups:</p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="A 10,000 rupee SIP for 15 years at 12 percent a year with different yearly step-ups" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      A 10,000 rupee SIP for 15 years at 12 percent a year with different yearly step-ups
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Yearly step-up</th>
                        <th scope="col">You invest</th>
                        <th scope="col">Estimated returns</th>
                        <th scope="col">Total value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">None</th>
                        <td>₹18,00,000</td>
                        <td>₹29,59,314</td>
                        <td>₹47,59,314</td>
                      </tr>
                      <tr>
                        <th scope="row">5%</th>
                        <td>₹25,89,428</td>
                        <td>₹36,01,663</td>
                        <td>₹61,91,091</td>
                      </tr>
                      <tr>
                        <th scope="row">10%</th>
                        <td>₹38,12,698</td>
                        <td>₹44,62,020</td>
                        <td>₹82,74,718</td>
                      </tr>
                      <tr>
                        <th scope="row">15%</th>
                        <td>₹57,09,649</td>
                        <td>₹56,24,856</td>
                        <td>₹1,13,34,505</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                You invest more, so you end with more; the table is the size of that trade. A step-up is worth it when your income rises by about as much.
              </p>
            </section>
            <section className="ds-section" id="why">
              <h2>Why a Step-Up Helps</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>It tracks your income</h3>
                    <p>
                      A raise gives room to invest more. A step-up makes that automatic instead of a decision you postpone.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--schedule"></i>
                  </span>
                  <div>
                    <h3>It does more of the work early</h3>
                    <p>
                      Money added earlier has longer to compound, so a step-up in the first years counts most.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--check-circle"></i>
                  </span>
                  <div>
                    <h3>It reaches goals sooner</h3>
                    <p>
                      A higher final value means you can reach a target in fewer years, or with a smaller starting SIP.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--shield"></i>
                  </span>
                  <div>
                    <h3>It beats inflation</h3>
                    <p>Prices rise every year. A SIP that rises with them keeps its real value.</p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="faq">
              <h2>Step-Up SIP Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is a step-up SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A SIP whose monthly amount rises by a set percentage at the start of each year. You can raise it by 5%, 10% or any rate that suits your income.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much step-up should I choose?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A common choice is a rate close to your expected yearly pay rise, often 5% to 10%. Pick one you can keep up, because stopping the step-up in a tight year is easy but raising it back is not.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is a step-up SIP different from a normal SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A normal SIP stays the same every month. A step-up SIP rises each year, so you invest more in total and the final value is higher.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Are the returns guaranteed?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. The calculator assumes the return you enter every year. Real returns vary, and the value can be lower than shown.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I change the step-up later?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Usually yes. Most fund houses let you change or stop a SIP, subject to their rules. Check the scheme’s terms.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does the calculator include tax and costs?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. It shows growth at the rate you entered, before tax, exit load and expense ratio.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is a top-up SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Top-up SIP is another name some fund houses use for a step-up SIP: the instalment rises by a set amount or percentage at set intervals. This calculator raises it by a percentage every year.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate a step-up SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Each year the monthly amount is the previous year’s amount increased by the step-up percentage. Each instalment is invested at the start of its month and compounds at the monthly rate that matches the yearly return you enter. The calculator does this for every month and adds the results.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is a step-up SIP better than a regular SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      On the same numbers, ₹25,000 a month for 10 years at 12% grows to ₹56,00,897. With a 10% yearly step-up it grows to ₹81,72,246, because you invest more. It needs your income to rise too, so pick a step you can keep up. These are estimates, not promises: returns on market-linked investments vary.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I change my SIP amount or tenure later?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Usually yes. Fund houses let you stop, change the amount or change the tenure, sometimes by registering a new SIP. Check your scheme’s rules, and enter the new numbers here to see the effect.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What step-up gives the biggest gain?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A higher step-up always gives a higher value, because you invest more. The real question is how much you can afford each year; the table above shows the size of each trade.
                    </p>
                  </div>
                </details>
              </div>
            </section>
            <aside className="ds-cta ds-cta--inline ds-cta--no-rail" aria-label="Open a demat account">
              <div>
                <h3>Start your SIP with Indiabulls</h3>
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
                  <h3>Start your SIP</h3>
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
                <span aria-current="page">Step-Up SIP Calculator</span>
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
