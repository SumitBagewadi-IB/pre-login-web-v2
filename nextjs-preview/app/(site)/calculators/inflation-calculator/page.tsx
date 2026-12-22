import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/inflation-calculator/index.html  (preview address /calculators/inflation-calculator/)
export const metadata: Metadata = {
  title: "Inflation Calculator: Future Cost of Money | Indiabulls",
  description: "Free inflation calculator: see what rising prices do to your money. Enter an amount, an inflation rate and years for the future cost and buying power.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/inflation-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/inflation-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/inflation-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Inflation Calculator: Future Cost of Money | Indiabulls Securities",
    description: "Free inflation calculator: see what rising prices do to your money. Enter an amount, an inflation rate and years for the future cost and buying power.",
    url: "https://www.indiabullssecurities.com/calculators/inflation-calculator",
  },
  twitter: {
    card: "summary",
    title: "Inflation Calculator: Future Cost of Money | Indiabulls Securities",
    description: "Free inflation calculator: see what rising prices do to your money. Enter an amount, an inflation rate and years for the future cost and buying power.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/inflation-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/inflation-calculator\",\n   \"name\": \"Inflation Calculator: Future Cost of Money | Indiabulls\",\n   \"description\": \"Free inflation calculator: see what rising prices do to your money. Enter an amount, an inflation rate and years for the future cost and buying power.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/inflation-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/inflation-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/inflation-calculator#app\",\n   \"name\": \"Inflation Calculator\",\n   \"description\": \"Use this inflation calculator to see how much more the same things cost after some years, and what today’s money will buy then. Enter an amount, an inflation rate and the years.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/inflation-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/inflation-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Inflation Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/inflation-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is inflation in simple words?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Inflation is the rise in prices over time, so the same money buys less. If a basket of goods costs ₹100 today and ₹106 a year later, inflation was 6% over that year. It is why saving is not enough on its own; the money also has to grow.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate the future cost of something?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Multiply today’s price by (1 + inflation rate) once for every year: Cost then = P × (1 + r)^n. At 6% a year, something that costs ₹1,00,000 today costs ₹1,79,085 after 10 years and ₹3,20,714 after 20 years.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What will ₹1 lakh be worth in 20 years?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It depends on inflation. At an example 6% a year, ₹1,00,000 in 20 years buys only what ₹31,180 buys today. At 4% it is ₹45,639 and at 8% it is ₹21,455. These rates are examples, not forecasts.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate the inflation rate between two prices?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Use (new price ÷ old price)^(1 ÷ years) − 1. If something went from ₹250 to ₹400 in 10 years, the yearly rate is 4.81%. For the whole period, the rise is the new price ÷ old price − 1.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the real rate of return?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The real return is the return after inflation: (1 + nominal) ÷ (1 + inflation) − 1. If an investment earns 8% while prices rise 6%, the real return is 1.89%. It shows how much your buying power grows.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does a savings account beat inflation?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Only if the interest it pays is higher than inflation after tax, which is for you to check against your own account’s rate and the latest published inflation. At an example 3% return and 6% inflation, ₹10 lakh grows to ₹13,43,916 in 10 years but buys what ₹7,50,436 buys today.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What inflation rate should I use?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"There is no single right rate. Many people test a lower, a middle and a higher rate, such as 4%, 6% and 8% as examples, and look at the latest published inflation data for guidance. For a goal such as education, use a rate that fits that cost.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much raise do I need to keep up with inflation?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Your pay has to grow by about the inflation rate every year just to buy the same things. At an example 6% a year, a salary of ₹10,00,000 has to reach ₹17,90,848 in 10 years. Anything less is a fall in buying power.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How long does it take for prices to double?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"About 72 divided by the inflation rate. At an example 6% a year, prices double in 11.9 years. At 4% it takes 17.7 years and at 8% it takes 9.0 years. The Compound Interest Calculator uses the same arithmetic for money that grows.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is purchasing power?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It is how much you can buy with a given amount of money. When prices rise, purchasing power falls. ₹1,00,000 today has the purchasing power of ₹1,00,000 only today; in 10 years at an example 6% inflation, it buys what ₹55,839 buys now.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does this calculator use the official inflation rate?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. It uses the single rate you type and applies it to every year. It does not read any published price index, so enter a rate you have chosen or looked up yourself, and test a few.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is inflation the same for everyone?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. Official figures average many prices, but your spending is your own. Education, healthcare, rent and food can rise faster or slower than the average, so a rate that fits your basket gives a better plan than a general one.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How does inflation affect retirement planning?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Retirement can last decades, so spending that is ₹50,000 a month today has to grow with prices. The Retirement Calculator applies inflation to your spending to size the corpus you need.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is inflation different from the interest rate?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Interest is what your money earns. Inflation is what rising prices take away from its buying power. When interest is higher than inflation the real return is positive, and when it is lower the real return is negative.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Inflation Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Inflation Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Inflation Calculator
                  {' '}
                  <span>Future Cost and Value of Money</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/goal-planning-calculator">Goal Planning</a>
              <a href="/calculators/retirement-calculator">Retirement</a>
              <a href="/calculators/inflation-calculator" aria-current="page">Inflation</a>
              <a href="/calculators/sip-calculator">SIP</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Inflation Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is inflation</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#cost-table">Cost in the future</a>
                  <a href="#real-return">Real return</a>
                  <a href="#beat">Why savings must beat inflation</a>
                  <a href="#doubling">Prices doubling</a>
                  <a href="#uses">Where it matters</a>
                  <a href="#leaves-out">What it leaves out</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">Inflation Calculator</h2>
              <div className="ds-card ds-calculator is-cost" data-ds-calculator="infl">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Cost of the same things after 10 years</span>
                        <b data-o="head">₹1,79,085</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      At 6% a year, what costs ₹1,00,000 today costs about ₹1,79,085 in 10 years. Put another way, ₹1,00,000 would then buy only what ₹55,839 buys now.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-legend-card" data-ds-linked="">
                        <div className="ds-donut ds-donut--lg" role="img" aria-label="Amount today ₹1,00,000, Extra needed ₹79,085">
                          <svg viewBox="0 0 36 36" aria-hidden="true">
                            <circle className="ds-donut-track" cx="18" cy="18" r="15.9155" pathLength="100" />
                            <circle className="ds-donut-slice ds-donut-slice--1" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "55.84", "--o": "0.00"}} />
                            <circle className="ds-donut-slice ds-donut-slice--2" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "44.16", "--o": "55.84"}} />
                          </svg>
                          <div className="ds-donut-label">
                            <b data-o="share">44.2%</b>
                            <span data-o="dn">more</span>
                          </div>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="n-0">Amount today</span>
                            <b className="ds-legend-value" data-o="v-0">₹1,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="n-1">Extra needed</span>
                            <b className="ds-legend-value" data-o="v-1">₹79,085</b>
                          </li>
                        </ul>
                      </div>
                      <p className="ds-calculator-sum">
                        <span>What today's amount buys then</span>
                        <b data-o="sum">₹55,839</b>
                      </p>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Amount today</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹1 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="1000" max="100000000" defaultValue="100000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Amount today, slider" min="0" max="1000" step="1" defaultValue="400" data-log="" aria-valuetext="100000" style={{"--p": "40.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,000</span>
                        <span>₹10,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rate">Inflation rate (p.a.)</label>
                      <div className="ds-field-control">
                        <input id="c-rate" type="number" inputMode="decimal" step="any" min="1" max="15" defaultValue="6" data-in="rate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Inflation rate (p.a.), slider" min="1" max="15" step="0.5" defaultValue="6" style={{"--p": "35.71%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1%</span>
                        <span>15%</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-yrs">Time period</label>
                      <div className="ds-field-control">
                        <input id="c-yrs" type="number" inputMode="decimal" step="any" min="1" max="50" defaultValue="10" data-in="yrs" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Time period, slider" min="1" max="50" step="1" defaultValue="10" style={{"--p": "18.37%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1 Yr</span>
                        <span>50 Yr</span>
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
                          <span data-o="kn-a">Today</span>
                          <div>
                            <b data-o="k-a">₹1L</b>
                          </div>
                        </button>
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--pro" data-series="b" aria-pressed="true">
                          <span data-o="kn-b">Extra cost</span>
                          <div>
                            <b data-o="k-b">₹79.08K</b>
                          </div>
                        </button>
                        <p className="ds-bar-chart-margin">
                          <span>Cost then</span>
                          <span>
                            <b data-o="k-t">₹1.79L</b>
                          </span>
                        </p>
                      </div>
                      <div className="ds-bar-chart-plot" role="group" aria-label="Amount today and extra needed by year, by year">
                        <div className="ds-bar-chart-grid" aria-hidden="true" data-o="grid">
                          <span style={{"--i": "0"}}>0</span>
                          <span style={{"--i": "1"}}>25K</span>
                          <span style={{"--i": "2"}}>50K</span>
                          <span style={{"--i": "3"}}>75K</span>
                          <span style={{"--i": "4"}}>1L</span>
                        </div>
                        <div className="ds-bar-chart-cols" data-o="bars">
                          <button type="button" aria-pressed="false" aria-label="Year 2: Amount today ₹1,00,000, Extra needed ₹12,360" style={{"--r": "1.0000", "--p": "0.1236"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 2</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 4: Amount today ₹1,00,000, Extra needed ₹26,248" style={{"--r": "1.0000", "--p": "0.2625"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 4</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 6: Amount today ₹1,00,000, Extra needed ₹41,852" style={{"--r": "1.0000", "--p": "0.4185"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 6</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 8: Amount today ₹1,00,000, Extra needed ₹59,385" style={{"--r": "1.0000", "--p": "0.5938"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 8</span>
                          </button>
                          <button type="button" aria-pressed="true" aria-label="Year 10: Amount today ₹1,00,000, Extra needed ₹79,085" style={{"--r": "1.0000", "--p": "0.7908"}}>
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
                          <div className="ds-table ds-table--even" role="region" aria-label="Inflation Calculator: year by year" tabIndex={0}>
                            <table>
                              <caption className="ds-sr-only">Inflation Calculator: year by year</caption>
                              <thead>
                                <tr>
                                  <th scope="col">Year</th>
                                  <th scope="col">Today</th>
                                  <th scope="col" data-o="th-2">Extra needed</th>
                                  <th scope="col">Cost then</th>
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
                                    <span className="ds-web-only">₹6,000</span>
                                    <span className="ds-phone-only">₹6K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,06,000</span>
                                    <span className="ds-phone-only">₹1.06L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">2</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹12,360</span>
                                    <span className="ds-phone-only">₹12.36K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,12,360</span>
                                    <span className="ds-phone-only">₹1.12L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">3</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹19,102</span>
                                    <span className="ds-phone-only">₹19.1K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,19,102</span>
                                    <span className="ds-phone-only">₹1.19L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">4</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹26,248</span>
                                    <span className="ds-phone-only">₹26.25K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,26,248</span>
                                    <span className="ds-phone-only">₹1.26L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">5</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹33,823</span>
                                    <span className="ds-phone-only">₹33.82K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,33,823</span>
                                    <span className="ds-phone-only">₹1.34L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">6</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹41,852</span>
                                    <span className="ds-phone-only">₹41.85K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,41,852</span>
                                    <span className="ds-phone-only">₹1.42L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">7</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹50,363</span>
                                    <span className="ds-phone-only">₹50.36K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,50,363</span>
                                    <span className="ds-phone-only">₹1.5L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">8</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹59,385</span>
                                    <span className="ds-phone-only">₹59.38K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,59,385</span>
                                    <span className="ds-phone-only">₹1.59L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">9</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹68,948</span>
                                    <span className="ds-phone-only">₹68.95K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,68,948</span>
                                    <span className="ds-phone-only">₹1.69L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">10</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹79,085</span>
                                    <span className="ds-phone-only">₹79.08K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,79,085</span>
                                    <span className="ds-phone-only">₹1.79L</span>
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
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"infl\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":1000,\"max\":100000000,\"val\":100000},{\"k\":\"rate\",\"f\":\"pct\",\"min\":1,\"max\":15,\"val\":6},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":50,\"val\":10}],\"head\":\"Cost of the same things after {yrs}\",\"hf\":\"inr\",\"sentence\":\"At {rate} a year, what costs {amt} today costs about {head} in {yrs}. Put another way, {amt} would then buy only what {sum} buys now.\",\"names\":[\"Amount today\",\"Extra needed\"],\"bars\":\"Amount today and extra needed by year\",\"k3\":[\"Cost then\",3],\"dn\":\"more\",\"cols\":[\"Year\",\"Today\",\"Extra needed\",\"Cost then\"],\"kn\":[\"Today\",\"Extra cost\"]}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. The calculator applies one steady inflation rate that you enter. Real prices rise unevenly and differ from person to person, and the rates on this page are examples, not an official figure. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this inflation calculator to see how much more the same things cost after some years, and what today’s money will buy then. Enter an amount, an inflation rate and the years.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is Inflation, and What Does It Do to Your Money?</h2>
              <p className="ds-prose">
                Inflation is the general rise in prices over time. When prices rise, the same amount of money buys fewer things, so the value of money, its buying power, falls even though the number on a bank statement does not change.
              </p>
              <p className="ds-prose">
                An inflation calculator works in both directions. It shows what something that costs ₹1,00,000 today could cost in the future, and what ₹1,00,000 in the future would be worth in today’s terms. At an example 6% a year, the same things cost
                {' '}
                <b>₹1,79,085</b>
                {' '}
                after 10 years, and ₹1,00,000 then buys only what
                {' '}
                <b>₹55,839</b>
                {' '}
                buys now.
              </p>
              <p className="ds-asof">
                The 6% is an example, not a forecast or an official figure. Use a rate you can defend, and test a lower and a higher one.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the Inflation Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter an amount</b>
                    <p>What something costs today, or a sum you hold, from ₹1,000 to ₹10 crore.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the inflation rate</b>
                    <p>The yearly rate of price rise to test, from 1% to 15%.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Choose the years</b>
                    <p>How far ahead to look, from 1 to 50 years.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      The future cost, the extra you will need, what today’s amount buys then, and a table for every year.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>Inflation Formula: Future Cost and Buying Power</h2>
              <p className="ds-prose">
                Prices compound like interest does, so the future cost and the value of today’s money are:
              </p>
              <p className="ds-card ds-calculator-formula">
                Cost then = P × (1 + r)
                <sup>n</sup>
                {' '}
                {"    Buys then = P ÷ (1 + r)"}
                <sup>n</sup>
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>P</b>
                    {' '}
                    is the amount today.
                  </li>
                  <li>
                    <b>r</b>
                    {' '}
                    is the yearly inflation rate as a decimal.
                  </li>
                  <li>
                    <b>n</b>
                    {' '}
                    is the number of years.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                Worked out for ₹1,00,000 at 6% for 10 years: ₹1,00,000 × (1.06)
                <sup>10</sup>
                {' '}
                =
                {' '}
                <b>₹1,79,085</b>
                , and ₹1,00,000 ÷ (1.06)
                <sup>10</sup>
                {' '}
                =
                {' '}
                <b>₹55,839</b>
                . The two answers are not the same, because they ask different questions: how much more will I need, and how much will I have, in today’s terms.
              </p>
              <h3>Finding the inflation rate between two prices</h3>
              <p className="ds-prose">
                If you know a price then and now, the yearly rate is (new ÷ old)
                <sup>1 ÷ n</sup>
                {' '}
                − 1. Suppose an item that cost ₹250 now costs ₹400 after 10 years: (400 ÷ 250)
                <sup>0.1</sup>
                {' '}
                − 1 =
                {' '}
                <b>4.81%</b>
                {' '}
                a year.
              </p>
            </section>
            <section className="ds-section" id="cost-table">
              <h2>What ₹1 Lakh of Spending Costs in 10, 20 and 30 Years</h2>
              <p className="ds-prose">
                What costs ₹1,00,000 today would cost the amount below at three example inflation rates:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The future cost of what one lakh rupees buys today" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The future cost of what one lakh rupees buys today</caption>
                    <thead>
                      <tr>
                        <th scope="col">Example rate</th>
                        <th scope="col">After 10 years</th>
                        <th scope="col">After 20 years</th>
                        <th scope="col">After 30 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">4% a year</th>
                        <td>₹1,48,024</td>
                        <td>₹2,19,112</td>
                        <td>₹3,24,340</td>
                      </tr>
                      <tr>
                        <th scope="row">6% a year</th>
                        <td>₹1,79,085</td>
                        <td>₹3,20,714</td>
                        <td>₹5,74,349</td>
                      </tr>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>₹2,15,892</td>
                        <td>₹4,66,096</td>
                        <td>₹10,06,266</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <h3>What ₹1 lakh will buy then</h3>
              <p className="ds-prose">
                The other side: ₹1,00,000 saved today will not stretch as far. It will buy only what the amount below buys now:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="What one lakh rupees will buy in future, in today’s rupees" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">What one lakh rupees will buy in future, in today’s rupees</caption>
                    <thead>
                      <tr>
                        <th scope="col">Example rate</th>
                        <th scope="col">After 10 years</th>
                        <th scope="col">After 20 years</th>
                        <th scope="col">After 30 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">4% a year</th>
                        <td>₹67,556</td>
                        <td>₹45,639</td>
                        <td>₹30,832</td>
                      </tr>
                      <tr>
                        <th scope="row">6% a year</th>
                        <td>₹55,839</td>
                        <td>₹31,180</td>
                        <td>₹17,411</td>
                      </tr>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>₹46,319</td>
                        <td>₹21,455</td>
                        <td>₹9,938</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                At 6% a year, 83% of the buying power of a sum left untouched is gone after 30 years.
              </p>
            </section>
            <section className="ds-section" id="real-return">
              <h2>Real Return vs Nominal Return</h2>
              <p className="ds-prose">
                The nominal return is the rate your money earns. The real return is what is left after inflation, the growth in what you can actually buy. It is not simply one rate minus the other; the exact form is (1 + nominal) ÷ (1 + inflation) − 1.
              </p>
              <p className="ds-prose">
                A nominal 8% with 6% inflation gives a real return of (1.08 ÷ 1.06) − 1 =
                {' '}
                <b>1.89%</b>
                , a little less than the 2% that subtracting gives.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Real return for different nominal returns and inflation rates" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Real return for different nominal returns and inflation rates</caption>
                    <thead>
                      <tr>
                        <th scope="col">Nominal return</th>
                        <th scope="col">Inflation 4%</th>
                        <th scope="col">Inflation 6%</th>
                        <th scope="col">Inflation 8%</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">4% a year</th>
                        <td>0.00%</td>
                        <td>−1.89%</td>
                        <td>−3.70%</td>
                      </tr>
                      <tr>
                        <th scope="row">6% a year</th>
                        <td>+1.92%</td>
                        <td>0.00%</td>
                        <td>−1.85%</td>
                      </tr>
                      <tr>
                        <th scope="row">7% a year</th>
                        <td>+2.88%</td>
                        <td>+0.94%</td>
                        <td>−0.93%</td>
                      </tr>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>+3.85%</td>
                        <td>+1.89%</td>
                        <td>0.00%</td>
                      </tr>
                      <tr>
                        <th scope="row">10% a year</th>
                        <td>+5.77%</td>
                        <td>+3.77%</td>
                        <td>+1.85%</td>
                      </tr>
                      <tr>
                        <th scope="row">12% a year</th>
                        <td>+7.69%</td>
                        <td>+5.66%</td>
                        <td>+3.70%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                A minus sign means your money buys less each year even though the balance grows. The rates are examples to test, not what any product pays.
              </p>
            </section>
            <section className="ds-section" id="beat">
              <h2>Why Your Savings Need to Beat Inflation</h2>
              <p className="ds-prose">
                Money that earns less than inflation shrinks in buying power. Take ₹10,00,000 held for 10 years while prices rise at an example 6% a year, at four example returns:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="What ten lakh rupees is worth after 10 years at different returns, with 6 percent inflation" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      What ten lakh rupees is worth after 10 years at different returns, with 6 percent inflation
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Return</th>
                        <th scope="col">Balance after 10 years</th>
                        <th scope="col">Worth in today’s rupees</th>
                        <th scope="col">Buying power</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">3% a year</th>
                        <td>₹13,43,916</td>
                        <td>₹7,50,436</td>
                        <td>−24.96%</td>
                      </tr>
                      <tr>
                        <th scope="row">5% a year</th>
                        <td>₹16,28,895</td>
                        <td>₹9,09,566</td>
                        <td>−9.04%</td>
                      </tr>
                      <tr>
                        <th scope="row">6% a year</th>
                        <td>₹17,90,848</td>
                        <td>₹10,00,000</td>
                        <td>0.00%</td>
                      </tr>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>₹21,58,925</td>
                        <td>₹12,05,532</td>
                        <td>+20.55%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                At 3% the balance grows to ₹13,43,916, yet that buys only what ₹7,50,436 buys today. Only a return above inflation adds to your buying power. Compare options with the
                {' '}
                <a className="ds-link" href="/calculators/fd-calculator">FD Calculator</a>
                {' '}
                and the
                {' '}
                <a className="ds-link" href="/calculators/lumpsum-calculator">Lumpsum Calculator</a>
                , and remember that tax lowers the return you keep.
              </p>
              <p className="ds-asof">
                A higher return usually comes with more risk. A calculator can show the gap; it cannot tell you which product to choose.
              </p>
            </section>
            <section className="ds-section" id="doubling">
              <h2>How Fast Do Prices Double? And What Raise Keeps Pace?</h2>
              <p className="ds-prose">
                Prices double when the total rise reaches 100%, which takes about 72 ÷ the rate years. The exact time at some example rates:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Years for prices to double at different inflation rates" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Years for prices to double at different inflation rates</caption>
                    <thead>
                      <tr>
                        <th scope="col">Inflation rate</th>
                        <th scope="col">Years for prices to double</th>
                        <th scope="col">A ₹10 lakh salary has to become</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">3% a year</th>
                        <td>23.4 years</td>
                        <td>₹13,43,916 in 10 years</td>
                      </tr>
                      <tr>
                        <th scope="row">4% a year</th>
                        <td>17.7 years</td>
                        <td>₹14,80,244 in 10 years</td>
                      </tr>
                      <tr>
                        <th scope="row">6% a year</th>
                        <td>11.9 years</td>
                        <td>₹17,90,848 in 10 years</td>
                      </tr>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>9.0 years</td>
                        <td>₹21,58,925 in 10 years</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The last column is the salary that buys the same things in 10 years, a rise of 79% at 6% inflation. A raise smaller than inflation is a cut in what you can buy.
              </p>
            </section>
            <section className="ds-section" id="uses">
              <h2>Where Inflation Matters Most in Your Plans</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--star"></i>
                  </span>
                  <div>
                    <h3>Goals</h3>
                    <p>
                      A goal that costs ₹25 lakh today costs more on the day you pay for it. The
                      {' '}
                      <a className="ds-link" href="/calculators/goal-planning-calculator">Goal Planning Calculator</a>
                      {' '}
                      adds inflation before it works out the monthly amount.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--schedule"></i>
                  </span>
                  <div>
                    <h3>Retirement</h3>
                    <p>
                      Spending has to keep up for decades after you stop earning. The
                      {' '}
                      <a className="ds-link" href="/calculators/retirement-calculator">Retirement Calculator</a>
                      {' '}
                      sizes the corpus with inflation.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--download"></i>
                  </span>
                  <div>
                    <h3>Withdrawals</h3>
                    <p>
                      A fixed monthly income buys less every year. Check yours with the
                      {' '}
                      <a className="ds-link" href="/calculators/swp-calculator">SWP Calculator</a>
                      .
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--lock"></i>
                  </span>
                  <div>
                    <h3>Fixed returns</h3>
                    <p>
                      A deposit with a fixed rate is safe from market falls but not from inflation. Compare its rate with the real return table above.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the Inflation Calculator Leaves Out</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>One steady rate.</b>
                    {' '}
                    Real inflation moves up and down from year to year. The calculator applies the rate you enter to every year.
                  </li>
                  <li>
                    <b>Your own inflation.</b>
                    {' '}
                    Prices of education, healthcare, rent, fuel and food rise at different rates, and your basket differs from anyone else’s. Pick a rate that fits what you are planning for.
                  </li>
                  <li>
                    <b>Any official index.</b>
                    {' '}
                    The calculator does not use a published price index. If you want a recent figure, look up the latest published data.
                  </li>
                  <li>
                    <b>Your income.</b>
                    {' '}
                    Salaries and business income can rise with prices, which changes how much of a rise you actually feel.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>Inflation Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is inflation in simple words?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Inflation is the rise in prices over time, so the same money buys less. If a basket of goods costs ₹100 today and ₹106 a year later, inflation was 6% over that year. It is why saving is not enough on its own; the money also has to grow.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate the future cost of something?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Multiply today’s price by (1 + inflation rate) once for every year: Cost then = P × (1 + r)^n. At 6% a year, something that costs ₹1,00,000 today costs ₹1,79,085 after 10 years and ₹3,20,714 after 20 years.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What will ₹1 lakh be worth in 20 years?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It depends on inflation. At an example 6% a year, ₹1,00,000 in 20 years buys only what ₹31,180 buys today. At 4% it is ₹45,639 and at 8% it is ₹21,455. These rates are examples, not forecasts.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate the inflation rate between two prices?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Use (new price ÷ old price)^(1 ÷ years) − 1. If something went from ₹250 to ₹400 in 10 years, the yearly rate is 4.81%. For the whole period, the rise is the new price ÷ old price − 1.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the real rate of return?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The real return is the return after inflation: (1 + nominal) ÷ (1 + inflation) − 1. If an investment earns 8% while prices rise 6%, the real return is 1.89%. It shows how much your buying power grows.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does a savings account beat inflation?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Only if the interest it pays is higher than inflation after tax, which is for you to check against your own account’s rate and the latest published inflation. At an example 3% return and 6% inflation, ₹10 lakh grows to ₹13,43,916 in 10 years but buys what ₹7,50,436 buys today.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What inflation rate should I use?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      There is no single right rate. Many people test a lower, a middle and a higher rate, such as 4%, 6% and 8% as examples, and look at the latest published inflation data for guidance. For a goal such as education, use a rate that fits that cost.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much raise do I need to keep up with inflation?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Your pay has to grow by about the inflation rate every year just to buy the same things. At an example 6% a year, a salary of ₹10,00,000 has to reach ₹17,90,848 in 10 years. Anything less is a fall in buying power.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How long does it take for prices to double?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      About 72 divided by the inflation rate. At an example 6% a year, prices double in 11.9 years. At 4% it takes 17.7 years and at 8% it takes 9.0 years. The
                      {' '}
                      <a className="ds-link" href="/calculators/compound-interest-calculator">Compound Interest Calculator</a>
                      {' '}
                      uses the same arithmetic for money that grows.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is purchasing power?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It is how much you can buy with a given amount of money. When prices rise, purchasing power falls. ₹1,00,000 today has the purchasing power of ₹1,00,000 only today; in 10 years at an example 6% inflation, it buys what ₹55,839 buys now.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does this calculator use the official inflation rate?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. It uses the single rate you type and applies it to every year. It does not read any published price index, so enter a rate you have chosen or looked up yourself, and test a few.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is inflation the same for everyone?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. Official figures average many prices, but your spending is your own. Education, healthcare, rent and food can rise faster or slower than the average, so a rate that fits your basket gives a better plan than a general one.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How does inflation affect retirement planning?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Retirement can last decades, so spending that is ₹50,000 a month today has to grow with prices. The
                      {' '}
                      <a className="ds-link" href="/calculators/retirement-calculator">Retirement Calculator</a>
                      {' '}
                      applies inflation to your spending to size the corpus you need.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is inflation different from the interest rate?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Interest is what your money earns. Inflation is what rising prices take away from its buying power. When interest is higher than inflation the real return is positive, and when it is lower the real return is negative.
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
                <span aria-current="page">Inflation Calculator</span>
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
