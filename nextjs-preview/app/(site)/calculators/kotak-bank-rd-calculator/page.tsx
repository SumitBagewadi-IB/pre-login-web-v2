import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/kotak-bank-rd-calculator/index.html  (preview address /calculators/kotak-bank-rd-calculator/)
export const metadata: Metadata = {
  title: "Kotak Bank RD Calculator: Maturity Amount | Indiabulls",
  description: "Free Kotak Bank RD Calculator with the published interest rates as on 15 Dec 2026: see the maturity amount and interest for your monthly deposit and tenure.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/kotak-bank-rd-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/kotak-bank-rd-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/kotak-bank-rd-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Kotak Bank RD Calculator: Maturity Amount | Indiabulls Securities",
    description: "Free Kotak Bank RD Calculator with the published interest rates as on 15 Dec 2026: see the maturity amount and interest for your monthly deposit and tenure.",
    url: "https://www.indiabullssecurities.com/calculators/kotak-bank-rd-calculator",
  },
  twitter: {
    card: "summary",
    title: "Kotak Bank RD Calculator: Maturity Amount | Indiabulls Securities",
    description: "Free Kotak Bank RD Calculator with the published interest rates as on 15 Dec 2026: see the maturity amount and interest for your monthly deposit and tenure.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-rd-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-rd-calculator\",\n   \"name\": \"Kotak Bank RD Calculator: Maturity Amount | Indiabulls\",\n   \"description\": \"Free Kotak Bank RD Calculator with the published interest rates as on 15 Dec 2026: see the maturity amount and interest for your monthly deposit and tenure.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-rd-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-rd-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-rd-calculator#app\",\n   \"name\": \"Kotak Bank RD Calculator\",\n   \"description\": \"See what a Kotak Bank recurring deposit adds up to. Enter the monthly deposit, the rate Kotak Bank gives for your term and the number of years. The table below lists Kotak Bank’s published rates.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-rd-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-rd-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Kotak Bank RD Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-rd-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate my Kotak Bank RD maturity amount?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Enter the monthly deposit, the interest rate Kotak Bank gives for your term and the number of years. The calculator adds the interest every quarter and shows the maturity amount, the interest earned and the value at the end of each year.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the Kotak Bank RD interest rate?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"On 15 dec 2026, Kotak Bank published RD rates from 5.65% to 7.00% a year for the general public and 6.15% to 7.75% for senior citizens, depending on the tenure. The table on this page lists every tenure. Rates change, so confirm the current rate with Kotak Bank.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Which tenure gives the highest Kotak Bank RD rate?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The highest general rate on 15 Dec 2026 was 7.00%, for 24 months, 27 to 33 months. A longer tenure does not always pay more, so compare the table, then choose the term that matches when you need the money.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the Kotak Bank RD rate for senior citizens?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"On 15 dec 2026, Kotak Bank’s senior citizen rates were 6.15% to 7.75% a year, against 5.65% to 7.00% for the general public. The highest senior rate was 7.75%, for 24 months. Check the age and eligibility rules with Kotak Bank.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much will ₹5,000 a month become in a Kotak Bank RD?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"At 6.75% a year, the rate Kotak Bank published on 15 Dec 2026 for 5 years, ₹5,000 a month for 5 years grows to about ₹3,57,300, an interest of ₹57,300, before tax. The calculator adds interest every quarter; Kotak Bank’s own figure can differ slightly.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Should I choose a Kotak Bank RD or FD?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Choose an FD if you have a sum to put away once, and an RD if you want to save a fixed amount every month. You can try both: see the Kotak Bank FD calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is this the official Kotak Bank RD calculator?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. It is a general calculator from Indiabulls Securities and is not issued by or linked to Kotak Bank. For the exact figure on your receipt, use Kotak Bank’s own; small differences come from how a bank counts days and adds interest.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Are deposits with Kotak Bank insured?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Deposits in banks in India are insured by the DICGC up to ₹5 lakh per depositor per bank, principal and interest together. The interest rate on a recurring deposit is fixed for its term, so the maturity amount is known when you start.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is RD interest calculated?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Each monthly deposit earns interest for the months it stays in, compounded every quarter. The calculator adds up the result of every deposit.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between an RD and an FD?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"An FD takes the whole amount once; an RD takes a fixed amount every month. An RD suits someone saving from income, an FD someone with a sum ready.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is RD interest taxable?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. It is added to your income and taxed at your slab rate. The calculator’s result is before tax.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What if I miss a monthly deposit?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Most banks charge a small penalty per missed deposit. Check your bank’s terms.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I close an RD early (premature closure)?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Usually, with a lower rate and sometimes a penalty. Check before you start.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the RD maturity formula?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Each monthly deposit earns interest for the months it stays in, compounded quarterly, and the maturity amount is all the deposits plus their interest. The calculator adds each deposit compounded at the quarterly rate. ₹5,000 a month for 5 years at 7% gives ₹3,59,664.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is TDS deducted on RD interest?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Banks deduct tax at source (TDS) when the interest on your deposits with them goes above a yearly limit set by the tax rules. The limit is higher for senior citizens. Check the current limit with your bank.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What are the minimum and maximum tenures of an RD?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"They depend on the bank. Many offer terms from a few months up to ten years, and the minimum monthly deposit is usually small. The calculator covers 1 to 10 years; check your bank’s terms.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is an RD better than a SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"They carry different risks. An RD has a fixed, known rate; a SIP’s value moves with markets and has no fixed rate. Compare on the SIP Calculator.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Kotak Bank RD Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Kotak Bank RD Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Kotak Bank RD Calculator
                  {' '}
                  <span>Recurring Deposit Maturity Amount</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/kotak-bank-fd-calculator">Kotak Bank FD</a>
              <a href="/calculators/kotak-bank-rd-calculator" aria-current="page">Kotak Bank RD</a>
              <a href="/calculators/kotak-bank-ppf-calculator">Kotak Bank PPF</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Kotak Bank RD Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is an RD calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#rates">Kotak Bank rates</a>
                  <a href="#brand">Kotak Bank RD</a>
                  <a href="#formula">How it is worked out</a>
                  <a href="#returns-table">Maturity table</a>
                  <a href="#compare">RD, FD or SIP</a>
                  <a href="#points">Good to know</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">Kotak Bank RD Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="rd">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Maturity value after 5 years</span>
                        <b data-o="head">₹3,57,300</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      A recurring deposit of ₹5,000 a month for 5 years at 6.75% a year matures at about ₹3,57,300. You deposit ₹3,00,000 and earn ₹57,300 in interest.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-legend-card" data-ds-linked="">
                        <div className="ds-donut ds-donut--lg" role="img" aria-label="Total deposited ₹3,00,000, Interest earned ₹57,300">
                          <svg viewBox="0 0 36 36" aria-hidden="true">
                            <circle className="ds-donut-track" cx="18" cy="18" r="15.9155" pathLength="100" />
                            <circle className="ds-donut-slice ds-donut-slice--1" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "83.96", "--o": "0.00"}} />
                            <circle className="ds-donut-slice ds-donut-slice--2" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "16.04", "--o": "83.96"}} />
                          </svg>
                          <div className="ds-donut-label">
                            <b data-o="share">16.0%</b>
                            <span data-o="dn">interest</span>
                          </div>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="n-0">Total deposited</span>
                            <b className="ds-legend-value" data-o="v-0">₹3,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="n-1">Interest earned</span>
                            <b className="ds-legend-value" data-o="v-1">₹57,300</b>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Monthly deposit</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹5 thousand</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="500" max="100000" defaultValue="5000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Monthly deposit, slider" min="500" max="100000" step="500" defaultValue="5000" style={{"--p": "4.52%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹500</span>
                        <span>₹1,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rate">Interest rate (p.a.)</label>
                      <div className="ds-field-control">
                        <input id="c-rate" type="number" inputMode="decimal" step="any" min="1" max="15" defaultValue="6.75" data-in="rate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Interest rate (p.a.), slider" min="1" max="15" step="0.1" defaultValue="6.75" style={{"--p": "41.07%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1%</span>
                        <span>15%</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-yrs">Time period</label>
                      <div className="ds-field-control">
                        <input id="c-yrs" type="number" inputMode="decimal" step="any" min="1" max="10" defaultValue="5" data-in="yrs" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Time period, slider" min="1" max="10" step="1" defaultValue="5" style={{"--p": "44.44%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1 Yr</span>
                        <span>10 Yr</span>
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
                          <span data-o="kn-a">Deposited</span>
                          <div>
                            <b data-o="k-a">₹3L</b>
                          </div>
                        </button>
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--pro" data-series="b" aria-pressed="true">
                          <span data-o="kn-b">Interest</span>
                          <div>
                            <b data-o="k-b">₹57.3K</b>
                          </div>
                        </button>
                        <p className="ds-bar-chart-margin">
                          <span>Maturity</span>
                          <span>
                            <b data-o="k-t">₹3.57L</b>
                          </span>
                        </p>
                      </div>
                      <div className="ds-bar-chart-plot" role="group" aria-label="Deposits and interest by year, by year">
                        <div className="ds-bar-chart-grid" aria-hidden="true" data-o="grid">
                          <span style={{"--i": "0"}}>0</span>
                          <span style={{"--i": "1"}}>1L</span>
                          <span style={{"--i": "2"}}>2L</span>
                          <span style={{"--i": "3"}}>3L</span>
                          <span style={{"--i": "4"}}>4L</span>
                        </div>
                        <div className="ds-bar-chart-cols" data-o="bars">
                          <button type="button" aria-pressed="false" aria-label="Year 1: Total deposited ₹60,000, Interest earned ₹2,227" style={{"--r": "0.1500", "--p": "0.0056"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 1</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 2: Total deposited ₹1,20,000, Interest earned ₹8,762" style={{"--r": "0.3000", "--p": "0.0219"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 2</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 3: Total deposited ₹1,80,000, Interest earned ₹19,902" style={{"--r": "0.4500", "--p": "0.0498"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 3</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 4: Total deposited ₹2,40,000, Interest earned ₹35,968" style={{"--r": "0.6000", "--p": "0.0899"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 4</span>
                          </button>
                          <button type="button" aria-pressed="true" aria-label="Year 5: Total deposited ₹3,00,000, Interest earned ₹57,300" style={{"--r": "0.7500", "--p": "0.1432"}}>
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
                          <div className="ds-table ds-table--even" role="region" aria-label="Kotak Bank RD Calculator: year by year" tabIndex={0}>
                            <table>
                              <caption className="ds-sr-only">Kotak Bank RD Calculator: year by year</caption>
                              <thead>
                                <tr>
                                  <th scope="col">Year</th>
                                  <th scope="col">Deposited</th>
                                  <th scope="col" data-o="th-2">Interest</th>
                                  <th scope="col">Value</th>
                                </tr>
                              </thead>
                              <tbody data-o="rows">
                                <tr>
                                  <th scope="row">1</th>
                                  <td>
                                    <span className="ds-web-only">₹60,000</span>
                                    <span className="ds-phone-only">₹60K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,227</span>
                                    <span className="ds-phone-only">₹2.23K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹62,227</span>
                                    <span className="ds-phone-only">₹62.23K</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">2</th>
                                  <td>
                                    <span className="ds-web-only">₹1,20,000</span>
                                    <span className="ds-phone-only">₹1.2L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹8,762</span>
                                    <span className="ds-phone-only">₹8.76K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,28,762</span>
                                    <span className="ds-phone-only">₹1.29L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">3</th>
                                  <td>
                                    <span className="ds-web-only">₹1,80,000</span>
                                    <span className="ds-phone-only">₹1.8L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹19,902</span>
                                    <span className="ds-phone-only">₹19.9K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,99,902</span>
                                    <span className="ds-phone-only">₹2L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">4</th>
                                  <td>
                                    <span className="ds-web-only">₹2,40,000</span>
                                    <span className="ds-phone-only">₹2.4L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹35,968</span>
                                    <span className="ds-phone-only">₹35.97K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,75,968</span>
                                    <span className="ds-phone-only">₹2.76L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">5</th>
                                  <td>
                                    <span className="ds-web-only">₹3,00,000</span>
                                    <span className="ds-phone-only">₹3L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹57,300</span>
                                    <span className="ds-phone-only">₹57.3K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹3,57,300</span>
                                    <span className="ds-phone-only">₹3.57L</span>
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
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"rd\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":500,\"max\":100000,\"val\":5000},{\"k\":\"rate\",\"f\":\"pct\",\"min\":1,\"max\":15,\"val\":6.75},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":10,\"val\":5}],\"head\":\"Maturity value after {yrs}\",\"hf\":\"inr\",\"sentence\":\"A recurring deposit of {amt} a month for {yrs} at {rate} a year matures at about {head}. You deposit {a} and earn {b} in interest.\",\"names\":[\"Total deposited\",\"Interest earned\"],\"bars\":\"Deposits and interest by year\",\"k3\":[\"Maturity\",3],\"dn\":\"interest\",\"cols\":[\"Year\",\"Deposited\",\"Interest\",\"Value\"],\"kn\":[\"Deposited\",\"Interest\"]}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. Banks differ in their rates and in how they compound. Tax on interest is not included. This is an independent calculator from Indiabulls Securities; it is not issued by Kotak Bank. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                See what a Kotak Bank recurring deposit adds up to. Enter the monthly deposit, the rate Kotak Bank gives for your term and the number of years. The table below lists Kotak Bank’s published rates.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is the Kotak Bank RD Calculator?</h2>
              <p className="ds-prose">
                A recurring deposit (RD) is a bank deposit where you put in a fixed amount every month for a fixed term at a fixed interest rate. An RD calculator shows what it comes to at maturity.
              </p>
              <p className="ds-prose">
                Depositing ₹5,000 a month for 5 years at 7% gives
                {' '}
                <b>₹3,59,664</b>
                : ₹3,00,000 deposited and ₹59,664 in interest.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the Kotak Bank RD Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the monthly deposit</b>
                    <p>The amount you will put in each month.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the interest rate</b>
                    <p>The yearly rate for the term.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Choose the term</b>
                    <p>The number of years, up to 10.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>The total deposited, the interest, and the value at the end of each year.</p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="rates">
              <h2>Kotak Bank RD Interest Rates as on 15 Dec 2026</h2>
              <p className="ds-prose">
                These are the rates Kotak Bank published, in effect from 15 Dec 2026, for deposits below ₹3 crore, in percent a year. They are copied from
                {' '}
                <a className="ds-link" href="https://www.kotak.bank.in/en/rates/interest-rates.html" rel="noopener">Kotak Mahindra Bank’s interest rates</a>
                {' '}
                and were checked on 21 Dec 2026. Rates change without notice, so confirm the current rate with Kotak Bank before you invest. Indiabulls Securities is not Kotak Bank.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Kotak Bank RD interest rates by tenure" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Kotak Bank RD interest rates by tenure</caption>
                    <thead>
                      <tr>
                        <th scope="col">Tenure</th>
                        <th scope="col">General public</th>
                        <th scope="col">Senior citizens</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">6 months</th>
                        <td>5.65%</td>
                        <td>6.15%</td>
                      </tr>
                      <tr>
                        <th scope="row">9 months</th>
                        <td>6.15%</td>
                        <td>6.65%</td>
                      </tr>
                      <tr>
                        <th scope="row">12 months</th>
                        <td>6.60%</td>
                        <td>7.35%</td>
                      </tr>
                      <tr>
                        <th scope="row">15 months</th>
                        <td>6.75%</td>
                        <td>7.50%</td>
                      </tr>
                      <tr>
                        <th scope="row">18 months</th>
                        <td>6.75%</td>
                        <td>7.50%</td>
                      </tr>
                      <tr>
                        <th scope="row">21 months</th>
                        <td>6.75%</td>
                        <td>7.50%</td>
                      </tr>
                      <tr>
                        <th scope="row">24 months</th>
                        <td>7.00%</td>
                        <td>7.75%</td>
                      </tr>
                      <tr>
                        <th scope="row">27 to 33 months</th>
                        <td>7.00%</td>
                        <td>7.75%</td>
                      </tr>
                      <tr>
                        <th scope="row">3 years to less than 4 years</th>
                        <td>6.75%</td>
                        <td>7.25%</td>
                      </tr>
                      <tr>
                        <th scope="row">4 years to less than 5 years</th>
                        <td>6.75%</td>
                        <td>7.25%</td>
                      </tr>
                      <tr>
                        <th scope="row">5 to 10 years</th>
                        <td>6.75%</td>
                        <td>7.25%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">Kotak’s RD is open to resident individuals and HUFs.</p>
            </section>
            <section className="ds-section" id="brand">
              <h2>Kotak Bank RD: What to Check Before You Invest</h2>
              <p className="ds-prose">
                This calculator works a cumulative recurring deposit the way banks do, with interest added every quarter. It starts at 6.75%, the rate Kotak Bank published on 15 Dec 2026 for 5 years; change it to the rate for your own term.
              </p>
              <p className="ds-prose">
                To see your own result, note the rate Kotak Bank gives for your term, in its app, on its website or at a branch, and type it in. Then try a nearby term, because the rate and the maturity amount both change with it.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="What to check on a Kotak Bank recurring deposit" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">What to check on a Kotak Bank recurring deposit</caption>
                    <thead>
                      <tr>
                        <th scope="col">Check</th>
                        <th scope="col">Why it matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Interest rate for your term</th>
                        <td>
                          Rates differ by term, amount and age group. Enter the rate Kotak Bank shows for your exact term.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">How often interest is added</th>
                        <td>
                          Quarterly compounding is assumed here. A different frequency changes the maturity amount a little.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Missed deposits</th>
                        <td>
                          A missed monthly deposit usually costs a small fee, and several misses can close the account.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Minimum amount and term</th>
                        <td>
                          Check the smallest monthly deposit and the shortest and longest term Kotak Bank accepts.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Early withdrawal</th>
                        <td>
                          Closing a recurring deposit early usually earns a lower rate and may cost a penalty.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Tax at source</th>
                        <td>Interest above a yearly limit can have tax deducted before you receive it.</td>
                      </tr>
                      <tr>
                        <th scope="row">Backing</th>
                        <td>
                          Deposits in banks are insured by the DICGC up to ₹5 lakh per depositor per bank, principal and interest together.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <h3>What ₹5,000 a month could become at different rates</h3>
              <p className="ds-prose">
                The same recurring deposit at a range of yearly rates, so you can read off the one that matches the rate you were quoted:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Maturity amount of ₹5,000 a month a month for a recurring deposit at different yearly rates" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Maturity amount of ₹5,000 a month a month for a recurring deposit at different yearly rates
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Rate</th>
                        <th scope="col">1 year</th>
                        <th scope="col">3 years</th>
                        <th scope="col">5 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">6% a year</th>
                        <td>₹61,976</td>
                        <td>₹1,97,571</td>
                        <td>₹3,50,318</td>
                      </tr>
                      <tr>
                        <th scope="row">6.5% a year</th>
                        <td>₹62,143</td>
                        <td>₹1,99,122</td>
                        <td>₹3,54,954</td>
                      </tr>
                      <tr>
                        <th scope="row">7% a year</th>
                        <td>₹62,311</td>
                        <td>₹2,00,686</td>
                        <td>₹3,59,664</td>
                      </tr>
                      <tr>
                        <th scope="row">7.5% a year</th>
                        <td>₹62,478</td>
                        <td>₹2,02,265</td>
                        <td>₹3,64,449</td>
                      </tr>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>₹62,647</td>
                        <td>₹2,03,858</td>
                        <td>₹3,69,309</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">These are rates to test, not rates Kotak Bank offers.</p>
            </section>
            <section className="ds-section" id="formula">
              <h2>Kotak Bank RD Interest Formula: How the Maturity Amount Is Calculated</h2>
              <p className="ds-prose">
                Banks compound an RD every quarter. Each monthly deposit earns interest for the months it stays in, at the quarterly-compounded rate:
              </p>
              <p className="ds-card ds-calculator-formula">
                A = Σ D × (1 + r ÷ 4)
                <sup>(months remaining ÷ 3)</sup>
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>D</b>
                    {' '}
                    is the monthly deposit.
                  </li>
                  <li>
                    <b>r</b>
                    {' '}
                    is the yearly interest rate as a decimal.
                  </li>
                  <li>
                    <b>Σ</b>
                    {' '}
                    adds the result for every monthly deposit.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                The first deposit earns for all 60 months of a 5-year RD and the last for one, so the earlier deposits earn the most.
              </p>
            </section>
            <section className="ds-section" id="returns-table">
              <h2>Maturity Amount at 7% a Year</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Recurring deposit maturity amount at 7 percent a year" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Recurring deposit maturity amount at 7 percent a year</caption>
                    <thead>
                      <tr>
                        <th scope="col">Deposit</th>
                        <th scope="col">1 year</th>
                        <th scope="col">3 years</th>
                        <th scope="col">5 years</th>
                        <th scope="col">10 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,000 a month</th>
                        <td>₹12,462</td>
                        <td>₹40,137</td>
                        <td>₹71,933</td>
                        <td>₹1,73,702</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,000 a month</th>
                        <td>₹62,311</td>
                        <td>₹2,00,686</td>
                        <td>₹3,59,664</td>
                        <td>₹8,68,509</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,000 a month</th>
                        <td>₹1,24,621</td>
                        <td>₹4,01,373</td>
                        <td>₹7,19,328</td>
                        <td>₹17,37,017</td>
                      </tr>
                      <tr>
                        <th scope="row">₹25,000 a month</th>
                        <td>₹3,11,553</td>
                        <td>₹10,03,432</td>
                        <td>₹17,98,320</td>
                        <td>₹43,42,543</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">Use the rate your bank gives for the term you pick.</p>
            </section>
            <section className="ds-section" id="compare">
              <h2>RD vs FD vs SIP: What Fits You?</h2>
              <ul className="ds-features ds-features--web-3 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--calendar-month"></i>
                  </span>
                  <div>
                    <h3>Recurring deposit</h3>
                    <p>
                      Invest a fixed amount every month at a rate fixed when you start. Suits a short goal and a saving habit.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--lock"></i>
                  </span>
                  <div>
                    <h3>Fixed deposit</h3>
                    <p>
                      Invest one amount, once, at a rate fixed when you start. Suits a sum you already have.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>Mutual fund SIP</h3>
                    <p>
                      Invest a fixed amount every month. The return is market-linked and not guaranteed. Suits a long goal and a higher risk appetite.
                    </p>
                  </div>
                </li>
              </ul>
              <p className="ds-asof">
                A recurring deposit builds the habit of saving a fixed amount. For a goal many years away, compare it with the
                {' '}
                <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                {' '}
                to see what a market-linked plan could add, keeping in mind that it can also fall.
              </p>
            </section>
            <section className="ds-section" id="points">
              <h2>Good to Know About Recurring Deposits</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--calendar-month"></i>
                  </span>
                  <div>
                    <h3>It builds a habit</h3>
                    <p>
                      The deposit leaves your account every month, like a SIP, so you save before you spend.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--lock"></i>
                  </span>
                  <div>
                    <h3>Missing a deposit</h3>
                    <p>
                      Banks usually charge a small fee for a missed instalment, and several misses can close the RD.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--newspaper"></i>
                  </span>
                  <div>
                    <h3>Tax on interest</h3>
                    <p>The interest is added to your income and taxed at your rate.</p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--check-circle"></i>
                  </span>
                  <div>
                    <h3>A fixed rate</h3>
                    <p>The rate is fixed for the term, so the maturity amount is known when you start.</p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="faq">
              <h2>Kotak Bank RD Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>How do I calculate my Kotak Bank RD maturity amount?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Enter the monthly deposit, the interest rate Kotak Bank gives for your term and the number of years. The calculator adds the interest every quarter and shows the maturity amount, the interest earned and the value at the end of each year.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the Kotak Bank RD interest rate?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      On 15 dec 2026, Kotak Bank published RD rates from 5.65% to 7.00% a year for the general public and 6.15% to 7.75% for senior citizens, depending on the tenure. The table on this page lists every tenure. Rates change, so confirm the current rate with Kotak Bank.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Which tenure gives the highest Kotak Bank RD rate?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The highest general rate on 15 Dec 2026 was 7.00%, for 24 months, 27 to 33 months. A longer tenure does not always pay more, so compare the table, then choose the term that matches when you need the money.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the Kotak Bank RD rate for senior citizens?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      On 15 dec 2026, Kotak Bank’s senior citizen rates were 6.15% to 7.75% a year, against 5.65% to 7.00% for the general public. The highest senior rate was 7.75%, for 24 months. Check the age and eligibility rules with Kotak Bank.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much will ₹5,000 a month become in a Kotak Bank RD?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      At 6.75% a year, the rate Kotak Bank published on 15 Dec 2026 for 5 years, ₹5,000 a month for 5 years grows to about ₹3,57,300, an interest of ₹57,300, before tax. The calculator adds interest every quarter; Kotak Bank’s own figure can differ slightly.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Should I choose a Kotak Bank RD or FD?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Choose an FD if you have a sum to put away once, and an RD if you want to save a fixed amount every month. You can try both: see the
                      {' '}
                      <a className="ds-link" href="/calculators/kotak-bank-fd-calculator">Kotak Bank FD calculator</a>
                      .
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is this the official Kotak Bank RD calculator?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. It is a general calculator from Indiabulls Securities and is not issued by or linked to Kotak Bank. For the exact figure on your receipt, use Kotak Bank’s own; small differences come from how a bank counts days and adds interest.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Are deposits with Kotak Bank insured?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Deposits in banks in India are insured by the DICGC up to ₹5 lakh per depositor per bank, principal and interest together. The interest rate on a recurring deposit is fixed for its term, so the maturity amount is known when you start.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is RD interest calculated?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Each monthly deposit earns interest for the months it stays in, compounded every quarter. The calculator adds up the result of every deposit.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between an RD and an FD?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      An FD takes the whole amount once; an RD takes a fixed amount every month. An RD suits someone saving from income, an FD someone with a sum ready.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is RD interest taxable?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. It is added to your income and taxed at your slab rate. The calculator’s result is before tax.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What if I miss a monthly deposit?</summary>
                  <div className="ds-accordion-body">
                    <p>Most banks charge a small penalty per missed deposit. Check your bank’s terms.</p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I close an RD early (premature closure)?</summary>
                  <div className="ds-accordion-body">
                    <p>Usually, with a lower rate and sometimes a penalty. Check before you start.</p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the RD maturity formula?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Each monthly deposit earns interest for the months it stays in, compounded quarterly, and the maturity amount is all the deposits plus their interest. The calculator adds each deposit compounded at the quarterly rate. ₹5,000 a month for 5 years at 7% gives ₹3,59,664.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is TDS deducted on RD interest?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Banks deduct tax at source (TDS) when the interest on your deposits with them goes above a yearly limit set by the tax rules. The limit is higher for senior citizens. Check the current limit with your bank.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What are the minimum and maximum tenures of an RD?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      They depend on the bank. Many offer terms from a few months up to ten years, and the minimum monthly deposit is usually small. The calculator covers 1 to 10 years; check your bank’s terms.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is an RD better than a SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      They carry different risks. An RD has a fixed, known rate; a SIP’s value moves with markets and has no fixed rate. Compare on the
                      {' '}
                      <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                      .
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
                </ul>
                <a className="ds-card-foot" href="/calculators">All calculators</a>
              </div>
              <div className="ds-card ds-card--flush ds-calculator-side">
                <div className="ds-card-head">
                  <h3>Bank RD Calculators</h3>
                </div>
                <ul className="ds-calculator-list">
                  <li>
                    <a href="/calculators/sbi-rd-calculator">SBI RD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/hdfc-bank-rd-calculator">HDFC Bank RD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/icici-bank-rd-calculator">ICICI Bank RD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/axis-bank-rd-calculator">Axis Bank RD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/post-office-rd-calculator">Post Office RD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/pnb-rd-calculator">PNB RD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/bank-of-baroda-rd-calculator">Bank of Baroda RD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/canara-bank-rd-calculator">Canara Bank RD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/union-bank-rd-calculator">Union Bank of India RD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/bank-of-india-rd-calculator">Bank of India RD Calculator</a>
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
              </ul>
              <a className="ds-card-foot" href="/calculators">All calculators</a>
            </div>
            <div className="ds-card ds-card--flush ds-calculator-side">
              <div className="ds-card-head">
                <h3>Bank RD Calculators</h3>
              </div>
              <ul className="ds-calculator-list">
                <li>
                  <a href="/calculators/sbi-rd-calculator">SBI RD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/hdfc-bank-rd-calculator">HDFC Bank RD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/icici-bank-rd-calculator">ICICI Bank RD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/axis-bank-rd-calculator">Axis Bank RD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/post-office-rd-calculator">Post Office RD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/pnb-rd-calculator">PNB RD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/bank-of-baroda-rd-calculator">Bank of Baroda RD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/canara-bank-rd-calculator">Canara Bank RD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/union-bank-rd-calculator">Union Bank of India RD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/bank-of-india-rd-calculator">Bank of India RD Calculator</a>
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
                <span aria-current="page">Kotak Bank RD Calculator</span>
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
