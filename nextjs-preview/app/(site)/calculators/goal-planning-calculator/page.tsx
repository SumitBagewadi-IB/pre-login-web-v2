import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/goal-planning-calculator/index.html  (preview address /calculators/goal-planning-calculator/)
export const metadata: Metadata = {
  title: "Goal Planning Calculator: Monthly SIP for a Goal | Indiabulls",
  description: "Free goal planning calculator: find the monthly SIP a goal needs, with inflation built in. Enter the cost today, years to go, inflation and return.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/goal-planning-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/goal-planning-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/goal-planning-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Goal Planning Calculator: Monthly SIP for a Goal | Indiabulls Securities",
    description: "Free goal planning calculator: find the monthly SIP a goal needs, with inflation built in. Enter the cost today, years to go, inflation and return.",
    url: "https://www.indiabullssecurities.com/calculators/goal-planning-calculator",
  },
  twitter: {
    card: "summary",
    title: "Goal Planning Calculator: Monthly SIP for a Goal | Indiabulls Securities",
    description: "Free goal planning calculator: find the monthly SIP a goal needs, with inflation built in. Enter the cost today, years to go, inflation and return.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/goal-planning-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/goal-planning-calculator\",\n   \"name\": \"Goal Planning Calculator: Monthly SIP for a Goal | Indiabulls\",\n   \"description\": \"Free goal planning calculator: find the monthly SIP a goal needs, with inflation built in. Enter the cost today, years to go, inflation and return.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/goal-planning-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/goal-planning-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/goal-planning-calculator#app\",\n   \"name\": \"Goal Planning Calculator\",\n   \"description\": \"Use this goal planning calculator to find the monthly SIP a goal needs once inflation is counted. Enter what the goal costs today, the years to go and the return you expect.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/goal-planning-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/goal-planning-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Goal Planning Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/goal-planning-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate the monthly SIP I need for a goal?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"First raise the goal’s cost for inflation: cost then = cost today × (1 + inflation)^years. Then divide by the SIP growth factor at your yearly return, with each instalment at the start of its month. The calculator above does both steps; the page shows the formula.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much SIP do I need for ₹1 crore in 15 years?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"If ₹1 crore is the cost in today’s prices, with 6% inflation and a 12% yearly return, it takes about ₹50,400 a month. If ₹1 crore is the amount you want on the day, with no inflation added, set inflation to 0%. These are estimates, not promises.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much should I save for my child’s education?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Take what the course costs today, an inflation rate that fits education costs and the years to go. For ₹25 lakh today, 10 years away, at 12% return and 6% inflation, the SIP is about ₹20,000 a month. Use your own figures for the real cost.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I plan the down payment for a house?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Set the down payment as the goal in today’s prices, then the years until you plan to buy and an inflation rate for property. For a ₹20 lakh down payment in 5 years at 12% return and 6% inflation, the SIP is about ₹33,100 a month.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Should I include inflation when planning a goal?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. Prices rise, so a goal that costs ₹50 lakh today costs more on the day. At an example 6% inflation, it costs ₹1,19,82,791 in 15 years. Leaving inflation out gives a SIP that is too small, so the goal is missed.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What return should I assume for a goal?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"There is no right number. Returns are not guaranteed and differ by investment, so test a cautious rate, a middle one and a hopeful one. The table above shows how much the SIP changes. Use a lower rate for goals that are close.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What inflation rate should I use for a goal?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Use a rate that fits the goal. Education, healthcare and housing may rise faster or slower than prices in general, and the future is unknown. Try more than one rate, such as 4%, 6% and 8% as examples, and read recent published data for guidance.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is it better to start a SIP now or later for a goal?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Now, if you can. For a ₹50 lakh goal 20 years away, a SIP started now is about ₹17,500 a month at 12% and 6% inflation. Starting 10 years later it is about ₹71,600.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can a step-up SIP help me reach a goal?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. A step-up SIP starts lower and rises every year with your income. For the ₹50 lakh goal 15 years away, a flat SIP of ₹25,200 can be replaced by a start of about ₹14,500 with a 10% yearly step-up. Try the Step-Up SIP Calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I plan for more than one goal?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Work out the SIP for each goal separately, then add them to see the total you need each month. If it is more than you can invest, move a later goal to a later date, lower its cost, or invest in the goal with the nearest date first.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What if I already have some savings for the goal?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Let it grow and subtract its future value from the goal. For the ₹50 lakh goal 15 years away, ₹5,00,000 already saved grows to ₹27,36,783 at 12%, which lowers the SIP from ₹25,200 to about ₹19,500 a month.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Should I use a SIP or a lumpsum for a goal?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A SIP suits money from your monthly income, and a lumpsum suits money you hold now. To reach ₹1,19,82,791 in 15 years at 12% a year, a single sum of about ₹21,89,211 today would do. Many people use both; compare them with the Lumpsum Calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What if my goal is less than 3 years away?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A short time leaves little room to recover from a market fall, and a SIP in a market-linked fund can be worth less than you put in. Money needed soon is usually kept in lower-risk options, so use a lower return in the calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is goal planning different from retirement planning?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Goal planning sizes a single cost, such as a car or a course. Retirement planning has to fund spending for many years after you stop earning, so it works out a corpus and the SIP that builds it. Use the Retirement Calculator for that.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Goal Planning Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Goal Planning Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Goal Planning Calculator
                  {' '}
                  <span>Monthly SIP for Your Goal</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/goal-planning-calculator" aria-current="page">Goal Planning</a>
              <a href="/calculators/retirement-calculator">Retirement</a>
              <a href="/calculators/inflation-calculator">Inflation</a>
              <a href="/calculators/sip-calculator">SIP</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Goal Planning Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is goal planning</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">How it is worked out</a>
                  <a href="#goal-table">SIP for common goals</a>
                  <a href="#inflation-effect">Effect of inflation</a>
                  <a href="#returns-matrix">Return and years</a>
                  <a href="#start-late">Start early or late</a>
                  <a href="#step-up">Step-up SIP</a>
                  <a href="#have-savings">If you already have savings</a>
                  <a href="#horizon">Match money to the goal</a>
                  <a href="#leaves-out">What it leaves out</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">Goal Planning Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="goal">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Monthly SIP needed</span>
                        <b data-o="head">₹50,355</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      A goal that costs ₹1,00,00,000 today will cost about ₹2,39,65,582 in 15 years at 6% inflation. To reach it at 12% a year, save ₹50,355 a month: you invest ₹90,63,921 and earn about ₹1,49,01,661.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-legend-card" data-ds-linked="">
                        <div className="ds-donut ds-donut--lg" role="img" aria-label="Invested amount ₹90,63,921, Est. returns ₹1,49,01,661">
                          <svg viewBox="0 0 36 36" aria-hidden="true">
                            <circle className="ds-donut-track" cx="18" cy="18" r="15.9155" pathLength="100" />
                            <circle className="ds-donut-slice ds-donut-slice--1" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "37.82", "--o": "0.00"}} />
                            <circle className="ds-donut-slice ds-donut-slice--2" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "62.18", "--o": "37.82"}} />
                          </svg>
                          <div className="ds-donut-label">
                            <b data-o="share">62.2%</b>
                            <span data-o="dn">est. returns</span>
                          </div>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="n-0">Invested amount</span>
                            <b className="ds-legend-value" data-o="v-0">₹90,63,921</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="n-1">Est. returns</span>
                            <b className="ds-legend-value" data-o="v-1">₹1,49,01,661</b>
                          </li>
                        </ul>
                      </div>
                      <p className="ds-calculator-sum">
                        <span>Goal cost after inflation</span>
                        <b data-o="sum">₹2,39,65,582</b>
                      </p>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Goal amount (cost today)</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹1 crore</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="100000" max="500000000" defaultValue="10000000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Goal amount (cost today), slider" min="0" max="1000" step="1" defaultValue="541" data-log="" aria-valuetext="10000000" style={{"--p": "54.10%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,00,000</span>
                        <span>₹50,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-infl">Expected inflation (p.a.)</label>
                      <div className="ds-field-control">
                        <input id="c-infl" type="number" inputMode="decimal" step="any" min="0" max="12" defaultValue="6" data-in="infl" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Expected inflation (p.a.), slider" min="0" max="12" step="0.5" defaultValue="6" style={{"--p": "50.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>0%</span>
                        <span>12%</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rate">Expected return rate (p.a.)</label>
                      <div className="ds-field-control">
                        <input id="c-rate" type="number" inputMode="decimal" step="any" min="1" max="30" defaultValue="12" data-in="rate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Expected return rate (p.a.), slider" min="1" max="30" step="0.5" defaultValue="12" style={{"--p": "37.93%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1%</span>
                        <span>30%</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-yrs">Years to goal</label>
                      <div className="ds-field-control">
                        <input id="c-yrs" type="number" inputMode="decimal" step="any" min="1" max="40" defaultValue="15" data-in="yrs" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Years to goal, slider" min="1" max="40" step="1" defaultValue="15" style={{"--p": "35.90%"}} />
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
                          <b>Year 15</b>
                          {' '}
                          · ₹, K = thousand, L = lakh, Cr = crore
                        </p>
                      </div>
                      <div className="ds-bar-chart-keys">
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--rev" data-series="a" aria-pressed="true">
                          <span data-o="kn-a">Invested</span>
                          <div>
                            <b data-o="k-a">₹90.64L</b>
                          </div>
                        </button>
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--pro" data-series="b" aria-pressed="true">
                          <span data-o="kn-b">Returns</span>
                          <div>
                            <b data-o="k-b">₹1.49Cr</b>
                          </div>
                        </button>
                        <p className="ds-bar-chart-margin">
                          <span>Total value</span>
                          <span>
                            <b data-o="k-t">₹2.4Cr</b>
                          </span>
                        </p>
                      </div>
                      <div className="ds-bar-chart-plot" role="group" aria-label="Invested and estimated returns by year, by year">
                        <div className="ds-bar-chart-grid" aria-hidden="true" data-o="grid">
                          <span style={{"--i": "0"}}>0</span>
                          <span style={{"--i": "1"}}>50L</span>
                          <span style={{"--i": "2"}}>1Cr</span>
                          <span style={{"--i": "3"}}>1.5Cr</span>
                          <span style={{"--i": "4"}}>2Cr</span>
                        </div>
                        <div className="ds-bar-chart-cols" data-o="bars">
                          <button type="button" aria-pressed="false" aria-label="Year 2: Invested amount ₹12,08,523, Est. returns ₹1,54,337" style={{"--r": "0.0604", "--p": "0.0077"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 2</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 4: Invested amount ₹24,17,046, Est. returns ₹6,55,386" style={{"--r": "0.1209", "--p": "0.0328"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 4</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 6: Invested amount ₹36,25,569, Est. returns ₹15,91,350" style={{"--r": "0.1813", "--p": "0.0796"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 6</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 8: Invested amount ₹48,34,091, Est. returns ₹30,72,871" style={{"--r": "0.2417", "--p": "0.1536"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 8</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 10: Invested amount ₹60,42,614, Est. returns ₹52,38,740" style={{"--r": "0.3021", "--p": "0.2619"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 10</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 12: Invested amount ₹72,51,137, Est. returns ₹82,63,053" style={{"--r": "0.3626", "--p": "0.4132"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 12</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 14: Invested amount ₹84,59,660, Est. returns ₹1,23,64,200" style={{"--r": "0.4230", "--p": "0.6182"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 14</span>
                          </button>
                          <button type="button" aria-pressed="true" aria-label="Year 15: Invested amount ₹90,63,921, Est. returns ₹1,49,01,661" style={{"--r": "0.4532", "--p": "0.7451"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 15</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    <details className="ds-accordion">
                      <summary>Year-by-year table</summary>
                      <div className="ds-accordion-body">
                        <div className="ds-card ds-card--flush">
                          <div className="ds-table ds-table--even" role="region" aria-label="Goal Planning Calculator: year by year" tabIndex={0}>
                            <table>
                              <caption className="ds-sr-only">Goal Planning Calculator: year by year</caption>
                              <thead>
                                <tr>
                                  <th scope="col">Year</th>
                                  <th scope="col">Invested</th>
                                  <th scope="col" data-o="th-2">Est. returns</th>
                                  <th scope="col">Value</th>
                                </tr>
                              </thead>
                              <tbody data-o="rows">
                                <tr>
                                  <th scope="row">1</th>
                                  <td>
                                    <span className="ds-web-only">₹6,04,261</span>
                                    <span className="ds-phone-only">₹6.04L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹38,597</span>
                                    <span className="ds-phone-only">₹38.6K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹6,42,859</span>
                                    <span className="ds-phone-only">₹6.43L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">2</th>
                                  <td>
                                    <span className="ds-web-only">₹12,08,523</span>
                                    <span className="ds-phone-only">₹12.09L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,54,337</span>
                                    <span className="ds-phone-only">₹1.54L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹13,62,860</span>
                                    <span className="ds-phone-only">₹13.63L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">3</th>
                                  <td>
                                    <span className="ds-web-only">₹18,12,784</span>
                                    <span className="ds-phone-only">₹18.13L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹3,56,478</span>
                                    <span className="ds-phone-only">₹3.56L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹21,69,262</span>
                                    <span className="ds-phone-only">₹21.69L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">4</th>
                                  <td>
                                    <span className="ds-web-only">₹24,17,046</span>
                                    <span className="ds-phone-only">₹24.17L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹6,55,386</span>
                                    <span className="ds-phone-only">₹6.55L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹30,72,432</span>
                                    <span className="ds-phone-only">₹30.72L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">5</th>
                                  <td>
                                    <span className="ds-web-only">₹30,21,307</span>
                                    <span className="ds-phone-only">₹30.21L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹10,62,675</span>
                                    <span className="ds-phone-only">₹10.63L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹40,83,982</span>
                                    <span className="ds-phone-only">₹40.84L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">6</th>
                                  <td>
                                    <span className="ds-web-only">₹36,25,569</span>
                                    <span className="ds-phone-only">₹36.26L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹15,91,350</span>
                                    <span className="ds-phone-only">₹15.91L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹52,16,918</span>
                                    <span className="ds-phone-only">₹52.17L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">7</th>
                                  <td>
                                    <span className="ds-web-only">₹42,29,830</span>
                                    <span className="ds-phone-only">₹42.3L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹22,55,977</span>
                                    <span className="ds-phone-only">₹22.56L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹64,85,807</span>
                                    <span className="ds-phone-only">₹64.86L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">8</th>
                                  <td>
                                    <span className="ds-web-only">₹48,34,091</span>
                                    <span className="ds-phone-only">₹48.34L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹30,72,871</span>
                                    <span className="ds-phone-only">₹30.73L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹79,06,962</span>
                                    <span className="ds-phone-only">₹79.07L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">9</th>
                                  <td>
                                    <span className="ds-web-only">₹54,38,353</span>
                                    <span className="ds-phone-only">₹54.38L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹40,60,304</span>
                                    <span className="ds-phone-only">₹40.6L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹94,98,656</span>
                                    <span className="ds-phone-only">₹94.99L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">10</th>
                                  <td>
                                    <span className="ds-web-only">₹60,42,614</span>
                                    <span className="ds-phone-only">₹60.43L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹52,38,740</span>
                                    <span className="ds-phone-only">₹52.39L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,12,81,354</span>
                                    <span className="ds-phone-only">₹1.13Cr</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">11</th>
                                  <td>
                                    <span className="ds-web-only">₹66,46,876</span>
                                    <span className="ds-phone-only">₹66.47L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹66,31,099</span>
                                    <span className="ds-phone-only">₹66.31L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,32,77,975</span>
                                    <span className="ds-phone-only">₹1.33Cr</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">12</th>
                                  <td>
                                    <span className="ds-web-only">₹72,51,137</span>
                                    <span className="ds-phone-only">₹72.51L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹82,63,053</span>
                                    <span className="ds-phone-only">₹82.63L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,55,14,190</span>
                                    <span className="ds-phone-only">₹1.55Cr</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">13</th>
                                  <td>
                                    <span className="ds-web-only">₹78,55,398</span>
                                    <span className="ds-phone-only">₹78.55L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,01,63,353</span>
                                    <span className="ds-phone-only">₹1.02Cr</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,80,18,752</span>
                                    <span className="ds-phone-only">₹1.8Cr</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">14</th>
                                  <td>
                                    <span className="ds-web-only">₹84,59,660</span>
                                    <span className="ds-phone-only">₹84.6L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,23,64,200</span>
                                    <span className="ds-phone-only">₹1.24Cr</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,08,23,860</span>
                                    <span className="ds-phone-only">₹2.08Cr</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">15</th>
                                  <td>
                                    <span className="ds-web-only">₹90,63,921</span>
                                    <span className="ds-phone-only">₹90.64L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,49,01,661</span>
                                    <span className="ds-phone-only">₹1.49Cr</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,39,65,582</span>
                                    <span className="ds-phone-only">₹2.4Cr</span>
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
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"goal\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":100000,\"max\":500000000,\"val\":10000000},{\"k\":\"infl\",\"f\":\"pct\",\"min\":0,\"max\":12,\"val\":6},{\"k\":\"rate\",\"f\":\"pct\",\"min\":1,\"max\":30,\"val\":12},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":40,\"val\":15}],\"head\":\"Monthly SIP needed\",\"hf\":\"inr\",\"sentence\":\"A goal that costs {amt} today will cost about {sum} in {yrs} at {infl} inflation. To reach it at {rate} a year, save {head} a month: you invest {a} and earn about {b}.\",\"names\":[\"Invested amount\",\"Est. returns\"],\"bars\":\"Invested and estimated returns by year\",\"k3\":[\"Total value\",3],\"dn\":\"est. returns\",\"cols\":[\"Year\",\"Invested\",\"Est. returns\",\"Value\"],\"kn\":[\"Invested\",\"Returns\"]}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. Returns are not guaranteed and the return and inflation rates are your assumptions. Tax, exit loads and fund expenses are not included. Mutual fund investments are subject to market risks. Read all scheme related documents carefully. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this goal planning calculator to find the monthly SIP a goal needs once inflation is counted. Enter what the goal costs today, the years to go and the return you expect.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is a Goal Planning Calculator?</h2>
              <p className="ds-prose">
                A goal planning calculator starts from the goal and works back to the monthly saving. You say what the goal costs in today’s prices and when you will need it, and it works out what the goal will cost by then and the SIP that builds that amount.
              </p>
              <p className="ds-prose">
                Counting inflation is the point. A ₹50 lakh goal in 15 years, at an example 6% inflation, costs
                {' '}
                <b>₹1,19,82,791</b>
                {' '}
                on the day, not ₹50 lakh. At an example 12% a year, saving
                {' '}
                <b>₹25,178</b>
                {' '}
                a month gets there, with ₹45,31,961 put in and about ₹74,50,830 of growth.
              </p>
              <p className="ds-asof">
                Rates are assumptions. Market-linked returns vary year to year and no fund can promise one. Use the answer to size a plan, then revisit it every year.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the Goal Planning Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the goal’s cost today</b>
                    <p>What it would cost if you bought it now, from ₹1 lakh to ₹50 crore.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the inflation rate</b>
                    <p>
                      How fast you expect the price of that goal to rise, from 0% to 12%. Education and healthcare may need a different rate from a car.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Add the return and the years</b>
                    <p>
                      The yearly return you expect on your investment and the years until you need the money.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      The goal’s cost after inflation, the monthly SIP needed, and a year-by-year table of what you invest and the growth.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>How the Monthly SIP for a Goal Is Calculated</h2>
              <p className="ds-prose">
                The calculator takes three steps, using the same SIP convention as the
                {' '}
                <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                :
              </p>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Inflate the goal</b>
                    <p>
                      Goal cost then = cost today × (1 + inflation)
                      <sup>years</sup>
                      .
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Find the monthly rate</b>
                    <p>
                      i = (1 + yearly return)
                      <sup>1/12</sup>
                      {' '}
                      − 1, the monthly rate that compounds to your yearly return.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Solve for the SIP</b>
                    <p>
                      SIP = goal cost then ÷ [ ((1 + i)
                      <sup>n</sup>
                      {' '}
                      − 1) ÷ i × (1 + i) ], with n the number of months and each instalment invested at the start of its month.
                    </p>
                  </div>
                </li>
              </ol>
              <p className="ds-prose">
                For a goal of ₹50 lakh today, 15 years away, with 6% inflation and 12% a year return: the goal costs ₹50,00,000 × (1.06)
                <sup>15</sup>
                {' '}
                =
                {' '}
                <b>₹1,19,82,791</b>
                , and the SIP that reaches it is
                {' '}
                <b>₹25,178</b>
                {' '}
                a month.
              </p>
            </section>
            <section className="ds-section" id="goal-table">
              <h2>Monthly SIP for Common Goals: Education, House, Car and Wedding</h2>
              <p className="ds-prose">
                The SIP each goal needs at 12% a year with 6% inflation, rounded up to the next ₹100 so the goal is met and not just approached. The costs are examples to show the size of the sum; replace them with your own in the calculator above.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="Monthly SIP needed for common goals at 12 percent a year with 6 percent inflation" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Monthly SIP needed for common goals at 12 percent a year with 6 percent inflation
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Goal (cost today)</th>
                        <th scope="col">In 5 years</th>
                        <th scope="col">In 10 years</th>
                        <th scope="col">In 15 years</th>
                        <th scope="col">In 20 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Child’s education (₹25 lakh today)</th>
                        <td>₹41,300</td>
                        <td>₹20,000</td>
                        <td>₹12,600</td>
                        <td>₹8,800</td>
                      </tr>
                      <tr>
                        <th scope="row">House down payment (₹20 lakh today)</th>
                        <td>₹33,100</td>
                        <td>₹16,000</td>
                        <td>₹10,100</td>
                        <td>₹7,000</td>
                      </tr>
                      <tr>
                        <th scope="row">Car (₹10 lakh today)</th>
                        <td>₹16,600</td>
                        <td>₹8,000</td>
                        <td>₹5,100</td>
                        <td>₹3,500</td>
                      </tr>
                      <tr>
                        <th scope="row">Wedding (₹15 lakh today)</th>
                        <td>₹24,800</td>
                        <td>₹12,000</td>
                        <td>₹7,600</td>
                        <td>₹5,300</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Several goals mean several SIPs. Work each out, add them up and check that the total fits your monthly budget. If it does not, move the later goals back or lower the cost.
              </p>
              <p className="ds-asof">
                Costs of education, housing and weddings differ widely by place and choice. These numbers show the method, not the price of any course, home or event.
              </p>
            </section>
            <section className="ds-section" id="inflation-effect">
              <h2>How Much Inflation Adds to a Goal</h2>
              <p className="ds-prose">
                Leaving inflation out is the commonest reason a plan falls short. For a goal that costs ₹25 lakh today and is 10 years away, at 12% a year return:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The effect of inflation on a goal that costs 25 lakh rupees today, 10 years away" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      The effect of inflation on a goal that costs 25 lakh rupees today, 10 years away
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Inflation</th>
                        <th scope="col">Goal cost then</th>
                        <th scope="col">Monthly SIP needed</th>
                        <th scope="col">You invest in total</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">None</th>
                        <td>₹25,00,000</td>
                        <td>₹11,200</td>
                        <td>₹13,39,071</td>
                      </tr>
                      <tr>
                        <th scope="row">4% a year</th>
                        <td>₹37,00,611</td>
                        <td>₹16,600</td>
                        <td>₹19,82,152</td>
                      </tr>
                      <tr>
                        <th scope="row">6% a year</th>
                        <td>₹44,77,119</td>
                        <td>₹20,000</td>
                        <td>₹23,98,073</td>
                      </tr>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>₹53,97,312</td>
                        <td>₹24,100</td>
                        <td>₹28,90,954</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                At 6% inflation the SIP is 1.79 times what it would be with no inflation. To see what inflation does to any sum, use the
                {' '}
                <a className="ds-link" href="/calculators/inflation-calculator">Inflation Calculator</a>
                .
              </p>
            </section>
            <section className="ds-section" id="returns-matrix">
              <h2>How the Return and the Years Change the SIP</h2>
              <p className="ds-prose">
                The SIP for a goal of ₹50 lakh today, with 6% inflation, at four yearly returns and four time periods, rounded up to the next ₹100:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Monthly SIP for a 50 lakh rupee goal at different returns and periods" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Monthly SIP for a 50 lakh rupee goal at different returns and periods</caption>
                    <thead>
                      <tr>
                        <th scope="col">Return</th>
                        <th scope="col">10 years</th>
                        <th scope="col">15 years</th>
                        <th scope="col">20 years</th>
                        <th scope="col">25 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>₹49,400</td>
                        <td>₹35,300</td>
                        <td>₹28,100</td>
                        <td>₹23,500</td>
                      </tr>
                      <tr>
                        <th scope="row">10% a year</th>
                        <td>₹44,500</td>
                        <td>₹29,900</td>
                        <td>₹22,200</td>
                        <td>₹17,300</td>
                      </tr>
                      <tr>
                        <th scope="row">12% a year</th>
                        <td>₹40,000</td>
                        <td>₹25,200</td>
                        <td>₹17,500</td>
                        <td>₹12,700</td>
                      </tr>
                      <tr>
                        <th scope="row">14% a year</th>
                        <td>₹36,000</td>
                        <td>₹21,300</td>
                        <td>₹13,700</td>
                        <td>₹9,200</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Time does more than the rate. Many people plan with a cautious return so that a weaker market still leaves the goal within reach.
              </p>
            </section>
            <section className="ds-section" id="start-late">
              <h2>Start Early or Start Late: What the Same Goal Costs</h2>
              <p className="ds-prose">
                Take the same goal, ₹50 lakh in today’s prices, needed 20 years from now: it costs ₹1,60,35,677 then, at 6% inflation. The sum does not change if you start late; only the years of saving do. At 12% a year:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The monthly SIP for a goal 20 years away, by when you start" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The monthly SIP for a goal 20 years away, by when you start</caption>
                    <thead>
                      <tr>
                        <th scope="col">You start</th>
                        <th scope="col">Years of SIP</th>
                        <th scope="col">Monthly SIP</th>
                        <th scope="col">You invest in total</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Now</th>
                        <td>20 years</td>
                        <td>₹17,500</td>
                        <td>₹42,00,000</td>
                      </tr>
                      <tr>
                        <th scope="row">After 2 years</th>
                        <td>18 years</td>
                        <td>₹22,600</td>
                        <td>₹48,81,600</td>
                      </tr>
                      <tr>
                        <th scope="row">After 5 years</th>
                        <td>15 years</td>
                        <td>₹33,700</td>
                        <td>₹60,66,000</td>
                      </tr>
                      <tr>
                        <th scope="row">After 10 years</th>
                        <td>10 years</td>
                        <td>₹71,600</td>
                        <td>₹85,92,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Starting 10 years late raises the monthly SIP to 4.1 times, and the total you invest rises as well. The early years carry the longest compounding.
              </p>
            </section>
            <section className="ds-section" id="step-up">
              <h2>Reaching a Goal with a Step-Up SIP</h2>
              <p className="ds-prose">
                If your income grows, your SIP can too. A step-up SIP starts lower and rises by a set percentage each year, which makes the first years easier. For the ₹50 lakh goal, 15 years away, at 12% a year and 6% inflation (a cost then of ₹1,19,82,791):
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The starting SIP for a 50 lakh rupee goal 15 years away with a yearly step-up" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The starting SIP for a 50 lakh rupee goal 15 years away with a yearly step-up</caption>
                    <thead>
                      <tr>
                        <th scope="col">Yearly step-up</th>
                        <th scope="col">Starting SIP</th>
                        <th scope="col">SIP in the last year</th>
                        <th scope="col">You invest in total</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">None</th>
                        <td>₹25,200</td>
                        <td>₹25,200</td>
                        <td>₹45,36,000</td>
                      </tr>
                      <tr>
                        <th scope="row">5%</th>
                        <td>₹19,400</td>
                        <td>₹38,411</td>
                        <td>₹50,23,490</td>
                      </tr>
                      <tr>
                        <th scope="row">10%</th>
                        <td>₹14,500</td>
                        <td>₹55,064</td>
                        <td>₹55,28,412</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                A 10% step-up cuts the starting SIP to about 58% of the flat one. Try your own numbers in the
                {' '}
                <a className="ds-link" href="/calculators/step-up-sip-calculator">Step-Up SIP Calculator</a>
                .
              </p>
              <p className="ds-asof">
                The step-up only works if your income rises to match it. Pick a rise you can sustain.
              </p>
            </section>
            <section className="ds-section" id="have-savings">
              <h2>If You Already Have Some Savings for the Goal</h2>
              <p className="ds-prose">
                Money you have set aside keeps growing too. Its future value reduces what the SIP has to build. For the ₹50 lakh goal, 15 years away, with money already put aside growing at 12% a year:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The monthly SIP needed for a 50 lakh rupee goal 15 years away when part is already saved" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      The monthly SIP needed for a 50 lakh rupee goal 15 years away when part is already saved
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Already saved</th>
                        <th scope="col">Grows to</th>
                        <th scope="col">Monthly SIP still needed</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Nothing</th>
                        <td>Not applicable</td>
                        <td>₹25,200</td>
                      </tr>
                      <tr>
                        <th scope="row">₹2,00,000</th>
                        <td>₹10,94,713</td>
                        <td>₹22,900</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>₹27,36,783</td>
                        <td>₹19,500</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,00,000</th>
                        <td>₹54,73,566</td>
                        <td>₹13,700</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Putting the whole amount in a single go is another route. To reach the same goal with one sum today, ₹21,89,211 would do at 12% a year; the
                {' '}
                <a className="ds-link" href="/calculators/lumpsum-calculator">Lumpsum Calculator</a>
                {' '}
                lets you test it.
              </p>
            </section>
            <section className="ds-section" id="horizon">
              <h2>Match the Investment to How Far Away the Goal Is</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--calendar-month"></i>
                  </span>
                  <div>
                    <h3>Under 3 years</h3>
                    <p>
                      A short goal leaves little time to recover from a fall. Money needed soon is usually kept in lower-risk options, whose returns are also lower, so the SIP has to be larger.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--schedule"></i>
                  </span>
                  <div>
                    <h3>3 to 7 years</h3>
                    <p>
                      A medium goal can take some risk, but a fall close to the date can hurt. Many people move toward safer options as the date nears.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>Over 7 years</h3>
                    <p>
                      A long goal has time to ride out market ups and downs, and growth-oriented investments are often considered. The return is still not guaranteed.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--shield"></i>
                  </span>
                  <div>
                    <h3>Review every year</h3>
                    <p>
                      Check the goal’s cost, your SIP and the return you assumed once a year, and adjust.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the Goal Planning Calculator Leaves Out</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>A guaranteed return.</b>
                    {' '}
                    The yearly return is your assumption, held steady for every year. Real returns vary.
                  </li>
                  <li>
                    <b>Tax and costs.</b>
                    {' '}
                    Tax on gains, exit loads and fund expenses reduce what you keep and are not included.
                  </li>
                  <li>
                    <b>One goal at a time.</b>
                    {' '}
                    To plan several goals, work each out and add the SIPs.
                  </li>
                  <li>
                    <b>Savings you already have.</b>
                    {' '}
                    Use the table above, or reduce the goal by the future value of what you hold.
                  </li>
                  <li>
                    <b>A change in the goal.</b>
                    {' '}
                    If the cost or the date moves, enter the new numbers. A goal such as retirement has its own calculator, the
                    {' '}
                    <a className="ds-link" href="/calculators/retirement-calculator">Retirement Calculator</a>
                    .
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>Goal Planning Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>How do I calculate the monthly SIP I need for a goal?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      First raise the goal’s cost for inflation: cost then = cost today × (1 + inflation)^years. Then divide by the SIP growth factor at your yearly return, with each instalment at the start of its month. The calculator above does both steps; the page shows the formula.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much SIP do I need for ₹1 crore in 15 years?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      If ₹1 crore is the cost in today’s prices, with 6% inflation and a 12% yearly return, it takes about ₹50,400 a month. If ₹1 crore is the amount you want on the day, with no inflation added, set inflation to 0%. These are estimates, not promises.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much should I save for my child’s education?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Take what the course costs today, an inflation rate that fits education costs and the years to go. For ₹25 lakh today, 10 years away, at 12% return and 6% inflation, the SIP is about ₹20,000 a month. Use your own figures for the real cost.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I plan the down payment for a house?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Set the down payment as the goal in today’s prices, then the years until you plan to buy and an inflation rate for property. For a ₹20 lakh down payment in 5 years at 12% return and 6% inflation, the SIP is about ₹33,100 a month.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Should I include inflation when planning a goal?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. Prices rise, so a goal that costs ₹50 lakh today costs more on the day. At an example 6% inflation, it costs ₹1,19,82,791 in 15 years. Leaving inflation out gives a SIP that is too small, so the goal is missed.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What return should I assume for a goal?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      There is no right number. Returns are not guaranteed and differ by investment, so test a cautious rate, a middle one and a hopeful one. The table above shows how much the SIP changes. Use a lower rate for goals that are close.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What inflation rate should I use for a goal?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Use a rate that fits the goal. Education, healthcare and housing may rise faster or slower than prices in general, and the future is unknown. Try more than one rate, such as 4%, 6% and 8% as examples, and read recent published data for guidance.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is it better to start a SIP now or later for a goal?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Now, if you can. For a ₹50 lakh goal 20 years away, a SIP started now is about ₹17,500 a month at 12% and 6% inflation. Starting 10 years later it is about ₹71,600.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can a step-up SIP help me reach a goal?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. A step-up SIP starts lower and rises every year with your income. For the ₹50 lakh goal 15 years away, a flat SIP of ₹25,200 can be replaced by a start of about ₹14,500 with a 10% yearly step-up. Try the
                      {' '}
                      <a className="ds-link" href="/calculators/step-up-sip-calculator">Step-Up SIP Calculator</a>
                      .
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I plan for more than one goal?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Work out the SIP for each goal separately, then add them to see the total you need each month. If it is more than you can invest, move a later goal to a later date, lower its cost, or invest in the goal with the nearest date first.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What if I already have some savings for the goal?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Let it grow and subtract its future value from the goal. For the ₹50 lakh goal 15 years away, ₹5,00,000 already saved grows to ₹27,36,783 at 12%, which lowers the SIP from ₹25,200 to about ₹19,500 a month.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Should I use a SIP or a lumpsum for a goal?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A SIP suits money from your monthly income, and a lumpsum suits money you hold now. To reach ₹1,19,82,791 in 15 years at 12% a year, a single sum of about ₹21,89,211 today would do. Many people use both; compare them with the
                      {' '}
                      <a className="ds-link" href="/calculators/lumpsum-calculator">Lumpsum Calculator</a>
                      .
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What if my goal is less than 3 years away?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A short time leaves little room to recover from a market fall, and a SIP in a market-linked fund can be worth less than you put in. Money needed soon is usually kept in lower-risk options, so use a lower return in the calculator.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is goal planning different from retirement planning?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Goal planning sizes a single cost, such as a car or a course. Retirement planning has to fund spending for many years after you stop earning, so it works out a corpus and the SIP that builds it. Use the
                      {' '}
                      <a className="ds-link" href="/calculators/retirement-calculator">Retirement Calculator</a>
                      {' '}
                      for that.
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
                <span aria-current="page">Goal Planning Calculator</span>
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
