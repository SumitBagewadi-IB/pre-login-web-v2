import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/simple-interest-calculator/index.html  (preview address /calculators/simple-interest-calculator/)
export const metadata: Metadata = {
  title: "Simple Interest Calculator: Interest and Amount | Indiabulls",
  description: "Free simple interest calculator: enter the principal, rate and years for the interest earned and total amount, with a year-wise table, chart and formula.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/simple-interest-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/simple-interest-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/simple-interest-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Simple Interest Calculator: Interest and Amount | Indiabulls Securities",
    description: "Free simple interest calculator: enter the principal, rate and years for the interest earned and total amount, with a year-wise table, chart and formula.",
    url: "https://www.indiabullssecurities.com/calculators/simple-interest-calculator",
  },
  twitter: {
    card: "summary",
    title: "Simple Interest Calculator: Interest and Amount | Indiabulls Securities",
    description: "Free simple interest calculator: enter the principal, rate and years for the interest earned and total amount, with a year-wise table, chart and formula.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/simple-interest-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/simple-interest-calculator\",\n   \"name\": \"Simple Interest Calculator: Interest and Amount | Indiabulls\",\n   \"description\": \"Free simple interest calculator: enter the principal, rate and years for the interest earned and total amount, with a year-wise table, chart and formula.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/simple-interest-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/simple-interest-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/simple-interest-calculator#app\",\n   \"name\": \"Simple Interest Calculator\",\n   \"description\": \"Use this simple interest calculator to find the interest on a sum and the amount you get back. Enter the principal, the yearly rate and the number of years.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/simple-interest-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/simple-interest-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Simple Interest Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/simple-interest-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the simple interest formula?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Simple interest is SI = P × r × t, where P is the principal, r the yearly rate as a decimal and t the time in years. The total amount is A = P + SI. At 8% for 5 years, ₹1,00,000 earns ₹40,000, so the amount is ₹1,40,000.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate simple interest for months?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Divide the months by 12 to get years, then use SI = P × r × t. For ₹60,000 at 9% a year for 18 months, t is 1.5, so the interest is ₹60,000 × 0.09 × 1.5 = ₹8,100. This calculator takes whole years, so use the formula for part years.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate simple interest for days?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Divide the days by 365 to get years and use SI = P × r × t. For ₹2,00,000 at 10% a year for 90 days the interest is ₹2,00,000 × 0.10 × 90 ÷ 365 = ₹4,932. Some lenders use 360 days or count differently, so check the terms.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the simple interest on ₹1 lakh for 5 years?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It depends on the rate. On ₹1,00,000 for 5 years the interest is ₹30,000 at 6%, ₹40,000 at 8% and ₹50,000 at 10%. Enter your own rate in the calculator above.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I find the rate, principal or time from the interest?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Rearrange SI = P × r × t. The rate is SI ÷ (P × t), the principal is SI ÷ (r × t) and the time is SI ÷ (P × r). If ₹50,000 earns ₹12,000 in 3 years, the rate is 8% a year.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between simple and compound interest?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Simple interest is worked out on the original principal every year. Compound interest is worked out on the principal plus the interest already earned, so it grows faster. At 8% a year, ₹1,00,000 reaches ₹1,80,000 in 10 years with simple interest and ₹2,15,892 with compound.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Which is better, simple or compound interest?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"For a saver or lender, compound interest pays more at the same rate and period. For a borrower, simple interest costs less. The gap is small over a few months and large over many years, so the term matters as much as the label.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between simple and compound interest for 2 years?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"For 2 years at yearly compounding the difference is P × (r ÷ 100)². On ₹10,000 at 10% a year, simple interest gives ₹12,000 and compound gives ₹12,100, a difference of ₹100.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is the interest on a fixed deposit simple or compound?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It depends on the option. A cumulative deposit adds interest to the deposit, usually every quarter, so it compounds. A payout deposit pays the interest out, so it works like simple interest. Check your bank’s terms, and use the FD Calculator for the cumulative case.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is a flat interest rate on a loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A flat rate charges interest on the full amount borrowed for the whole term, although you repay part of it every month. It costs more than the same number on a reducing balance: a loan at 8% flat for 5 years is about 14.13% a year on the reducing balance.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How long does money take to double at simple interest?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Divide 100 by the yearly rate. At 8% the money doubles in 12.5 years and at 10% in 10.0 years. With yearly compounding it takes 9.0 years at 8%, so the gap grows as the rate rises.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I use this calculator for a loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes, for a loan that charges simple interest on the principal. Most bank loans are repaid in equal monthly instalments on a reducing balance, which the EMI Calculator handles. Use this one for a short loan, an interest-only loan or a deposit that pays interest out.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What are the limits of this calculator?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"You can enter a principal from ₹1,000 to ₹1 crore, a rate from 1% to 30% and a period of 1 to 40 whole years. For months or days, or for numbers outside these limits, use the formula SI = P × r × t.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is simple interest taxable?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Interest you earn is generally part of your income and taxed at your slab rate, and a bank may deduct tax at source above a limit. The calculator shows the amount before tax. Tax rules can change, so check the current rules.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Simple Interest Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Simple Interest Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Simple Interest Calculator
                  {' '}
                  <span>Interest and Total Amount</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/compound-interest-calculator">Compound Interest</a>
              <a href="/calculators/simple-interest-calculator" aria-current="page">Simple Interest</a>
              <a href="/calculators/lumpsum-calculator">Lumpsum</a>
              <a href="/calculators/fd-calculator">FD</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Simple Interest Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is simple interest</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#table">Interest table</a>
                  <a href="#vs-compound">Simple vs compound</a>
                  <a href="#flat-rate">Flat rate loans</a>
                  <a href="#who-gains">What it means for you</a>
                  <a href="#leaves-out">What it leaves out</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">Simple Interest Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="simple">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Total amount after 5 years</span>
                        <b data-o="head">₹1,40,000</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      ₹1,00,000 at 8% a year simple interest for 5 years earns ₹40,000 in interest, so you get back ₹1,40,000.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-legend-card" data-ds-linked="">
                        <div className="ds-donut ds-donut--lg" role="img" aria-label="Principal amount ₹1,00,000, Interest earned ₹40,000">
                          <svg viewBox="0 0 36 36" aria-hidden="true">
                            <circle className="ds-donut-track" cx="18" cy="18" r="15.9155" pathLength="100" />
                            <circle className="ds-donut-slice ds-donut-slice--1" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "71.43", "--o": "0.00"}} />
                            <circle className="ds-donut-slice ds-donut-slice--2" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "28.57", "--o": "71.43"}} />
                          </svg>
                          <div className="ds-donut-label">
                            <b data-o="share">28.6%</b>
                            <span data-o="dn">interest</span>
                          </div>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="n-0">Principal amount</span>
                            <b className="ds-legend-value" data-o="v-0">₹1,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="n-1">Interest earned</span>
                            <b className="ds-legend-value" data-o="v-1">₹40,000</b>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Principal amount</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹1 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="1000" max="10000000" defaultValue="100000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Principal amount, slider" min="0" max="1000" step="1" defaultValue="500" data-log="" aria-valuetext="100000" style={{"--p": "50.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,000</span>
                        <span>₹1,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rate">Interest rate (p.a.)</label>
                      <div className="ds-field-control">
                        <input id="c-rate" type="number" inputMode="decimal" step="any" min="1" max="30" defaultValue="8" data-in="rate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Interest rate (p.a.), slider" min="1" max="30" step="0.5" defaultValue="8" style={{"--p": "24.14%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1%</span>
                        <span>30%</span>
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
                          <span data-o="kn-a">Principal</span>
                          <div>
                            <b data-o="k-a">₹1L</b>
                          </div>
                        </button>
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--pro" data-series="b" aria-pressed="true">
                          <span data-o="kn-b">Interest</span>
                          <div>
                            <b data-o="k-b">₹40K</b>
                          </div>
                        </button>
                        <p className="ds-bar-chart-margin">
                          <span>Amount</span>
                          <span>
                            <b data-o="k-t">₹1.4L</b>
                          </span>
                        </p>
                      </div>
                      <div className="ds-bar-chart-plot" role="group" aria-label="Principal and interest by year, by year">
                        <div className="ds-bar-chart-grid" aria-hidden="true" data-o="grid">
                          <span style={{"--i": "0"}}>0</span>
                          <span style={{"--i": "1"}}>25K</span>
                          <span style={{"--i": "2"}}>50K</span>
                          <span style={{"--i": "3"}}>75K</span>
                          <span style={{"--i": "4"}}>1L</span>
                        </div>
                        <div className="ds-bar-chart-cols" data-o="bars">
                          <button type="button" aria-pressed="false" aria-label="Year 1: Principal amount ₹1,00,000, Interest earned ₹8,000" style={{"--r": "1.0000", "--p": "0.0800"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 1</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 2: Principal amount ₹1,00,000, Interest earned ₹16,000" style={{"--r": "1.0000", "--p": "0.1600"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 2</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 3: Principal amount ₹1,00,000, Interest earned ₹24,000" style={{"--r": "1.0000", "--p": "0.2400"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 3</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 4: Principal amount ₹1,00,000, Interest earned ₹32,000" style={{"--r": "1.0000", "--p": "0.3200"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 4</span>
                          </button>
                          <button type="button" aria-pressed="true" aria-label="Year 5: Principal amount ₹1,00,000, Interest earned ₹40,000" style={{"--r": "1.0000", "--p": "0.4000"}}>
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
                          <div className="ds-table ds-table--even" role="region" aria-label="Simple Interest Calculator: year by year" tabIndex={0}>
                            <table>
                              <caption className="ds-sr-only">Simple Interest Calculator: year by year</caption>
                              <thead>
                                <tr>
                                  <th scope="col">Year</th>
                                  <th scope="col">Principal</th>
                                  <th scope="col" data-o="th-2">Interest</th>
                                  <th scope="col">Amount</th>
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
                                    <span className="ds-web-only">₹8,000</span>
                                    <span className="ds-phone-only">₹8K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,08,000</span>
                                    <span className="ds-phone-only">₹1.08L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">2</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹16,000</span>
                                    <span className="ds-phone-only">₹16K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,16,000</span>
                                    <span className="ds-phone-only">₹1.16L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">3</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹24,000</span>
                                    <span className="ds-phone-only">₹24K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,24,000</span>
                                    <span className="ds-phone-only">₹1.24L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">4</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹32,000</span>
                                    <span className="ds-phone-only">₹32K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,32,000</span>
                                    <span className="ds-phone-only">₹1.32L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">5</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹40,000</span>
                                    <span className="ds-phone-only">₹40K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,40,000</span>
                                    <span className="ds-phone-only">₹1.4L</span>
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
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"simple\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":1000,\"max\":10000000,\"val\":100000},{\"k\":\"rate\",\"f\":\"pct\",\"min\":1,\"max\":30,\"val\":8},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":40,\"val\":5}],\"head\":\"Total amount after {yrs}\",\"hf\":\"inr\",\"sentence\":\"{amt} at {rate} a year simple interest for {yrs} earns {b} in interest, so you get back {head}.\",\"names\":[\"Principal amount\",\"Interest earned\"],\"bars\":\"Principal and interest by year\",\"k3\":[\"Amount\",3],\"dn\":\"interest\",\"cols\":[\"Year\",\"Principal\",\"Interest\",\"Amount\"],\"kn\":[\"Principal\",\"Interest\"]}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. Simple interest does not compound, and the calculator counts whole years. Tax, and the way a lender counts days or rounds amounts, are not included. Check the terms of your own loan or deposit. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this simple interest calculator to find the interest on a sum and the amount you get back. Enter the principal, the yearly rate and the number of years.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is Simple Interest?</h2>
              <p className="ds-prose">
                Simple interest is interest worked out only on the original sum, called the principal. Each year earns the same amount, because the interest already earned is never added to the sum that earns the next year’s interest. A simple interest calculator multiplies the principal by the rate and the time, then adds the interest to the principal to give the total amount.
              </p>
              <p className="ds-prose">
                Put ₹1,00,000 at 8% a year for 5 years and the interest is
                {' '}
                <b>₹40,000</b>
                , a steady ₹8,000 every year, so you get back
                {' '}
                <b>₹1,40,000</b>
                . The straight-line growth is what makes it easy to check by hand, and what separates it from compound interest.
              </p>
              <p className="ds-asof">
                The rate is the one you enter. It is not the rate of any particular lender, bank or scheme.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the Simple Interest Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the principal</b>
                    <p>The sum that is lent, borrowed or deposited, from ₹1,000 to ₹1 crore.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the yearly rate</b>
                    <p>The interest rate for one year, from 1% to 30%.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Choose the time</b>
                    <p>
                      The number of whole years, from 1 to 40. For months or days, use the formulas below.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      The interest, the total amount, and a table that shows the same interest added in every year.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>Simple Interest Formula</h2>
              <p className="ds-prose">The interest is the principal times the yearly rate times the years:</p>
              <p className="ds-card ds-calculator-formula">{"SI = P × r × t     A = P + SI"}</p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>SI</b>
                    {' '}
                    is the simple interest.
                  </li>
                  <li>
                    <b>P</b>
                    {' '}
                    is the principal.
                  </li>
                  <li>
                    <b>r</b>
                    {' '}
                    is the yearly rate as a decimal, 8% being 0.08.
                  </li>
                  <li>
                    <b>t</b>
                    {' '}
                    is the time in years.
                  </li>
                  <li>
                    <b>A</b>
                    {' '}
                    is the total amount.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                Worked out: ₹1,00,000 × 0.08 × 5 =
                {' '}
                <b>₹40,000</b>
                , and the amount is ₹1,00,000 + ₹40,000 =
                {' '}
                <b>₹1,40,000</b>
                .
              </p>
              <h3>For months and days</h3>
              <p className="ds-prose">
                Turn the time into years first. For months, divide by 12: ₹60,000 at 9% for 18 months is ₹60,000 × 0.09 × 1.5 =
                {' '}
                <b>₹8,100</b>
                . For days, divide by 365: ₹2,00,000 at 10% for 90 days is ₹2,00,000 × 0.10 × 90 ÷ 365 =
                {' '}
                <b>₹4,932</b>
                . Lenders differ in how they count days, so use their figure for a real transaction.
              </p>
              <h3>To find the principal, the rate or the time</h3>
              <div className="ds-prose">
                <ul>
                  <li>
                    Principal:
                    {' '}
                    <b>P = SI ÷ (r × t)</b>
                  </li>
                  <li>
                    Rate:
                    {' '}
                    <b>r = SI ÷ (P × t)</b>
                  </li>
                  <li>
                    Time:
                    {' '}
                    <b>t = SI ÷ (P × r)</b>
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                If ₹50,000 earns ₹12,000 over 3 years, the rate is ₹12,000 ÷ (₹50,000 × 3) = 8% a year.
              </p>
            </section>
            <section className="ds-section" id="table">
              <h2>Simple Interest on ₹1 Lakh at Different Rates and Periods</h2>
              <p className="ds-prose">
                The interest earned on ₹1,00,000 at some common rates. Because the interest is simple, doubling the years doubles the interest, and so does doubling the rate.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Simple interest earned on one lakh rupees" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Simple interest earned on one lakh rupees</caption>
                    <thead>
                      <tr>
                        <th scope="col">Rate</th>
                        <th scope="col">1 years</th>
                        <th scope="col">3 years</th>
                        <th scope="col">5 years</th>
                        <th scope="col">10 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">6% a year</th>
                        <td>₹6,000</td>
                        <td>₹18,000</td>
                        <td>₹30,000</td>
                        <td>₹60,000</td>
                      </tr>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>₹8,000</td>
                        <td>₹24,000</td>
                        <td>₹40,000</td>
                        <td>₹80,000</td>
                      </tr>
                      <tr>
                        <th scope="row">10% a year</th>
                        <td>₹10,000</td>
                        <td>₹30,000</td>
                        <td>₹50,000</td>
                        <td>₹1,00,000</td>
                      </tr>
                      <tr>
                        <th scope="row">12% a year</th>
                        <td>₹12,000</td>
                        <td>₹36,000</td>
                        <td>₹60,000</td>
                        <td>₹1,20,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Read across a row and the interest rises in a straight line. Under compound interest the same row would curve upward; the next section shows by how much.
              </p>
            </section>
            <section className="ds-section" id="vs-compound">
              <h2>Simple Interest vs Compound Interest</h2>
              <p className="ds-prose">
                Both start from the same principal and rate. The difference is whether each year’s interest joins the sum that earns interest next year. For ₹1,00,000 at 8% a year, compounded yearly:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Simple and compound interest on one lakh rupees at 8 percent a year" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Simple and compound interest on one lakh rupees at 8 percent a year</caption>
                    <thead>
                      <tr>
                        <th scope="col">Years</th>
                        <th scope="col">Simple interest amount</th>
                        <th scope="col">Compound interest amount</th>
                        <th scope="col">Extra from compounding</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">5 years</th>
                        <td>₹1,40,000</td>
                        <td>₹1,46,933</td>
                        <td>₹6,933</td>
                      </tr>
                      <tr>
                        <th scope="row">10 years</th>
                        <td>₹1,80,000</td>
                        <td>₹2,15,892</td>
                        <td>₹35,892</td>
                      </tr>
                      <tr>
                        <th scope="row">20 years</th>
                        <td>₹2,60,000</td>
                        <td>₹4,66,096</td>
                        <td>₹2,06,096</td>
                      </tr>
                      <tr>
                        <th scope="row">30 years</th>
                        <td>₹3,40,000</td>
                        <td>₹10,06,266</td>
                        <td>₹6,66,266</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The gap is small at first and large later. After 30 years the compound amount is 3.0 times the simple one. Try your own numbers in the
                {' '}
                <a className="ds-link" href="/calculators/compound-interest-calculator">Compound Interest Calculator</a>
                .
              </p>
              <h3>How long to double the money</h3>
              <p className="ds-prose">
                Under simple interest the principal doubles when the interest equals the principal, so the time is 100 ÷ the rate. Under yearly compounding the time is shorter, and the gap widens as the rate rises.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Years for money to double under simple and compound interest" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Years for money to double under simple and compound interest</caption>
                    <thead>
                      <tr>
                        <th scope="col">Yearly rate</th>
                        <th scope="col">Simple interest</th>
                        <th scope="col">Compound interest</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">6%</th>
                        <td>16.7 years</td>
                        <td>11.9 years</td>
                      </tr>
                      <tr>
                        <th scope="row">8%</th>
                        <td>12.5 years</td>
                        <td>9.0 years</td>
                      </tr>
                      <tr>
                        <th scope="row">10%</th>
                        <td>10.0 years</td>
                        <td>7.3 years</td>
                      </tr>
                      <tr>
                        <th scope="row">12%</th>
                        <td>8.3 years</td>
                        <td>6.1 years</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
            <section className="ds-section" id="flat-rate">
              <h2>Flat Rate vs Reducing Balance: Why a Flat Rate Costs More Than It Looks</h2>
              <p className="ds-prose">
                Simple interest also shows up in how some loans are quoted. A flat rate charges interest on the full amount borrowed for the whole term, as in the formula above, even though you repay part of the principal every month. A reducing balance rate charges interest only on what you still owe.
              </p>
              <p className="ds-prose">
                So a flat rate and a reducing balance rate with the same number are not the same price. The table shows the reducing balance rate that gives the same monthly instalment as a flat rate, for a loan repaid in equal monthly instalments.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Reducing balance rate equal to a flat rate" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Reducing balance rate equal to a flat rate</caption>
                    <thead>
                      <tr>
                        <th scope="col">Flat rate</th>
                        <th scope="col">3-year loan</th>
                        <th scope="col">5-year loan</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">6% flat</th>
                        <td>11.08% a year</td>
                        <td>10.85% a year</td>
                      </tr>
                      <tr>
                        <th scope="row">8% flat</th>
                        <td>14.55% a year</td>
                        <td>14.13% a year</td>
                      </tr>
                      <tr>
                        <th scope="row">10% flat</th>
                        <td>17.92% a year</td>
                        <td>17.27% a year</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Many bank loans, such as home loans, are priced on the reducing balance, and a flat rate is mostly seen in the quote for some vehicle and consumer loans. Ask your lender which one a rate is, and compare loans with the
                {' '}
                <a className="ds-link" href="/calculators/emi-calculator">EMI Calculator</a>
                .
              </p>
            </section>
            <section className="ds-section" id="who-gains">
              <h2>What Simple Interest Means for a Lender and a Borrower</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--check-circle"></i>
                  </span>
                  <div>
                    <h3>If you lend or save</h3>
                    <p>
                      Simple interest pays less over a long time than compound interest at the same rate. If a product offers a choice, ask whether interest is added to the sum or paid out.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--info"></i>
                  </span>
                  <div>
                    <h3>If you borrow</h3>
                    <p>
                      Simple interest on the principal is the lower-cost way for the same rate, because interest does not pile on interest. Check that no charge or penalty compounds it.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--calendar-month"></i>
                  </span>
                  <div>
                    <h3>Short periods</h3>
                    <p>
                      Over a few months the two kinds of interest differ very little, so simple interest is a fair shortcut for a short loan or a short deposit.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>Payouts</h3>
                    <p>
                      A deposit that pays its interest out each period, instead of adding it to the deposit, earns interest the simple way. Compare it with the cumulative option in the
                      {' '}
                      <a className="ds-link" href="/calculators/fd-calculator">FD Calculator</a>
                      .
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the Simple Interest Calculator Leaves Out</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>Compounding.</b>
                    {' '}
                    By design: the interest never earns interest.
                  </li>
                  <li>
                    <b>Part years.</b>
                    {' '}
                    The calculator takes whole years. Use the formula above for months and days.
                  </li>
                  <li>
                    <b>Tax.</b>
                    {' '}
                    Interest is usually part of your income and taxed. The result is before tax; check the current rules.
                  </li>
                  <li>
                    <b>Fees and penalties.</b>
                    {' '}
                    Processing fees, late charges and prepayment charges are not included.
                  </li>
                  <li>
                    <b>Inflation.</b>
                    {' '}
                    The amount you get back buys less than the same amount does today. See the
                    {' '}
                    <a className="ds-link" href="/calculators/inflation-calculator">Inflation Calculator</a>
                    .
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>Simple Interest Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is the simple interest formula?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Simple interest is SI = P × r × t, where P is the principal, r the yearly rate as a decimal and t the time in years. The total amount is A = P + SI. At 8% for 5 years, ₹1,00,000 earns ₹40,000, so the amount is ₹1,40,000.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate simple interest for months?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Divide the months by 12 to get years, then use SI = P × r × t. For ₹60,000 at 9% a year for 18 months, t is 1.5, so the interest is ₹60,000 × 0.09 × 1.5 = ₹8,100. This calculator takes whole years, so use the formula for part years.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate simple interest for days?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Divide the days by 365 to get years and use SI = P × r × t. For ₹2,00,000 at 10% a year for 90 days the interest is ₹2,00,000 × 0.10 × 90 ÷ 365 = ₹4,932. Some lenders use 360 days or count differently, so check the terms.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the simple interest on ₹1 lakh for 5 years?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It depends on the rate. On ₹1,00,000 for 5 years the interest is ₹30,000 at 6%, ₹40,000 at 8% and ₹50,000 at 10%. Enter your own rate in the calculator above.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I find the rate, principal or time from the interest?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Rearrange SI = P × r × t. The rate is SI ÷ (P × t), the principal is SI ÷ (r × t) and the time is SI ÷ (P × r). If ₹50,000 earns ₹12,000 in 3 years, the rate is 8% a year.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between simple and compound interest?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Simple interest is worked out on the original principal every year. Compound interest is worked out on the principal plus the interest already earned, so it grows faster. At 8% a year, ₹1,00,000 reaches ₹1,80,000 in 10 years with simple interest and ₹2,15,892 with compound.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Which is better, simple or compound interest?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      For a saver or lender, compound interest pays more at the same rate and period. For a borrower, simple interest costs less. The gap is small over a few months and large over many years, so the term matters as much as the label.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between simple and compound interest for 2 years?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      For 2 years at yearly compounding the difference is P × (r ÷ 100)². On ₹10,000 at 10% a year, simple interest gives ₹12,000 and compound gives ₹12,100, a difference of ₹100.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is the interest on a fixed deposit simple or compound?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It depends on the option. A cumulative deposit adds interest to the deposit, usually every quarter, so it compounds. A payout deposit pays the interest out, so it works like simple interest. Check your bank’s terms, and use the
                      {' '}
                      <a className="ds-link" href="/calculators/fd-calculator">FD Calculator</a>
                      {' '}
                      for the cumulative case.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is a flat interest rate on a loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A flat rate charges interest on the full amount borrowed for the whole term, although you repay part of it every month. It costs more than the same number on a reducing balance: a loan at 8% flat for 5 years is about 14.13% a year on the reducing balance.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How long does money take to double at simple interest?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Divide 100 by the yearly rate. At 8% the money doubles in 12.5 years and at 10% in 10.0 years. With yearly compounding it takes 9.0 years at 8%, so the gap grows as the rate rises.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I use this calculator for a loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes, for a loan that charges simple interest on the principal. Most bank loans are repaid in equal monthly instalments on a reducing balance, which the
                      {' '}
                      <a className="ds-link" href="/calculators/emi-calculator">EMI Calculator</a>
                      {' '}
                      handles. Use this one for a short loan, an interest-only loan or a deposit that pays interest out.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What are the limits of this calculator?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      You can enter a principal from ₹1,000 to ₹1 crore, a rate from 1% to 30% and a period of 1 to 40 whole years. For months or days, or for numbers outside these limits, use the formula SI = P × r × t.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is simple interest taxable?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Interest you earn is generally part of your income and taxed at your slab rate, and a bank may deduct tax at source above a limit. The calculator shows the amount before tax. Tax rules can change, so check the current rules.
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
                    <a href="/calculators/compound-interest-calculator">Compound Interest Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/epf-calculator">EPF Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/nps-calculator">NPS Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/sukanya-samriddhi-yojana-calculator">Sukanya Samriddhi Yojana Calculator</a>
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
                  <a href="/calculators/compound-interest-calculator">Compound Interest Calculator</a>
                </li>
                <li>
                  <a href="/calculators/epf-calculator">EPF Calculator</a>
                </li>
                <li>
                  <a href="/calculators/nps-calculator">NPS Calculator</a>
                </li>
                <li>
                  <a href="/calculators/sukanya-samriddhi-yojana-calculator">Sukanya Samriddhi Yojana Calculator</a>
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
                <span aria-current="page">Simple Interest Calculator</span>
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
