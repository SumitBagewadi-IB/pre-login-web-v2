import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/irr-calculator/index.html  (preview address /calculators/irr-calculator/)
export const metadata: Metadata = {
  title: "IRR Calculator: Internal Rate of Return Online | Indiabulls",
  description: "Free IRR calculator: enter what you put in, the cash you get each year and the value at the end to see the internal rate of return, NPV and payback period.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/irr-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/irr-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/irr-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "IRR Calculator: Internal Rate of Return Online | Indiabulls Securities",
    description: "Free IRR calculator: enter what you put in, the cash you get each year and the value at the end to see the internal rate of return, NPV and payback period.",
    url: "https://www.indiabullssecurities.com/calculators/irr-calculator",
  },
  twitter: {
    card: "summary",
    title: "IRR Calculator: Internal Rate of Return Online | Indiabulls Securities",
    description: "Free IRR calculator: enter what you put in, the cash you get each year and the value at the end to see the internal rate of return, NPV and payback period.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/irr-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/irr-calculator\",\n   \"name\": \"IRR Calculator: Internal Rate of Return Online | Indiabulls\",\n   \"description\": \"Free IRR calculator: enter what you put in, the cash you get each year and the value at the end to see the internal rate of return, NPV and payback period.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/irr-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/irr-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/irr-calculator#app\",\n   \"name\": \"IRR Calculator\",\n   \"description\": \"Use this IRR calculator to find the internal rate of return on an investment that pays you cash every year and a value at the end. Enter what you put in, the yearly cash, the years and the exit value to get the IRR, the net present value and the payback period.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/irr-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/irr-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"IRR Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/irr-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is IRR?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The internal rate of return is the yearly rate at which the money you put in equals all the money you get back, with each rupee back discounted for the time you waited. It is the discount rate that makes the net present value zero.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is IRR calculated?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It is found by trial. Try a rate, discount every cash flow at it, and see whether the total is above or below what you put in; then adjust. Spreadsheets and this calculator repeat this until the net present value is zero. There is no neat formula for r.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is a good IRR?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"There is no single good figure. An IRR is good or poor only against something: the return you need (the hurdle rate), what a comparable alternative could earn, inflation, and the risk of the cash arriving. Here the first answer is 18.01% on figures we assumed.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between IRR and NPV?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The NPV is a rupee amount: the cash back, discounted at a rate you choose, less what you put in. The IRR is a rate: the discount rate at which the NPV is zero. At 10% the first answer’s NPV is ₹2,58,157.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the hurdle rate?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The minimum yearly return you want before you will go ahead, often what a comparable alternative could earn plus something for the risk. You enter it as the discount rate. An IRR above it, or an NPV above zero at it, is the usual test a project has to pass.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between IRR and XIRR?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"IRR assumes the cash comes at equal yearly gaps. XIRR uses the actual dates, so it suits a SIP, several purchases or cash that arrives on odd days. If your dates are not yearly, use the XIRR Calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between IRR and CAGR?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"CAGR needs only a start value and an end value. IRR also counts cash along the way. When all the money comes at the end the two are the same: ₹10,00,000 growing to ₹17,50,000 in 5 years gives 11.84% by either measure.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Why is IRR different from the simple average return?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The simple average divides the total gain by the years and ignores timing. IRR counts when each rupee arrives, so money received early lifts it. For ₹17,50,000 back on ₹10,00,000, the average is 15.00% a year, but the IRR runs from 11.84% to 22.11% by timing.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can IRR be negative?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. If the cash you get back is less than you put in, the IRR is below zero. With ₹10,00,000 put in, ₹1,00,000 a year for 5 years and nothing at the end, you get back ₹5,00,000 and the IRR is −19.40%.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the payback period?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The time the yearly cash takes to return what you put in: the outlay divided by the cash each year. On the first answer it is 4.0 years. It ignores the value at the end and the timing of each rupee, so read it alongside the IRR.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate IRR in Excel?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"List the cash flows in a column with the money you put in as a negative number first, then each year’s cash, adding the exit value to the last year. Apply the IRR function to that range. For dated cash flows, use XIRR with the dates in a second column.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I use IRR for a SIP or an insurance policy?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Not with this calculator. A SIP puts money in on many dates, which suits XIRR. A policy with premiums every year has money going out each year, but this calculator takes one outlay at the start. Use the XIRR Calculator or a policy illustration.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What does IRR assume about reinvestment?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It implicitly assumes each payout can be put to work at the IRR itself. If you cannot earn that rate on the cash you receive, your return on the whole sum is lower. That is one reason to read IRR with the NPV and the total cash back.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">IRR Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="IRR Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  IRR Calculator
                  {' '}
                  <span>Internal Rate of Return</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/irr-calculator" aria-current="page">IRR</a>
              <a href="/calculators/xirr-calculator">XIRR</a>
              <a href="/calculators/roi-calculator">ROI</a>
              <a href="/calculators/cagr-calculator">CAGR</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>IRR Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is IRR</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#exit-cash">Exit value and yearly cash</a>
                  <a href="#by-years">IRR by years held</a>
                  <a href="#npv">NPV and hurdle rate</a>
                  <a href="#vs-average">IRR vs average return</a>
                  <a href="#uses">Where it is used</a>
                  <a href="#payback">Payback period</a>
                  <a href="#compare">IRR, XIRR, CAGR, ROI</a>
                  <a href="#mistakes">Points to know</a>
                  <a href="#left-out">What it leaves out</a>
                  <a href="#more">Related calculators</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">IRR Calculator</h2>
              <div className="ds-card ds-calculator has-pl" data-ds-calculator="irr">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Internal rate of return (IRR)</span>
                        <b data-o="head">18.01%</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      Putting in ₹10,00,000 and getting ₹2,50,000 a year for 5 years, plus ₹5,00,000 at the end, gives an internal rate of return of 18.01%. In all you get back ₹17,50,000; the net present value at 10% is ₹2,58,157.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-calculator-split" data-split="">
                        <div className="ds-bar ds-bar--split" role="img" aria-label="Money you put in ₹10,00,000, Gain ₹7,50,000">
                          <i style={{"--v": "57.14%"}}></i>
                          <i style={{"--v": "42.86%"}}></i>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="sn-0">Money you put in</span>
                            <b className="ds-legend-value" data-o="sv-0">₹10,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="sn-1">Gain</span>
                            <b className="ds-legend-value" data-o="sv-1">₹7,50,000</b>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-0">Money you put in</span>
                          <b data-o="t-0">₹10,00,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-1">Cash you get each year</span>
                          <b data-o="t-1">₹2,50,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-2">Value at the end</span>
                          <b data-o="t-2">₹5,00,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-3">Total cash back</span>
                          <b data-o="t-3">₹17,50,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-4">Internal rate of return (IRR)</span>
                          <b data-o="t-4">18.01%</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-5">Net present value at 10%</span>
                          <b data-o="t-5">₹2,58,157</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-6">Payback period</span>
                          <b data-o="t-6">4.0 years</b>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-out">Money you put in</label>
                      <small className="ds-slider-hint" data-o="hint-out">₹10 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-out" type="number" inputMode="decimal" step="any" min="10000" max="1000000000" defaultValue="1000000" data-in="out" />
                      </div>
                      <input type="range" aria-label="Money you put in, slider" min="0" max="1000" step="1" defaultValue="400" data-log="" aria-valuetext="1000000" style={{"--p": "40.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹10,000</span>
                        <span>₹1,00,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-cf">Cash you get each year</label>
                      <small className="ds-slider-hint" data-o="hint-cf">₹2.5 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-cf" type="number" inputMode="decimal" step="any" min="0" max="100000000" defaultValue="250000" data-in="cf" />
                      </div>
                      <input type="range" aria-label="Cash you get each year, slider" min="0" max="100000000" step="5000" defaultValue="250000" style={{"--p": "0.25%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹0</span>
                        <span>₹10,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-yrs">Number of years</label>
                      <div className="ds-field-control">
                        <input id="c-yrs" type="number" inputMode="decimal" step="any" min="1" max="30" defaultValue="5" data-in="yrs" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Number of years, slider" min="1" max="30" step="1" defaultValue="5" style={{"--p": "13.79%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1 Yr</span>
                        <span>30 Yr</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-exit">Value at the end</label>
                      <small className="ds-slider-hint" data-o="hint-exit">₹5 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-exit" type="number" inputMode="decimal" step="any" min="0" max="100000000" defaultValue="500000" data-in="exit" />
                      </div>
                      <input type="range" aria-label="Value at the end, slider" min="0" max="100000000" step="10000" defaultValue="500000" style={{"--p": "0.50%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹0</span>
                        <span>₹10,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-hur">Discount rate (hurdle rate)</label>
                      <div className="ds-field-control">
                        <input id="c-hur" type="number" inputMode="decimal" step="any" min="0" max="30" defaultValue="10" data-in="hur" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Discount rate (hurdle rate), slider" min="0" max="30" step="0.5" defaultValue="10" style={{"--p": "33.33%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>0%</span>
                        <span>30%</span>
                      </small>
                    </div>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"irr\",\"inputs\":[{\"k\":\"out\",\"f\":\"inr\",\"min\":10000,\"max\":1000000000,\"val\":1000000},{\"k\":\"cf\",\"f\":\"inr\",\"min\":0,\"max\":100000000,\"val\":250000},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":30,\"val\":5},{\"k\":\"exit\",\"f\":\"inr\",\"min\":0,\"max\":100000000,\"val\":500000},{\"k\":\"hur\",\"f\":\"pct\",\"min\":0,\"max\":30,\"val\":10}],\"head\":\"{hl}\",\"hf\":\"spct\",\"sentence\":\"Putting in {out} and getting {cf} a year for {yrs}, plus {exit} at the end, gives an internal rate of return of {head}. In all you get back {back}; the net present value at {hur} is {npv}.\"}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. The calculator takes one amount put in at the start, the same cash at the end of each year and one value at the end of the last year. Cash on other dates, more money put in later, tax, charges and inflation are not included. For cash on different dates use the XIRR calculator. Rates and values are your assumptions, not a promise. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this IRR calculator to find the internal rate of return on an investment that pays you cash every year and a value at the end. Enter what you put in, the yearly cash, the years and the exit value to get the IRR, the net present value and the payback period.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is an IRR Calculator?</h2>
              <p className="ds-prose">
                The internal rate of return (IRR) is the single yearly rate that makes the money you put in equal to all the money you get back, once each rupee back is discounted for the time you waited for it. An IRR calculator finds that rate for you. It is the figure to look at when an investment pays out in more than one go: rent every year and a sale at the end, savings from a machine and its scrap value, or a payout every year and the capital returned.
              </p>
              <p className="ds-prose">
                On the first answer, you put in
                {' '}
                <b>₹10,00,000</b>
                , get
                {' '}
                <b>₹2,50,000</b>
                {' '}
                at the end of each of 5 years and
                {' '}
                <b>₹5,00,000</b>
                {' '}
                at the end of the last year. In all you get back ₹17,50,000, and the IRR is
                {' '}
                <b>18.01%</b>
                {' '}
                a year. At a discount rate of 10% the net present value is ₹2,58,157, and the cash you get each year pays back what you put in in 4.0 years.
              </p>
              <p className="ds-prose">
                Change any number and the answer, the table of cash flows and the chart update at once.
              </p>
              <p className="ds-asof">
                IRR describes the money you enter. It is not a forecast of what any property, business or fund will earn, and a high IRR on paper says nothing about how likely the cash is to arrive.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the IRR Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the money you put in</b>
                    <p>
                      The amount you pay at the start, in one go: the price of a flat, a machine, a deal. The calculator accepts from ₹10,000 to ₹100 crore.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the cash you get each year</b>
                    <p>
                      The amount you receive at the end of every year, the same each time: net rent, savings, a payout. Use 0 if nothing comes in until the end.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Choose the number of years</b>
                    <p>How long you hold the investment, from 1 to 30 years.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the value at the end</b>
                    <p>
                      What you get at the end of the last year on top of the yearly cash: a sale price, scrap value or the capital returned. Use 0 if there is none.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set a discount rate</b>
                    <p>
                      The yearly return you need or could get elsewhere, also called the hurdle rate. It sets the net present value, not the IRR.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      The IRR, the total cash back, the net present value at your discount rate and the payback period.
                    </p>
                  </div>
                </li>
              </ol>
              <p className="ds-prose">
                If your cash arrives on different dates, use the
                {' '}
                <a className="ds-link" href="/calculators/xirr-calculator">XIRR Calculator</a>
                . If there is only a start value and an end value, the
                {' '}
                <a className="ds-link" href="/calculators/cagr-calculator">CAGR Calculator</a>
                {' '}
                gives the same answer with fewer inputs.
              </p>
            </section>
            <section className="ds-section" id="formula">
              <h2>IRR Formula With a Worked Example</h2>
              <p className="ds-prose">
                The IRR is the rate r that makes the net present value of all the cash flows equal to zero:
              </p>
              <p className="ds-card ds-calculator-formula">
                0 = −Outlay + CF × [1 − (1 + r)
                <sup>−n</sup>
                ] ÷ r + Exit ÷ (1 + r)
                <sup>n</sup>
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>Outlay</b>
                    {' '}
                    is the money you put in at the start.
                  </li>
                  <li>
                    <b>CF</b>
                    {' '}
                    is the cash you get at the end of each year.
                  </li>
                  <li>
                    <b>n</b>
                    {' '}
                    is the number of years.
                  </li>
                  <li>
                    <b>Exit</b>
                    {' '}
                    is the value you get at the end of year n.
                  </li>
                  <li>
                    <b>r</b>
                    {' '}
                    is the IRR, written as a decimal, so 18% is 0.18.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                The equation cannot be rearranged to give r, so it is solved by trial: try a rate, see whether the discounted cash is more or less than the outlay, and narrow the range. This calculator does that 200 times, which settles the rate far beyond the two decimals it shows.
              </p>
              <p className="ds-prose">
                Worked out for the first answer, the IRR is 18.01%. Check it: discount each rupee you get back at that rate and the total comes to exactly what you put in.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Cash you get, discounted at the IRR of 18.01%" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Cash you get, discounted at the IRR of 18.01%</caption>
                    <thead>
                      <tr>
                        <th scope="col">When</th>
                        <th scope="col">Cash</th>
                        <th scope="col">Divide by (1 + r) to the power of the year</th>
                        <th scope="col">Present value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Year 1</th>
                        <td>₹2,50,000</td>
                        <td>0.8474</td>
                        <td>₹2,11,841</td>
                      </tr>
                      <tr>
                        <th scope="row">Year 2</th>
                        <td>₹2,50,000</td>
                        <td>0.7180</td>
                        <td>₹1,79,507</td>
                      </tr>
                      <tr>
                        <th scope="row">Year 3</th>
                        <td>₹2,50,000</td>
                        <td>0.6084</td>
                        <td>₹1,52,108</td>
                      </tr>
                      <tr>
                        <th scope="row">Year 4</th>
                        <td>₹2,50,000</td>
                        <td>0.5156</td>
                        <td>₹1,28,891</td>
                      </tr>
                      <tr>
                        <th scope="row">Year 5</th>
                        <td>₹2,50,000</td>
                        <td>0.4369</td>
                        <td>₹1,09,218</td>
                      </tr>
                      <tr>
                        <th scope="row">Year 5, value at the end</th>
                        <td>₹5,00,000</td>
                        <td>0.4369</td>
                        <td>₹2,18,435</td>
                      </tr>
                      <tr>
                        <th scope="row">Total present value</th>
                        <td>₹17,50,000</td>
                        <td></td>
                        <td>₹10,00,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The present values add up to ₹10,00,000, the amount put in, which is what makes 18.01% the IRR. Rows are rounded to the rupee, so they can differ from the total by a rupee.
              </p>
              <h3>Another way to read it</h3>
              <p className="ds-prose">
                Suppose each yearly payout were put away at the IRR itself. The payouts would grow to ₹17,89,007 by the end of year 5, and with the ₹5,00,000 at the end that is ₹22,89,007. That is the same as growing the ₹10,00,000 you put in at 18.01% a year for 5 years: ₹10,00,000 × (1 + 0.1801)
                <sup>5</sup>
                {' '}
                = ₹22,89,007. This also shows what IRR quietly assumes: that the cash you get along the way can be put to work at the IRR too.
              </p>
            </section>
            <section className="ds-section" id="exit-cash">
              <h2>IRR for Different Exit Values and Yearly Cash</h2>
              <p className="ds-prose">
                Two numbers move the IRR most: the cash each year and the value at the end. This table keeps the amount put in at ₹10,00,000 and the period at 5 years, and varies the other two.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="IRR for different values at the end and different cash each year" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">IRR for different values at the end and different cash each year</caption>
                    <thead>
                      <tr>
                        <th scope="col">Value at the end</th>
                        <th scope="col">₹1,50,000 a year</th>
                        <th scope="col">₹2,00,000 a year</th>
                        <th scope="col">₹2,50,000 a year</th>
                        <th scope="col">₹3,00,000 a year</th>
                        <th scope="col">₹3,50,000 a year</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹0</th>
                        <td>−8.88%</td>
                        <td>0.00%</td>
                        <td>7.93%</td>
                        <td>15.24%</td>
                        <td>22.11%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹2,50,000</th>
                        <td>0.00%</td>
                        <td>6.94%</td>
                        <td>13.55%</td>
                        <td>19.90%</td>
                        <td>26.05%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>6.16%</td>
                        <td>12.15%</td>
                        <td>18.01%</td>
                        <td>23.76%</td>
                        <td>29.41%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹7,50,000</th>
                        <td>10.98%</td>
                        <td>16.39%</td>
                        <td>21.75%</td>
                        <td>27.07%</td>
                        <td>32.36%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,00,000</th>
                        <td>15.00%</td>
                        <td>20.00%</td>
                        <td>25.00%</td>
                        <td>30.00%</td>
                        <td>35.00%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                With no value at the end and ₹1,50,000 a year, you get back ₹7,50,000 on ₹10,00,000 put in, so the IRR is −8.88%, negative. Add a value of ₹5,00,000 at the end and it becomes 6.16%. Timing matters too: ₹2,00,000 a year plus ₹5,00,000 at the end gives back ₹15,00,000 and an IRR of 12.15%, while ₹3,00,000 a year with nothing at the end gives back the same ₹15,00,000 with an IRR of 15.24%.
              </p>
              <p className="ds-asof">
                A negative IRR means the cash you get back is less, in total, than what you put in. A rate of exactly 0% means you get your money back and nothing more.
              </p>
            </section>
            <section className="ds-section" id="by-years">
              <h2>How the Holding Period Changes the IRR</h2>
              <p className="ds-prose">
                More years bring more cash back. With ₹5,00,000 at the end and ₹10,00,000 put in, this is what the IRR does as the years are added:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="IRR for different holding periods and different cash each year" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">IRR for different holding periods and different cash each year</caption>
                    <thead>
                      <tr>
                        <th scope="col">Years held</th>
                        <th scope="col">₹1,50,000 a year</th>
                        <th scope="col">₹2,00,000 a year</th>
                        <th scope="col">₹2,50,000 a year</th>
                        <th scope="col">₹3,00,000 a year</th>
                        <th scope="col">₹3,50,000 a year</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">3 years</th>
                        <td>−2.01%</td>
                        <td>3.98%</td>
                        <td>9.88%</td>
                        <td>15.70%</td>
                        <td>21.45%</td>
                      </tr>
                      <tr>
                        <th scope="row">5 years</th>
                        <td>6.16%</td>
                        <td>12.15%</td>
                        <td>18.01%</td>
                        <td>23.76%</td>
                        <td>29.41%</td>
                      </tr>
                      <tr>
                        <th scope="row">7 years</th>
                        <td>9.68%</td>
                        <td>15.56%</td>
                        <td>21.28%</td>
                        <td>26.87%</td>
                        <td>32.35%</td>
                      </tr>
                      <tr>
                        <th scope="row">10 years</th>
                        <td>12.17%</td>
                        <td>17.86%</td>
                        <td>23.37%</td>
                        <td>28.75%</td>
                        <td>34.04%</td>
                      </tr>
                      <tr>
                        <th scope="row">15 years</th>
                        <td>13.85%</td>
                        <td>19.26%</td>
                        <td>24.53%</td>
                        <td>29.69%</td>
                        <td>34.80%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Read down a column. With ₹1,50,000 a year the IRR is −2.01% over 3 years, when the cash back (₹9,50,000) is less than the ₹10,00,000 put in, and 13.85% over 15 years. With ₹3,50,000 a year it is 21.45% over 3 years and 34.80% over 15. As the years grow, the end value counts for less and the IRR moves toward the yearly cash as a share of what you put in: 15.00% for ₹1,50,000 a year and 35.00% for ₹3,50,000.
              </p>
            </section>
            <section className="ds-section" id="npv">
              <h2>Net Present Value at Different Discount Rates</h2>
              <p className="ds-prose">
                The net present value (NPV) discounts every rupee you get back at a rate you choose and subtracts what you put in. A positive NPV means the cash back is worth more than the outlay at that rate; a negative one means less. The IRR is simply the discount rate at which the NPV is zero.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Net present value for ₹10,00,000 put in, ₹2,50,000 a year for 5 years and ₹5,00,000 at the end" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Net present value for ₹10,00,000 put in, ₹2,50,000 a year for 5 years and ₹5,00,000 at the end
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Discount rate</th>
                        <th scope="col">Present value of the cash back</th>
                        <th scope="col">Money you put in</th>
                        <th scope="col">Net present value</th>
                        <th scope="col">Rate compared with the IRR</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">0%</th>
                        <td>₹17,50,000</td>
                        <td>₹10,00,000</td>
                        <td>₹7,50,000</td>
                        <td>Below the IRR</td>
                      </tr>
                      <tr>
                        <th scope="row">5%</th>
                        <td>₹14,74,132</td>
                        <td>₹10,00,000</td>
                        <td>₹4,74,132</td>
                        <td>Below the IRR</td>
                      </tr>
                      <tr>
                        <th scope="row">8%</th>
                        <td>₹13,38,469</td>
                        <td>₹10,00,000</td>
                        <td>₹3,38,469</td>
                        <td>Below the IRR</td>
                      </tr>
                      <tr>
                        <th scope="row">10%</th>
                        <td>₹12,58,157</td>
                        <td>₹10,00,000</td>
                        <td>₹2,58,157</td>
                        <td>Below the IRR</td>
                      </tr>
                      <tr>
                        <th scope="row">12%</th>
                        <td>₹11,84,907</td>
                        <td>₹10,00,000</td>
                        <td>₹1,84,907</td>
                        <td>Below the IRR</td>
                      </tr>
                      <tr>
                        <th scope="row">15%</th>
                        <td>₹10,86,627</td>
                        <td>₹10,00,000</td>
                        <td>₹86,627</td>
                        <td>Below the IRR</td>
                      </tr>
                      <tr>
                        <th scope="row">18%</th>
                        <td>₹10,00,347</td>
                        <td>₹10,00,000</td>
                        <td>₹347</td>
                        <td>Below the IRR</td>
                      </tr>
                      <tr>
                        <th scope="row">20%</th>
                        <td>₹9,48,592</td>
                        <td>₹10,00,000</td>
                        <td>−₹51,408</td>
                        <td>Above the IRR</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The NPV falls as the discount rate rises, from ₹7,50,000 at 0%, where it is just the total cash back less the outlay, down to zero at 18.01% and below zero beyond it. A common rule in business appraisal is to accept a project when its IRR is above the hurdle rate, which is the same as the NPV being positive at that rate. It is one input to a decision, not the decision.
              </p>
              <p className="ds-asof">
                Choose the discount rate before you look at the answer: the return you need, or what a comparable alternative could earn. Nothing here says what rate suits you.
              </p>
            </section>
            <section className="ds-section" id="vs-average">
              <h2>IRR vs the Simple Average Return</h2>
              <p className="ds-prose">
                It is tempting to work out the gain, divide by the years and call it the return. That figure, the simple average, ignores when the cash arrives. IRR does not. Here are four investments that put in ₹10,00,000 and give back the same ₹17,50,000 in total over 5 years, only at different times:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The same total cash back, paid at different times" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The same total cash back, paid at different times</caption>
                    <thead>
                      <tr>
                        <th scope="col">When the cash comes</th>
                        <th scope="col">Cash each year</th>
                        <th scope="col">Value at the end</th>
                        <th scope="col">Total cash back</th>
                        <th scope="col">Simple average return a year</th>
                        <th scope="col">IRR</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Everything at the end</th>
                        <td>₹0</td>
                        <td>₹17,50,000</td>
                        <td>₹17,50,000</td>
                        <td>15.00%</td>
                        <td>11.84%</td>
                      </tr>
                      <tr>
                        <th scope="row">Small cash, large end value</th>
                        <td>₹1,00,000</td>
                        <td>₹12,50,000</td>
                        <td>₹17,50,000</td>
                        <td>15.00%</td>
                        <td>13.80%</td>
                      </tr>
                      <tr>
                        <th scope="row">Mixed (the calculator’s first answer)</th>
                        <td>₹2,50,000</td>
                        <td>₹5,00,000</td>
                        <td>₹17,50,000</td>
                        <td>15.00%</td>
                        <td>18.01%</td>
                      </tr>
                      <tr>
                        <th scope="row">Large cash, nothing at the end</th>
                        <td>₹3,50,000</td>
                        <td>₹0</td>
                        <td>₹17,50,000</td>
                        <td>15.00%</td>
                        <td>22.11%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                All four have the same total gain and the same simple average of 15.00% a year. Their IRRs run from 11.84% to 22.11%. Money received early can be used again, so it is worth more than the same rupees at the end, and the IRR shows it. When all the money comes at the end, the IRR is the same as the compound annual growth rate: (₹17,50,000 ÷ ₹10,00,000)
                <sup>1 ÷ 5</sup>
                {' '}
                − 1 = 11.84%. The
                {' '}
                <a className="ds-link" href="/calculators/cagr-calculator">CAGR Calculator</a>
                {' '}
                and the
                {' '}
                <a className="ds-link" href="/calculators/roi-calculator">ROI Calculator</a>
                {' '}
                show the other two measures.
              </p>
              <p className="ds-asof">
                A higher IRR is not always the better deal. It says nothing about the size of the amount, the risk of the cash arriving or what you would do with the money back.
              </p>
            </section>
            <section className="ds-section" id="uses">
              <h2>Where an IRR Calculator Is Used</h2>
              <p className="ds-prose">
                Any investment with money in once and cash back over time can be read this way. These four use figures we chose to show the arithmetic, not real offers or expected results:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The IRR of four kinds of investment, with assumed cash flows" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The IRR of four kinds of investment, with assumed cash flows</caption>
                    <thead>
                      <tr>
                        <th scope="col">Investment</th>
                        <th scope="col">Money you put in</th>
                        <th scope="col">Cash a year</th>
                        <th scope="col">Years</th>
                        <th scope="col">Value at the end</th>
                        <th scope="col">IRR</th>
                        <th scope="col">NPV at 10%</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">A rented flat (net rent, then a sale)</th>
                        <td>₹60,00,000</td>
                        <td>₹2,40,000</td>
                        <td>10</td>
                        <td>₹90,00,000</td>
                        <td>7.53%</td>
                        <td>−₹10,55,414</td>
                      </tr>
                      <tr>
                        <th scope="row">A machine that saves costs</th>
                        <td>₹8,00,000</td>
                        <td>₹2,20,000</td>
                        <td>5</td>
                        <td>₹50,000</td>
                        <td>13.05%</td>
                        <td>₹65,019</td>
                      </tr>
                      <tr>
                        <th scope="row">A fixed payout bought at its face value</th>
                        <td>₹5,00,000</td>
                        <td>₹40,000</td>
                        <td>8</td>
                        <td>₹5,00,000</td>
                        <td>8.00%</td>
                        <td>−₹53,349</td>
                      </tr>
                      <tr>
                        <th scope="row">A venture that pays nothing until the sale</th>
                        <td>₹10,00,000</td>
                        <td>₹0</td>
                        <td>6</td>
                        <td>₹24,00,000</td>
                        <td>15.71%</td>
                        <td>₹3,54,737</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The third row has a useful check. Something bought at its face value, paying 8% of that value every year and returning the face value at the end, has an IRR equal to that 8%. If the calculator gives you that, it is working as it should. For a rented flat, a yield on today’s price is not the same as an IRR: the IRR also counts the sale price at the end and the year each rupee arrives.
              </p>
              <p className="ds-asof">
                These figures are assumed to show the method. Real rent, costs, resale values and savings vary, and none of the rows is a view on any asset.
              </p>
            </section>
            <section className="ds-section" id="payback">
              <h2>Payback Period and IRR Side by Side</h2>
              <p className="ds-prose">
                The payback period is how long the yearly cash takes to return what you put in: the amount put in divided by the cash each year. It is easy to read, but it ignores the value at the end and when each rupee arrives. This table varies the yearly cash with ₹10,00,000 put in, 5 years and ₹5,00,000 at the end.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Payback period, total cash back, IRR and NPV for different yearly cash" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Payback period, total cash back, IRR and NPV for different yearly cash</caption>
                    <thead>
                      <tr>
                        <th scope="col">Cash each year</th>
                        <th scope="col">Payback period</th>
                        <th scope="col">Total cash back</th>
                        <th scope="col">IRR</th>
                        <th scope="col">NPV at 10%</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>Not within the period</td>
                        <td>₹10,00,000</td>
                        <td>0.00%</td>
                        <td>−₹3,10,461</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,50,000</th>
                        <td>Not within the period</td>
                        <td>₹12,50,000</td>
                        <td>6.16%</td>
                        <td>−₹1,20,921</td>
                      </tr>
                      <tr>
                        <th scope="row">₹2,00,000</th>
                        <td>5.0 years</td>
                        <td>₹15,00,000</td>
                        <td>12.15%</td>
                        <td>₹68,618</td>
                      </tr>
                      <tr>
                        <th scope="row">₹2,50,000</th>
                        <td>4.0 years</td>
                        <td>₹17,50,000</td>
                        <td>18.01%</td>
                        <td>₹2,58,157</td>
                      </tr>
                      <tr>
                        <th scope="row">₹3,00,000</th>
                        <td>3.3 years</td>
                        <td>₹20,00,000</td>
                        <td>23.76%</td>
                        <td>₹4,47,697</td>
                      </tr>
                      <tr>
                        <th scope="row">₹4,00,000</th>
                        <td>2.5 years</td>
                        <td>₹25,00,000</td>
                        <td>34.97%</td>
                        <td>₹8,26,775</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>2.0 years</td>
                        <td>₹30,00,000</td>
                        <td>45.91%</td>
                        <td>₹12,05,854</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                At ₹1,00,000 a year the yearly cash alone never pays back the outlay within 5 years, yet the total cash back, with the end value, is ₹10,00,000 and the IRR is 0.00%: you get your money back and no more. That gap between payback and IRR is why the two are read together.
              </p>
            </section>
            <section className="ds-section" id="compare">
              <h2>IRR vs XIRR, CAGR and ROI</h2>
              <p className="ds-prose">
                These four measures answer related questions. Which one to use depends on how the money moves.
              </p>
              <ul className="ds-features ds-features--web-3 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>IRR</h3>
                    <p>
                      A yearly rate for money in once, then cash at the end of each year and a value at the end. Used for projects, property and deals with a steady payout.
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
                      The same idea with exact dates. It suits a SIP, several purchases or any cash that does not arrive at neat yearly gaps.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--bar-chart"></i>
                  </span>
                  <div>
                    <h3>CAGR and ROI</h3>
                    <p>
                      CAGR links only a start and an end value into a yearly rate. ROI is the total gain as a share of what you put in, with no time in it.
                    </p>
                  </div>
                </li>
              </ul>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="Which measure for which money flow" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Which measure for which money flow</caption>
                    <thead>
                      <tr>
                        <th scope="col">Measure</th>
                        <th scope="col">Cash flows it takes</th>
                        <th scope="col">When the cash arrives</th>
                        <th scope="col">Calculator</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">IRR</th>
                        <td>Money in once, then equal cash each year and a value at the end</td>
                        <td>At each year end</td>
                        <td>
                          <a className="ds-link" href="/calculators/irr-calculator">IRR Calculator</a>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">XIRR</th>
                        <td>Any number of amounts in and out</td>
                        <td>On any dates</td>
                        <td>
                          <a className="ds-link" href="/calculators/xirr-calculator">XIRR Calculator</a>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">CAGR</th>
                        <td>A start value and an end value</td>
                        <td>Only the two ends count</td>
                        <td>
                          <a className="ds-link" href="/calculators/cagr-calculator">CAGR Calculator</a>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">ROI</th>
                        <td>Money in and money out in total</td>
                        <td>Ignored</td>
                        <td>
                          <a className="ds-link" href="/calculators/roi-calculator">ROI Calculator</a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                To see the yearly return on a mutual fund SIP or a lumpsum from what you put in and what it is worth, use the
                {' '}
                <a className="ds-link" href="/calculators/mutual-fund-returns-calculator">Mutual Fund Returns Calculator</a>
                .
              </p>
            </section>
            <section className="ds-section" id="mistakes">
              <h2>Points to Know When You Read an IRR</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--schedule"></i>
                  </span>
                  <div>
                    <h3>It assumes cash comes at year ends</h3>
                    <p>
                      Each yearly cash flow is taken at the end of its year. Cash that arrives monthly or on odd dates needs XIRR.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>It assumes the money back is reused at the IRR</h3>
                    <p>
                      A high IRR quietly assumes you can earn that rate on every payout. If you cannot, the real return on the whole sum is lower.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--bar-chart"></i>
                  </span>
                  <div>
                    <h3>It ignores size</h3>
                    <p>
                      A small deal with a high IRR can add fewer rupees than a large one with a lower IRR. Look at the NPV and the total cash as well.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>It depends on your inputs</h3>
                    <p>
                      The cash and the end value are estimates. Try a lower cash figure and a lower end value to see how far the IRR falls.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--info"></i>
                  </span>
                  <div>
                    <h3>Several outflows can give more than one IRR</h3>
                    <p>
                      This calculator has a single outlay at the start, so it has one answer. A project with money going out at several dates can have none or several.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--check-circle"></i>
                  </span>
                  <div>
                    <h3>Compare with something</h3>
                    <p>
                      An IRR means little alone. Compare it with the hurdle rate, with what a comparable alternative could earn, and with inflation.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="left-out">
              <h2>What This Calculator Does Not Include</h2>
              <p className="ds-prose">The calculator is a clean model of one pattern of cash. It leaves out:</p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>Cash on other dates.</b>
                    {' '}
                    Every yearly amount is taken at a year end, and there is no cash inside a year. Use XIRR for dated cash.
                  </li>
                  <li>
                    <b>Uneven yearly cash.</b>
                    {' '}
                    The yearly cash is the same every year. If it grows or falls, the real IRR differs.
                  </li>
                  <li>
                    <b>More money put in later.</b>
                    {' '}
                    There is one outlay, at the start. Premiums, top-ups or repairs paid in later years are not modelled.
                  </li>
                  <li>
                    <b>Tax and charges.</b>
                    {' '}
                    Tax on the cash or the sale, brokerage, stamp duty and fees reduce what you keep. Check the current rules.
                  </li>
                  <li>
                    <b>Inflation.</b>
                    {' '}
                    The IRR is in rupees of each year, not in today’s buying power.
                  </li>
                  <li>
                    <b>Risk.</b>
                    {' '}
                    The cash is assumed to arrive. How likely that is does not enter the arithmetic.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                Use it to see how the pieces fit together and to compare two sets of figures on the same footing, not as a forecast.
              </p>
            </section>
            <section className="ds-section" id="more">
              <h2>Nearby Calculators</h2>
              <p className="ds-prose">Other calculators for measuring a return or planning one:</p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <a className="ds-link" href="/calculators/xirr-calculator">XIRR Calculator</a>
                    : the yearly return when the money moves on different dates.
                  </li>
                  <li>
                    <a className="ds-link" href="/calculators/cagr-calculator">CAGR Calculator</a>
                    : the steady yearly rate between a start value and an end value.
                  </li>
                  <li>
                    <a className="ds-link" href="/calculators/roi-calculator">ROI Calculator</a>
                    : the total gain on what you put in, and its yearly rate.
                  </li>
                  <li>
                    <a className="ds-link" href="/calculators/mutual-fund-returns-calculator">Mutual Fund Returns Calculator</a>
                    : the yearly return on a SIP or lumpsum from what it is worth now.
                  </li>
                  <li>
                    <a className="ds-link" href="/calculators/goal-planning-calculator">Goal Planning Calculator</a>
                    : the investment a goal needs, with inflation.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>IRR Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is IRR?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The internal rate of return is the yearly rate at which the money you put in equals all the money you get back, with each rupee back discounted for the time you waited. It is the discount rate that makes the net present value zero.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is IRR calculated?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It is found by trial. Try a rate, discount every cash flow at it, and see whether the total is above or below what you put in; then adjust. Spreadsheets and this calculator repeat this until the net present value is zero. There is no neat formula for r.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is a good IRR?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      There is no single good figure. An IRR is good or poor only against something: the return you need (the hurdle rate), what a comparable alternative could earn, inflation, and the risk of the cash arriving. Here the first answer is 18.01% on figures we assumed.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between IRR and NPV?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The NPV is a rupee amount: the cash back, discounted at a rate you choose, less what you put in. The IRR is a rate: the discount rate at which the NPV is zero. At 10% the first answer’s NPV is ₹2,58,157.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the hurdle rate?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The minimum yearly return you want before you will go ahead, often what a comparable alternative could earn plus something for the risk. You enter it as the discount rate. An IRR above it, or an NPV above zero at it, is the usual test a project has to pass.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between IRR and XIRR?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      IRR assumes the cash comes at equal yearly gaps. XIRR uses the actual dates, so it suits a SIP, several purchases or cash that arrives on odd days. If your dates are not yearly, use the
                      {' '}
                      <a className="ds-link" href="/calculators/xirr-calculator">XIRR Calculator</a>
                      .
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between IRR and CAGR?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      CAGR needs only a start value and an end value. IRR also counts cash along the way. When all the money comes at the end the two are the same: ₹10,00,000 growing to ₹17,50,000 in 5 years gives 11.84% by either measure.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Why is IRR different from the simple average return?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The simple average divides the total gain by the years and ignores timing. IRR counts when each rupee arrives, so money received early lifts it. For ₹17,50,000 back on ₹10,00,000, the average is 15.00% a year, but the IRR runs from 11.84% to 22.11% by timing.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can IRR be negative?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. If the cash you get back is less than you put in, the IRR is below zero. With ₹10,00,000 put in, ₹1,00,000 a year for 5 years and nothing at the end, you get back ₹5,00,000 and the IRR is −19.40%.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the payback period?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The time the yearly cash takes to return what you put in: the outlay divided by the cash each year. On the first answer it is 4.0 years. It ignores the value at the end and the timing of each rupee, so read it alongside the IRR.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate IRR in Excel?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      List the cash flows in a column with the money you put in as a negative number first, then each year’s cash, adding the exit value to the last year. Apply the IRR function to that range. For dated cash flows, use XIRR with the dates in a second column.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I use IRR for a SIP or an insurance policy?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Not with this calculator. A SIP puts money in on many dates, which suits XIRR. A policy with premiums every year has money going out each year, but this calculator takes one outlay at the start. Use the
                      {' '}
                      <a className="ds-link" href="/calculators/xirr-calculator">XIRR Calculator</a>
                      {' '}
                      or a policy illustration.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What does IRR assume about reinvestment?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It implicitly assumes each payout can be put to work at the IRR itself. If you cannot earn that rate on the cash you receive, your return on the whole sum is lower. That is one reason to read IRR with the NPV and the total cash back.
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
                <span aria-current="page">IRR Calculator</span>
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
