import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/sukanya-samriddhi-yojana-calculator/index.html  (preview address /calculators/sukanya-samriddhi-yojana-calculator/)
export const metadata: Metadata = {
  title: "Sukanya Samriddhi Yojana Calculator: Maturity | Indiabulls",
  description: "Free Sukanya Samriddhi Yojana calculator: enter your yearly deposit, interest rate and your daughter’s age to see the maturity value after 21 years.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/sukanya-samriddhi-yojana-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/sukanya-samriddhi-yojana-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/sukanya-samriddhi-yojana-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Sukanya Samriddhi Yojana Calculator: Maturity | Indiabulls Securities",
    description: "Free Sukanya Samriddhi Yojana calculator: enter your yearly deposit, interest rate and your daughter’s age to see the maturity value after 21 years.",
    url: "https://www.indiabullssecurities.com/calculators/sukanya-samriddhi-yojana-calculator",
  },
  twitter: {
    card: "summary",
    title: "Sukanya Samriddhi Yojana Calculator: Maturity | Indiabulls Securities",
    description: "Free Sukanya Samriddhi Yojana calculator: enter your yearly deposit, interest rate and your daughter’s age to see the maturity value after 21 years.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/sukanya-samriddhi-yojana-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/sukanya-samriddhi-yojana-calculator\",\n   \"name\": \"Sukanya Samriddhi Yojana Calculator: Maturity | Indiabulls\",\n   \"description\": \"Free Sukanya Samriddhi Yojana calculator: enter your yearly deposit, interest rate and your daughter’s age to see the maturity value after 21 years.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/sukanya-samriddhi-yojana-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/sukanya-samriddhi-yojana-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/sukanya-samriddhi-yojana-calculator#app\",\n   \"name\": \"Sukanya Samriddhi Yojana Calculator\",\n   \"description\": \"This Sukanya Samriddhi Yojana calculator shows what yearly deposits for a girl child could grow to by the time the account matures, 21 years after it is opened.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/sukanya-samriddhi-yojana-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/sukanya-samriddhi-yojana-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Sukanya Samriddhi Yojana Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/sukanya-samriddhi-yojana-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the Sukanya Samriddhi Yojana interest rate?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The government sets it and revises it, so it can change. The calculator starts at its own assumed rate of 8.2%, which is a starting value to work with: check the current rate and change it before you rely on the result.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What will ₹1.5 lakh a year in Sukanya Samriddhi grow to?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"At the calculator’s starting rate, ₹1.5 lakh a year for 15 years puts in ₹22,50,000 and grows to about ₹71,82,119 after 21 years. At 7% it would be ₹60,52,758, and at 9% ₹80,50,936.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much will I get if I deposit ₹5,000 a month?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"₹5,000 a month is ₹60,000 a year. At the calculator’s starting rate that grows to about ₹28,72,848 after 21 years on ₹9,00,000 deposited. A monthly deposit earns slightly less than a deposit at the start of the year.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the minimum and maximum deposit in Sukanya Samriddhi?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The minimum is ₹250 a year and the maximum is ₹1.5 lakh in a financial year. You can deposit in one amount or in instalments. Check the current rules before you plan, because limits can change.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"For how many years do I have to deposit?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"For 15 years from the date the account opens. After that you make no deposits, but the balance keeps earning interest until the account matures 21 years after it opened.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Who can open a Sukanya Samriddhi account?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A parent or legal guardian can open one in the name of a girl child, usually before she turns 10. There is a limit on the number of accounts for each family, with an exception for twins or triplets. Check the current rules with your bank or post office.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"When does the Sukanya Samriddhi account mature?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Twenty-one years after it was opened. If the account opens when she is 3, it matures when she is 24. In this calculator the maturity age is her age today plus 21. The maturity value itself does not depend on her age.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I withdraw from Sukanya Samriddhi before maturity?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"In general, a part withdrawal is allowed for her education once she turns 18 or passes Class 10, up to a limit on the balance. The account can be closed early in specified cases such as her marriage after 18. Check the current rules.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What happens if I miss a yearly deposit?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The account is treated as in default. You can usually revive it by depositing the minimum for each missed year, with a small penalty, within the deposit period. Check the current rules with your bank or post office.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is Sukanya Samriddhi interest compounded yearly?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. Interest is worked out each month on the lowest balance between the 5th and the end of the month and added to the account once a year. This calculator simplifies that to a deposit at the start of the year, with interest compounded yearly.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is Sukanya Samriddhi better than PPF?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"They are different. Sukanya Samriddhi is for a girl child and matures after 21 years. PPF is for any resident and runs 15 years, with extensions. Both carry a government-set rate and a limit of ₹1.5 lakh a year. Compare them with the PPF Calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Do I need to deposit for all 21 years?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. You deposit for the first 15 years only. In years 16 to 21 the balance earns interest without further deposits. In the starting plan that is the difference between ₹44,75,989 at year 15 and ₹71,82,119 at maturity.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is the Sukanya Samriddhi maturity amount taxable?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Tax treatment of the deposit, the interest and the maturity depends on the rules in force and can change. The calculator does not include tax. Check the current rules or ask a tax adviser.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I open Sukanya Samriddhi accounts for two daughters?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"In general, one account is allowed for each girl child and usually two for a family. For twins or triplets there is an exception. Rules change, so check the current ones with your bank or post office.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Sukanya Samriddhi Yojana Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Sukanya Samriddhi Yojana Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Sukanya Samriddhi Yojana Calculator
                  {' '}
                  <span>Maturity Value After 21 Years</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/epf-calculator">EPF</a>
              <a href="/calculators/nps-calculator">NPS</a>
              <a href="/calculators/sukanya-samriddhi-yojana-calculator" aria-current="page">Sukanya Samriddhi Yojana</a>
              <a href="/calculators/ppf-calculator">PPF</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Sukanya Samriddhi Yojana Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is the SSY calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">How it is worked out</a>
                  <a href="#maturity-table">Maturity table</a>
                  <a href="#eligibility">Eligibility and rules</a>
                  <a href="#goal">Planning for education</a>
                  <a href="#features">Features</a>
                  <a href="#compare">SSY vs PPF</a>
                  <a href="#leaves-out">What it leaves out</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">Sukanya Samriddhi Yojana Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="ssy">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Maturity value after 21 years</span>
                        <b data-o="head">₹71,82,119</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      Depositing ₹1,50,000 a year for 15 years at 8.2% a year builds about ₹71,82,119 when the account matures after 21 years, at age 22. You deposit ₹22,50,000 and earn ₹49,32,119 in interest.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-legend-card" data-ds-linked="">
                        <div className="ds-donut ds-donut--lg" role="img" aria-label="Total deposited ₹22,50,000, Interest earned ₹49,32,119">
                          <svg viewBox="0 0 36 36" aria-hidden="true">
                            <circle className="ds-donut-track" cx="18" cy="18" r="15.9155" pathLength="100" />
                            <circle className="ds-donut-slice ds-donut-slice--1" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "31.33", "--o": "0.00"}} />
                            <circle className="ds-donut-slice ds-donut-slice--2" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "68.67", "--o": "31.33"}} />
                          </svg>
                          <div className="ds-donut-label">
                            <b data-o="share">68.7%</b>
                            <span data-o="dn">interest</span>
                          </div>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="n-0">Total deposited</span>
                            <b className="ds-legend-value" data-o="v-0">₹22,50,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="n-1">Interest earned</span>
                            <b className="ds-legend-value" data-o="v-1">₹49,32,119</b>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Yearly deposit</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹1.5 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="250" max="150000" defaultValue="150000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Yearly deposit, slider" min="0" max="1000" step="1" defaultValue="1000" data-log="" aria-valuetext="150000" style={{"--p": "100.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹250</span>
                        <span>₹1,50,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rate">Interest rate (p.a.)</label>
                      <div className="ds-field-control">
                        <input id="c-rate" type="number" inputMode="decimal" step="any" min="6" max="10" defaultValue="8.2" data-in="rate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Interest rate (p.a.), slider" min="6" max="10" step="0.1" defaultValue="8.2" style={{"--p": "55.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>6%</span>
                        <span>10%</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-age">Girl's age today</label>
                      <div className="ds-field-control">
                        <input id="c-age" type="number" inputMode="decimal" step="any" min="0" max="10" defaultValue="1" data-in="age" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Girl's age today, slider" min="0" max="10" step="1" defaultValue="1" style={{"--p": "10.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>0</span>
                        <span>10</span>
                      </small>
                    </div>
                  </div>
                  <div className="ds-calculator-chart">
                    <div className="ds-bar-chart">
                      <div className="ds-bar-chart-top">
                        <p className="ds-bar-chart-cap" data-o="cap">
                          <b>Year 21</b>
                          {' '}
                          · ₹, K = thousand, L = lakh, Cr = crore
                        </p>
                      </div>
                      <div className="ds-bar-chart-keys">
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--rev" data-series="a" aria-pressed="true">
                          <span data-o="kn-a">Deposited</span>
                          <div>
                            <b data-o="k-a">₹22.5L</b>
                          </div>
                        </button>
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--pro" data-series="b" aria-pressed="true">
                          <span data-o="kn-b">Interest</span>
                          <div>
                            <b data-o="k-b">₹49.32L</b>
                          </div>
                        </button>
                        <p className="ds-bar-chart-margin">
                          <span>Balance</span>
                          <span>
                            <b data-o="k-t">₹71.82L</b>
                          </span>
                        </p>
                      </div>
                      <div className="ds-bar-chart-plot" role="group" aria-label="Deposits and interest by year, by year">
                        <div className="ds-bar-chart-grid" aria-hidden="true" data-o="grid">
                          <span style={{"--i": "0"}}>0</span>
                          <span style={{"--i": "1"}}>20L</span>
                          <span style={{"--i": "2"}}>40L</span>
                          <span style={{"--i": "3"}}>60L</span>
                          <span style={{"--i": "4"}}>80L</span>
                        </div>
                        <div className="ds-bar-chart-cols" data-o="bars">
                          <button type="button" aria-pressed="false" aria-label="Year 3: Total deposited ₹4,50,000, Interest earned ₹77,917" style={{"--r": "0.0563", "--p": "0.0097"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 3</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 6: Total deposited ₹9,00,000, Interest earned ₹2,96,642" style={{"--r": "0.1125", "--p": "0.0371"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 6</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 9: Total deposited ₹13,50,000, Interest earned ₹6,93,732" style={{"--r": "0.1688", "--p": "0.0867"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 9</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 12: Total deposited ₹18,00,000, Interest earned ₹13,16,760" style={{"--r": "0.2250", "--p": "0.1646"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 12</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 15: Total deposited ₹22,50,000, Interest earned ₹22,25,989" style={{"--r": "0.2813", "--p": "0.2782"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 15</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 18: Total deposited ₹22,50,000, Interest earned ₹34,19,840" style={{"--r": "0.2813", "--p": "0.4275"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 18</span>
                          </button>
                          <button type="button" aria-pressed="true" aria-label="Year 21: Total deposited ₹22,50,000, Interest earned ₹49,32,119" style={{"--r": "0.2813", "--p": "0.6165"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 21</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    <details className="ds-accordion">
                      <summary>Year-by-year table</summary>
                      <div className="ds-accordion-body">
                        <div className="ds-card ds-card--flush">
                          <div className="ds-table ds-table--even" role="region" aria-label="Sukanya Samriddhi Yojana Calculator: year by year" tabIndex={0}>
                            <table>
                              <caption className="ds-sr-only">Sukanya Samriddhi Yojana Calculator: year by year</caption>
                              <thead>
                                <tr>
                                  <th scope="col">Year</th>
                                  <th scope="col">Deposited</th>
                                  <th scope="col" data-o="th-2">Interest</th>
                                  <th scope="col">Balance</th>
                                </tr>
                              </thead>
                              <tbody data-o="rows">
                                <tr>
                                  <th scope="row">1</th>
                                  <td>
                                    <span className="ds-web-only">₹1,50,000</span>
                                    <span className="ds-phone-only">₹1.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹12,300</span>
                                    <span className="ds-phone-only">₹12.3K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,62,300</span>
                                    <span className="ds-phone-only">₹1.62L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">2</th>
                                  <td>
                                    <span className="ds-web-only">₹3,00,000</span>
                                    <span className="ds-phone-only">₹3L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹37,909</span>
                                    <span className="ds-phone-only">₹37.91K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹3,37,909</span>
                                    <span className="ds-phone-only">₹3.38L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">3</th>
                                  <td>
                                    <span className="ds-web-only">₹4,50,000</span>
                                    <span className="ds-phone-only">₹4.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹77,917</span>
                                    <span className="ds-phone-only">₹77.92K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹5,27,917</span>
                                    <span className="ds-phone-only">₹5.28L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">4</th>
                                  <td>
                                    <span className="ds-web-only">₹6,00,000</span>
                                    <span className="ds-phone-only">₹6L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,33,506</span>
                                    <span className="ds-phone-only">₹1.34L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹7,33,506</span>
                                    <span className="ds-phone-only">₹7.34L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">5</th>
                                  <td>
                                    <span className="ds-web-only">₹7,50,000</span>
                                    <span className="ds-phone-only">₹7.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,05,954</span>
                                    <span className="ds-phone-only">₹2.06L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹9,55,954</span>
                                    <span className="ds-phone-only">₹9.56L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">6</th>
                                  <td>
                                    <span className="ds-web-only">₹9,00,000</span>
                                    <span className="ds-phone-only">₹9L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,96,642</span>
                                    <span className="ds-phone-only">₹2.97L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹11,96,642</span>
                                    <span className="ds-phone-only">₹11.97L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">7</th>
                                  <td>
                                    <span className="ds-web-only">₹10,50,000</span>
                                    <span className="ds-phone-only">₹10.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹4,07,067</span>
                                    <span className="ds-phone-only">₹4.07L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹14,57,067</span>
                                    <span className="ds-phone-only">₹14.57L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">8</th>
                                  <td>
                                    <span className="ds-web-only">₹12,00,000</span>
                                    <span className="ds-phone-only">₹12L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹5,38,846</span>
                                    <span className="ds-phone-only">₹5.39L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹17,38,846</span>
                                    <span className="ds-phone-only">₹17.39L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">9</th>
                                  <td>
                                    <span className="ds-web-only">₹13,50,000</span>
                                    <span className="ds-phone-only">₹13.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹6,93,732</span>
                                    <span className="ds-phone-only">₹6.94L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹20,43,732</span>
                                    <span className="ds-phone-only">₹20.44L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">10</th>
                                  <td>
                                    <span className="ds-web-only">₹15,00,000</span>
                                    <span className="ds-phone-only">₹15L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹8,73,618</span>
                                    <span className="ds-phone-only">₹8.74L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹23,73,618</span>
                                    <span className="ds-phone-only">₹23.74L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">11</th>
                                  <td>
                                    <span className="ds-web-only">₹16,50,000</span>
                                    <span className="ds-phone-only">₹16.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹10,80,554</span>
                                    <span className="ds-phone-only">₹10.81L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹27,30,554</span>
                                    <span className="ds-phone-only">₹27.31L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">12</th>
                                  <td>
                                    <span className="ds-web-only">₹18,00,000</span>
                                    <span className="ds-phone-only">₹18L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹13,16,760</span>
                                    <span className="ds-phone-only">₹13.17L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹31,16,760</span>
                                    <span className="ds-phone-only">₹31.17L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">13</th>
                                  <td>
                                    <span className="ds-web-only">₹19,50,000</span>
                                    <span className="ds-phone-only">₹19.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹15,84,634</span>
                                    <span className="ds-phone-only">₹15.85L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹35,34,634</span>
                                    <span className="ds-phone-only">₹35.35L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">14</th>
                                  <td>
                                    <span className="ds-web-only">₹21,00,000</span>
                                    <span className="ds-phone-only">₹21L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹18,86,774</span>
                                    <span className="ds-phone-only">₹18.87L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹39,86,774</span>
                                    <span className="ds-phone-only">₹39.87L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">15</th>
                                  <td>
                                    <span className="ds-web-only">₹22,50,000</span>
                                    <span className="ds-phone-only">₹22.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹22,25,989</span>
                                    <span className="ds-phone-only">₹22.26L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹44,75,989</span>
                                    <span className="ds-phone-only">₹44.76L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">16</th>
                                  <td>
                                    <span className="ds-web-only">₹22,50,000</span>
                                    <span className="ds-phone-only">₹22.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹25,93,020</span>
                                    <span className="ds-phone-only">₹25.93L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹48,43,020</span>
                                    <span className="ds-phone-only">₹48.43L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">17</th>
                                  <td>
                                    <span className="ds-web-only">₹22,50,000</span>
                                    <span className="ds-phone-only">₹22.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹29,90,148</span>
                                    <span className="ds-phone-only">₹29.9L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹52,40,148</span>
                                    <span className="ds-phone-only">₹52.4L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">18</th>
                                  <td>
                                    <span className="ds-web-only">₹22,50,000</span>
                                    <span className="ds-phone-only">₹22.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹34,19,840</span>
                                    <span className="ds-phone-only">₹34.2L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹56,69,840</span>
                                    <span className="ds-phone-only">₹56.7L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">19</th>
                                  <td>
                                    <span className="ds-web-only">₹22,50,000</span>
                                    <span className="ds-phone-only">₹22.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹38,84,767</span>
                                    <span className="ds-phone-only">₹38.85L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹61,34,767</span>
                                    <span className="ds-phone-only">₹61.35L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">20</th>
                                  <td>
                                    <span className="ds-web-only">₹22,50,000</span>
                                    <span className="ds-phone-only">₹22.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹43,87,818</span>
                                    <span className="ds-phone-only">₹43.88L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹66,37,818</span>
                                    <span className="ds-phone-only">₹66.38L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">21</th>
                                  <td>
                                    <span className="ds-web-only">₹22,50,000</span>
                                    <span className="ds-phone-only">₹22.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹49,32,119</span>
                                    <span className="ds-phone-only">₹49.32L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹71,82,119</span>
                                    <span className="ds-phone-only">₹71.82L</span>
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
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"ssy\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":250,\"max\":150000,\"val\":150000},{\"k\":\"rate\",\"f\":\"pct\",\"min\":6,\"max\":10,\"val\":8.2},{\"k\":\"age\",\"f\":\"age\",\"min\":0,\"max\":10,\"val\":1}],\"head\":\"Maturity value after 21 years\",\"hf\":\"inr\",\"sentence\":\"Depositing {amt} a year for 15 years at {rate} a year builds about {head} when the account matures after 21 years, at age {mat}. You deposit {a} and earn {b} in interest.\",\"names\":[\"Total deposited\",\"Interest earned\"],\"bars\":\"Deposits and interest by year\",\"k3\":[\"Balance\",3],\"dn\":\"interest\",\"cols\":[\"Year\",\"Deposited\",\"Interest\",\"Balance\"],\"kn\":[\"Deposited\",\"Interest\"]}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. The Sukanya Samriddhi interest rate is set by the government and revised, so the starting rate is this calculator’s own assumption: check the current rate. The calculator assumes a deposit at the start of each year, interest compounded yearly and no withdrawals; the real account works interest out monthly. Check the current rules. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                This Sukanya Samriddhi Yojana calculator shows what yearly deposits for a girl child could grow to by the time the account matures, 21 years after it is opened.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is a Sukanya Samriddhi Yojana Calculator?</h2>
              <p className="ds-prose">
                Sukanya Samriddhi Yojana (SSY) is a government-backed saving scheme for the girl child. A parent or guardian opens an account in her name, deposits money for 15 years, and the account matures 21 years after it opened. A calculator shows what those deposits could be worth on that day.
              </p>
              <p className="ds-prose">
                The scheme is built for a long wait, and the calculator shows why. Depositing ₹1.5 lakh a year for 15 years at the starting rate puts in
                {' '}
                <b>₹22,50,000</b>
                {' '}
                and grows to about
                {' '}
                <b>₹71,82,119</b>
                , of which
                {' '}
                <b>₹49,32,119</b>
                {' '}
                is interest. The last six years need no deposits, yet the balance still grows from
                {' '}
                <b>₹44,75,989</b>
                {' '}
                after year 15 to
                {' '}
                <b>₹71,82,119</b>
                {' '}
                at maturity.
              </p>
              <p className="ds-asof">
                The interest rate is set by the government and can change, so the result is an estimate. The calculator starts at its own assumed rate; change it to the current one.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the Sukanya Samriddhi Yojana Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the yearly deposit</b>
                    <p>From ₹250 to ₹1.5 lakh a year. If you save by the month, multiply it by 12.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Check the interest rate</b>
                    <p>
                      The calculator starts at its own assumed rate. The government sets the real one and revises it, so check the current rate and change it.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter your daughter’s age today</b>
                    <p>
                      This sets the age at which the account matures. The maturity value does not depend on it, because the account always runs for 21 years.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the maturity value</b>
                    <p>
                      You see your total deposits, the interest, the maturity value and the balance at the end of each of the 21 years.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>How the Maturity Value Is Calculated</h2>
              <p className="ds-prose">
                The calculator assumes one deposit at the start of each of the first 15 years, with interest compounded once a year. After year 15 nothing more goes in, but the balance keeps earning interest until year 21.
              </p>
              <p className="ds-card ds-calculator-formula">
                Years 1 to 15: B
                <sub>y</sub>
                {' '}
                = ( B
                <sub>y−1</sub>
                {' '}
                {"+ D ) × (1 + r)   |   Years 16 to 21: B"}
                <sub>y</sub>
                {' '}
                = B
                <sub>y−1</sub>
                {' '}
                × (1 + r)
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>B</b>
                    {' '}
                    is the balance at the end of year
                    {' '}
                    <i>y</i>
                    , starting from zero.
                  </li>
                  <li>
                    <b>D</b>
                    {' '}
                    is the yearly deposit.
                  </li>
                  <li>
                    <b>r</b>
                    {' '}
                    is the yearly interest rate as a decimal.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">Here is how the starting plan builds, with ₹1.5 lakh a year at 8.2%:</p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The balance at key points" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The balance at key points</caption>
                    <thead>
                      <tr>
                        <th scope="col">Year</th>
                        <th scope="col">Deposited so far</th>
                        <th scope="col">Interest so far</th>
                        <th scope="col">Balance</th>
                        <th scope="col">Phase</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Year 1</th>
                        <td>₹1,50,000</td>
                        <td>₹12,300</td>
                        <td>₹1,62,300</td>
                        <td>You deposit every year</td>
                      </tr>
                      <tr>
                        <th scope="row">Year 5</th>
                        <td>₹7,50,000</td>
                        <td>₹2,05,954</td>
                        <td>₹9,55,954</td>
                        <td>You deposit every year</td>
                      </tr>
                      <tr>
                        <th scope="row">Year 10</th>
                        <td>₹15,00,000</td>
                        <td>₹8,73,618</td>
                        <td>₹23,73,618</td>
                        <td>You deposit every year</td>
                      </tr>
                      <tr>
                        <th scope="row">Year 15</th>
                        <td>₹22,50,000</td>
                        <td>₹22,25,989</td>
                        <td>₹44,75,989</td>
                        <td>You deposit every year</td>
                      </tr>
                      <tr>
                        <th scope="row">Year 18</th>
                        <td>₹22,50,000</td>
                        <td>₹34,19,840</td>
                        <td>₹56,69,840</td>
                        <td>No deposits; interest only</td>
                      </tr>
                      <tr>
                        <th scope="row">Year 21</th>
                        <td>₹22,50,000</td>
                        <td>₹49,32,119</td>
                        <td>₹71,82,119</td>
                        <td>No deposits; interest only</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                In practice, interest is worked out each month on the lowest balance between the 5th and the end of the month and credited at year end. A deposit made by the 5th of April earns for the whole year, which is what this calculator assumes. A monthly saver earns a little less than shown.
              </p>
            </section>
            <section className="ds-section" id="maturity-table">
              <h2>Sukanya Samriddhi Maturity for Different Deposits and Rates</h2>
              <p className="ds-prose">
                The maturity value after 21 years for each yearly deposit at some interest rates:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Sukanya Samriddhi maturity value by yearly deposit and interest rate" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Sukanya Samriddhi maturity value by yearly deposit and interest rate</caption>
                    <thead>
                      <tr>
                        <th scope="col">Yearly deposit</th>
                        <th scope="col">6%</th>
                        <th scope="col">7%</th>
                        <th scope="col">8%</th>
                        <th scope="col">9%</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹12,000</th>
                        <td>₹4,19,981</td>
                        <td>₹4,84,221</td>
                        <td>₹5,58,407</td>
                        <td>₹6,44,075</td>
                      </tr>
                      <tr>
                        <th scope="row">₹24,000</th>
                        <td>₹8,39,963</td>
                        <td>₹9,68,441</td>
                        <td>₹11,16,815</td>
                        <td>₹12,88,150</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50,000</th>
                        <td>₹17,49,923</td>
                        <td>₹20,17,586</td>
                        <td>₹23,26,698</td>
                        <td>₹26,83,645</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>₹34,99,845</td>
                        <td>₹40,35,172</td>
                        <td>₹46,53,395</td>
                        <td>₹53,67,290</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,50,000</th>
                        <td>₹52,49,768</td>
                        <td>₹60,52,758</td>
                        <td>₹69,80,093</td>
                        <td>₹80,50,936</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                The rate is set by the government and revised. These rates are what-ifs to compare, not a forecast.
              </p>
              <h3>If you save by the month</h3>
              <p className="ds-prose">
                Treat a monthly saving as a yearly deposit of twelve times the amount. At the calculator’s starting rate:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Monthly saving turned into a yearly deposit" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Monthly saving turned into a yearly deposit</caption>
                    <thead>
                      <tr>
                        <th scope="col">Monthly saving</th>
                        <th scope="col">Yearly deposit</th>
                        <th scope="col">You deposit in 15 years</th>
                        <th scope="col">Interest earned</th>
                        <th scope="col">Maturity value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,000</th>
                        <td>₹12,000</td>
                        <td>₹1,80,000</td>
                        <td>₹3,94,570</td>
                        <td>₹5,74,570</td>
                      </tr>
                      <tr>
                        <th scope="row">₹2,000</th>
                        <td>₹24,000</td>
                        <td>₹3,60,000</td>
                        <td>₹7,89,139</td>
                        <td>₹11,49,139</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,000</th>
                        <td>₹60,000</td>
                        <td>₹9,00,000</td>
                        <td>₹19,72,848</td>
                        <td>₹28,72,848</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,000</th>
                        <td>₹1,20,000</td>
                        <td>₹18,00,000</td>
                        <td>₹39,45,695</td>
                        <td>₹57,45,695</td>
                      </tr>
                      <tr>
                        <th scope="row">₹12,500</th>
                        <td>₹1,50,000</td>
                        <td>₹22,50,000</td>
                        <td>₹49,32,119</td>
                        <td>₹71,82,119</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                A monthly saver earns a little less than the table shows, because the real account works interest out monthly. Treat the table as a guide to the size of the result.
              </p>
            </section>
            <section className="ds-section" id="eligibility">
              <h2>Sukanya Samriddhi Yojana: Eligibility and Rules in Plain Terms</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="Sukanya Samriddhi Yojana at a glance" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Sukanya Samriddhi Yojana at a glance</caption>
                    <thead>
                      <tr>
                        <th scope="col"></th>
                        <th scope="col">Rule</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Who the account is for</th>
                        <td>A girl child. A parent or legal guardian opens it in her name</td>
                      </tr>
                      <tr>
                        <th scope="row">When it can be opened</th>
                        <td>Before she turns 10</td>
                      </tr>
                      <tr>
                        <th scope="row">How many accounts</th>
                        <td>
                          One account for each girl, and usually two for a family. There is an exception for twins or triplets. Check the current rules
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Yearly deposit</th>
                        <td>At least ₹250 and at most ₹1.5 lakh in a financial year</td>
                      </tr>
                      <tr>
                        <th scope="row">Deposit period</th>
                        <td>15 years from opening</td>
                      </tr>
                      <tr>
                        <th scope="row">Maturity</th>
                        <td>21 years from opening</td>
                      </tr>
                      <tr>
                        <th scope="row">Interest</th>
                        <td>Set by the government, revised, and compounded yearly</td>
                      </tr>
                      <tr>
                        <th scope="row">Part withdrawal</th>
                        <td>For her education, after she turns 18 or passes Class 10, within a limit</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The table is a summary. The age limit for opening the account, the number of accounts, the withdrawal limits and the tax treatment are set by the government and can change. Check the current rules with your bank or post office before you open one.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The account matures 21 years after opening, so her age at opening sets her age at maturity" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      The account matures 21 years after opening, so her age at opening sets her age at maturity
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Girl’s age when the account opens</th>
                        <th scope="col">Her age at maturity</th>
                        <th scope="col">Her age when deposits stop</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">0</th>
                        <td>21</td>
                        <td>15</td>
                      </tr>
                      <tr>
                        <th scope="row">3</th>
                        <td>24</td>
                        <td>18</td>
                      </tr>
                      <tr>
                        <th scope="row">5</th>
                        <td>26</td>
                        <td>20</td>
                      </tr>
                      <tr>
                        <th scope="row">8</th>
                        <td>29</td>
                        <td>23</td>
                      </tr>
                      <tr>
                        <th scope="row">10</th>
                        <td>31</td>
                        <td>25</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
            <section className="ds-section" id="goal">
              <h2>Planning for Her Education and Other Goals</h2>
              <p className="ds-prose">
                Most families open an account for higher education or a wedding. The money arrives 21 years after you start, so judge it against what that goal will cost then. An education that costs ₹25 lakh today would cost about
                {' '}
                <b>₹84,98,909</b>
                {' '}
                in 21 years if prices rise 6% a year: that is an assumption, not a forecast.
              </p>
              <p className="ds-prose">
                Use the
                {' '}
                <a className="ds-link" href="/calculators/goal-planning-calculator">Goal Planning Calculator</a>
                {' '}
                to size a goal in future prices and the SIP or lumpsum that reaches it, and compare the result with the maturity value above. If the gap is large, you can add a market-linked SIP, which can earn more or less than a fixed rate. Try the
                {' '}
                <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                .
              </p>
              <p className="ds-prose">
                Partial withdrawal for her education is allowed once she turns 18 or passes Class 10, within the scheme’s limit, so you do not have to wait for maturity. Check the current limit.
              </p>
            </section>
            <section className="ds-section" id="features">
              <h2>Sukanya Samriddhi Yojana at a Glance: Why Parents Use It</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--shield"></i>
                  </span>
                  <div>
                    <h3>Government-backed</h3>
                    <p>
                      The scheme is run by the Government of India, and the interest is not linked to the market.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--lock"></i>
                  </span>
                  <div>
                    <h3>A long, steady plan</h3>
                    <p>
                      You save for 15 years and the money keeps earning until year 21, so it works best when you leave it alone.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--calendar-month"></i>
                  </span>
                  <div>
                    <h3>Small and flexible deposits</h3>
                    <p>
                      You can start with ₹250 a year and deposit any amount up to ₹1.5 lakh, in one go or in instalments.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--newspaper"></i>
                  </span>
                  <div>
                    <h3>Tax</h3>
                    <p>
                      The scheme has carried tax benefits on the deposit, the interest and the maturity. The tax rules change, so check the current rules.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="compare">
              <h2>Sukanya Samriddhi Yojana vs PPF</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="Sukanya Samriddhi Yojana and PPF compared" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Sukanya Samriddhi Yojana and PPF compared</caption>
                    <thead>
                      <tr>
                        <th scope="col"></th>
                        <th scope="col">Sukanya Samriddhi Yojana</th>
                        <th scope="col">PPF</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Who can open it</th>
                        <td>A parent or guardian, for a girl child</td>
                        <td>Any resident individual, in their own name</td>
                      </tr>
                      <tr>
                        <th scope="row">Yearly deposit</th>
                        <td>₹250 to ₹1.5 lakh</td>
                        <td>₹500 to ₹1.5 lakh</td>
                      </tr>
                      <tr>
                        <th scope="row">You deposit for</th>
                        <td>15 years</td>
                        <td>15 years, and it can be extended in blocks of five</td>
                      </tr>
                      <tr>
                        <th scope="row">Maturity</th>
                        <td>21 years from opening</td>
                        <td>15 years, then optional extensions</td>
                      </tr>
                      <tr>
                        <th scope="row">Interest</th>
                        <td>Set by the government and revised</td>
                        <td>Set by the government and revised</td>
                      </tr>
                      <tr>
                        <th scope="row">Best for</th>
                        <td>A long goal for a daughter</td>
                        <td>General long-term saving</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Both are government schemes with a yearly limit of ₹1.5 lakh, and each has its own limit. Work out the PPF side with the
                {' '}
                <a className="ds-link" href="/calculators/ppf-calculator">PPF Calculator</a>
                .
              </p>
              <p className="ds-asof">
                Limits, rates and tax treatment are set by the government and can change. Check the current rules.
              </p>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the Sukanya Samriddhi Calculator Leaves Out</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <div>
                    <h3>A changing rate</h3>
                    <p>
                      The estimate uses one rate for 21 years. The government revises the rate, so the real result can be higher or lower.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Monthly deposits</h3>
                    <p>
                      The calculator deposits once a year, at the start. A monthly saver earns slightly less, because interest is worked out monthly.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Withdrawals</h3>
                    <p>
                      A part withdrawal for education lowers the balance and the interest that follows. The estimate assumes none.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Missed deposits</h3>
                    <p>
                      A year with no deposit leaves the account in default until it is revived. The calculator assumes every deposit is made.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Tax and inflation</h3>
                    <p>
                      Neither is included. Check the current tax rules, and compare the result with the cost of the goal in future prices.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="faq">
              <h2>Sukanya Samriddhi Yojana Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is the Sukanya Samriddhi Yojana interest rate?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The government sets it and revises it, so it can change. The calculator starts at its own assumed rate of 8.2%, which is a starting value to work with: check the current rate and change it before you rely on the result.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What will ₹1.5 lakh a year in Sukanya Samriddhi grow to?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      At the calculator’s starting rate, ₹1.5 lakh a year for 15 years puts in ₹22,50,000 and grows to about ₹71,82,119 after 21 years. At 7% it would be ₹60,52,758, and at 9% ₹80,50,936.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much will I get if I deposit ₹5,000 a month?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      ₹5,000 a month is ₹60,000 a year. At the calculator’s starting rate that grows to about ₹28,72,848 after 21 years on ₹9,00,000 deposited. A monthly deposit earns slightly less than a deposit at the start of the year.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the minimum and maximum deposit in Sukanya Samriddhi?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The minimum is ₹250 a year and the maximum is ₹1.5 lakh in a financial year. You can deposit in one amount or in instalments. Check the current rules before you plan, because limits can change.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>For how many years do I have to deposit?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      For 15 years from the date the account opens. After that you make no deposits, but the balance keeps earning interest until the account matures 21 years after it opened.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Who can open a Sukanya Samriddhi account?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A parent or legal guardian can open one in the name of a girl child, usually before she turns 10. There is a limit on the number of accounts for each family, with an exception for twins or triplets. Check the current rules with your bank or post office.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>When does the Sukanya Samriddhi account mature?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Twenty-one years after it was opened. If the account opens when she is 3, it matures when she is 24. In this calculator the maturity age is her age today plus 21. The maturity value itself does not depend on her age.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I withdraw from Sukanya Samriddhi before maturity?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      In general, a part withdrawal is allowed for her education once she turns 18 or passes Class 10, up to a limit on the balance. The account can be closed early in specified cases such as her marriage after 18. Check the current rules.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What happens if I miss a yearly deposit?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The account is treated as in default. You can usually revive it by depositing the minimum for each missed year, with a small penalty, within the deposit period. Check the current rules with your bank or post office.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is Sukanya Samriddhi interest compounded yearly?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. Interest is worked out each month on the lowest balance between the 5th and the end of the month and added to the account once a year. This calculator simplifies that to a deposit at the start of the year, with interest compounded yearly.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is Sukanya Samriddhi better than PPF?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      They are different. Sukanya Samriddhi is for a girl child and matures after 21 years. PPF is for any resident and runs 15 years, with extensions. Both carry a government-set rate and a limit of ₹1.5 lakh a year. Compare them with the
                      {' '}
                      <a className="ds-link" href="/calculators/ppf-calculator">PPF Calculator</a>
                      .
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Do I need to deposit for all 21 years?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. You deposit for the first 15 years only. In years 16 to 21 the balance earns interest without further deposits. In the starting plan that is the difference between ₹44,75,989 at year 15 and ₹71,82,119 at maturity.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is the Sukanya Samriddhi maturity amount taxable?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Tax treatment of the deposit, the interest and the maturity depends on the rules in force and can change. The calculator does not include tax. Check the current rules or ask a tax adviser.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I open Sukanya Samriddhi accounts for two daughters?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      In general, one account is allowed for each girl child and usually two for a family. For twins or triplets there is an exception. Rules change, so check the current ones with your bank or post office.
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
                    <a href="/calculators/gratuity-calculator">Gratuity Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/flat-vs-reducing-rate-calculator">Flat vs Reducing Rate Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/emi-calculator">EMI Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/home-loan-emi-calculator">Home Loan EMI Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/hra-calculator">HRA Calculator</a>
                  </li>
                </ul>
                <a className="ds-card-foot" href="/calculators">All calculators</a>
              </div>
              <div className="ds-card ds-card--flush ds-calculator-side">
                <div className="ds-card-head">
                  <h3>Savings and Pension Calculators</h3>
                </div>
                <ul className="ds-calculator-list">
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
                    <a href="/calculators/simple-interest-calculator">Simple Interest Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/compound-interest-calculator">Compound Interest Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/epf-calculator">EPF Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/nps-calculator">NPS Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/nsc-calculator">NSC Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/scss-calculator">SCSS Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/post-office-mis-calculator">Post Office MIS Calculator</a>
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
                  <a href="/calculators/gratuity-calculator">Gratuity Calculator</a>
                </li>
                <li>
                  <a href="/calculators/flat-vs-reducing-rate-calculator">Flat vs Reducing Rate Calculator</a>
                </li>
                <li>
                  <a href="/calculators/emi-calculator">EMI Calculator</a>
                </li>
                <li>
                  <a href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                </li>
                <li>
                  <a href="/calculators/home-loan-emi-calculator">Home Loan EMI Calculator</a>
                </li>
                <li>
                  <a href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                </li>
                <li>
                  <a href="/calculators/hra-calculator">HRA Calculator</a>
                </li>
              </ul>
              <a className="ds-card-foot" href="/calculators">All calculators</a>
            </div>
            <div className="ds-card ds-card--flush ds-calculator-side">
              <div className="ds-card-head">
                <h3>Savings and Pension Calculators</h3>
              </div>
              <ul className="ds-calculator-list">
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
                  <a href="/calculators/simple-interest-calculator">Simple Interest Calculator</a>
                </li>
                <li>
                  <a href="/calculators/compound-interest-calculator">Compound Interest Calculator</a>
                </li>
                <li>
                  <a href="/calculators/epf-calculator">EPF Calculator</a>
                </li>
                <li>
                  <a href="/calculators/nps-calculator">NPS Calculator</a>
                </li>
                <li>
                  <a href="/calculators/nsc-calculator">NSC Calculator</a>
                </li>
                <li>
                  <a href="/calculators/scss-calculator">SCSS Calculator</a>
                </li>
                <li>
                  <a href="/calculators/post-office-mis-calculator">Post Office MIS Calculator</a>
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
                <span aria-current="page">Sukanya Samriddhi Yojana Calculator</span>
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
