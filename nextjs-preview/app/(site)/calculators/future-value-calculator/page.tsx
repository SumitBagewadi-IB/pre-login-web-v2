import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/future-value-calculator/index.html  (preview address /calculators/future-value-calculator/)
export const metadata: Metadata = {
  title: "Future Value Calculator: Grow Money Over Time | Indiabulls",
  description: "Free future value calculator: enter a starting amount, a monthly addition, the rate and years to see what your money could grow to, with monthly compounding.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/future-value-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/future-value-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/future-value-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Future Value Calculator: Grow Money Over Time | Indiabulls Securities",
    description: "Free future value calculator: enter a starting amount, a monthly addition, the rate and years to see what your money could grow to, with monthly compounding.",
    url: "https://www.indiabullssecurities.com/calculators/future-value-calculator",
  },
  twitter: {
    card: "summary",
    title: "Future Value Calculator: Grow Money Over Time | Indiabulls Securities",
    description: "Free future value calculator: enter a starting amount, a monthly addition, the rate and years to see what your money could grow to, with monthly compounding.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/future-value-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/future-value-calculator\",\n   \"name\": \"Future Value Calculator: Grow Money Over Time | Indiabulls\",\n   \"description\": \"Free future value calculator: enter a starting amount, a monthly addition, the rate and years to see what your money could grow to, with monthly compounding.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/future-value-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/future-value-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/future-value-calculator#app\",\n   \"name\": \"Future Value Calculator\",\n   \"description\": \"Use this future value calculator to see what a starting amount and a monthly addition could grow to at a rate you choose. Pick yearly, quarterly or monthly compounding, move the sliders, and read the value, what you put in and the growth.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/future-value-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/future-value-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Future Value Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/future-value-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is future value?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Future value is what money today will be worth at a later date if it grows at a given rate. It combines a starting amount, any amounts you add, the rate, the time and how often the interest is added. This calculator works it out for you.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the formula for future value?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"For a single sum, FV = PV × (1 + r ÷ m)m × n. Regular additions add a second term, M × [(1 + i)12n − 1] ÷ i, where i is the monthly rate. The formula section above works through an example in full.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate the future value of a lump sum?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Multiply it by (1 + r)n for yearly compounding. For ₹1,00,000 at 8% for 10 years that is ₹2,15,892. Enter it with a monthly addition of 0 in the calculator and choose Yearly to confirm.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate the future value of monthly investments?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Treat each month’s addition as growing for the months left. For ₹5,000 a month at 8% for 10 years with monthly compounding, nothing to start with, the future value is ₹9,14,730 on ₹6,00,000 put in.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How does compounding frequency change the future value?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Adding interest more often lets it earn interest sooner, so the same stated rate gives a higher end value. At 8%, ₹1,00,000 left for 30 years is ₹10,06,266 with yearly compounding and ₹10,93,573 with monthly.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the rule of 72?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A shortcut for the time money takes to double: divide 72 by the yearly rate. At 8% it is 9 years. The exact figure is 9.01 years, so it is close. It assumes yearly compounding and drifts at very high or very low rates.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between future value and present value?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Future value is what a sum today will be worth later. Present value is what a future sum is worth today, found by dividing by (1 + r)n. At 8% for 10 years, ₹10,00,000 later needs about ₹4,63,193 today.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Why does this differ from the SIP calculator?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"They use different conventions. The SIP calculator turns the yearly rate into an exact monthly rate and invests at the start of each month. This one uses the rate divided by the compounding periods and adds money at the end of each month. For ₹5,000 a month at 8% for 10 years: ₹9,06,416 against ₹9,14,730.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the future value of ₹10,000 a month for 20 years?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It depends on the rate you assume. With monthly compounding and nothing to start with, ₹10,000 a month for 20 years is ₹58,90,204 at 8% and ₹98,92,554 at 12%, on ₹24,00,000 put in. These are assumptions, not predictions.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How long will it take to reach ₹1 crore?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It depends on the monthly amount and the rate. With monthly compounding and nothing to start with, ₹10,000 a month at 10% first passes ₹1 crore in year 23, and ₹25,000 a month in year 15. At 12%, ₹10,000 a month takes 21 years.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does the calculator include inflation?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. The future value is in future rupees. To read it in today’s buying power, divide by (1 + inflation) for each year. On the first answer, ₹11,36,694 is worth about ₹6,34,724 today if prices rise 6% a year.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is this the future value of an annuity?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The monthly additions are an ordinary annuity: each is added at the end of its month and earns interest only from then. Money added at the start of each month would grow a little more. The starting amount compounds on top of that.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does it include tax?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. The result is the growth before tax, fees and charges. Tax on interest or gains depends on the product and on the current rules, so check them for what you are investing in, and expect to keep less than the figure shown.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Future Value Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Future Value Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Future Value Calculator
                  {' '}
                  <span>Start Amount and Monthly Additions</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/future-value-calculator" aria-current="page">Future Value</a>
              <a href="/calculators/compound-interest-calculator">Compound Interest</a>
              <a href="/calculators/sip-calculator">SIP</a>
              <a href="/calculators/lumpsum-calculator">Lumpsum</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Future Value Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is future value</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#year-by-year">Year by year</a>
                  <a href="#rates-periods">Rates and periods</a>
                  <a href="#monthly-addition">Monthly additions</a>
                  <a href="#compounding">Yearly, quarterly, monthly</a>
                  <a href="#rule-72">Rule of 72</a>
                  <a href="#todays-money">In today’s money</a>
                  <a href="#uses">When to use it</a>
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
              <h2 className="ds-sr-only">Future Value Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="fv">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Future value</span>
                        <b data-o="head">₹11,36,694</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      Starting with ₹1,00,000 and adding ₹5,000 every month for 10 years at 8% a year, compounded monthly, grows to ₹11,36,694. You put in ₹7,00,000 and the growth is ₹4,36,694.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-calculator-split" data-split="">
                        <div className="ds-bar ds-bar--split" role="img" aria-label="Total you put in ₹7,00,000, Growth ₹4,36,694">
                          <i style={{"--v": "61.58%"}}></i>
                          <i style={{"--v": "38.42%"}}></i>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="sn-0">Total you put in</span>
                            <b className="ds-legend-value" data-o="sv-0">₹7,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="sn-1">Growth</span>
                            <b className="ds-legend-value" data-o="sv-1">₹4,36,694</b>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-0">Starting amount</span>
                          <b data-o="t-0">₹1,00,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-1">Added every month</span>
                          <b data-o="t-1">₹5,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-2">Total you put in</span>
                          <b data-o="t-2">₹7,00,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-3">Growth</span>
                          <b data-o="t-3">₹4,36,694</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-4">Future value</span>
                          <b data-o="t-4">₹11,36,694</b>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-pv">Starting amount</label>
                      <small className="ds-slider-hint" data-o="hint-pv">₹1 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-pv" type="number" inputMode="decimal" step="any" min="0" max="100000000" defaultValue="100000" data-in="pv" />
                      </div>
                      <input type="range" aria-label="Starting amount, slider" min="0" max="100000000" step="1000" defaultValue="100000" style={{"--p": "0.10%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹0</span>
                        <span>₹10,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-add">Added every month</label>
                      <small className="ds-slider-hint" data-o="hint-add">₹5 thousand</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-add" type="number" inputMode="decimal" step="any" min="0" max="1000000" defaultValue="5000" data-in="add" />
                      </div>
                      <input type="range" aria-label="Added every month, slider" min="0" max="1000000" step="500" defaultValue="5000" style={{"--p": "0.50%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹0</span>
                        <span>₹10,00,000</span>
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
                        <input id="c-yrs" type="number" inputMode="decimal" step="any" min="1" max="50" defaultValue="10" data-in="yrs" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Time period, slider" min="1" max="50" step="1" defaultValue="10" style={{"--p": "18.37%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1 Yr</span>
                        <span>50 Yr</span>
                      </small>
                    </div>
                    <div className="ds-field">
                      <span className="ds-field-label">Compounded</span>
                      <div className="ds-chips ds-chips--fill" role="group" aria-label="Compounded" data-seg="comp">
                        <button type="button" aria-pressed="false" data-value="1">Yearly</button>
                        <button type="button" aria-pressed="false" data-value="4">Quarterly</button>
                        <button type="button" aria-pressed="true" data-value="12">Monthly</button>
                      </div>
                    </div>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"fv\",\"inputs\":[{\"k\":\"pv\",\"f\":\"inr\",\"min\":0,\"max\":100000000,\"val\":100000},{\"k\":\"add\",\"f\":\"inr\",\"min\":0,\"max\":1000000,\"val\":5000},{\"k\":\"rate\",\"f\":\"pct\",\"min\":1,\"max\":30,\"val\":8},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":50,\"val\":10},{\"k\":\"comp\",\"t\":\"seg\",\"val\":\"12\"}],\"head\":\"{hl}\",\"hf\":\"inr\",\"sentence\":\"Starting with {pv} and adding {add} every month for {yrs} at {rate} a year, compounded {cn}, grows to {head}. You put in {put} and the growth is {growth}.\"}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. The rate is an assumption that stays the same for every year, and the calculator takes whole years. Tax, charges and inflation are not included, and market-linked returns are not guaranteed. Additions are taken at the end of each month. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this future value calculator to see what a starting amount and a monthly addition could grow to at a rate you choose. Pick yearly, quarterly or monthly compounding, move the sliders, and read the value, what you put in and the growth.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is a Future Value Calculator?</h2>
              <p className="ds-prose">
                Future value is what a sum of money today, plus any amount you keep adding, is worth at a later date if it grows at a steady rate. A future value calculator does the compounding for you, so you can see the end value for a given rate, a given number of years and a given way of compounding.
              </p>
              <p className="ds-prose">
                On the first answer, a starting amount of
                {' '}
                <b>₹1,00,000</b>
                {' '}
                with
                {' '}
                <b>₹5,000</b>
                {' '}
                added every month, growing at 8% a year for 10 years and compounded monthly, becomes
                {' '}
                <b>₹11,36,694</b>
                . You put in ₹7,00,000 and the growth is ₹4,36,694, which is 38% of the end value.
              </p>
              <p className="ds-prose">
                The tool covers a lumpsum, a regular addition, or both at once, so the same page can answer “what will my savings be worth?” and “what will a monthly deposit build?”.
              </p>
              <p className="ds-asof">
                The rate is the figure you choose, not a forecast. A bank deposit rate is fixed for its term, but returns on shares and funds move every year and are not guaranteed.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the Future Value Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the starting amount</b>
                    <p>
                      What you have today, from ₹0 to ₹10 crore. Use 0 if you are starting from nothing.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter what you add every month</b>
                    <p>
                      A fixed amount you add at the end of each month, from ₹0 to ₹10 lakh. Use 0 for a lumpsum alone.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the yearly rate</b>
                    <p>The return you assume for a year, from 1% to 30%.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Choose the number of years</b>
                    <p>From 1 to 50 whole years.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Pick the compounding</b>
                    <p>
                      Yearly, quarterly or monthly: how often the interest is added to the sum so that it earns interest too.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      The future value, the total you put in and the growth. The table and the chart show how the value builds year by year.
                    </p>
                  </div>
                </li>
              </ol>
              <p className="ds-prose">
                If you are working backwards from a goal, the
                {' '}
                <a className="ds-link" href="/calculators/goal-planning-calculator">Goal Planning Calculator</a>
                {' '}
                gives the monthly amount a target needs.
              </p>
            </section>
            <section className="ds-section" id="formula">
              <h2>Future Value Formula With a Worked Example</h2>
              <p className="ds-prose">
                The future value has two parts: the starting amount compounded, and the monthly additions, each of which grows for the months it stays in.
              </p>
              <p className="ds-card ds-calculator-formula">
                FV = PV × (1 + r ÷ m)
                <sup>m × n</sup>
                {' '}
                + M × [(1 + i)
                <sup>12n</sup>
                {' '}
                {"− 1] ÷ i     i = (1 + r ÷ m)"}
                <sup>m ÷ 12</sup>
                {' '}
                − 1
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>PV</b>
                    {' '}
                    is the starting amount.
                  </li>
                  <li>
                    <b>M</b>
                    {' '}
                    is the amount added at the end of every month.
                  </li>
                  <li>
                    <b>r</b>
                    {' '}
                    is the yearly rate as a decimal, so 8% is 0.08.
                  </li>
                  <li>
                    <b>m</b>
                    {' '}
                    is the compounding periods in a year: 1, 4 or 12.
                  </li>
                  <li>
                    <b>n</b>
                    {' '}
                    is the number of years.
                  </li>
                  <li>
                    <b>i</b>
                    {' '}
                    is the rate for one month, the rate that gives the same growth as the chosen compounding.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">Worked out for the first answer, with m = 12:</p>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>The starting amount grows</b>
                    <p>
                      ₹1,00,000 × (1 + 0.00667)
                      <sup>120</sup>
                      {' '}
                      = ₹1,00,000 × 2.2196 =
                      {' '}
                      <b>₹2,21,964</b>
                      .
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>The monthly rate</b>
                    <p>
                      With monthly compounding, i = (1 + 0.00667)
                      <sup>1</sup>
                      {' '}
                      − 1 = 0.6667% a month.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>The monthly additions grow</b>
                    <p>
                      ₹5,000 × [(1 + 0.00667)
                      <sup>120</sup>
                      {' '}
                      − 1] ÷ 0.00667 =
                      {' '}
                      <b>₹9,14,730</b>
                      .
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Add the two</b>
                    <p>
                      ₹2,21,964 + ₹9,14,730 =
                      {' '}
                      <b>₹11,36,694</b>
                      , the calculator’s answer.
                    </p>
                  </div>
                </li>
              </ol>
              <p className="ds-prose">
                With yearly or quarterly compounding the monthly rate i is a little different, because the interest is added in bigger steps; the formula is otherwise the same.
              </p>
            </section>
            <section className="ds-section" id="year-by-year">
              <h2>How the Value Builds Year by Year</h2>
              <p className="ds-prose">
                The same first answer, ₹1,00,000 to start and ₹5,000 a month at 8% compounded monthly, shown at the end of each year:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Future value of ₹1,00,000 plus ₹5,000 a month at 8%, year by year" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Future value of ₹1,00,000 plus ₹5,000 a month at 8%, year by year</caption>
                    <thead>
                      <tr>
                        <th scope="col">Year</th>
                        <th scope="col">You put in</th>
                        <th scope="col">Growth</th>
                        <th scope="col">Future value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">1</th>
                        <td>₹1,60,000</td>
                        <td>₹10,550</td>
                        <td>₹1,70,550</td>
                      </tr>
                      <tr>
                        <th scope="row">2</th>
                        <td>₹2,20,000</td>
                        <td>₹26,955</td>
                        <td>₹2,46,955</td>
                      </tr>
                      <tr>
                        <th scope="row">3</th>
                        <td>₹2,80,000</td>
                        <td>₹49,701</td>
                        <td>₹3,29,701</td>
                      </tr>
                      <tr>
                        <th scope="row">4</th>
                        <td>₹3,40,000</td>
                        <td>₹79,316</td>
                        <td>₹4,19,316</td>
                      </tr>
                      <tr>
                        <th scope="row">5</th>
                        <td>₹4,00,000</td>
                        <td>₹1,16,369</td>
                        <td>₹5,16,369</td>
                      </tr>
                      <tr>
                        <th scope="row">6</th>
                        <td>₹4,60,000</td>
                        <td>₹1,61,477</td>
                        <td>₹6,21,477</td>
                      </tr>
                      <tr>
                        <th scope="row">7</th>
                        <td>₹5,20,000</td>
                        <td>₹2,15,309</td>
                        <td>₹7,35,309</td>
                      </tr>
                      <tr>
                        <th scope="row">8</th>
                        <td>₹5,80,000</td>
                        <td>₹2,78,589</td>
                        <td>₹8,58,589</td>
                      </tr>
                      <tr>
                        <th scope="row">9</th>
                        <td>₹6,40,000</td>
                        <td>₹3,52,101</td>
                        <td>₹9,92,101</td>
                      </tr>
                      <tr>
                        <th scope="row">10</th>
                        <td>₹7,00,000</td>
                        <td>₹4,36,694</td>
                        <td>₹11,36,694</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                In year 1 the growth is ₹10,550. In year 10 it is ₹84,593, because by then the growth earns growth. This is the effect people call compounding: the later years do more of the work.
              </p>
            </section>
            <section className="ds-section" id="rates-periods">
              <h2>The Same Money at Different Rates and Periods</h2>
              <p className="ds-prose">
                What ₹1,00,000, left alone and compounded yearly, grows to at four rates over four periods:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Future value of one lakh rupees, compounded yearly" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Future value of one lakh rupees, compounded yearly</caption>
                    <thead>
                      <tr>
                        <th scope="col">Rate</th>
                        <th scope="col">5 years</th>
                        <th scope="col">10 years</th>
                        <th scope="col">20 years</th>
                        <th scope="col">30 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">6% a year</th>
                        <td>₹1,33,823</td>
                        <td>₹1,79,085</td>
                        <td>₹3,20,714</td>
                        <td>₹5,74,349</td>
                      </tr>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>₹1,46,933</td>
                        <td>₹2,15,892</td>
                        <td>₹4,66,096</td>
                        <td>₹10,06,266</td>
                      </tr>
                      <tr>
                        <th scope="row">10% a year</th>
                        <td>₹1,61,051</td>
                        <td>₹2,59,374</td>
                        <td>₹6,72,750</td>
                        <td>₹17,44,940</td>
                      </tr>
                      <tr>
                        <th scope="row">12% a year</th>
                        <td>₹1,76,234</td>
                        <td>₹3,10,585</td>
                        <td>₹9,64,629</td>
                        <td>₹29,95,992</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Look at the 30-year column. At 6% the ₹1,00,000 becomes ₹5,74,349 and at 12% it becomes ₹29,95,992, 5.2 times as much, from a rate that is only twice as high. Time and rate both work on the exponent, which is why a small change in either matters more as the years go on.
              </p>
              <p className="ds-asof">
                The rates are examples for reading the table, not returns to expect. Use the rate that matches what you are actually looking at, such as a deposit’s stated rate.
              </p>
            </section>
            <section className="ds-section" id="monthly-addition">
              <h2>What a Monthly Addition Adds</h2>
              <p className="ds-prose">
                Adding a fixed amount every month is how most people build a sum. The table starts from zero, assumes 8% a year compounded monthly, and shows what different monthly amounts grow to.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Future value of a monthly addition at 8 percent, compounded monthly" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Future value of a monthly addition at 8 percent, compounded monthly</caption>
                    <thead>
                      <tr>
                        <th scope="col">Monthly addition</th>
                        <th scope="col">5 years</th>
                        <th scope="col">10 years</th>
                        <th scope="col">20 years</th>
                        <th scope="col">30 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,000 a month</th>
                        <td>₹73,477</td>
                        <td>₹1,82,946</td>
                        <td>₹5,89,020</td>
                        <td>₹14,90,359</td>
                      </tr>
                      <tr>
                        <th scope="row">₹2,500 a month</th>
                        <td>₹1,83,692</td>
                        <td>₹4,57,365</td>
                        <td>₹14,72,551</td>
                        <td>₹37,25,899</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,000 a month</th>
                        <td>₹3,67,384</td>
                        <td>₹9,14,730</td>
                        <td>₹29,45,102</td>
                        <td>₹74,51,797</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,000 a month</th>
                        <td>₹7,34,769</td>
                        <td>₹18,29,460</td>
                        <td>₹58,90,204</td>
                        <td>₹1,49,03,594</td>
                      </tr>
                      <tr>
                        <th scope="row">₹25,000 a month</th>
                        <td>₹18,36,921</td>
                        <td>₹45,73,651</td>
                        <td>₹1,47,25,510</td>
                        <td>₹3,72,58,986</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The table scales evenly with the amount: ₹10,000 a month builds exactly twice what ₹5,000 does, ₹58,90,204 against ₹29,45,102 over 20 years. Time does not scale that way. ₹5,000 a month for 30 years gives ₹74,51,797, 2.5 times the 20-year figure, though the money put in is only 1.5 times as much.
              </p>
              <h3>The cost of waiting</h3>
              <p className="ds-prose">
                Starting later keeps the monthly amount but cuts the years it grows. Here is ₹5,000 a month at 8% for a goal that is 30 years away:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The same monthly addition, started now or later, for a goal 30 years away" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The same monthly addition, started now or later, for a goal 30 years away</caption>
                    <thead>
                      <tr>
                        <th scope="col">When you start</th>
                        <th scope="col">Years of adding</th>
                        <th scope="col">You put in</th>
                        <th scope="col">Future value</th>
                        <th scope="col">Compared with starting now</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Start now</th>
                        <td>30 years</td>
                        <td>₹18,00,000</td>
                        <td>₹74,51,797</td>
                        <td></td>
                      </tr>
                      <tr>
                        <th scope="row">Start after 5 years</th>
                        <td>25 years</td>
                        <td>₹15,00,000</td>
                        <td>₹47,55,132</td>
                        <td>36% lower</td>
                      </tr>
                      <tr>
                        <th scope="row">Start after 10 years</th>
                        <td>20 years</td>
                        <td>₹12,00,000</td>
                        <td>₹29,45,102</td>
                        <td>60% lower</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Waiting 10 years cuts the amount put in by 33% (₹12,00,000 instead of ₹18,00,000) but the end value by 60%, because the early money had the longest to grow.
              </p>
            </section>
            <section className="ds-section" id="compounding">
              <h2>Yearly vs Quarterly vs Monthly Compounding</h2>
              <p className="ds-prose">
                The yearly rate is a headline figure. How often the interest is added decides what you really earn. Adding it more often means each addition starts earning sooner, so the effective yearly rate is a little above the stated one. At 8%:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The effect of compounding frequency at 8 percent a year" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The effect of compounding frequency at 8 percent a year</caption>
                    <thead>
                      <tr>
                        <th scope="col">Compounding</th>
                        <th scope="col">Effective yearly rate</th>
                        <th scope="col">₹1,00,000 after 10 years</th>
                        <th scope="col">₹1,00,000 after 30 years</th>
                        <th scope="col">₹5,000 a month for 10 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Yearly</th>
                        <td>8%</td>
                        <td>₹2,15,892</td>
                        <td>₹10,06,266</td>
                        <td>₹9,00,621</td>
                      </tr>
                      <tr>
                        <th scope="row">Quarterly</th>
                        <td>8.24%</td>
                        <td>₹2,20,804</td>
                        <td>₹10,76,516</td>
                        <td>₹9,12,043</td>
                      </tr>
                      <tr>
                        <th scope="row">Monthly</th>
                        <td>8.3%</td>
                        <td>₹2,21,964</td>
                        <td>₹10,93,573</td>
                        <td>₹9,14,730</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The gap between yearly and monthly is small over a short period and bigger over a long one. After 30 years, monthly compounding gives ₹87,307 more than yearly on the same ₹1,00,000. Bank fixed deposits are usually quoted with quarterly compounding; check the compounding of the deposit or scheme you are actually looking at, because it changes the answer.
              </p>
              <p className="ds-prose">
                To see the same effect on a loan or a deposit only, with no monthly additions, use the
                {' '}
                <a className="ds-link" href="/calculators/compound-interest-calculator">Compound Interest Calculator</a>
                .
              </p>
            </section>
            <section className="ds-section" id="rule-72">
              <h2>The Rule of 72: A Quick Check on Doubling</h2>
              <p className="ds-prose">
                A shortcut for how long money takes to double: divide 72 by the yearly rate. At 9% that is 8 years. It is a mental check, not exact, and it assumes yearly compounding. The table compares it with the exact time and with the calculator’s value after the rule’s number of years.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The rule of 72 against the exact doubling time, compounded yearly" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The rule of 72 against the exact doubling time, compounded yearly</caption>
                    <thead>
                      <tr>
                        <th scope="col">Rate</th>
                        <th scope="col">Rule of 72</th>
                        <th scope="col">Exact doubling time</th>
                        <th scope="col">₹1,00,000 after the rule’s years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">3%</th>
                        <td>24 years</td>
                        <td>23.45 years</td>
                        <td>₹2,03,279</td>
                      </tr>
                      <tr>
                        <th scope="row">4%</th>
                        <td>18 years</td>
                        <td>17.67 years</td>
                        <td>₹2,02,582</td>
                      </tr>
                      <tr>
                        <th scope="row">6%</th>
                        <td>12 years</td>
                        <td>11.90 years</td>
                        <td>₹2,01,220</td>
                      </tr>
                      <tr>
                        <th scope="row">8%</th>
                        <td>9 years</td>
                        <td>9.01 years</td>
                        <td>₹1,99,900</td>
                      </tr>
                      <tr>
                        <th scope="row">9%</th>
                        <td>8 years</td>
                        <td>8.04 years</td>
                        <td>₹1,99,256</td>
                      </tr>
                      <tr>
                        <th scope="row">12%</th>
                        <td>6 years</td>
                        <td>6.12 years</td>
                        <td>₹1,97,382</td>
                      </tr>
                      <tr>
                        <th scope="row">18%</th>
                        <td>4 years</td>
                        <td>4.19 years</td>
                        <td>₹1,93,878</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The last column should be close to ₹2,00,000 and it is: from ₹1,93,878 at 18% to ₹2,03,279 at 3%. The rule drifts at the extremes and is closest at 8% in this table.
              </p>
            </section>
            <section className="ds-section" id="todays-money">
              <h2>Future Value in Today’s Money</h2>
              <p className="ds-prose">
                A future value is in future rupees. Prices rise, so what those rupees buy is less. To read a future value in today’s buying power, divide it by (1 + inflation) for each year. For ₹5,000 a month at 8% compounded monthly, the sum for different periods and levels of inflation is:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="What ₹5,000 a month at 8 percent is worth in today’s rupees" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">What ₹5,000 a month at 8 percent is worth in today’s rupees</caption>
                    <thead>
                      <tr>
                        <th scope="col">Period</th>
                        <th scope="col">4% inflation</th>
                        <th scope="col">6% inflation</th>
                        <th scope="col">8% inflation</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">After 10 years</th>
                        <td>₹6,17,959</td>
                        <td>₹5,10,781</td>
                        <td>₹4,23,697</td>
                      </tr>
                      <tr>
                        <th scope="row">After 20 years</th>
                        <td>₹13,44,106</td>
                        <td>₹9,18,297</td>
                        <td>₹6,31,866</td>
                      </tr>
                      <tr>
                        <th scope="row">After 30 years</th>
                        <td>₹22,97,528</td>
                        <td>₹12,97,433</td>
                        <td>₹7,40,540</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                After 20 years, ₹29,45,102 is worth ₹9,18,297 in today’s rupees if prices rise 6% a year. The
                {' '}
                <a className="ds-link" href="/calculators/inflation-calculator">Inflation Calculator</a>
                {' '}
                shows how prices change on their own.
              </p>
              <h3>Working backwards: present value</h3>
              <p className="ds-prose">
                If you know the sum you want and not the sum to start with, divide instead of multiplying: PV = FV ÷ (1 + r)
                <sup>n</sup>
                . To have ₹10,00,000 in 10 years at 8% compounded yearly, you would start with ₹4,63,193. Put that into the calculator and it returns ₹10,00,000.
              </p>
            </section>
            <section className="ds-section" id="uses">
              <h2>When a Future Value Calculator Helps</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--star"></i>
                  </span>
                  <div>
                    <h3>Test a goal</h3>
                    <p>
                      Enter what you have, what you can add and a rate you think is fair to see whether a goal is within reach.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--lock"></i>
                  </span>
                  <div>
                    <h3>Compare deposit offers</h3>
                    <p>
                      Same amount, two rates or two compounding frequencies: read the end values side by side.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--bar-chart"></i>
                  </span>
                  <div>
                    <h3>Value a lumpsum</h3>
                    <p>
                      Leave the monthly addition at 0 to see what a one-time amount grows to. The
                      {' '}
                      <a className="ds-link" href="/calculators/lumpsum-calculator">Lumpsum Calculator</a>
                      {' '}
                      gives a year-wise table.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--calendar-month"></i>
                  </span>
                  <div>
                    <h3>See a regular habit build</h3>
                    <p>
                      Set the starting amount to 0 and a monthly figure to see what steady additions grow to. The
                      {' '}
                      <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                      {' '}
                      does this for a SIP.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--schedule"></i>
                  </span>
                  <div>
                    <h3>Compare time against rate</h3>
                    <p>
                      Hold the amount and change either the years or the rate. The tables above show how much more years can matter.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>Plan for a shortfall</h3>
                    <p>
                      If the end value is short, raise the monthly amount, give it more years or compare a different rate, and see which helps most.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="mistakes">
              <h2>Common Mistakes With Future Value</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--info"></i>
                  </span>
                  <div>
                    <h3>Treating the rate as certain</h3>
                    <p>
                      Only a fixed-rate deposit has a known rate. For anything market-linked, try a cautious rate as well as a hopeful one.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--monitoring"></i>
                  </span>
                  <div>
                    <h3>Forgetting inflation</h3>
                    <p>A big number in future rupees buys less. Read it in today’s money as well.</p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--event"></i>
                  </span>
                  <div>
                    <h3>Mixing yearly and monthly figures</h3>
                    <p>
                      Enter the yearly rate and the monthly amount as asked. Do not divide the rate by 12 yourself.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>Ignoring the compounding</h3>
                    <p>
                      The same stated rate gives a higher end value when compounded more often. Match the setting to the product.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--account-balance-wallet"></i>
                  </span>
                  <div>
                    <h3>Leaving out tax and charges</h3>
                    <p>
                      The calculator shows growth before tax, expenses and fees. Check the current rules for what you will actually keep.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--calendar-month"></i>
                  </span>
                  <div>
                    <h3>Expecting a straight line</h3>
                    <p>
                      Real returns do not arrive at one steady rate each year. The result is an average, not a path.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="left-out">
              <h2>What This Calculator Does Not Include</h2>
              <p className="ds-prose">This is a model of one steady rate and fixed additions. It leaves out:</p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>Tax.</b>
                    {' '}
                    Tax on interest or gains reduces what you keep. Check the current rules for the product you use.
                  </li>
                  <li>
                    <b>Fees and charges.</b>
                    {' '}
                    Fund expenses, account fees and exit loads are not deducted.
                  </li>
                  <li>
                    <b>Inflation.</b>
                    {' '}
                    The result is in future rupees. Use the section above or the inflation calculator to read it in today’s money.
                  </li>
                  <li>
                    <b>A changing rate.</b>
                    {' '}
                    One rate applies for every year. Real returns rise and fall.
                  </li>
                  <li>
                    <b>A rising monthly amount.</b>
                    {' '}
                    The addition is the same every month. If you raise it each year, the
                    {' '}
                    <a className="ds-link" href="/calculators/step-up-sip-calculator">Step-Up SIP Calculator</a>
                    {' '}
                    covers that.
                  </li>
                  <li>
                    <b>Withdrawals.</b>
                    {' '}
                    Nothing is taken out. For regular withdrawals use the
                    {' '}
                    <a className="ds-link" href="/calculators/swp-calculator">SWP Calculator</a>
                    .
                  </li>
                </ul>
              </div>
              <p className="ds-prose">Use it to compare choices on the same footing, not to predict a balance.</p>
            </section>
            <section className="ds-section" id="more">
              <h2>Nearby Calculators</h2>
              <p className="ds-prose">Other calculators for growth and goals:</p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <a className="ds-link" href="/calculators/compound-interest-calculator">Compound Interest Calculator</a>
                    : the amount a sum grows to at compound interest.
                  </li>
                  <li>
                    <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                    : what a monthly SIP could grow to, with a year-wise chart.
                  </li>
                  <li>
                    <a className="ds-link" href="/calculators/lumpsum-calculator">Lumpsum Calculator</a>
                    : the value of a one-time investment.
                  </li>
                  <li>
                    <a className="ds-link" href="/calculators/goal-planning-calculator">Goal Planning Calculator</a>
                    : the amount to save for a goal, with inflation.
                  </li>
                  <li>
                    <a className="ds-link" href="/calculators/inflation-calculator">Inflation Calculator</a>
                    : what rising prices do to money.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>Future Value Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is future value?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Future value is what money today will be worth at a later date if it grows at a given rate. It combines a starting amount, any amounts you add, the rate, the time and how often the interest is added. This calculator works it out for you.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the formula for future value?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      For a single sum, FV = PV × (1 + r ÷ m)
                      <sup>m × n</sup>
                      . Regular additions add a second term, M × [(1 + i)
                      <sup>12n</sup>
                      {' '}
                      − 1] ÷ i, where i is the monthly rate. The formula section above works through an example in full.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate the future value of a lump sum?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Multiply it by (1 + r)
                      <sup>n</sup>
                      {' '}
                      for yearly compounding. For ₹1,00,000 at 8% for 10 years that is ₹2,15,892. Enter it with a monthly addition of 0 in the calculator and choose Yearly to confirm.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate the future value of monthly investments?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Treat each month’s addition as growing for the months left. For ₹5,000 a month at 8% for 10 years with monthly compounding, nothing to start with, the future value is ₹9,14,730 on ₹6,00,000 put in.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How does compounding frequency change the future value?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Adding interest more often lets it earn interest sooner, so the same stated rate gives a higher end value. At 8%, ₹1,00,000 left for 30 years is ₹10,06,266 with yearly compounding and ₹10,93,573 with monthly.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the rule of 72?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A shortcut for the time money takes to double: divide 72 by the yearly rate. At 8% it is 9 years. The exact figure is 9.01 years, so it is close. It assumes yearly compounding and drifts at very high or very low rates.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between future value and present value?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Future value is what a sum today will be worth later. Present value is what a future sum is worth today, found by dividing by (1 + r)
                      <sup>n</sup>
                      . At 8% for 10 years, ₹10,00,000 later needs about ₹4,63,193 today.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Why does this differ from the SIP calculator?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      They use different conventions. The SIP calculator turns the yearly rate into an exact monthly rate and invests at the start of each month. This one uses the rate divided by the compounding periods and adds money at the end of each month. For ₹5,000 a month at 8% for 10 years: ₹9,06,416 against ₹9,14,730.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the future value of ₹10,000 a month for 20 years?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It depends on the rate you assume. With monthly compounding and nothing to start with, ₹10,000 a month for 20 years is ₹58,90,204 at 8% and ₹98,92,554 at 12%, on ₹24,00,000 put in. These are assumptions, not predictions.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How long will it take to reach ₹1 crore?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It depends on the monthly amount and the rate. With monthly compounding and nothing to start with, ₹10,000 a month at 10% first passes ₹1 crore in year 23, and ₹25,000 a month in year 15. At 12%, ₹10,000 a month takes 21 years.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does the calculator include inflation?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. The future value is in future rupees. To read it in today’s buying power, divide by (1 + inflation) for each year. On the first answer, ₹11,36,694 is worth about ₹6,34,724 today if prices rise 6% a year.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is this the future value of an annuity?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The monthly additions are an ordinary annuity: each is added at the end of its month and earns interest only from then. Money added at the start of each month would grow a little more. The starting amount compounds on top of that.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does it include tax?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. The result is the growth before tax, fees and charges. Tax on interest or gains depends on the product and on the current rules, so check them for what you are investing in, and expect to keep less than the figure shown.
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
                <span aria-current="page">Future Value Calculator</span>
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
