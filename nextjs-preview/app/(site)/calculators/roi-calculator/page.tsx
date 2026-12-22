import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/roi-calculator/index.html  (preview address /calculators/roi-calculator/)
export const metadata: Metadata = {
  title: "ROI Calculator: Return on Investment and CAGR | Indiabulls",
  description: "Free ROI calculator: enter the amount invested, the final value and the years to find your return on investment as a percentage and as a yearly rate.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/roi-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/roi-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/roi-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "ROI Calculator: Return on Investment and CAGR | Indiabulls Securities",
    description: "Free ROI calculator: enter the amount invested, the final value and the years to find your return on investment as a percentage and as a yearly rate.",
    url: "https://www.indiabullssecurities.com/calculators/roi-calculator",
  },
  twitter: {
    card: "summary",
    title: "ROI Calculator: Return on Investment and CAGR | Indiabulls Securities",
    description: "Free ROI calculator: enter the amount invested, the final value and the years to find your return on investment as a percentage and as a yearly rate.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/roi-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/roi-calculator\",\n   \"name\": \"ROI Calculator: Return on Investment and CAGR | Indiabulls\",\n   \"description\": \"Free ROI calculator: enter the amount invested, the final value and the years to find your return on investment as a percentage and as a yearly rate.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/roi-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/roi-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/roi-calculator#app\",\n   \"name\": \"ROI Calculator\",\n   \"description\": \"Use this ROI calculator to find the return on an investment: enter what you put in, what it became and how long it took, and see the total gain and the yearly rate.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/roi-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/roi-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"ROI Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/roi-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is ROI?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"ROI, or return on investment, is the profit or loss from an investment as a percentage of the money you put in. A positive ROI means a gain and a negative ROI a loss. It tells you how much you made relative to cost, but not how long it took.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the formula for ROI?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"ROI = (final value − amount invested) ÷ amount invested × 100. For ₹1,00,000 that became ₹1,50,000, it is (₹1,50,000 − ₹1,00,000) ÷ ₹1,00,000 × 100 = 50.00%. Use the rupees you actually put in and got back.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate ROI as a percentage?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Subtract the amount invested from the final value, divide by the amount invested and multiply by 100. For ₹1,00,000 growing to ₹1,50,000, the gain is ₹50,000, and dividing by ₹1,00,000 gives 50.00%. The calculator above does it as you type.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between ROI and annualised return?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"ROI is the total gain with no sense of time. Annualised return is the steady yearly rate behind it. A 50.00% ROI over 3 years is 14.47% a year, while the same ROI over 10 years is 4.14% a year.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is a higher ROI always better?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. ROI ignores the time taken and the risk. An option that returns 40% in 2 years has a yearly rate of 18.32%, while one that returns 60% in 5 years has 9.86%. The higher ROI is the lower yearly rate.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What does a negative ROI mean?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It means the final value is below what you invested, so you made a loss. ₹1,00,000 that fell to ₹80,000 has an ROI of −20.00%. To recover you would need a gain of 25% on the smaller amount, not the same percentage.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate the ROI on shares?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Add what you spent to buy, including brokerage and charges, as the amount invested. Use the sale proceeds plus any dividends received as the final value. If you bought in several lots, the stock average calculator gives your average buy price.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate the ROI on property?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Count the purchase price plus buying costs and upkeep as the amount invested, and the sale price plus rent received as the final value. It is an approximation, because the rent came in over time, so for exactness list each flow in a spreadsheet XIRR.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I use ROI for a mutual fund SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Not accurately. A SIP’s instalments go in at different dates, so each is invested for a different time and a single ROI hides that. Use the mutual fund returns calculator, which finds the yearly return for equal monthly instalments.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate ROI in Excel or Google Sheets?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Put the amount invested in one cell and the final value in another, then type =(B1-A1)/A1 in a third and format it as a percentage. For the yearly rate use =(B1/A1)^(1/years)-1, with the years in place of the word. Here A1 is the amount invested and B1 the final value.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much gain do I need to recover a 20% loss?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A gain of 25%, because the gain is applied to the smaller amount. ₹1,00,000 that falls to ₹80,000 needs ₹20,000 more, which is 25% of ₹80,000. A 50% fall needs a 100% gain.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does ROI include inflation, tax and costs?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Not unless you put them in. The calculator uses the two amounts you give it. Add buying costs to the amount invested, add income to the final value, and take off tax and selling costs. Inflation needs a separate step, as in the table above.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is a good ROI?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"There is no single number, because it depends on the asset, the risk, the period and what else the money could have done. Compare the yearly rate with a relevant benchmark, a fixed deposit rate and inflation over the same period.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">ROI Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="ROI Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  ROI Calculator
                  {' '}
                  <span>Return on Investment and Yearly Rate</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/roi-calculator" aria-current="page">ROI</a>
              <a href="/calculators/cagr-calculator">CAGR</a>
              <a href="/calculators/mutual-fund-returns-calculator">Mutual Fund Returns</a>
              <a href="/calculators/xirr-calculator">XIRR</a>
              <a href="/calculators/lumpsum-calculator">Lumpsum</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>ROI Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is ROI</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#roi-vs-yearly">ROI vs yearly rate</a>
                  <a href="#misleads">Why ROI alone misleads</a>
                  <a href="#loss">Loss and break-even</a>
                  <a href="#inflation">ROI and inflation</a>
                  <a href="#uses">Where it is used</a>
                  <a href="#mistakes">Mistakes to avoid</a>
                  <a href="#compare">ROI vs other measures</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">ROI Calculator</h2>
              <div className="ds-card ds-calculator has-pl" data-ds-calculator="roi">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Return on investment</span>
                        <b data-o="head">50.00%</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      An investment of ₹1,00,000 that became ₹1,50,000 after 3 years is a gain of ₹50,000. That is a return on investment of 50.00%, or 14.47% a year.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-calculator-split" data-split="">
                        <div className="ds-bar ds-bar--split" role="img" aria-label="Amount invested ₹1,00,000, Gain ₹50,000">
                          <i style={{"--v": "66.67%"}}></i>
                          <i style={{"--v": "33.33%"}}></i>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="sn-0">Amount invested</span>
                            <b className="ds-legend-value" data-o="sv-0">₹1,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="sn-1">Gain</span>
                            <b className="ds-legend-value" data-o="sv-1">₹50,000</b>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-0">Amount invested</span>
                          <b data-o="t-0">₹1,00,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-1">Final value</span>
                          <b data-o="t-1">₹1,50,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-2">Profit or loss</span>
                          <b data-o="t-2">₹50,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-3">Return on investment (ROI)</span>
                          <b data-o="t-3">50.00%</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-4">Annualised return (CAGR)</span>
                          <b data-o="t-4">14.47%</b>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Amount invested</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹1 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="1000" max="100000000" defaultValue="100000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Amount invested, slider" min="0" max="1000" step="1" defaultValue="400" data-log="" aria-valuetext="100000" style={{"--p": "40.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,000</span>
                        <span>₹10,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-fin">Final value</label>
                      <small className="ds-slider-hint" data-o="hint-fin">₹1.5 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-fin" type="number" inputMode="decimal" step="any" min="1000" max="200000000" defaultValue="150000" data-in="fin" />
                      </div>
                      <input type="range" aria-label="Final value, slider" min="0" max="1000" step="1" defaultValue="411" data-log="" aria-valuetext="150000" style={{"--p": "41.10%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,000</span>
                        <span>₹20,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-yrs">Holding period</label>
                      <div className="ds-field-control">
                        <input id="c-yrs" type="number" inputMode="decimal" step="any" min="1" max="50" defaultValue="3" data-in="yrs" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Holding period, slider" min="1" max="50" step="1" defaultValue="3" style={{"--p": "4.08%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1 Yr</span>
                        <span>50 Yr</span>
                      </small>
                    </div>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"roi\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":1000,\"max\":100000000,\"val\":100000},{\"k\":\"fin\",\"f\":\"inr\",\"min\":1000,\"max\":200000000,\"val\":150000},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":50,\"val\":3}],\"head\":\"{hl}\",\"hf\":\"spct\",\"sentence\":\"An investment of {amt} that became {fin} after {yrs} is a {gl} of {pabs}. That is a return on investment of {head}, or {cagr} a year.\"}" }} />
              </div>
              <p className="ds-asof">
                ROI is a total gain with no sense of time, and the yearly rate shown is a smoothed average. Add income you received to the final value, and take off costs and tax, to see the return you kept. Past returns do not guarantee future returns. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this ROI calculator to find the return on an investment: enter what you put in, what it became and how long it took, and see the total gain and the yearly rate.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is an ROI Calculator?</h2>
              <p className="ds-prose">
                An ROI calculator works out the return on investment: the profit or loss as a percentage of the money you put in. You enter the amount invested, what it is worth now or what you sold it for, and the number of years you held it.
              </p>
              <p className="ds-prose">
                If ₹1,00,000 became ₹1,50,000 after 3 years, the profit is ₹50,000 and the ROI is
                {' '}
                <b>50.00%</b>
                . The calculator also gives the yearly rate that gets there,
                {' '}
                <b>14.47%</b>
                , because 50% over three years is a very different thing from 50% in one.
              </p>
              <p className="ds-prose">
                ROI suits any one-time investment, from a share or a mutual fund to a property or a business project, wherever you know the cost and the outcome. For money added on several dates, use the
                {' '}
                <a className="ds-link" href="/calculators/xirr-calculator">XIRR Calculator</a>
                {' '}
                or the
                {' '}
                <a className="ds-link" href="/calculators/mutual-fund-returns-calculator">Mutual Fund Returns Calculator</a>
                .
              </p>
              <p className="ds-asof">
                ROI looks back at what happened. It says nothing about what an investment will do next.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the ROI Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the amount invested</b>
                    <p>The total you put in, including any cost of buying.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the final value</b>
                    <p>
                      What it is worth now or the amount you got when you sold. Add any income you received along the way, such as dividends, interest or rent.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the holding period</b>
                    <p>The number of whole years between the two. The calculator takes 1 to 50 years.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      See the profit or loss, the ROI as a percentage, and the annualised return (CAGR) that links the start to the end.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>ROI Formula: How to Calculate Return on Investment</h2>
              <p className="ds-card ds-calculator-formula">ROI = ( Final value − Amount invested ) ÷ Amount invested × 100</p>
              <p className="ds-prose">
                Worked out: ( ₹1,50,000 − ₹1,00,000 ) ÷ ₹1,00,000 × 100 =
                {' '}
                <b>50.00%</b>
                . A negative answer means a loss.
              </p>
              <p className="ds-prose">
                ROI ignores time. To compare investments held for different periods, turn it into a yearly rate with the compound annual growth rate:
              </p>
              <p className="ds-card ds-calculator-formula">
                Annualised return = ( Final value ÷ Amount invested )
                <sup>1 ÷ years</sup>
                {' '}
                − 1
              </p>
              <p className="ds-prose">
                Worked out: (₹1,50,000 ÷ ₹1,00,000)
                <sup>1/3</sup>
                {' '}
                − 1 =
                {' '}
                <b>14.47%</b>
                {' '}
                a year. Dividing the ROI by the years gives 16.67%, which is too high because it ignores that each year’s gain also earns the next. That is why the yearly rate is the fair one to compare.
              </p>
            </section>
            <section className="ds-section" id="roi-vs-yearly">
              <h2>The Same ROI Over Different Periods</h2>
              <p className="ds-prose">
                ₹1,00,000 that becomes ₹1,50,000 is a 50.00% ROI whether it takes one year or ten. The yearly rate is what differs:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="ROI, annualised return and a simple average for the same 50 percent gain over different periods" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      ROI, annualised return and a simple average for the same 50 percent gain over different periods
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Time to get there</th>
                        <th scope="col">ROI</th>
                        <th scope="col">Annualised (CAGR)</th>
                        <th scope="col">ROI ÷ years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">1 year</th>
                        <td>50.00%</td>
                        <td>50.00%</td>
                        <td>50.00%</td>
                      </tr>
                      <tr>
                        <th scope="row">2 years</th>
                        <td>50.00%</td>
                        <td>22.47%</td>
                        <td>25.00%</td>
                      </tr>
                      <tr>
                        <th scope="row">3 years</th>
                        <td>50.00%</td>
                        <td>14.47%</td>
                        <td>16.67%</td>
                      </tr>
                      <tr>
                        <th scope="row">5 years</th>
                        <td>50.00%</td>
                        <td>8.45%</td>
                        <td>10.00%</td>
                      </tr>
                      <tr>
                        <th scope="row">7 years</th>
                        <td>50.00%</td>
                        <td>5.96%</td>
                        <td>7.14%</td>
                      </tr>
                      <tr>
                        <th scope="row">10 years</th>
                        <td>50.00%</td>
                        <td>4.14%</td>
                        <td>5.00%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Where the years are many, dividing ROI by the years overstates the yearly rate, because it leaves out compounding. The column on the right is shown to warn against that shortcut.
              </p>
              <h3>ROI and yearly rate for different final values</h3>
              <p className="ds-prose">
                What ₹1,00,000 becomes, the ROI it works out to, and the yearly rate over 3, 5 and 10 years:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="ROI and annualised return of 1,00,000 rupees for different final values and periods" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      ROI and annualised return of 1,00,000 rupees for different final values and periods
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Final value</th>
                        <th scope="col">ROI</th>
                        <th scope="col">3 years</th>
                        <th scope="col">5 years</th>
                        <th scope="col">10 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,20,000</th>
                        <td>20.00%</td>
                        <td>6.27%</td>
                        <td>3.71%</td>
                        <td>1.84%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,50,000</th>
                        <td>50.00%</td>
                        <td>14.47%</td>
                        <td>8.45%</td>
                        <td>4.14%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹2,00,000</th>
                        <td>100.00%</td>
                        <td>25.99%</td>
                        <td>14.87%</td>
                        <td>7.18%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹3,00,000</th>
                        <td>200.00%</td>
                        <td>44.22%</td>
                        <td>24.57%</td>
                        <td>11.61%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>400.00%</td>
                        <td>71.00%</td>
                        <td>37.97%</td>
                        <td>17.46%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">These values are inputs to test, not the result of any investment.</p>
            </section>
            <section className="ds-section" id="misleads">
              <h2>Why ROI Alone Can Mislead</h2>
              <p className="ds-prose">
                A higher ROI is not always the better investment, because it ignores how long the money was tied up. Three options, each starting with ₹1,00,000:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="ROI and annualised return of three options held for different periods" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">ROI and annualised return of three options held for different periods</caption>
                    <thead>
                      <tr>
                        <th scope="col">Option</th>
                        <th scope="col">Held for</th>
                        <th scope="col">Final value</th>
                        <th scope="col">ROI</th>
                        <th scope="col">Per year</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Option A</th>
                        <td>2 years</td>
                        <td>₹1,40,000</td>
                        <td>40.00%</td>
                        <td>18.32%</td>
                      </tr>
                      <tr>
                        <th scope="row">Option B</th>
                        <td>5 years</td>
                        <td>₹1,60,000</td>
                        <td>60.00%</td>
                        <td>9.86%</td>
                      </tr>
                      <tr>
                        <th scope="row">Option C</th>
                        <td>1 year</td>
                        <td>₹1,20,000</td>
                        <td>20.00%</td>
                        <td>20.00%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Option B has the highest ROI, but it took the longest. Option C has the highest yearly rate. Which is better depends on what else the money could have done during the extra years, which a single ROI cannot tell you. It is the yearly rate that lets you compare them on one scale.
              </p>
              <p className="ds-prose">
                ROI also says nothing about risk. Two investments with the same ROI can have had very different falls on the way. And an ROI taken from a good or bad starting date can give a very different picture from a longer view.
              </p>
            </section>
            <section className="ds-section" id="loss">
              <h2>Break-Even: What a Loss Needs to Recover</h2>
              <p className="ds-prose">
                A loss needs a bigger percentage gain to undo, because the gain is on a smaller amount. A fall of 20% needs a gain of 25%, and a fall of 50% needs 100%. Starting with ₹1,00,000, the gain needed to get back, and the yearly rate that does it in 3 years:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The gain needed to recover from a loss, and the yearly rate to do it in 3 years" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The gain needed to recover from a loss, and the yearly rate to do it in 3 years</caption>
                    <thead>
                      <tr>
                        <th scope="col">Fall in value</th>
                        <th scope="col">Value left</th>
                        <th scope="col">Gain needed</th>
                        <th scope="col">Per year for 3 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">10%</th>
                        <td>₹90,000</td>
                        <td>11.11%</td>
                        <td>3.57%</td>
                      </tr>
                      <tr>
                        <th scope="row">20%</th>
                        <td>₹80,000</td>
                        <td>25.00%</td>
                        <td>7.72%</td>
                      </tr>
                      <tr>
                        <th scope="row">30%</th>
                        <td>₹70,000</td>
                        <td>42.86%</td>
                        <td>12.62%</td>
                      </tr>
                      <tr>
                        <th scope="row">40%</th>
                        <td>₹60,000</td>
                        <td>66.67%</td>
                        <td>18.56%</td>
                      </tr>
                      <tr>
                        <th scope="row">50%</th>
                        <td>₹50,000</td>
                        <td>100.00%</td>
                        <td>25.99%</td>
                      </tr>
                      <tr>
                        <th scope="row">60%</th>
                        <td>₹40,000</td>
                        <td>150.00%</td>
                        <td>35.72%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <h3>Costs raise the break-even point</h3>
              <p className="ds-prose">
                Costs on the way in and on the way out add to what you must earn before you are ahead. Suppose a percentage cost is taken both when you buy and when you sell. The rise in price needed to break even, and the ROI on a 50% rise, after costs:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Rise in price needed to break even and the ROI on a 50 percent rise, for costs taken on both sides" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Rise in price needed to break even and the ROI on a 50 percent rise, for costs taken on both sides
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Cost each way</th>
                        <th scope="col">Rise to break even</th>
                        <th scope="col">ROI on a 50% rise</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">0.1%</th>
                        <td>0.20%</td>
                        <td>49.70%</td>
                      </tr>
                      <tr>
                        <th scope="row">0.5%</th>
                        <td>1.01%</td>
                        <td>48.50%</td>
                      </tr>
                      <tr>
                        <th scope="row">1%</th>
                        <td>2.03%</td>
                        <td>47.02%</td>
                      </tr>
                      <tr>
                        <th scope="row">2%</th>
                        <td>4.12%</td>
                        <td>44.06%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                The costs here are inputs to test, not the charges of any product. Use the real figures for your investment.
              </p>
            </section>
            <section className="ds-section" id="inflation">
              <h2>ROI After Inflation</h2>
              <p className="ds-prose">
                Rupees lose purchasing power as prices rise, so a return is worth less than it looks. The real yearly return is (1 + yearly return) ÷ (1 + inflation) − 1. For the 14.47% a year in the first example, at different inflation rates you might test:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Real yearly return and real ROI over the holding period at different inflation rates" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Real yearly return and real ROI over the holding period at different inflation rates
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Inflation</th>
                        <th scope="col">Yearly return</th>
                        <th scope="col">Real yearly return</th>
                        <th scope="col">Real ROI, 3 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">4%</th>
                        <td>14.47%</td>
                        <td>10.07%</td>
                        <td>33.35%</td>
                      </tr>
                      <tr>
                        <th scope="row">5%</th>
                        <td>14.47%</td>
                        <td>9.02%</td>
                        <td>29.58%</td>
                      </tr>
                      <tr>
                        <th scope="row">6%</th>
                        <td>14.47%</td>
                        <td>7.99%</td>
                        <td>25.94%</td>
                      </tr>
                      <tr>
                        <th scope="row">7%</th>
                        <td>14.47%</td>
                        <td>6.98%</td>
                        <td>22.44%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The
                {' '}
                <a className="ds-link" href="/calculators/inflation-calculator">Inflation Calculator</a>
                {' '}
                shows what a given rate of inflation does to a sum over the years.
              </p>
              <p className="ds-asof">The inflation rates are inputs to test, not a forecast.</p>
            </section>
            <section className="ds-section" id="uses">
              <h2>Where You Can Use an ROI Calculator</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--candlestick-chart"></i>
                  </span>
                  <div>
                    <h3>Shares</h3>
                    <p>
                      Final value is the sale price times the shares plus dividends, and the amount invested includes the cost of buying.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--pie-chart"></i>
                  </span>
                  <div>
                    <h3>Mutual funds</h3>
                    <p>
                      For a one-time investment, use the current value. For a monthly SIP, the mutual fund returns calculator gives a fairer yearly rate.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--home"></i>
                  </span>
                  <div>
                    <h3>Property</h3>
                    <p>
                      Add the rent you received to the sale value, and add buying costs and upkeep to the amount invested.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--apartment"></i>
                  </span>
                  <div>
                    <h3>A business project</h3>
                    <p>
                      Compare the profit the project produced with the money you put into it. Count only what it cost and earned.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="mistakes">
              <h2>Common Mistakes When You Calculate ROI</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--edit"></i>
                  </span>
                  <div>
                    <h3>Leaving out costs and income</h3>
                    <p>
                      Brokerage, stamp duty and upkeep belong in the amount invested. Dividends, interest and rent belong in the final value.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--schedule"></i>
                  </span>
                  <div>
                    <h3>Ignoring the period</h3>
                    <p>
                      A 50% ROI in 1 year and in 10 years are very different returns. Quote the yearly rate with the ROI.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--info"></i>
                  </span>
                  <div>
                    <h3>Averaging by dividing by years</h3>
                    <p>ROI ÷ years gave 16.67% against the true 14.47%. Use the compound rate.</p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--bar-chart"></i>
                  </span>
                  <div>
                    <h3>Comparing ROI across different periods</h3>
                    <p>
                      An ROI is only comparable to another measured over the same time and, ideally, on the same dates.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--monitoring"></i>
                  </span>
                  <div>
                    <h3>Using it for a SIP</h3>
                    <p>
                      Money added over time is invested for different lengths of time. Use the mutual fund returns calculator or XIRR for that.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="compare">
              <h2>ROI vs CAGR, XIRR and IRR</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="How ROI differs from the other return measures" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">How ROI differs from the other return measures</caption>
                    <thead>
                      <tr>
                        <th scope="col">Measure</th>
                        <th scope="col">What it tells you</th>
                        <th scope="col">Use it for</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">ROI</th>
                        <td>The total gain as a percentage of the amount invested, with no time</td>
                        <td>A quick total for one investment</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="ds-link" href="/calculators/cagr-calculator">CAGR Calculator</a>
                        </th>
                        <td>The steady yearly rate between a start value and an end value</td>
                        <td>Comparing investments held for different periods</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="ds-link" href="/calculators/xirr-calculator">XIRR Calculator</a>
                        </th>
                        <td>The yearly rate across investments made on different dates</td>
                        <td>A top-up, or an investment made in two parts</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="ds-link" href="/calculators/mutual-fund-returns-calculator">Mutual Fund Returns Calculator</a>
                        </th>
                        <td>The yearly return on a SIP or a lumpsum, from the value today</td>
                        <td>Checking a mutual fund you hold</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="ds-link" href="/calculators/irr-calculator">IRR Calculator</a>
                        </th>
                        <td>The yearly rate across cash flows at equal intervals</td>
                        <td>A project or plan with regular cash back</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>ROI Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is ROI?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      ROI, or return on investment, is the profit or loss from an investment as a percentage of the money you put in. A positive ROI means a gain and a negative ROI a loss. It tells you how much you made relative to cost, but not how long it took.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the formula for ROI?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      ROI = (final value − amount invested) ÷ amount invested × 100. For ₹1,00,000 that became ₹1,50,000, it is (₹1,50,000 − ₹1,00,000) ÷ ₹1,00,000 × 100 = 50.00%. Use the rupees you actually put in and got back.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate ROI as a percentage?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Subtract the amount invested from the final value, divide by the amount invested and multiply by 100. For ₹1,00,000 growing to ₹1,50,000, the gain is ₹50,000, and dividing by ₹1,00,000 gives 50.00%. The calculator above does it as you type.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between ROI and annualised return?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      ROI is the total gain with no sense of time. Annualised return is the steady yearly rate behind it. A 50.00% ROI over 3 years is 14.47% a year, while the same ROI over 10 years is 4.14% a year.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is a higher ROI always better?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. ROI ignores the time taken and the risk. An option that returns 40% in 2 years has a yearly rate of 18.32%, while one that returns 60% in 5 years has 9.86%. The higher ROI is the lower yearly rate.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What does a negative ROI mean?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It means the final value is below what you invested, so you made a loss. ₹1,00,000 that fell to ₹80,000 has an ROI of −20.00%. To recover you would need a gain of 25% on the smaller amount, not the same percentage.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate the ROI on shares?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Add what you spent to buy, including brokerage and charges, as the amount invested. Use the sale proceeds plus any dividends received as the final value. If you bought in several lots, the stock average calculator gives your average buy price.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate the ROI on property?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Count the purchase price plus buying costs and upkeep as the amount invested, and the sale price plus rent received as the final value. It is an approximation, because the rent came in over time, so for exactness list each flow in a spreadsheet XIRR.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I use ROI for a mutual fund SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Not accurately. A SIP’s instalments go in at different dates, so each is invested for a different time and a single ROI hides that. Use the mutual fund returns calculator, which finds the yearly return for equal monthly instalments.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate ROI in Excel or Google Sheets?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Put the amount invested in one cell and the final value in another, then type =(B1-A1)/A1 in a third and format it as a percentage. For the yearly rate use =(B1/A1)^(1/years)-1, with the years in place of the word. Here A1 is the amount invested and B1 the final value.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much gain do I need to recover a 20% loss?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A gain of 25%, because the gain is applied to the smaller amount. ₹1,00,000 that falls to ₹80,000 needs ₹20,000 more, which is 25% of ₹80,000. A 50% fall needs a 100% gain.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does ROI include inflation, tax and costs?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Not unless you put them in. The calculator uses the two amounts you give it. Add buying costs to the amount invested, add income to the final value, and take off tax and selling costs. Inflation needs a separate step, as in the table above.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is a good ROI?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      There is no single number, because it depends on the asset, the risk, the period and what else the money could have done. Compare the yearly rate with a relevant benchmark, a fixed deposit rate and inflation over the same period.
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
                <span aria-current="page">ROI Calculator</span>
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
