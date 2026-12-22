import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/xirr-calculator/index.html  (preview address /calculators/xirr-calculator/)
export const metadata: Metadata = {
  title: "XIRR Calculator: Annualised Return Across Dates | Indiabulls",
  description: "Free XIRR calculator: enter two investments made on different dates and what they are worth now to find the annualised return, on a spreadsheet’s basis.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/xirr-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/xirr-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/xirr-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "XIRR Calculator: Annualised Return Across Dates | Indiabulls Securities",
    description: "Free XIRR calculator: enter two investments made on different dates and what they are worth now to find the annualised return, on a spreadsheet’s basis.",
    url: "https://www.indiabullssecurities.com/calculators/xirr-calculator",
  },
  twitter: {
    card: "summary",
    title: "XIRR Calculator: Annualised Return Across Dates | Indiabulls Securities",
    description: "Free XIRR calculator: enter two investments made on different dates and what they are worth now to find the annualised return, on a spreadsheet’s basis.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/xirr-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/xirr-calculator\",\n   \"name\": \"XIRR Calculator: Annualised Return Across Dates | Indiabulls\",\n   \"description\": \"Free XIRR calculator: enter two investments made on different dates and what they are worth now to find the annualised return, on a spreadsheet’s basis.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/xirr-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/xirr-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/xirr-calculator#app\",\n   \"name\": \"XIRR Calculator\",\n   \"description\": \"Use this XIRR calculator to find the annualised return when you invested on different dates: enter two investments and what they are worth now, and see the yearly rate that fits both dates.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/xirr-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/xirr-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"XIRR Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/xirr-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is XIRR?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"XIRR is the extended internal rate of return: the yearly rate that connects the money you invested, on the dates you invested it, with what it is worth now. It is the right measure when money goes in at different times, as in a SIP or an investment you topped up.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is XIRR calculated?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"XIRR is the rate r at which every amount, grown for the time it was invested in days ÷ 365, adds up to the final value. The equation has no closed solution, so software finds r by trial and refinement. This calculator uses repeated halving.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate XIRR in Excel or Google Sheets?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Put your dates in one column and the amounts in another, with money invested as negative and the value you hold, or any money taken out, as positive. Then use =XIRR(amounts, dates). Check that the first row is your earliest date.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between XIRR and CAGR?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"CAGR links one start value to one end value over a period, so it suits a single investment with nothing added. XIRR accepts several dated cash flows, so it suits a SIP or a top-up. For one investment, both give the same rate.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between XIRR and IRR?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"IRR assumes the cash flows come at equal intervals, such as once a year. XIRR uses the actual dates, so it is correct when the gaps are uneven. For flows that really are evenly spaced, the IRR calculator is the simpler tool.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Why is my XIRR so high over a short period?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"XIRR is a yearly rate, so a small gain over a few weeks is scaled to a year. A 2% gain in 90 days shows as 9.45% a year. It reflects the pace over those days, not what the investment will keep earning.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can XIRR be negative?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. If the value at the end is below what you put in, the rate is negative. With ₹1,00,000 and ₹50,000 after 180 days worth ₹1,40,000 after 365 days, XIRR is −7.95%. The more time passes with the same loss, the smaller the yearly fall.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How many investments can this calculator handle?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Up to two investments and one value at the end. For three or more, or for withdrawals along the way, use a spreadsheet XIRR with a row for every dated cash flow. For equal monthly SIP instalments, use the mutual fund returns calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate the XIRR of a SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"List every instalment with its date as a negative amount and the current value with today’s date as a positive amount, then use the spreadsheet XIRR function. For equal instalments at the start of each month, the mutual fund returns calculator does it from three numbers.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does the date of the second investment change XIRR much?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. With the same amounts and the same final value, putting the second ₹50,000 in after 1 day gives 26.69%, and after 360 days gives 39.77%. A later investment has less time to earn the same gain, so the yearly rate is higher.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Why does XIRR use a 365-day year?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Spreadsheet XIRR counts the actual days between dates and divides by 365, so the answer is a rate for a 365-day year. This calculator follows the same convention, so its answer matches what a spreadsheet gives for the same amounts and dates.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is XIRR after tax and charges?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. It uses the amounts you give it, so it is before tax, brokerage, exit load and fund costs. To see what you kept, take those off the value at the end first, and check the current tax rules for your holding.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Why does my spreadsheet show an error for XIRR?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Common causes are amounts that all have the same sign, a date typed as text, a first value that is zero, or a range of amounts and dates that do not match in length. Fix these and try again.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">XIRR Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="XIRR Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  XIRR Calculator
                  {' '}
                  <span>for Investments on Different Dates</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/xirr-calculator" aria-current="page">XIRR</a>
              <a href="/calculators/mutual-fund-returns-calculator">Mutual Fund Returns</a>
              <a href="/calculators/roi-calculator">ROI</a>
              <a href="/calculators/cagr-calculator">CAGR</a>
              <a href="/calculators/irr-calculator">IRR</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>XIRR Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is XIRR</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#second-date">Date of the second investment</a>
                  <a href="#final-value">Final value and period</a>
                  <a href="#vs-cagr">XIRR vs CAGR</a>
                  <a href="#short-periods">Short periods</a>
                  <a href="#more-dates">More than two investments</a>
                  <a href="#mistakes">Mistakes to avoid</a>
                  <a href="#leaves-out">What it leaves out</a>
                  <a href="#compare">XIRR vs IRR and CAGR</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">XIRR Calculator</h2>
              <div className="ds-card ds-calculator has-pl" data-ds-calculator="xirr">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Annualised return (XIRR)</span>
                        <b data-o="head">32.36%</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      You put in ₹1,00,000 and then ₹50,000 after 180 days. After 365 days it is worth ₹1,90,000. That is ₹40,000 on ₹1,50,000 put in, an annualised return (XIRR) of 32.36%.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-calculator-split" data-split="">
                        <div className="ds-bar ds-bar--split" role="img" aria-label="Total invested ₹1,50,000, Gain ₹40,000">
                          <i style={{"--v": "78.95%"}}></i>
                          <i style={{"--v": "21.05%"}}></i>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="sn-0">Total invested</span>
                            <b className="ds-legend-value" data-o="sv-0">₹1,50,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="sn-1">Gain</span>
                            <b className="ds-legend-value" data-o="sv-1">₹40,000</b>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-0">Total invested</span>
                          <b data-o="t-0">₹1,50,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-1">Value at the end</span>
                          <b data-o="t-1">₹1,90,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-2">Gain or loss</span>
                          <b data-o="t-2">₹40,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-3">Absolute return</span>
                          <b data-o="t-3">26.67%</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-4">Annualised return (XIRR)</span>
                          <b data-o="t-4">32.36%</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-5">Period</span>
                          <b data-o="t-5">365 days</b>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-a1">First investment</label>
                      <small className="ds-slider-hint" data-o="hint-a1">₹1 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-a1" type="number" inputMode="decimal" step="any" min="1000" max="100000000" defaultValue="100000" data-in="a1" />
                      </div>
                      <input type="range" aria-label="First investment, slider" min="0" max="1000" step="1" defaultValue="400" data-log="" aria-valuetext="100000" style={{"--p": "40.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,000</span>
                        <span>₹10,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-a2">Second investment</label>
                      <small className="ds-slider-hint" data-o="hint-a2">₹50 thousand</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-a2" type="number" inputMode="decimal" step="any" min="1000" max="100000000" defaultValue="50000" data-in="a2" />
                      </div>
                      <input type="range" aria-label="Second investment, slider" min="0" max="1000" step="1" defaultValue="340" data-log="" aria-valuetext="50000" style={{"--p": "34.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,000</span>
                        <span>₹10,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-d2">Second investment made after</label>
                      <div className="ds-field-control">
                        <input id="c-d2" type="number" inputMode="decimal" step="any" min="1" max="3650" defaultValue="180" data-in="d2" />
                        <span className="ds-field-suffix">Days</span>
                      </div>
                      <input type="range" aria-label="Second investment made after, slider" min="1" max="3650" step="1" defaultValue="180" style={{"--p": "4.91%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1 day</span>
                        <span>3650 days</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-days">Value taken after</label>
                      <div className="ds-field-control">
                        <input id="c-days" type="number" inputMode="decimal" step="any" min="30" max="3650" defaultValue="365" data-in="days" />
                        <span className="ds-field-suffix">Days</span>
                      </div>
                      <input type="range" aria-label="Value taken after, slider" min="30" max="3650" step="1" defaultValue="365" style={{"--p": "9.25%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>30 days</span>
                        <span>3650 days</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-val">Value at the end</label>
                      <small className="ds-slider-hint" data-o="hint-val">₹1.9 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-val" type="number" inputMode="decimal" step="any" min="1000" max="200000000" defaultValue="190000" data-in="val" />
                      </div>
                      <input type="range" aria-label="Value at the end, slider" min="0" max="1000" step="1" defaultValue="430" data-log="" aria-valuetext="190000" style={{"--p": "43.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,000</span>
                        <span>₹20,00,00,000</span>
                      </small>
                    </div>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"xirr\",\"inputs\":[{\"k\":\"a1\",\"f\":\"inr\",\"min\":1000,\"max\":100000000,\"val\":100000},{\"k\":\"a2\",\"f\":\"inr\",\"min\":1000,\"max\":100000000,\"val\":50000},{\"k\":\"d2\",\"f\":\"days\",\"min\":1,\"max\":3650,\"val\":180},{\"k\":\"days\",\"f\":\"days\",\"min\":30,\"max\":3650,\"val\":365},{\"k\":\"val\",\"f\":\"inr\",\"min\":1000,\"max\":200000000,\"val\":190000}],\"head\":\"{hl}\",\"hf\":\"spct\",\"sentence\":\"You put in {a1} and then {a2} after {d2}. After {days} it is worth {val}. That is {gain} on {inv} put in, an annualised return (XIRR) of {head}.\"}" }} />
              </div>
              <p className="ds-asof">
                This calculator handles up to two investments and one value at the end. Annualised on a 365-day year, the same basis as the spreadsheet XIRR function. The result is before tax, charges and any exit load. Past returns do not guarantee future returns. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this XIRR calculator to find the annualised return when you invested on different dates: enter two investments and what they are worth now, and see the yearly rate that fits both dates.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is an XIRR Calculator?</h2>
              <p className="ds-prose">
                XIRR is the extended internal rate of return: the single yearly rate that explains what you put in, on which dates, and what you have now. It is built for the case a plain growth rate cannot handle, where money went in at different times and so was invested for different lengths of time.
              </p>
              <p className="ds-prose">
                Take ₹1,00,000 invested on day 0 and a further ₹50,000 after 180 days, worth ₹1,90,000 on day 365. The total gain is ₹40,000 on ₹1,50,000, an absolute return of 26.67%. But the second ₹50,000 was in for only 185 days, so that part of the money earned its share of the gain in less time, and the XIRR is
                {' '}
                <b>32.36%</b>
                , higher than the absolute return.
              </p>
              <p className="ds-prose">
                This calculator handles up to two investments. For a regular monthly SIP, the
                {' '}
                <a className="ds-link" href="/calculators/mutual-fund-returns-calculator">Mutual Fund Returns Calculator</a>
                {' '}
                does the same sum for you, and for more dates you can use a spreadsheet, as explained below.
              </p>
              <p className="ds-asof">
                XIRR describes what already happened. It is not a forecast of what the investment will do next.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the XIRR Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the first investment</b>
                    <p>The amount you put in on day 0, your first date.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the second investment</b>
                    <p>The second amount, and the number of days after the first one that you made it.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the value and the day</b>
                    <p>
                      What the investments are worth now, and the number of days from the first date to the date of that value.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      See the total invested, the gain or loss, the absolute return and the annualised return, XIRR.
                    </p>
                  </div>
                </li>
              </ol>
              <p className="ds-asof">
                The second investment must come before the date of the value. If you enter a day at or after it, the calculator moves it to the day before, so the answer is always defined.
              </p>
            </section>
            <section className="ds-section" id="formula">
              <h2>XIRR Formula: How the Rate Is Worked Out</h2>
              <p className="ds-prose">
                XIRR is the rate r that makes every cash flow, brought to the same date, add up to what you have. With two investments A
                <sub>1</sub>
                {' '}
                on day 0 and A
                <sub>2</sub>
                {' '}
                on day d, and a value V on day T, the calculator solves:
              </p>
              <p className="ds-card ds-calculator-formula">
                A
                <sub>1</sub>
                {' '}
                × ( 1 + r )
                <sup>T ÷ 365</sup>
                {' '}
                + A
                <sub>2</sub>
                {' '}
                × ( 1 + r )
                <sup>( T − d ) ÷ 365</sup>
                {' '}
                = V
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>
                      A
                      <sub>1</sub>
                    </b>
                    {' '}
                    and
                    {' '}
                    <b>
                      A
                      <sub>2</sub>
                    </b>
                    {' '}
                    are the two amounts invested.
                  </li>
                  <li>
                    <b>d</b>
                    {' '}
                    is the number of days between the first and the second.
                  </li>
                  <li>
                    <b>T</b>
                    {' '}
                    is the number of days from the first date to the date of the value.
                  </li>
                  <li>
                    <b>V</b>
                    {' '}
                    is the value at the end.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                Each amount grows at r for the time it was invested, measured in days ÷ 365. There is no neat way to isolate r when the exponents differ, so the calculator narrows it down by repeated halving until the two sides match. This is the same day count the spreadsheet XIRR function uses.
              </p>
              <p className="ds-prose">
                Worked out for the first example: r = 32.36%. The first ₹1,00,000 grows for 365 ÷ 365 = 1.00 years, a factor of 1.3236, to ₹1,32,365. The second ₹50,000 grows for 185 ÷ 365 = 0.507 years, a factor of 1.1527, to ₹57,635. Together they make ₹1,90,000, which is the value, so the rate fits.
              </p>
              <p className="ds-prose">
                With a single investment XIRR is the same as CAGR on a day count. The ₹1,50,000 here, if put in all on day 0, would show 26.67%.
              </p>
            </section>
            <section className="ds-section" id="second-date">
              <h2>How the Date of the Second Investment Changes XIRR</h2>
              <p className="ds-prose">
                Keep the amounts and the final value the same: ₹1,00,000 on day 0, ₹50,000 later, and ₹1,90,000 after 365 days. The only thing that changes below is when the second amount went in. The absolute return is 26.67% in every row.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="XIRR when the second investment of 50,000 rupees is made at different dates" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">XIRR when the second investment of 50,000 rupees is made at different dates</caption>
                    <thead>
                      <tr>
                        <th scope="col">Second investment after</th>
                        <th scope="col">Time it was invested</th>
                        <th scope="col">XIRR</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">1 day</th>
                        <td>364 days</td>
                        <td>26.69%</td>
                      </tr>
                      <tr>
                        <th scope="row">30 days</th>
                        <td>335 days</td>
                        <td>27.51%</td>
                      </tr>
                      <tr>
                        <th scope="row">90 days</th>
                        <td>275 days</td>
                        <td>29.31%</td>
                      </tr>
                      <tr>
                        <th scope="row">180 days</th>
                        <td>185 days</td>
                        <td>32.36%</td>
                      </tr>
                      <tr>
                        <th scope="row">270 days</th>
                        <td>95 days</td>
                        <td>35.85%</td>
                      </tr>
                      <tr>
                        <th scope="row">360 days</th>
                        <td>5 days</td>
                        <td>39.77%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The later the money goes in, the less time it has to earn the same gain, so the yearly rate rises. Putting the second amount in after 1 day gives 26.69%, and after 360 days 39.77%. That is why a pure gain figure cannot replace XIRR when timing differs.
              </p>
            </section>
            <section className="ds-section" id="final-value">
              <h2>XIRR for Different Final Values and Periods</h2>
              <p className="ds-prose">
                With ₹1,00,000 invested on day 0 and ₹50,000 after 180 days, the XIRR for each value at the end, and the number of days from the first date to that value:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="XIRR for different final values and periods with 1,00,000 rupees on day 0 and 50,000 rupees after 180 days" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      XIRR for different final values and periods with 1,00,000 rupees on day 0 and 50,000 rupees after 180 days
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Value at the end</th>
                        <th scope="col">365 days</th>
                        <th scope="col">730 days</th>
                        <th scope="col">1,095 days</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,40,000</th>
                        <td>−7.95%</td>
                        <td>−3.69%</td>
                        <td>−2.40%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,60,000</th>
                        <td>8.01%</td>
                        <td>3.58%</td>
                        <td>2.30%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,90,000</th>
                        <td>32.36%</td>
                        <td>13.72%</td>
                        <td>8.69%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹2,20,000</th>
                        <td>57.13%</td>
                        <td>23.12%</td>
                        <td>14.44%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹2,60,000</th>
                        <td>90.66%</td>
                        <td>34.77%</td>
                        <td>21.36%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                A value below ₹1,50,000 is a loss and gives a negative rate. Moving across a row, the same value reached after a longer time is a lower yearly rate.
              </p>
              <p className="ds-asof">
                These values and periods are inputs to test, not what any investment has returned.
              </p>
            </section>
            <section className="ds-section" id="vs-cagr">
              <h2>XIRR vs CAGR on the Same Money</h2>
              <p className="ds-prose">
                CAGR needs one start date. With two investments you must pick one, and either choice gives the wrong answer. Counting all ₹1,50,000 from day 0 understates the rate, because the second amount was not there yet. Counting it all from the second date overstates the rate, because the first amount was there longer. XIRR sits between them, for the value of ₹1,90,000 reached after different periods:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="XIRR compared with CAGR counted from the first date and from the second date, for 1,90,000 rupees reached after different periods" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      XIRR compared with CAGR counted from the first date and from the second date, for 1,90,000 rupees reached after different periods
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Period</th>
                        <th scope="col">XIRR</th>
                        <th scope="col">CAGR from day 0</th>
                        <th scope="col">CAGR from day 180</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">365 days</th>
                        <td>32.36%</td>
                        <td>26.67%</td>
                        <td>59.42%</td>
                      </tr>
                      <tr>
                        <th scope="row">730 days</th>
                        <td>13.72%</td>
                        <td>12.55%</td>
                        <td>16.99%</td>
                      </tr>
                      <tr>
                        <th scope="row">1,095 days</th>
                        <td>8.69%</td>
                        <td>8.20%</td>
                        <td>9.89%</td>
                      </tr>
                      <tr>
                        <th scope="row">1,460 days</th>
                        <td>6.35%</td>
                        <td>6.09%</td>
                        <td>6.97%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                CAGR here is worked out with days ÷ 365 for the exponent. The
                {' '}
                <a className="ds-link" href="/calculators/cagr-calculator">CAGR Calculator</a>
                {' '}
                takes whole years, so use this table’s method for periods in days.
              </p>
            </section>
            <section className="ds-section" id="short-periods">
              <h2>Why XIRR Looks Extreme Over a Short Period</h2>
              <p className="ds-prose">
                XIRR is a yearly rate, so a small gain over a few weeks is scaled up to a year. Here ₹1,00,000 on day 0 and ₹50,000 after 30 days end at ₹1,53,000, a gain of 2.00% in every row, over different periods:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="XIRR for a 2 percent gain over different periods" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">XIRR for a 2 percent gain over different periods</caption>
                    <thead>
                      <tr>
                        <th scope="col">Period</th>
                        <th scope="col">Absolute return</th>
                        <th scope="col">XIRR</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">60 days</th>
                        <td>2.00%</td>
                        <td>15.54%</td>
                      </tr>
                      <tr>
                        <th scope="row">90 days</th>
                        <td>2.00%</td>
                        <td>9.45%</td>
                      </tr>
                      <tr>
                        <th scope="row">180 days</th>
                        <td>2.00%</td>
                        <td>4.34%</td>
                      </tr>
                      <tr>
                        <th scope="row">365 days</th>
                        <td>2.00%</td>
                        <td>2.06%</td>
                      </tr>
                      <tr>
                        <th scope="row">730 days</th>
                        <td>2.00%</td>
                        <td>1.01%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                A 2% gain in 90 days is 9.45% a year, which says the money earned at that pace and for that long only. It does not mean the investment will keep earning it for a year. Treat XIRR on periods under a year with care.
              </p>
            </section>
            <section className="ds-section" id="more-dates">
              <h2>What to Do With More Than Two Investments</h2>
              <p className="ds-prose">
                The calculator takes two investments, so for three or more you need a spreadsheet. List every cash flow with its date, money you put in as a negative number and what you have now, or any money you took out, as a positive number. Then use the XIRR function on the amounts and the dates. For the example above:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="How to lay out the example in a spreadsheet for XIRR" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">How to lay out the example in a spreadsheet for XIRR</caption>
                    <thead>
                      <tr>
                        <th scope="col">Date</th>
                        <th scope="col">Amount</th>
                        <th scope="col">What it is</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">1 Apr 2025</th>
                        <td>−₹1,00,000</td>
                        <td>Your first investment</td>
                      </tr>
                      <tr>
                        <th scope="row">28 Sep 2025</th>
                        <td>−₹50,000</td>
                        <td>Your second investment</td>
                      </tr>
                      <tr>
                        <th scope="row">1 Apr 2026</th>
                        <td>+₹1,90,000</td>
                        <td>What it is worth, entered as money you could take out</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The spreadsheet XIRR of these three rows works out to 32.36%, the same as this calculator. Add a row for each further investment or withdrawal, and the same function handles it. For a regular monthly SIP, the
                {' '}
                <a className="ds-link" href="/calculators/mutual-fund-returns-calculator">Mutual Fund Returns Calculator</a>
                {' '}
                does this for you, with the instalments one month apart.
              </p>
            </section>
            <section className="ds-section" id="mistakes">
              <h2>Common Mistakes With XIRR</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--edit"></i>
                  </span>
                  <div>
                    <h3>Mixing up the signs</h3>
                    <p>
                      In a spreadsheet, money you put in and money you get back must have opposite signs. With the same sign the function cannot find a rate and gives an error.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--event"></i>
                  </span>
                  <div>
                    <h3>Counting the wrong dates</h3>
                    <p>
                      Use the dates the money actually left and arrived, not the date you decided. A week’s difference changes a short-period rate a lot.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--schedule"></i>
                  </span>
                  <div>
                    <h3>Reading a short-period rate as a promise</h3>
                    <p>A 2% gain in 90 days shows as 9.45% a year. That is the pace, not a forecast.</p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--bar-chart"></i>
                  </span>
                  <div>
                    <h3>Comparing XIRR over different periods</h3>
                    <p>
                      An XIRR over 6 months and one over 6 years are not like for like. Compare over the same dates.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--info"></i>
                  </span>
                  <div>
                    <h3>Forgetting costs</h3>
                    <p>
                      The rate is before tax, brokerage and exit load. Count them, and use what you actually received, if you want the return you kept.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What This Calculator Leaves Out</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--newspaper"></i>
                  </span>
                  <div>
                    <h3>Tax</h3>
                    <p>
                      The result is before tax on any gain. Tax depends on the asset and how long you held it, and the rules change. Check the current rules.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--account-balance-wallet"></i>
                  </span>
                  <div>
                    <h3>Charges and exit loads</h3>
                    <p>
                      Brokerage, fund charges and exit loads are not in the result. If you know them, take them off the value at the end.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--download"></i>
                  </span>
                  <div>
                    <h3>Money taken out</h3>
                    <p>
                      The calculator has no withdrawals. A part-redemption is a cash flow in a spreadsheet, and it changes the rate.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--event"></i>
                  </span>
                  <div>
                    <h3>A third investment</h3>
                    <p>Only two investments are allowed here. A spreadsheet takes as many as you have.</p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--monitoring"></i>
                  </span>
                  <div>
                    <h3>Inflation</h3>
                    <p>
                      The rate is in rupees, not in what the rupees buy. Compare it with inflation to see the change in your purchasing power.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="compare">
              <h2>XIRR vs CAGR vs IRR</h2>
              <ul className="ds-features ds-features--web-3 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>CAGR</h3>
                    <p>
                      One amount, a start and an end. The steady yearly rate between two values. See the
                      {' '}
                      <a className="ds-link" href="/calculators/cagr-calculator">CAGR Calculator</a>
                      .
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--event"></i>
                  </span>
                  <div>
                    <h3>XIRR</h3>
                    <p>
                      Cash flows on real dates, with any gap between them. The yearly rate across all of them. This page.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--monitoring"></i>
                  </span>
                  <div>
                    <h3>IRR</h3>
                    <p>
                      Cash flows at equal intervals, such as one a year, treated as evenly spaced. See the
                      {' '}
                      <a className="ds-link" href="/calculators/irr-calculator">IRR Calculator</a>
                      .
                    </p>
                  </div>
                </li>
              </ul>
              <p className="ds-prose">
                To find the return on a regular SIP use the
                {' '}
                <a className="ds-link" href="/calculators/mutual-fund-returns-calculator">Mutual Fund Returns Calculator</a>
                , and for a quick total gain with a simple yearly rate use the
                {' '}
                <a className="ds-link" href="/calculators/roi-calculator">ROI Calculator</a>
                .
              </p>
            </section>
            <section className="ds-section" id="faq">
              <h2>XIRR Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is XIRR?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      XIRR is the extended internal rate of return: the yearly rate that connects the money you invested, on the dates you invested it, with what it is worth now. It is the right measure when money goes in at different times, as in a SIP or an investment you topped up.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is XIRR calculated?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      XIRR is the rate r at which every amount, grown for the time it was invested in days ÷ 365, adds up to the final value. The equation has no closed solution, so software finds r by trial and refinement. This calculator uses repeated halving.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate XIRR in Excel or Google Sheets?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Put your dates in one column and the amounts in another, with money invested as negative and the value you hold, or any money taken out, as positive. Then use =XIRR(amounts, dates). Check that the first row is your earliest date.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between XIRR and CAGR?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      CAGR links one start value to one end value over a period, so it suits a single investment with nothing added. XIRR accepts several dated cash flows, so it suits a SIP or a top-up. For one investment, both give the same rate.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between XIRR and IRR?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      IRR assumes the cash flows come at equal intervals, such as once a year. XIRR uses the actual dates, so it is correct when the gaps are uneven. For flows that really are evenly spaced, the IRR calculator is the simpler tool.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Why is my XIRR so high over a short period?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      XIRR is a yearly rate, so a small gain over a few weeks is scaled to a year. A 2% gain in 90 days shows as 9.45% a year. It reflects the pace over those days, not what the investment will keep earning.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can XIRR be negative?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. If the value at the end is below what you put in, the rate is negative. With ₹1,00,000 and ₹50,000 after 180 days worth ₹1,40,000 after 365 days, XIRR is −7.95%. The more time passes with the same loss, the smaller the yearly fall.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How many investments can this calculator handle?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Up to two investments and one value at the end. For three or more, or for withdrawals along the way, use a spreadsheet XIRR with a row for every dated cash flow. For equal monthly SIP instalments, use the mutual fund returns calculator.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate the XIRR of a SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      List every instalment with its date as a negative amount and the current value with today’s date as a positive amount, then use the spreadsheet XIRR function. For equal instalments at the start of each month, the mutual fund returns calculator does it from three numbers.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does the date of the second investment change XIRR much?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. With the same amounts and the same final value, putting the second ₹50,000 in after 1 day gives 26.69%, and after 360 days gives 39.77%. A later investment has less time to earn the same gain, so the yearly rate is higher.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Why does XIRR use a 365-day year?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Spreadsheet XIRR counts the actual days between dates and divides by 365, so the answer is a rate for a 365-day year. This calculator follows the same convention, so its answer matches what a spreadsheet gives for the same amounts and dates.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is XIRR after tax and charges?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. It uses the amounts you give it, so it is before tax, brokerage, exit load and fund costs. To see what you kept, take those off the value at the end first, and check the current tax rules for your holding.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Why does my spreadsheet show an error for XIRR?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Common causes are amounts that all have the same sign, a date typed as text, a first value that is zero, or a range of amounts and dates that do not match in length. Fix these and try again.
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
                <span aria-current="page">XIRR Calculator</span>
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
