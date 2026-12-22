import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/car-loan-emi-calculator/index.html  (preview address /calculators/car-loan-emi-calculator/)
export const metadata: Metadata = {
  title: "Car Loan EMI Calculator: Monthly EMI and Interest | Indiabulls",
  description: "Free car loan EMI calculator: enter the loan amount, rate and tenure of 1 to 8 years to see your monthly EMI, total interest and the full cost of the car.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/car-loan-emi-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/car-loan-emi-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/car-loan-emi-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Car Loan EMI Calculator: Monthly EMI and Interest | Indiabulls Securities",
    description: "Free car loan EMI calculator: enter the loan amount, rate and tenure of 1 to 8 years to see your monthly EMI, total interest and the full cost of the car.",
    url: "https://www.indiabullssecurities.com/calculators/car-loan-emi-calculator",
  },
  twitter: {
    card: "summary",
    title: "Car Loan EMI Calculator: Monthly EMI and Interest | Indiabulls Securities",
    description: "Free car loan EMI calculator: enter the loan amount, rate and tenure of 1 to 8 years to see your monthly EMI, total interest and the full cost of the car.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/car-loan-emi-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/car-loan-emi-calculator\",\n   \"name\": \"Car Loan EMI Calculator: Monthly EMI and Interest | Indiabulls\",\n   \"description\": \"Free car loan EMI calculator: enter the loan amount, rate and tenure of 1 to 8 years to see your monthly EMI, total interest and the full cost of the car.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/car-loan-emi-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/car-loan-emi-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/car-loan-emi-calculator#app\",\n   \"name\": \"Car Loan EMI Calculator\",\n   \"description\": \"Use this car loan EMI calculator to see the monthly instalment and the interest on a car loan, and to find the down payment and tenure that keep the full cost of the car in check.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/car-loan-emi-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/car-loan-emi-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Car Loan EMI Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/car-loan-emi-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is a car loan EMI calculated?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"EMI = P × i × (1 + i)^n ÷ [(1 + i)^n − 1], where P is the loan, i is the monthly rate (yearly rate ÷ 12 ÷ 100) and n is the number of months. Enter the amount, rate and tenure above to see it worked out.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the EMI on a ₹10 lakh car loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"At an assumed 9.5% a year for 5 years, the EMI is ₹21,002 and the total interest is ₹2,60,112. For 3 years the EMI is ₹32,033 and for 7 years it is ₹16,344. Use your own rate.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the EMI on a ₹5 lakh car loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"At an assumed 9.5% for 5 years, the EMI on ₹5 lakh is ₹10,501 with ₹1,30,056 in interest. The EMI scales with the loan, so it is half the EMI on ₹10 lakh at the same rate and tenure.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is a car loan given on the ex-showroom or the on-road price?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It depends on the lender, the car and your profile. The on-road price adds registration, road tax and insurance to the showroom price. Ask the lender what share of the price it will finance, and plan your down payment around that.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much down payment should I make on a car?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"There is no single right figure, but a larger one lowers the loan and the interest. On a ₹12 lakh car at 9.5% for 5 years, paying 30% instead of 10% cuts the interest by ₹62,427. Keep some savings back for insurance and running costs.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the best tenure for a car loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The shortest one whose EMI fits your budget. On ₹8 lakh at 9.5%, 3 years costs ₹1,22,549 in interest and 7 years costs ₹2,98,316. A long tenure also means you owe money on a car that is losing value.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is the EMI different on a 7-year car loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. On ₹15 lakh at an assumed 9.5%, a 7-year loan has an EMI of ₹24,516 and costs ₹5,59,342 in interest. Longer tenures lower the EMI and raise the total cost. Check which tenures your lender offers.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is a used car loan different from a new car loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Lenders often treat used cars differently, for example in the rate, the tenure and how much they finance, because the car is older. Terms vary, so ask for the offer in writing and test the rate and tenure in the calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is hypothecation on a car loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The lender has a claim on the car until the loan is repaid, and this is noted on the registration certificate. You own and use the car, but cannot sell it freely. After the last EMI you ask the lender for a no-objection certificate and have the entry removed.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is the interest rate on a car loan fixed or floating?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Many car loans are offered at a fixed rate, so the EMI does not change. But terms differ by lender and loan, so confirm it in your offer. If a rate can change, try the calculator at a higher rate to see how much room you have.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What charges come with a car loan besides the EMI?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Look for a processing fee, documentation and stamp charges, any charge for closing the loan early, late payment charges and the cost of insurance. The calculator does not include them, so add them to the cost of the car.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I prepay or close my car loan early?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Usually yes, but terms differ. Some lenders charge a fee on part-payment or foreclosure and some allow it only after a number of EMIs. Check your loan agreement and the current rules. Paying early cuts the interest you pay.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Car Loan EMI Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Car Loan EMI Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Car Loan EMI Calculator
                  {' '}
                  <span>Monthly EMI and Total Cost</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/emi-calculator">EMI</a>
              <a href="/calculators/home-loan-emi-calculator">Home Loan EMI</a>
              <a href="/calculators/car-loan-emi-calculator" aria-current="page">Car Loan EMI</a>
              <a href="/calculators/personal-loan-emi-calculator">Personal Loan EMI</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Car Loan EMI Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is a car loan EMI calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#price-split">Down payment</a>
                  <a href="#returns-table">EMI table</a>
                  <a href="#tenure">3 to 7 years</a>
                  <a href="#running">Beyond the EMI</a>
                  <a href="#points">Ways to lower the cost</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">Car Loan EMI Calculator</h2>
              <div className="ds-card ds-calculator is-cost" data-ds-calculator="emi">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Monthly EMI</span>
                        <b data-o="head">₹21,002</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      An EMI of ₹21,002 a month repays a car loan of ₹10,00,000 over 5 years at 9.5% a year. You pay ₹2,60,112 in interest, ₹12,60,112 in all.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-legend-card" data-ds-linked="">
                        <div className="ds-donut ds-donut--lg" role="img" aria-label="Principal amount ₹10,00,000, Total interest ₹2,60,112">
                          <svg viewBox="0 0 36 36" aria-hidden="true">
                            <circle className="ds-donut-track" cx="18" cy="18" r="15.9155" pathLength="100" />
                            <circle className="ds-donut-slice ds-donut-slice--1" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "79.36", "--o": "0.00"}} />
                            <circle className="ds-donut-slice ds-donut-slice--2" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "20.64", "--o": "79.36"}} />
                          </svg>
                          <div className="ds-donut-label">
                            <b data-o="share">20.6%</b>
                            <span data-o="dn">interest</span>
                          </div>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="n-0">Principal amount</span>
                            <b className="ds-legend-value" data-o="v-0">₹10,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="n-1">Total interest</span>
                            <b className="ds-legend-value" data-o="v-1">₹2,60,112</b>
                          </li>
                        </ul>
                      </div>
                      <p className="ds-calculator-sum">
                        <span>Total payment</span>
                        <b data-o="sum">₹12,60,112</b>
                      </p>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Loan amount</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹10 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="100000" max="10000000" defaultValue="1000000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Loan amount, slider" min="100000" max="10000000" step="50000" defaultValue="1000000" style={{"--p": "9.09%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,00,000</span>
                        <span>₹1,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rate">Interest rate (p.a.)</label>
                      <div className="ds-field-control">
                        <input id="c-rate" type="number" inputMode="decimal" step="any" min="6" max="20" defaultValue="9.5" data-in="rate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Interest rate (p.a.), slider" min="6" max="20" step="0.1" defaultValue="9.5" style={{"--p": "25.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>6%</span>
                        <span>20%</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-yrs">Loan tenure</label>
                      <div className="ds-field-control">
                        <input id="c-yrs" type="number" inputMode="decimal" step="any" min="1" max="8" defaultValue="5" data-in="yrs" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Loan tenure, slider" min="1" max="8" step="1" defaultValue="5" style={{"--p": "57.14%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1 Yr</span>
                        <span>8 Yr</span>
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
                          <span data-o="kn-a">Principal</span>
                          <div>
                            <b data-o="k-a">₹2.4L</b>
                          </div>
                        </button>
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--pro" data-series="b" aria-pressed="true">
                          <span data-o="kn-b">Interest</span>
                          <div>
                            <b data-o="k-b">₹12.5K</b>
                          </div>
                        </button>
                        <p className="ds-bar-chart-margin">
                          <span>Balance</span>
                          <span>
                            <b data-o="k-t">₹0</b>
                          </span>
                        </p>
                      </div>
                      <div className="ds-bar-chart-plot" role="group" aria-label="Principal and interest paid by year, by year">
                        <div className="ds-bar-chart-grid" aria-hidden="true" data-o="grid">
                          <span style={{"--i": "0"}}>0</span>
                          <span style={{"--i": "1"}}>1L</span>
                          <span style={{"--i": "2"}}>2L</span>
                          <span style={{"--i": "3"}}>3L</span>
                          <span style={{"--i": "4"}}>4L</span>
                        </div>
                        <div className="ds-bar-chart-cols" data-o="bars">
                          <button type="button" aria-pressed="false" aria-label="Year 1: Principal amount ₹1,64,043, Total interest ₹87,979" style={{"--r": "0.4101", "--p": "0.2199"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 1</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 2: Principal amount ₹1,80,324, Total interest ₹71,698" style={{"--r": "0.4508", "--p": "0.1792"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 2</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 3: Principal amount ₹1,98,221, Total interest ₹53,802" style={{"--r": "0.4956", "--p": "0.1345"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 3</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 4: Principal amount ₹2,17,894, Total interest ₹34,129" style={{"--r": "0.5447", "--p": "0.0853"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 4</span>
                          </button>
                          <button type="button" aria-pressed="true" aria-label="Year 5: Principal amount ₹2,39,519, Total interest ₹12,503" style={{"--r": "0.5988", "--p": "0.0313"}}>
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
                          <div className="ds-table ds-table--even" role="region" aria-label="Car Loan EMI Calculator: year by year" tabIndex={0}>
                            <table>
                              <caption className="ds-sr-only">Car Loan EMI Calculator: year by year</caption>
                              <thead>
                                <tr>
                                  <th scope="col">Year</th>
                                  <th scope="col">Principal paid</th>
                                  <th scope="col" data-o="th-2">Interest paid</th>
                                  <th scope="col">Balance</th>
                                </tr>
                              </thead>
                              <tbody data-o="rows">
                                <tr>
                                  <th scope="row">1</th>
                                  <td>
                                    <span className="ds-web-only">₹1,64,043</span>
                                    <span className="ds-phone-only">₹1.64L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹87,979</span>
                                    <span className="ds-phone-only">₹87.98K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹8,35,957</span>
                                    <span className="ds-phone-only">₹8.36L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">2</th>
                                  <td>
                                    <span className="ds-web-only">₹1,80,324</span>
                                    <span className="ds-phone-only">₹1.8L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹71,698</span>
                                    <span className="ds-phone-only">₹71.7K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹6,55,633</span>
                                    <span className="ds-phone-only">₹6.56L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">3</th>
                                  <td>
                                    <span className="ds-web-only">₹1,98,221</span>
                                    <span className="ds-phone-only">₹1.98L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹53,802</span>
                                    <span className="ds-phone-only">₹53.8K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹4,57,412</span>
                                    <span className="ds-phone-only">₹4.57L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">4</th>
                                  <td>
                                    <span className="ds-web-only">₹2,17,894</span>
                                    <span className="ds-phone-only">₹2.18L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹34,129</span>
                                    <span className="ds-phone-only">₹34.13K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,39,519</span>
                                    <span className="ds-phone-only">₹2.4L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">5</th>
                                  <td>
                                    <span className="ds-web-only">₹2,39,519</span>
                                    <span className="ds-phone-only">₹2.4L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹12,503</span>
                                    <span className="ds-phone-only">₹12.5K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹0</span>
                                    <span className="ds-phone-only">₹0</span>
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
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"emi\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":100000,\"max\":10000000,\"val\":1000000},{\"k\":\"rate\",\"f\":\"pct\",\"min\":6,\"max\":20,\"val\":9.5},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":8,\"val\":5}],\"head\":\"Monthly EMI\",\"hf\":\"inr\",\"sentence\":\"An EMI of {head} a month repays a car loan of {amt} over {yrs} at {rate} a year. You pay {b} in interest, {sum} in all.\",\"names\":[\"Principal amount\",\"Total interest\"],\"bars\":\"Principal and interest paid by year\",\"k3\":[\"Balance\",3],\"dn\":\"interest\",\"cols\":[\"Year\",\"Principal paid\",\"Interest paid\",\"Balance\"],\"kn\":[\"Principal\",\"Interest\"]}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. The EMI covers principal and interest on a reducing balance. Processing and documentation fees, insurance, charges for closing the loan early and the running costs of the car are not included. The rate is your assumption. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this car loan EMI calculator to see the monthly instalment and the interest on a car loan, and to find the down payment and tenure that keep the full cost of the car in check.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is a Car Loan EMI Calculator?</h2>
              <p className="ds-prose">
                A car loan EMI calculator works out the fixed amount you pay each month to repay a loan taken to buy a car. You enter the loan amount, the yearly interest rate and the tenure, and it shows the EMI, the interest you will pay and the total you repay.
              </p>
              <p className="ds-prose">
                Car loans are shorter than home loans, so the tenure you pick matters in a different way: a longer loan lowers the EMI but you pay interest on a car that loses value as the years pass. A ₹10 lakh loan at 9.5% over 5 years has an EMI of
                {' '}
                <b>₹21,002</b>
                {' '}
                and costs
                {' '}
                <b>₹2,60,112</b>
                {' '}
                in interest.
              </p>
              <p className="ds-asof">
                The 9.5% is an assumption so that you have a figure to start from. Use the rate in your own offer.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the Car Loan EMI Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Work out the loan amount</b>
                    <p>
                      Take the price of the car you want and subtract the down payment you will make. The result is what you will borrow.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the interest rate</b>
                    <p>The yearly rate in your offer, or a few rates to compare.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Choose the tenure</b>
                    <p>
                      Pick from 1 to 8 years. Most buyers compare 3, 5 and 7 years; the table below shows what each costs.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      See the monthly EMI, the total interest, the total payment and the year-by-year split between principal and interest.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>Car Loan EMI Formula: How the EMI Is Calculated</h2>
              <p className="ds-prose">
                A car loan works on a reducing balance: interest each month is charged on what you still owe, so it falls as you repay.
              </p>
              <p className="ds-card ds-calculator-formula">
                EMI = P × i × (1 + i)
                <sup>n</sup>
                {' '}
                ÷ [ (1 + i)
                <sup>n</sup>
                {' '}
                − 1 ]
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>P</b>
                    {' '}
                    is the loan amount.
                  </li>
                  <li>
                    <b>i</b>
                    {' '}
                    is the monthly interest rate: the yearly rate ÷ 12 ÷ 100.
                  </li>
                  <li>
                    <b>n</b>
                    {' '}
                    is the number of monthly instalments: the years × 12.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                For
                {' '}
                <b>₹10,00,000 at 9.5% for 5 years</b>
                : i = 9.5 ÷ 12 ÷ 100 =
                {' '}
                <b>0.7917%</b>
                {' '}
                and n = 60. The EMI is
                {' '}
                <b>₹21,002</b>
                , so you repay ₹12,60,112 in all, of which ₹2,60,112 is interest. In the first year ₹87,979 of your ₹2,52,022 in payments is interest.
              </p>
              <p className="ds-asof">
                Some sellers quote a flat rate, where interest is charged on the full amount for the whole loan. It looks lower than a reducing rate but costs more. Ask which one you are being quoted; the personal loan page shows the difference.
              </p>
            </section>
            <section className="ds-section" id="price-split">
              <h2>Down Payment or Loan: What a Car Really Costs</h2>
              <p className="ds-prose">
                Say the on-road price of the car is ₹12,00,000 and you borrow the rest at 9.5% for 5 years. The more you pay up front, the smaller the loan, the EMI and the interest:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Loan, EMI, interest and total cost for a 12 lakh rupee car at different down payments" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Loan, EMI, interest and total cost for a 12 lakh rupee car at different down payments
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Down payment</th>
                        <th scope="col">Loan amount</th>
                        <th scope="col">Monthly EMI</th>
                        <th scope="col">Total interest</th>
                        <th scope="col">Total cost of the car</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">10% (₹1,20,000)</th>
                        <td>₹10,80,000</td>
                        <td>₹22,682</td>
                        <td>₹2,80,921</td>
                        <td>₹14,80,921</td>
                      </tr>
                      <tr>
                        <th scope="row">20% (₹2,40,000)</th>
                        <td>₹9,60,000</td>
                        <td>₹20,162</td>
                        <td>₹2,49,707</td>
                        <td>₹14,49,707</td>
                      </tr>
                      <tr>
                        <th scope="row">30% (₹3,60,000)</th>
                        <td>₹8,40,000</td>
                        <td>₹17,642</td>
                        <td>₹2,18,494</td>
                        <td>₹14,18,494</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The total cost is the down payment plus everything you repay. Going from a 10% to a 30% down payment cuts the interest by ₹62,427. How much of the on-road price a lender will finance is its decision, so ask before you plan the down payment.
              </p>
            </section>
            <section className="ds-section" id="returns-table">
              <h2>Car Loan EMI for Different Amounts and Rates</h2>
              <p className="ds-prose">The monthly EMI on a 5-year car loan.</p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Monthly EMI on a 5 year car loan at different interest rates" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Monthly EMI on a 5 year car loan at different interest rates</caption>
                    <thead>
                      <tr>
                        <th scope="col">Loan amount</th>
                        <th scope="col">8.5%</th>
                        <th scope="col">9.5%</th>
                        <th scope="col">10.5%</th>
                        <th scope="col">11.5%</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>₹10,258</td>
                        <td>₹10,501</td>
                        <td>₹10,747</td>
                        <td>₹10,996</td>
                      </tr>
                      <tr>
                        <th scope="row">₹8,00,000</th>
                        <td>₹16,413</td>
                        <td>₹16,801</td>
                        <td>₹17,195</td>
                        <td>₹17,594</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,00,000</th>
                        <td>₹20,517</td>
                        <td>₹21,002</td>
                        <td>₹21,494</td>
                        <td>₹21,993</td>
                      </tr>
                      <tr>
                        <th scope="row">₹15,00,000</th>
                        <td>₹30,775</td>
                        <td>₹31,503</td>
                        <td>₹32,241</td>
                        <td>₹32,989</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                On a ₹10 lakh loan, each extra percentage point adds about ₹492 to the EMI and ₹29,522 to the interest.
              </p>
            </section>
            <section className="ds-section" id="tenure">
              <h2>Car Loan Tenure: 3, 4, 5, 6 or 7 Years?</h2>
              <p className="ds-prose">
                For an ₹8 lakh loan at 9.5%, every extra year lowers the EMI and raises the interest:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="EMI, total interest and total payment for an 8 lakh rupee car loan at 9.5 percent for different tenures" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      EMI, total interest and total payment for an 8 lakh rupee car loan at 9.5 percent for different tenures
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Tenure</th>
                        <th scope="col">Monthly EMI</th>
                        <th scope="col">Total interest</th>
                        <th scope="col">Total payment</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">3 years</th>
                        <td>₹25,626</td>
                        <td>₹1,22,549</td>
                        <td>₹9,22,549</td>
                      </tr>
                      <tr>
                        <th scope="row">4 years</th>
                        <td>₹20,099</td>
                        <td>₹1,64,728</td>
                        <td>₹9,64,728</td>
                      </tr>
                      <tr>
                        <th scope="row">5 years</th>
                        <td>₹16,801</td>
                        <td>₹2,08,089</td>
                        <td>₹10,08,089</td>
                      </tr>
                      <tr>
                        <th scope="row">6 years</th>
                        <td>₹14,620</td>
                        <td>₹2,52,622</td>
                        <td>₹10,52,622</td>
                      </tr>
                      <tr>
                        <th scope="row">7 years</th>
                        <td>₹13,075</td>
                        <td>₹2,98,316</td>
                        <td>₹10,98,316</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Moving from 3 to 7 years lowers the EMI by ₹12,551 but adds ₹1,75,767 of interest. A car also loses value as it ages, so a long loan means you owe money for years on an asset worth less each year.
              </p>
            </section>
            <section className="ds-section" id="running">
              <h2>The EMI Is Not the Only Monthly Cost of a Car</h2>
              <p className="ds-prose">
                Before you settle on an EMI, add what the car costs to keep. None of these are in the calculator, and they come on top of the instalment:
              </p>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--shield"></i>
                  </span>
                  <div>
                    <h3>Insurance</h3>
                    <p>
                      A car needs insurance every year, and the premium renews with it. It is not a one-time cost.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>Fuel and charging</h3>
                    <p>
                      Depends on how far you drive and on the car. Work it out from your own daily use.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--calendar-month"></i>
                  </span>
                  <div>
                    <h3>Servicing and repairs</h3>
                    <p>Regular service, tyres and wear items, and bigger repairs as the car ages.</p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--apartment"></i>
                  </span>
                  <div>
                    <h3>Parking and tolls</h3>
                    <p>Paid parking, society charges and highway tolls add up in many cities.</p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="points">
              <h2>How to Lower the Cost of a Car Loan</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--account-balance-wallet"></i>
                  </span>
                  <div>
                    <h3>Pay more up front</h3>
                    <p>A bigger down payment means a smaller loan, a lower EMI and less interest.</p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--schedule"></i>
                  </span>
                  <div>
                    <h3>Keep the tenure short</h3>
                    <p>
                      A 3-year loan on ₹10 lakh costs ₹1,53,186 in interest; a 7-year loan costs ₹3,72,894. Choose the shortest tenure you can pay easily.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>Compare the rate, not the EMI</h3>
                    <p>
                      Ask for the rate, the tenure and every fee, then test each offer here. A low EMI can hide a long tenure or a high rate.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--check-circle"></i>
                  </span>
                  <div>
                    <h3>Prepay when you can</h3>
                    <p>
                      Paying extra reduces the principal early, so the interest falls. Check what your loan says about part-payment and closing early.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="faq">
              <h2>Car Loan EMI Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>How is a car loan EMI calculated?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      EMI = P × i × (1 + i)^n ÷ [(1 + i)^n − 1], where P is the loan, i is the monthly rate (yearly rate ÷ 12 ÷ 100) and n is the number of months. Enter the amount, rate and tenure above to see it worked out.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the EMI on a ₹10 lakh car loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      At an assumed 9.5% a year for 5 years, the EMI is ₹21,002 and the total interest is ₹2,60,112. For 3 years the EMI is ₹32,033 and for 7 years it is ₹16,344. Use your own rate.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the EMI on a ₹5 lakh car loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      At an assumed 9.5% for 5 years, the EMI on ₹5 lakh is ₹10,501 with ₹1,30,056 in interest. The EMI scales with the loan, so it is half the EMI on ₹10 lakh at the same rate and tenure.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is a car loan given on the ex-showroom or the on-road price?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It depends on the lender, the car and your profile. The on-road price adds registration, road tax and insurance to the showroom price. Ask the lender what share of the price it will finance, and plan your down payment around that.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much down payment should I make on a car?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      There is no single right figure, but a larger one lowers the loan and the interest. On a ₹12 lakh car at 9.5% for 5 years, paying 30% instead of 10% cuts the interest by ₹62,427. Keep some savings back for insurance and running costs.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the best tenure for a car loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The shortest one whose EMI fits your budget. On ₹8 lakh at 9.5%, 3 years costs ₹1,22,549 in interest and 7 years costs ₹2,98,316. A long tenure also means you owe money on a car that is losing value.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is the EMI different on a 7-year car loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. On ₹15 lakh at an assumed 9.5%, a 7-year loan has an EMI of ₹24,516 and costs ₹5,59,342 in interest. Longer tenures lower the EMI and raise the total cost. Check which tenures your lender offers.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is a used car loan different from a new car loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Lenders often treat used cars differently, for example in the rate, the tenure and how much they finance, because the car is older. Terms vary, so ask for the offer in writing and test the rate and tenure in the calculator.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is hypothecation on a car loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The lender has a claim on the car until the loan is repaid, and this is noted on the registration certificate. You own and use the car, but cannot sell it freely. After the last EMI you ask the lender for a no-objection certificate and have the entry removed.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is the interest rate on a car loan fixed or floating?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Many car loans are offered at a fixed rate, so the EMI does not change. But terms differ by lender and loan, so confirm it in your offer. If a rate can change, try the calculator at a higher rate to see how much room you have.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What charges come with a car loan besides the EMI?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Look for a processing fee, documentation and stamp charges, any charge for closing the loan early, late payment charges and the cost of insurance. The calculator does not include them, so add them to the cost of the car.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I prepay or close my car loan early?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Usually yes, but terms differ. Some lenders charge a fee on part-payment or foreclosure and some allow it only after a number of EMIs. Check your loan agreement and the current rules. Paying early cuts the interest you pay.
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
                  <h3>Loan Calculators</h3>
                </div>
                <ul className="ds-calculator-list">
                  <li>
                    <a href="/calculators/flat-vs-reducing-rate-calculator">Flat vs Reducing Rate Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/emi-calculator">EMI Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/home-loan-emi-calculator">Home Loan EMI Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/personal-loan-emi-calculator">Personal Loan EMI Calculator</a>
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
                <h3>Loan Calculators</h3>
              </div>
              <ul className="ds-calculator-list">
                <li>
                  <a href="/calculators/flat-vs-reducing-rate-calculator">Flat vs Reducing Rate Calculator</a>
                </li>
                <li>
                  <a href="/calculators/emi-calculator">EMI Calculator</a>
                </li>
                <li>
                  <a href="/calculators/home-loan-emi-calculator">Home Loan EMI Calculator</a>
                </li>
                <li>
                  <a href="/calculators/personal-loan-emi-calculator">Personal Loan EMI Calculator</a>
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
                <span aria-current="page">Car Loan EMI Calculator</span>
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
