import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/emi-calculator/index.html  (preview address /calculators/emi-calculator/)
export const metadata: Metadata = {
  title: "EMI Calculator: Loan EMI, Interest and Schedule | Indiabulls",
  description: "Free EMI calculator: find the monthly EMI, total interest and total payment on a loan, with a year-by-year schedule. Enter the amount, rate and tenure.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/emi-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/emi-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/emi-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "EMI Calculator: Loan EMI, Interest and Schedule | Indiabulls Securities",
    description: "Free EMI calculator: find the monthly EMI, total interest and total payment on a loan, with a year-by-year schedule. Enter the amount, rate and tenure.",
    url: "https://www.indiabullssecurities.com/calculators/emi-calculator",
  },
  twitter: {
    card: "summary",
    title: "EMI Calculator: Loan EMI, Interest and Schedule | Indiabulls Securities",
    description: "Free EMI calculator: find the monthly EMI, total interest and total payment on a loan, with a year-by-year schedule. Enter the amount, rate and tenure.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/emi-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/emi-calculator\",\n   \"name\": \"EMI Calculator: Loan EMI, Interest and Schedule | Indiabulls\",\n   \"description\": \"Free EMI calculator: find the monthly EMI, total interest and total payment on a loan, with a year-by-year schedule. Enter the amount, rate and tenure.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/emi-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/emi-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/emi-calculator#app\",\n   \"name\": \"EMI Calculator\",\n   \"description\": \"Work out your monthly instalment, the interest you will pay and the total cost of a loan before you borrow.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/emi-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/emi-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"EMI Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/emi-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is EMI calculated?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"EMI = P × i × (1 + i)^n ÷ [(1 + i)^n − 1], where P is the loan, i is the monthly rate and n is the number of months.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Why is most of my early EMI interest?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Interest is charged on the outstanding balance, which is largest at the start. As the balance falls, the interest share falls and the principal share rises.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does a longer tenure lower my cost?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It lowers the EMI but raises the total interest, often by a lot. A shorter tenure costs less in all if you can afford the EMI.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does the calculator include processing fees?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. It covers only the principal and the interest. Add fees and charges from your loan offer.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I use it for a home, car or personal loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. The arithmetic is the same for any reducing-balance loan; enter that loan’s amount, rate and tenure.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is an amortisation schedule?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It is a table that shows, for each period, how much of your EMI repays the loan and how much is interest, and the balance left. The chart and the year-by-year table under the calculator show it for each year.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much is the EMI on a ₹50 lakh loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"At 9% a year for 20 years, the EMI on ₹50 lakh is ₹44,986, and the interest over the loan is ₹57,96,711. Rates differ by lender, so enter yours.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate the EMI of a car loan or a personal loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The formula is the same: EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan, r the monthly rate and n the months. Enter the loan amount, the rate and the tenure above.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What happens if I miss or delay an EMI?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The lender can charge a late fee and a penal interest, and a late payment can lower your credit score. Several misses can lead to action on the loan. Contact the lender early if you expect trouble.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What hidden charges can come with a loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Look for the processing fee, a charge for repaying early or closing the loan, late payment charges, document and valuation charges, and any insurance added to the loan. The EMI calculator does not include them.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can the EMI change during the loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"On a fixed-rate loan the EMI stays the same. On a floating-rate loan the lender changes the rate when its benchmark moves, and either your EMI or your tenure changes. Put the new rate into the calculator to see the effect.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is the interest on an EMI tax deductible?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Interest and principal on a home loan can qualify for deductions under the old tax regime, within limits. Other loans usually do not, unless used for a specific purpose. Check the current rules.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How can I reduce my EMI?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Choose a longer tenure, borrow less, or ask your lender to lower the rate. A longer tenure lowers the EMI but raises the total interest, so check both in the calculator. Prepaying part of the loan cuts the interest, and you can then keep the EMI or shorten the tenure.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What if my rate is floating?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The EMI or the tenure changes when the lender changes the rate. Try the calculator with a higher rate to see how much room you have.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">EMI Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="EMI Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  EMI Calculator
                  {' '}
                  <span>Monthly Loan Instalment</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/emi-calculator" aria-current="page">EMI</a>
              <a href="/calculators/home-loan-emi-calculator">Home Loan EMI</a>
              <a href="/calculators/car-loan-emi-calculator">Car Loan EMI</a>
              <a href="/calculators/personal-loan-emi-calculator">Personal Loan EMI</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>EMI Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is an EMI calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#returns-table">EMI table</a>
                  <a href="#tenure">Tenure and interest</a>
                  <a href="#points">Ways to lower the cost</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">EMI Calculator</h2>
              <div className="ds-card ds-calculator is-cost" data-ds-calculator="emi">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Monthly EMI</span>
                        <b data-o="head">₹22,493</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      An EMI of ₹22,493 a month repays a loan of ₹25,00,000 over 20 years at 9% a year. You pay ₹28,98,356 in interest, ₹53,98,356 in all.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-legend-card" data-ds-linked="">
                        <div className="ds-donut ds-donut--lg" role="img" aria-label="Principal amount ₹25,00,000, Total interest ₹28,98,356">
                          <svg viewBox="0 0 36 36" aria-hidden="true">
                            <circle className="ds-donut-track" cx="18" cy="18" r="15.9155" pathLength="100" />
                            <circle className="ds-donut-slice ds-donut-slice--1" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "46.31", "--o": "0.00"}} />
                            <circle className="ds-donut-slice ds-donut-slice--2" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "53.69", "--o": "46.31"}} />
                          </svg>
                          <div className="ds-donut-label">
                            <b data-o="share">53.7%</b>
                            <span data-o="dn">interest</span>
                          </div>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="n-0">Principal amount</span>
                            <b className="ds-legend-value" data-o="v-0">₹25,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="n-1">Total interest</span>
                            <b className="ds-legend-value" data-o="v-1">₹28,98,356</b>
                          </li>
                        </ul>
                      </div>
                      <p className="ds-calculator-sum">
                        <span>Total payment</span>
                        <b data-o="sum">₹53,98,356</b>
                      </p>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Loan amount</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹25 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="100000" max="50000000" defaultValue="2500000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Loan amount, slider" min="0" max="1000" step="1" defaultValue="518" data-log="" aria-valuetext="2500000" style={{"--p": "51.80%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,00,000</span>
                        <span>₹5,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rate">Interest rate (p.a.)</label>
                      <div className="ds-field-control">
                        <input id="c-rate" type="number" inputMode="decimal" step="any" min="5" max="20" defaultValue="9" data-in="rate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Interest rate (p.a.), slider" min="5" max="20" step="0.1" defaultValue="9" style={{"--p": "26.67%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>5%</span>
                        <span>20%</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-yrs">Loan tenure</label>
                      <div className="ds-field-control">
                        <input id="c-yrs" type="number" inputMode="decimal" step="any" min="1" max="30" defaultValue="20" data-in="yrs" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Loan tenure, slider" min="1" max="30" step="1" defaultValue="20" style={{"--p": "65.52%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1 Yr</span>
                        <span>30 Yr</span>
                      </small>
                    </div>
                  </div>
                  <div className="ds-calculator-chart">
                    <div className="ds-bar-chart">
                      <div className="ds-bar-chart-top">
                        <p className="ds-bar-chart-cap" data-o="cap">
                          <b>Year 20</b>
                          {' '}
                          · ₹, K = thousand, L = lakh, Cr = crore
                        </p>
                      </div>
                      <div className="ds-bar-chart-keys">
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--rev" data-series="a" aria-pressed="true">
                          <span data-o="kn-a">Principal</span>
                          <div>
                            <b data-o="k-a">₹2.57L</b>
                          </div>
                        </button>
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--pro" data-series="b" aria-pressed="true">
                          <span data-o="kn-b">Interest</span>
                          <div>
                            <b data-o="k-b">₹12.71K</b>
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
                          <button type="button" aria-pressed="false" aria-label="Year 3: Principal amount ₹56,013, Total interest ₹2,13,904" style={{"--r": "0.1400", "--p": "0.5348"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 3</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 6: Principal amount ₹73,302, Total interest ₹1,96,616" style={{"--r": "0.1833", "--p": "0.4915"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 6</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 9: Principal amount ₹95,926, Total interest ₹1,73,992" style={{"--r": "0.2398", "--p": "0.4350"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 9</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 12: Principal amount ₹1,25,533, Total interest ₹1,44,385" style={{"--r": "0.3138", "--p": "0.3610"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 12</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 15: Principal amount ₹1,64,278, Total interest ₹1,05,640" style={{"--r": "0.4107", "--p": "0.2641"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 15</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 18: Principal amount ₹2,14,982, Total interest ₹54,936" style={{"--r": "0.5375", "--p": "0.1373"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 18</span>
                          </button>
                          <button type="button" aria-pressed="true" aria-label="Year 20: Principal amount ₹2,57,207, Total interest ₹12,711" style={{"--r": "0.6430", "--p": "0.0318"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 20</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    <details className="ds-accordion">
                      <summary>Year-by-year table</summary>
                      <div className="ds-accordion-body">
                        <div className="ds-card ds-card--flush">
                          <div className="ds-table ds-table--even" role="region" aria-label="EMI Calculator: year by year" tabIndex={0}>
                            <table>
                              <caption className="ds-sr-only">EMI Calculator: year by year</caption>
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
                                    <span className="ds-web-only">₹46,818</span>
                                    <span className="ds-phone-only">₹46.82K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,23,100</span>
                                    <span className="ds-phone-only">₹2.23L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹24,53,182</span>
                                    <span className="ds-phone-only">₹24.53L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">2</th>
                                  <td>
                                    <span className="ds-web-only">₹51,210</span>
                                    <span className="ds-phone-only">₹51.21K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,18,708</span>
                                    <span className="ds-phone-only">₹2.19L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹24,01,973</span>
                                    <span className="ds-phone-only">₹24.02L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">3</th>
                                  <td>
                                    <span className="ds-web-only">₹56,013</span>
                                    <span className="ds-phone-only">₹56.01K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,13,904</span>
                                    <span className="ds-phone-only">₹2.14L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹23,45,959</span>
                                    <span className="ds-phone-only">₹23.46L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">4</th>
                                  <td>
                                    <span className="ds-web-only">₹61,268</span>
                                    <span className="ds-phone-only">₹61.27K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,08,650</span>
                                    <span className="ds-phone-only">₹2.09L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹22,84,691</span>
                                    <span className="ds-phone-only">₹22.85L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">5</th>
                                  <td>
                                    <span className="ds-web-only">₹67,015</span>
                                    <span className="ds-phone-only">₹67.02K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,02,903</span>
                                    <span className="ds-phone-only">₹2.03L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹22,17,676</span>
                                    <span className="ds-phone-only">₹22.18L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">6</th>
                                  <td>
                                    <span className="ds-web-only">₹73,302</span>
                                    <span className="ds-phone-only">₹73.3K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,96,616</span>
                                    <span className="ds-phone-only">₹1.97L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹21,44,375</span>
                                    <span className="ds-phone-only">₹21.44L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">7</th>
                                  <td>
                                    <span className="ds-web-only">₹80,178</span>
                                    <span className="ds-phone-only">₹80.18K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,89,740</span>
                                    <span className="ds-phone-only">₹1.9L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹20,64,197</span>
                                    <span className="ds-phone-only">₹20.64L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">8</th>
                                  <td>
                                    <span className="ds-web-only">₹87,699</span>
                                    <span className="ds-phone-only">₹87.7K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,82,219</span>
                                    <span className="ds-phone-only">₹1.82L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹19,76,498</span>
                                    <span className="ds-phone-only">₹19.76L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">9</th>
                                  <td>
                                    <span className="ds-web-only">₹95,926</span>
                                    <span className="ds-phone-only">₹95.93K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,73,992</span>
                                    <span className="ds-phone-only">₹1.74L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹18,80,572</span>
                                    <span className="ds-phone-only">₹18.81L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">10</th>
                                  <td>
                                    <span className="ds-web-only">₹1,04,924</span>
                                    <span className="ds-phone-only">₹1.05L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,64,993</span>
                                    <span className="ds-phone-only">₹1.65L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹17,75,647</span>
                                    <span className="ds-phone-only">₹17.76L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">11</th>
                                  <td>
                                    <span className="ds-web-only">₹1,14,767</span>
                                    <span className="ds-phone-only">₹1.15L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,55,151</span>
                                    <span className="ds-phone-only">₹1.55L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹16,60,880</span>
                                    <span className="ds-phone-only">₹16.61L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">12</th>
                                  <td>
                                    <span className="ds-web-only">₹1,25,533</span>
                                    <span className="ds-phone-only">₹1.26L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,44,385</span>
                                    <span className="ds-phone-only">₹1.44L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹15,35,347</span>
                                    <span className="ds-phone-only">₹15.35L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">13</th>
                                  <td>
                                    <span className="ds-web-only">₹1,37,309</span>
                                    <span className="ds-phone-only">₹1.37L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,32,609</span>
                                    <span className="ds-phone-only">₹1.33L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹13,98,038</span>
                                    <span className="ds-phone-only">₹13.98L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">14</th>
                                  <td>
                                    <span className="ds-web-only">₹1,50,189</span>
                                    <span className="ds-phone-only">₹1.5L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,19,728</span>
                                    <span className="ds-phone-only">₹1.2L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹12,47,849</span>
                                    <span className="ds-phone-only">₹12.48L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">15</th>
                                  <td>
                                    <span className="ds-web-only">₹1,64,278</span>
                                    <span className="ds-phone-only">₹1.64L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,05,640</span>
                                    <span className="ds-phone-only">₹1.06L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹10,83,571</span>
                                    <span className="ds-phone-only">₹10.84L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">16</th>
                                  <td>
                                    <span className="ds-web-only">₹1,79,689</span>
                                    <span className="ds-phone-only">₹1.8L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹90,229</span>
                                    <span className="ds-phone-only">₹90.23K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹9,03,882</span>
                                    <span className="ds-phone-only">₹9.04L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">17</th>
                                  <td>
                                    <span className="ds-web-only">₹1,96,545</span>
                                    <span className="ds-phone-only">₹1.97L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹73,373</span>
                                    <span className="ds-phone-only">₹73.37K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹7,07,338</span>
                                    <span className="ds-phone-only">₹7.07L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">18</th>
                                  <td>
                                    <span className="ds-web-only">₹2,14,982</span>
                                    <span className="ds-phone-only">₹2.15L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹54,936</span>
                                    <span className="ds-phone-only">₹54.94K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹4,92,356</span>
                                    <span className="ds-phone-only">₹4.92L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">19</th>
                                  <td>
                                    <span className="ds-web-only">₹2,35,149</span>
                                    <span className="ds-phone-only">₹2.35L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹34,769</span>
                                    <span className="ds-phone-only">₹34.77K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,57,207</span>
                                    <span className="ds-phone-only">₹2.57L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">20</th>
                                  <td>
                                    <span className="ds-web-only">₹2,57,207</span>
                                    <span className="ds-phone-only">₹2.57L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹12,711</span>
                                    <span className="ds-phone-only">₹12.71K</span>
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
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"emi\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":100000,\"max\":50000000,\"val\":2500000},{\"k\":\"rate\",\"f\":\"pct\",\"min\":5,\"max\":20,\"val\":9},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":30,\"val\":20}],\"head\":\"Monthly EMI\",\"hf\":\"inr\",\"sentence\":\"An EMI of {head} a month repays a loan of {amt} over {yrs} at {rate} a year. You pay {b} in interest, {sum} in all.\",\"names\":[\"Principal amount\",\"Total interest\"],\"bars\":\"Principal and interest paid by year\",\"k3\":[\"Balance\",3],\"dn\":\"interest\",\"cols\":[\"Year\",\"Principal paid\",\"Interest paid\",\"Balance\"],\"kn\":[\"Principal\",\"Interest\"]}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. Your lender’s EMI can differ because of fees, the day the loan starts and how it rounds. The rate is your assumption. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Work out your monthly instalment, the interest you will pay and the total cost of a loan before you borrow.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is an EMI Calculator?</h2>
              <p className="ds-prose">
                An equated monthly instalment (EMI) is the fixed amount you pay your lender every month until a loan is repaid. An EMI calculator works it out from the loan amount, the interest rate and the tenure, and shows the interest you pay over the life of the loan.
              </p>
              <p className="ds-prose">
                A ₹25 lakh loan over 20 years at 9% has an EMI of
                {' '}
                <b>₹22,493</b>
                . You repay ₹53,98,356 in all, of which ₹28,98,356 is interest, more than the amount borrowed.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the EMI Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the loan amount</b>
                    <p>The principal you plan to borrow.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the interest rate</b>
                    <p>The yearly rate the lender quotes.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Choose the tenure</b>
                    <p>The number of years you will take to repay it.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      The monthly EMI, the interest, the total payment and, for each year, how much of your payments went to principal and interest.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>EMI Formula: How a Loan EMI Is Calculated</h2>
              <p className="ds-prose">
                Loans use a reducing balance: each month interest is charged only on what is still owed.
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
                    is the number of monthly instalments.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                Worked out: P = ₹25,00,000, i = 0.75%, n = 240 gives an EMI of
                {' '}
                <b>₹22,493</b>
                . In the first years most of each EMI is interest; over time the share that repays principal grows.
              </p>
            </section>
            <section className="ds-section" id="returns-table">
              <h2>EMI for a 20-Year Loan</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Monthly EMI on a 20 year loan at different interest rates" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Monthly EMI on a 20 year loan at different interest rates</caption>
                    <thead>
                      <tr>
                        <th scope="col">Loan amount</th>
                        <th scope="col">8%</th>
                        <th scope="col">9%</th>
                        <th scope="col">10%</th>
                        <th scope="col">11%</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹10,00,000</th>
                        <td>₹8,364</td>
                        <td>₹8,997</td>
                        <td>₹9,650</td>
                        <td>₹10,322</td>
                      </tr>
                      <tr>
                        <th scope="row">₹25,00,000</th>
                        <td>₹20,911</td>
                        <td>₹22,493</td>
                        <td>₹24,126</td>
                        <td>₹25,805</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50,00,000</th>
                        <td>₹41,822</td>
                        <td>₹44,986</td>
                        <td>₹48,251</td>
                        <td>₹51,609</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,00,000</th>
                        <td>₹83,644</td>
                        <td>₹89,973</td>
                        <td>₹96,502</td>
                        <td>₹1,03,219</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                A small difference in rate matters over a long tenure. Compare lenders on the total interest, not just the EMI.
              </p>
            </section>
            <section className="ds-section" id="tenure">
              <h2>How the Tenure Changes the Total Interest</h2>
              <p className="ds-prose">
                For a ₹25 lakh loan at 9% a year, a longer tenure lowers the EMI but raises the interest you pay in all:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="EMI, total interest and total payment for a 25 lakh rupee loan at 9 percent for different tenures" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      EMI, total interest and total payment for a 25 lakh rupee loan at 9 percent for different tenures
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
                        <th scope="row">10 years</th>
                        <td>₹31,669</td>
                        <td>₹13,00,273</td>
                        <td>₹38,00,273</td>
                      </tr>
                      <tr>
                        <th scope="row">15 years</th>
                        <td>₹25,357</td>
                        <td>₹20,64,200</td>
                        <td>₹45,64,200</td>
                      </tr>
                      <tr>
                        <th scope="row">20 years</th>
                        <td>₹22,493</td>
                        <td>₹28,98,356</td>
                        <td>₹53,98,356</td>
                      </tr>
                      <tr>
                        <th scope="row">25 years</th>
                        <td>₹20,980</td>
                        <td>₹37,93,973</td>
                        <td>₹62,93,973</td>
                      </tr>
                      <tr>
                        <th scope="row">30 years</th>
                        <td>₹20,116</td>
                        <td>₹47,41,604</td>
                        <td>₹72,41,604</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Going from 20 to 30 years lowers the EMI a little but adds a large amount of interest. Choose the shortest tenure whose EMI you can pay comfortably.
              </p>
            </section>
            <section className="ds-section" id="points">
              <h2>How to Reduce Your EMI and the Interest You Pay</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--schedule"></i>
                  </span>
                  <div>
                    <h3>A shorter tenure</h3>
                    <p>
                      A shorter loan has a higher EMI but far less total interest. Move the tenure slider and watch the interest.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--account-balance-wallet"></i>
                  </span>
                  <div>
                    <h3>A larger down payment</h3>
                    <p>Borrowing less cuts the interest in proportion.</p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--check-circle"></i>
                  </span>
                  <div>
                    <h3>Part-prepayment</h3>
                    <p>
                      Paying extra when you can cuts the principal early, so interest is charged on less for the rest of the loan.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>A lower rate</h3>
                    <p>
                      Compare offers, and ask whether a lower rate is available if your credit profile improves.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="faq">
              <h2>EMI Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>How is EMI calculated?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      EMI = P × i × (1 + i)^n ÷ [(1 + i)^n − 1], where P is the loan, i is the monthly rate and n is the number of months.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Why is most of my early EMI interest?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Interest is charged on the outstanding balance, which is largest at the start. As the balance falls, the interest share falls and the principal share rises.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does a longer tenure lower my cost?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It lowers the EMI but raises the total interest, often by a lot. A shorter tenure costs less in all if you can afford the EMI.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does the calculator include processing fees?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. It covers only the principal and the interest. Add fees and charges from your loan offer.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I use it for a home, car or personal loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. The arithmetic is the same for any reducing-balance loan; enter that loan’s amount, rate and tenure.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is an amortisation schedule?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It is a table that shows, for each period, how much of your EMI repays the loan and how much is interest, and the balance left. The chart and the year-by-year table under the calculator show it for each year.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much is the EMI on a ₹50 lakh loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      At 9% a year for 20 years, the EMI on ₹50 lakh is ₹44,986, and the interest over the loan is ₹57,96,711. Rates differ by lender, so enter yours.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate the EMI of a car loan or a personal loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The formula is the same: EMI = P × r × (1 + r)^n ÷ ((1 + r)^n − 1), where P is the loan, r the monthly rate and n the months. Enter the loan amount, the rate and the tenure above.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What happens if I miss or delay an EMI?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The lender can charge a late fee and a penal interest, and a late payment can lower your credit score. Several misses can lead to action on the loan. Contact the lender early if you expect trouble.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What hidden charges can come with a loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Look for the processing fee, a charge for repaying early or closing the loan, late payment charges, document and valuation charges, and any insurance added to the loan. The EMI calculator does not include them.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can the EMI change during the loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      On a fixed-rate loan the EMI stays the same. On a floating-rate loan the lender changes the rate when its benchmark moves, and either your EMI or your tenure changes. Put the new rate into the calculator to see the effect.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is the interest on an EMI tax deductible?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Interest and principal on a home loan can qualify for deductions under the old tax regime, within limits. Other loans usually do not, unless used for a specific purpose. Check the current rules.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How can I reduce my EMI?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Choose a longer tenure, borrow less, or ask your lender to lower the rate. A longer tenure lowers the EMI but raises the total interest, so check both in the calculator. Prepaying part of the loan cuts the interest, and you can then keep the EMI or shorten the tenure.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What if my rate is floating?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The EMI or the tenure changes when the lender changes the rate. Try the calculator with a higher rate to see how much room you have.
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
                    <a href="/calculators/home-loan-emi-calculator">Home Loan EMI Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/car-loan-emi-calculator">Car Loan EMI Calculator</a>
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
                  <a href="/calculators/home-loan-emi-calculator">Home Loan EMI Calculator</a>
                </li>
                <li>
                  <a href="/calculators/car-loan-emi-calculator">Car Loan EMI Calculator</a>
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
                <span aria-current="page">EMI Calculator</span>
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
