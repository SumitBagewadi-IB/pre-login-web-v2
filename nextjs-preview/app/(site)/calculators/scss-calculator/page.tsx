import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/scss-calculator/index.html  (preview address /calculators/scss-calculator/)
export const metadata: Metadata = {
  title: "SCSS Calculator: Quarterly Interest and Returns | Indiabulls",
  description: "Free SCSS calculator: enter your deposit, an interest rate and 5 or 8 years to see the quarterly interest, yearly interest and total for a senior citizen.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/scss-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/scss-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/scss-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "SCSS Calculator: Quarterly Interest and Returns | Indiabulls Securities",
    description: "Free SCSS calculator: enter your deposit, an interest rate and 5 or 8 years to see the quarterly interest, yearly interest and total for a senior citizen.",
    url: "https://www.indiabullssecurities.com/calculators/scss-calculator",
  },
  twitter: {
    card: "summary",
    title: "SCSS Calculator: Quarterly Interest and Returns | Indiabulls Securities",
    description: "Free SCSS calculator: enter your deposit, an interest rate and 5 or 8 years to see the quarterly interest, yearly interest and total for a senior citizen.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/scss-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/scss-calculator\",\n   \"name\": \"SCSS Calculator: Quarterly Interest and Returns | Indiabulls\",\n   \"description\": \"Free SCSS calculator: enter your deposit, an interest rate and 5 or 8 years to see the quarterly interest, yearly interest and total for a senior citizen.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/scss-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/scss-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/scss-calculator#app\",\n   \"name\": \"SCSS Calculator\",\n   \"description\": \"Use this SCSS calculator to see the interest a Senior Citizens Savings Scheme deposit pays every quarter, in a year and over 5 or 8 years. Enter your deposit and a rate; the deposit comes back at the end.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/scss-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/scss-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"SCSS Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/scss-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the SCSS interest rate?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The government sets it and revises it every quarter, so it changes. This calculator starts at an assumed 8.2% that you can change. Check the current rate on the India Post and Ministry of Finance sites before you rely on the result.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much interest will I get on ₹10 lakh in SCSS every quarter?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"At the calculator’s starting rate of 8.2%, ₹10 lakh pays ₹20,500 every quarter, ₹82,000 a year. At 7.5% it would be ₹18,750 a quarter and at 9% ₹22,500. The real rate changes.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is SCSS interest calculated?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The yearly interest is the deposit multiplied by the rate, and one quarter of it is paid each quarter: P × r ÷ 4. The interest is paid out, not added to the deposit, so it does not compound. The deposit is returned at the end of the term.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much monthly income can I get from ₹30 lakh in SCSS?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"At the calculator’s starting rate of 8.2%, ₹30,00,000 pays ₹61,500 every quarter, which averages ₹20,500 a month. The scheme pays quarterly, so you would set the money aside. The maximum deposit is set by the rules and can change.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is SCSS interest paid monthly or quarterly?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Quarterly. The calculator shows the amount for each quarter, plus the yearly and the total interest. If you want to spread it across months, divide by 3. For an income paid every month, look at the Post Office MIS Calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Who can open an SCSS account?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"At the time of writing, people aged 60 and above can open one, and some retirees from 55 can, with conditions. Check the current age rules and the conditions for retirees with the post office or bank where you plan to open the account.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the maximum deposit in SCSS?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The maximum is ₹30,00,000 at the time of writing, which is the top of this calculator’s deposit range. The limit and any rules for several accounts are set by the government. Check the current rules before you plan.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the SCSS tenure, and can I extend it?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The tenure is 5 years and, at the time of writing, the account can be extended once by 3 years. At the calculator’s starting rate, ₹10,00,000 earns ₹4,10,000 over 5 years and ₹6,56,000 over 8 years.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is SCSS interest taxable?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"At the time of writing, yes: it is added to your income and taxed at your slab rate, and tax can be deducted at source above a limit. The calculator shows interest before tax. Check the current rules and thresholds, or ask a tax adviser.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"SCSS or a bank FD: which pays more?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It depends on the rates on the day. At the calculator’s starting rate of 8.2%, ₹9,00,000 gives ₹6,150 a month on average; a bank FD with a payout at 7% gives ₹5,250. Both rates are only assumptions, so compare current ones.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"SCSS or Post Office MIS: which is better?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"They differ in who can invest, how often they pay and the limit. SCSS is for seniors and pays quarterly; MIS pays monthly and is open to more people. Rates differ too, so compare them with the Post Office MIS Calculator and current rates.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I close my SCSS account before 5 years?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Closing early is allowed with conditions, and the amount paid can differ from what a full term gives. Check the current rules on the India Post site before you open the account, and keep enough money outside it for emergencies.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is the SCSS deposit returned at the end?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. You receive the quarterly interest through the term and the deposit itself at the end. In the calculator, the result adds the two: ₹10,00,000 back plus ₹4,10,000 of interest, ₹14,10,000 in all over 5 years.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">SCSS Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="SCSS Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  SCSS Calculator
                  {' '}
                  <span>Quarterly Interest for Seniors</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/scss-calculator" aria-current="page">SCSS</a>
              <a href="/calculators/post-office-mis-calculator">Post Office MIS</a>
              <a href="/calculators/nsc-calculator">NSC</a>
              <a href="/calculators/fd-calculator">FD</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>SCSS Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is an SCSS calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#returns-table">Interest tables</a>
                  <a href="#term">5 years or 8 years</a>
                  <a href="#monthly">Quarterly interest as monthly income</a>
                  <a href="#rules">SCSS at a glance</a>
                  <a href="#compare">SCSS vs FD and MIS</a>
                  <a href="#who">Who it suits</a>
                  <a href="#tax">Tax on SCSS</a>
                  <a href="#mistakes">Mistakes to avoid</a>
                  <a href="#leaves-out">What it leaves out</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">SCSS Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="scss">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Interest paid every quarter</span>
                        <b data-o="head">₹20,500</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      A deposit of ₹10,00,000 at 8.2% earns ₹20,500 every quarter, ₹82,000 a year and ₹4,10,000 over 5 years. Your deposit comes back at the end.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-calculator-split" data-split="">
                        <div className="ds-bar ds-bar--split" role="img" aria-label="Your deposit ₹10,00,000, Interest over 5 years ₹4,10,000">
                          <i style={{"--v": "70.92%"}}></i>
                          <i style={{"--v": "29.08%"}}></i>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="sn-0">Your deposit</span>
                            <b className="ds-legend-value" data-o="sv-0">₹10,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="sn-1">Interest over 5 years</span>
                            <b className="ds-legend-value" data-o="sv-1">₹4,10,000</b>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-0">Your deposit</span>
                          <b data-o="t-0">₹10,00,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-1">Interest paid every quarter</span>
                          <b data-o="t-1">₹20,500</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-2">Interest in a year</span>
                          <b data-o="t-2">₹82,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-3">Interest over 5 years</span>
                          <b data-o="t-3">₹4,10,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-4">Deposit back plus interest</span>
                          <b data-o="t-4">₹14,10,000</b>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Deposit</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹10 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="1000" max="3000000" defaultValue="1000000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Deposit, slider" min="0" max="1000" step="1" defaultValue="863" data-log="" aria-valuetext="1000000" style={{"--p": "86.30%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,000</span>
                        <span>₹30,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rate">Interest rate (p.a.)</label>
                      <div className="ds-field-control">
                        <input id="c-rate" type="number" inputMode="decimal" step="any" min="5" max="10" defaultValue="8.2" data-in="rate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Interest rate (p.a.), slider" min="5" max="10" step="0.1" defaultValue="8.2" style={{"--p": "64.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>5%</span>
                        <span>10%</span>
                      </small>
                    </div>
                    <div className="ds-field">
                      <span className="ds-field-label">Tenure</span>
                      <div className="ds-chips ds-chips--fill" role="group" aria-label="Tenure" data-seg="term">
                        <button type="button" aria-pressed="true" data-value="5">5 years</button>
                        <button type="button" aria-pressed="false" data-value="8">8 years (with the extension)</button>
                      </div>
                    </div>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"scss\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":1000,\"max\":3000000,\"val\":1000000},{\"k\":\"rate\",\"f\":\"pct\",\"min\":5,\"max\":10,\"val\":8.2},{\"k\":\"term\",\"t\":\"seg\",\"val\":\"5\"}],\"head\":\"{hl}\",\"hf\":\"inr\",\"sentence\":\"A deposit of {amt} at {rate} earns {head} every quarter, {year} a year and {tot} over {yrs}. Your deposit comes back at the end.\"}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. The calculator starts at an assumed interest rate that you can change; scheme rates are set by the government every quarter, so check the current rate and rules on the India Post and Ministry of Finance sites. Tax and TDS, early closure and the exact payout dates are not included. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this SCSS calculator to see the interest a Senior Citizens Savings Scheme deposit pays every quarter, in a year and over 5 or 8 years. Enter your deposit and a rate; the deposit comes back at the end.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is an SCSS Calculator?</h2>
              <p className="ds-prose">
                The Senior Citizens Savings Scheme (SCSS) is a government-backed deposit scheme for people aged 60 and above, with some conditions for retirees from 55. You put in a lump sum, receive interest every quarter, and get the deposit back at the end. An SCSS calculator shows how much that interest comes to.
              </p>
              <p className="ds-prose">
                The calculator starts at an assumed rate of 8.2%, its own starting value and not the current rate. On a deposit of ₹10,00,000, that is
                {' '}
                <b>₹20,500</b>
                {' '}
                every quarter,
                {' '}
                <b>₹82,000</b>
                {' '}
                a year and
                {' '}
                <b>₹4,10,000</b>
                {' '}
                over 5 years. Your ₹10,00,000 is returned at the end.
              </p>
              <p className="ds-asof">
                Check the current rate and rules on the India Post and Ministry of Finance sites. The calculator multiplies the rate you give it; it cannot tell you what the scheme will pay.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the SCSS Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter your deposit</b>
                    <p>
                      The lump sum you plan to put in, up to ₹30,00,000, which is the maximum at the time of writing.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the interest rate</b>
                    <p>The calculator starts at 8.2%. Replace it with the current rate, or test a few.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Choose 5 or 8 years</b>
                    <p>
                      The scheme runs for 5 years and can be extended once by 3 years. Pick 8 years to include the extension.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      The interest paid every quarter, in a year and over the term, and the amount you get back at the end.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>SCSS Interest Formula: How the Quarterly Income Is Worked Out</h2>
              <p className="ds-prose">
                SCSS pays the interest out instead of adding it to the deposit, so it does not compound. Each quarter pays a quarter of the yearly interest:
              </p>
              <p className="ds-card ds-calculator-formula">
                {"Quarterly interest = P × r ÷ 4   |   Total interest = Quarterly interest × 4 × years"}
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>P</b>
                    {' '}
                    is your deposit.
                  </li>
                  <li>
                    <b>r</b>
                    {' '}
                    is the yearly interest rate as a decimal, 8.2% being 0.082.
                  </li>
                  <li>
                    <b>years</b>
                    {' '}
                    is 5, or 8 with the extension.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                Worked out for ₹10,00,000: ₹10,00,000 × 0.082 ÷ 4 =
                {' '}
                <b>₹20,500</b>
                {' '}
                a quarter. Over 5 years that is ₹20,500 × 4 × 5 =
                {' '}
                <b>₹4,10,000</b>
                , and over 8 years ₹6,56,000. Add the deposit back at the end and you have received ₹14,10,000 in all over 5 years.
              </p>
              <p className="ds-asof">
                Because the interest is paid out and not reinvested, the total grows in a straight line. It is not what a compounding scheme would give. See the
                {' '}
                <a className="ds-link" href="/calculators/nsc-calculator">NSC Calculator</a>
                {' '}
                for that.
              </p>
            </section>
            <section className="ds-section" id="returns-table">
              <h2>SCSS Interest by Deposit and Rate</h2>
              <p className="ds-prose">The interest paid every quarter for different deposits at some rates to test:</p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="SCSS interest every quarter for different deposits and rates" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">SCSS interest every quarter for different deposits and rates</caption>
                    <thead>
                      <tr>
                        <th scope="col">Deposit</th>
                        <th scope="col">7%</th>
                        <th scope="col">7.5%</th>
                        <th scope="col">8%</th>
                        <th scope="col">8.5%</th>
                        <th scope="col">9%</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1 lakh</th>
                        <td>₹1,750</td>
                        <td>₹1,875</td>
                        <td>₹2,000</td>
                        <td>₹2,125</td>
                        <td>₹2,250</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5 lakh</th>
                        <td>₹8,750</td>
                        <td>₹9,375</td>
                        <td>₹10,000</td>
                        <td>₹10,625</td>
                        <td>₹11,250</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10 lakh</th>
                        <td>₹17,500</td>
                        <td>₹18,750</td>
                        <td>₹20,000</td>
                        <td>₹21,250</td>
                        <td>₹22,500</td>
                      </tr>
                      <tr>
                        <th scope="row">₹15 lakh</th>
                        <td>₹26,250</td>
                        <td>₹28,125</td>
                        <td>₹30,000</td>
                        <td>₹31,875</td>
                        <td>₹33,750</td>
                      </tr>
                      <tr>
                        <th scope="row">₹20 lakh</th>
                        <td>₹35,000</td>
                        <td>₹37,500</td>
                        <td>₹40,000</td>
                        <td>₹42,500</td>
                        <td>₹45,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹30 lakh</th>
                        <td>₹52,500</td>
                        <td>₹56,250</td>
                        <td>₹60,000</td>
                        <td>₹63,750</td>
                        <td>₹67,500</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <h3>The total interest over 5 years</h3>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="SCSS total interest over 5 years for different deposits and rates" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">SCSS total interest over 5 years for different deposits and rates</caption>
                    <thead>
                      <tr>
                        <th scope="col">Deposit</th>
                        <th scope="col">7%</th>
                        <th scope="col">7.5%</th>
                        <th scope="col">8%</th>
                        <th scope="col">8.5%</th>
                        <th scope="col">9%</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1 lakh</th>
                        <td>₹35,000</td>
                        <td>₹37,500</td>
                        <td>₹40,000</td>
                        <td>₹42,500</td>
                        <td>₹45,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5 lakh</th>
                        <td>₹1,75,000</td>
                        <td>₹1,87,500</td>
                        <td>₹2,00,000</td>
                        <td>₹2,12,500</td>
                        <td>₹2,25,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10 lakh</th>
                        <td>₹3,50,000</td>
                        <td>₹3,75,000</td>
                        <td>₹4,00,000</td>
                        <td>₹4,25,000</td>
                        <td>₹4,50,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹15 lakh</th>
                        <td>₹5,25,000</td>
                        <td>₹5,62,500</td>
                        <td>₹6,00,000</td>
                        <td>₹6,37,500</td>
                        <td>₹6,75,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹20 lakh</th>
                        <td>₹7,00,000</td>
                        <td>₹7,50,000</td>
                        <td>₹8,00,000</td>
                        <td>₹8,50,000</td>
                        <td>₹9,00,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹30 lakh</th>
                        <td>₹10,50,000</td>
                        <td>₹11,25,000</td>
                        <td>₹12,00,000</td>
                        <td>₹12,75,000</td>
                        <td>₹13,50,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                The rates are assumptions to test, not predictions. Even a small change in the rate adds up: on ₹30,00,000 a half point changes the quarterly interest by ₹3,750.
              </p>
            </section>
            <section className="ds-section" id="term">
              <h2>5 Years or 8 Years: What the Extension Adds</h2>
              <p className="ds-prose">
                An SCSS account runs for 5 years and, at the time of writing, can be extended once by 3 years. The extension does not change the quarterly interest at the same rate; it adds 12 more quarters. At 8.2%:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="SCSS interest over 5 years and over 8 years with the extension" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">SCSS interest over 5 years and over 8 years with the extension</caption>
                    <thead>
                      <tr>
                        <th scope="col">Deposit</th>
                        <th scope="col">Every quarter</th>
                        <th scope="col">Over 5 years</th>
                        <th scope="col">Over 8 years</th>
                        <th scope="col">Added by the extension</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>₹10,250</td>
                        <td>₹2,05,000</td>
                        <td>₹3,28,000</td>
                        <td>₹1,23,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,00,000</th>
                        <td>₹20,500</td>
                        <td>₹4,10,000</td>
                        <td>₹6,56,000</td>
                        <td>₹2,46,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹15,00,000</th>
                        <td>₹30,750</td>
                        <td>₹6,15,000</td>
                        <td>₹9,84,000</td>
                        <td>₹3,69,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹20,00,000</th>
                        <td>₹41,000</td>
                        <td>₹8,20,000</td>
                        <td>₹13,12,000</td>
                        <td>₹4,92,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹30,00,000</th>
                        <td>₹61,500</td>
                        <td>₹12,30,000</td>
                        <td>₹19,68,000</td>
                        <td>₹7,38,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                The extension is your choice at the end of 5 years. Check which rate applies to the extra years: the 8-year figure assumes the same rate throughout, which may not hold.
              </p>
            </section>
            <section className="ds-section" id="monthly">
              <h2>Turning Quarterly Interest into a Monthly Budget</h2>
              <p className="ds-prose">
                SCSS pays every quarter, but most household bills come every month. Dividing the quarterly interest by 3 gives the income you can spread across the months, as long as you set the money aside when it arrives. At 8.2%:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="SCSS interest as a quarterly amount, a monthly average and a yearly amount" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">SCSS interest as a quarterly amount, a monthly average and a yearly amount</caption>
                    <thead>
                      <tr>
                        <th scope="col">Deposit</th>
                        <th scope="col">Every quarter</th>
                        <th scope="col">A month on average</th>
                        <th scope="col">A year</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>₹2,050</td>
                        <td>₹683</td>
                        <td>₹8,200</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>₹10,250</td>
                        <td>₹3,417</td>
                        <td>₹41,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,00,000</th>
                        <td>₹20,500</td>
                        <td>₹6,833</td>
                        <td>₹82,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹15,00,000</th>
                        <td>₹30,750</td>
                        <td>₹10,250</td>
                        <td>₹1,23,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹20,00,000</th>
                        <td>₹41,000</td>
                        <td>₹13,667</td>
                        <td>₹1,64,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹30,00,000</th>
                        <td>₹61,500</td>
                        <td>₹20,500</td>
                        <td>₹2,46,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                If you want an income paid every month, see the
                {' '}
                <a className="ds-link" href="/calculators/post-office-mis-calculator">Post Office MIS Calculator</a>
                . To plan what to draw from savings besides a deposit like this, use the
                {' '}
                <a className="ds-link" href="/calculators/swp-calculator">SWP Calculator</a>
                .
              </p>
              <h3>What the same income buys later</h3>
              <p className="ds-prose">
                The quarterly interest stays the same for the whole term while prices usually rise. What a quarter’s ₹20,500 would buy in today’s money, if prices rise at the rates below (assumptions, not forecasts):
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The value in today’s money of a fixed quarterly interest if prices rise" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The value in today’s money of a fixed quarterly interest if prices rise</caption>
                    <thead>
                      <tr>
                        <th scope="col">If prices rise</th>
                        <th scope="col">After 3 years</th>
                        <th scope="col">After 5 years</th>
                        <th scope="col">After 8 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">4% a year</th>
                        <td>₹18,224</td>
                        <td>₹16,850</td>
                        <td>₹14,979</td>
                      </tr>
                      <tr>
                        <th scope="row">6% a year</th>
                        <td>₹17,212</td>
                        <td>₹15,319</td>
                        <td>₹12,862</td>
                      </tr>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>₹16,274</td>
                        <td>₹13,952</td>
                        <td>₹11,076</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                The interest is fixed in rupees. Plan so that the budget still works as prices rise, and see the
                {' '}
                <a className="ds-link" href="/calculators/inflation-calculator">Inflation Calculator</a>
                {' '}
                for your own figures.
              </p>
            </section>
            <section className="ds-section" id="rules">
              <h2>SCSS Eligibility and Rules in Plain Terms</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="Senior Citizens Savings Scheme at a glance, at the time of writing" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Senior Citizens Savings Scheme at a glance, at the time of writing</caption>
                    <thead>
                      <tr>
                        <th scope="col"></th>
                        <th scope="col">Rule</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Who can open one</th>
                        <td>People aged 60 and above, and some retirees from 55, with conditions</td>
                      </tr>
                      <tr>
                        <th scope="row">Term</th>
                        <td>5 years, which can be extended once by 3 years</td>
                      </tr>
                      <tr>
                        <th scope="row">Maximum deposit</th>
                        <td>₹30,00,000 at the time of writing</td>
                      </tr>
                      <tr>
                        <th scope="row">Interest</th>
                        <td>Set by the government, revised every quarter and paid every quarter</td>
                      </tr>
                      <tr>
                        <th scope="row">Tax</th>
                        <td>The interest is taxable, and rules on tax deducted at source apply</td>
                      </tr>
                      <tr>
                        <th scope="row">Closing early</th>
                        <td>Allowed with conditions. Check the current rules</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                This is a summary. The age conditions, the limit, the tax treatment and the rules for closing early are set by the government and can change. Check the current rules on the India Post and Ministry of Finance sites or with the bank or post office where you open the account.
              </p>
            </section>
            <section className="ds-section" id="compare">
              <h2>SCSS vs a Bank FD vs Post Office MIS</h2>
              <p className="ds-prose">
                All three can give a regular income. Here is the monthly average on ₹9,00,000, each at the starting rate of its own calculator. These rates are assumptions and they differ from scheme to scheme:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Income on 9 lakh rupees from SCSS, Post Office MIS and a bank FD with a payout" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Income on 9 lakh rupees from SCSS, Post Office MIS and a bank FD with a payout</caption>
                    <thead>
                      <tr>
                        <th scope="col">Option</th>
                        <th scope="col">Per quarter</th>
                        <th scope="col">A month on average</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">SCSS at 8.2%, paid every quarter</th>
                        <td>₹18,450</td>
                        <td>₹6,150</td>
                      </tr>
                      <tr>
                        <th scope="row">Post Office MIS at 7.4%, paid every month</th>
                        <td>₹16,650</td>
                        <td>₹5,550</td>
                      </tr>
                      <tr>
                        <th scope="row">A bank FD with a payout at 7%, paid every quarter</th>
                        <td>₹15,750</td>
                        <td>₹5,250</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="SCSS compared with Post Office MIS, a bank FD and NSC" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">SCSS compared with Post Office MIS, a bank FD and NSC</caption>
                    <thead>
                      <tr>
                        <th scope="col"></th>
                        <th scope="col">SCSS</th>
                        <th scope="col">Post Office MIS</th>
                        <th scope="col">Bank FD with payout</th>
                        <th scope="col">NSC</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Who can invest</th>
                        <td>Seniors, with conditions</td>
                        <td>Individuals, check the rules</td>
                        <td>Most adults</td>
                        <td>Individuals, check the rules</td>
                      </tr>
                      <tr>
                        <th scope="row">How often it pays</th>
                        <td>Every quarter</td>
                        <td>Every month</td>
                        <td>Monthly, quarterly or yearly</td>
                        <td>Once, at maturity</td>
                      </tr>
                      <tr>
                        <th scope="row">Term</th>
                        <td>5 years, extendable once by 3</td>
                        <td>5 years</td>
                        <td>You choose</td>
                        <td>5 years</td>
                      </tr>
                      <tr>
                        <th scope="row">Who sets the rate</th>
                        <td>The government</td>
                        <td>The government</td>
                        <td>The bank</td>
                        <td>The government</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Compare with the
                {' '}
                <a className="ds-link" href="/calculators/fd-calculator">FD Calculator</a>
                , the
                {' '}
                <a className="ds-link" href="/calculators/post-office-mis-calculator">Post Office MIS Calculator</a>
                {' '}
                and the
                {' '}
                <a className="ds-link" href="/calculators/nsc-calculator">NSC Calculator</a>
                . Check the current rates on the day you decide, since each moves independently.
              </p>
              <p className="ds-asof">
                Who can invest, the limits and the tax treatment can change. Check the current rules before you choose.
              </p>
            </section>
            <section className="ds-section" id="who">
              <h2>Who SCSS Suits and Who It Does Not</h2>
              <h3>It may suit you if</h3>
              <div className="ds-prose">
                <ul>
                  <li>
                    You are 60 or above, or a retiree who meets the conditions, and want a steady quarterly payout from money you will not need for several years.
                  </li>
                  <li>
                    You prefer a government-run scheme with a rate set by the government to a market-linked return.
                  </li>
                  <li>You are comfortable leaving the deposit alone for 5 years.</li>
                </ul>
              </div>
              <h3>It may not suit you if</h3>
              <div className="ds-prose">
                <ul>
                  <li>You do not meet the age conditions. The scheme is open only to those who do.</li>
                  <li>
                    You want growth. The interest is paid out, not added to the deposit, so nothing compounds; the
                    {' '}
                    <a className="ds-link" href="/calculators/nsc-calculator">NSC Calculator</a>
                    {' '}
                    shows a scheme that does.
                  </li>
                  <li>
                    You may need the deposit before 5 years. Closing early is allowed with conditions, so check the rules first.
                  </li>
                  <li>
                    You want to invest more than the limit. The scheme caps the deposit at ₹30,00,000 at the time of writing.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="tax">
              <h2>Tax on SCSS in General Terms</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--newspaper"></i>
                  </span>
                  <div>
                    <h3>The interest is taxable</h3>
                    <p>
                      At the time of writing, the interest is added to your income and taxed at your slab rate. The result in the calculator is before tax.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--info"></i>
                  </span>
                  <div>
                    <h3>TDS can apply</h3>
                    <p>
                      Tax can be deducted at source when the interest goes above a limit set by the tax rules. Check the current threshold and what you can do about it with your post office or bank.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--person"></i>
                  </span>
                  <div>
                    <h3>Seniors’ allowances</h3>
                    <p>
                      The tax rules for senior citizens differ from those for others, including the basic exemption and some deductions. Check the current rules for your age.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>Rules change</h3>
                    <p>
                      They are set by the Finance Act and can change every year. Use the
                      {' '}
                      <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                      {' '}
                      for your own tax and check with a tax adviser.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="mistakes">
              <h2>Five Mistakes to Avoid When You Use an SCSS Calculator</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--info"></i>
                  </span>
                  <div>
                    <h3>Treating the starting rate as the current one</h3>
                    <p>
                      The calculator starts at 8.2% as an assumption. Look up the current rate and enter it.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--calendar-month"></i>
                  </span>
                  <div>
                    <h3>Counting on monthly cash</h3>
                    <p>
                      SCSS pays every quarter. If your bills are monthly, set the money aside as it arrives, or look at a scheme that pays monthly.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--newspaper"></i>
                  </span>
                  <div>
                    <h3>Forgetting tax and TDS</h3>
                    <p>
                      The quarterly figure is before tax. The interest left in your hands can be noticeably smaller.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--lock"></i>
                  </span>
                  <div>
                    <h3>Locking in more than you can spare</h3>
                    <p>
                      Closing before the term is allowed only with conditions. Keep enough money outside the scheme for emergencies.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>Ignoring inflation</h3>
                    <p>
                      The interest does not rise with prices. Check what the income buys in later years, with the table above or the
                      {' '}
                      <a className="ds-link" href="/calculators/inflation-calculator">Inflation Calculator</a>
                      .
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the SCSS Calculator Leaves Out</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--info"></i>
                  </span>
                  <div>
                    <h3>A changing rate</h3>
                    <p>
                      The calculator uses one rate for the whole term. Check the current rate, and check how the scheme treats the rate when you extend.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--event"></i>
                  </span>
                  <div>
                    <h3>Payout dates</h3>
                    <p>
                      It treats the interest as four equal quarterly payments. Check the real payout dates and the amount of the first payment with your post office or bank.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--lock"></i>
                  </span>
                  <div>
                    <h3>Early closure</h3>
                    <p>
                      Closing before the term is allowed with conditions, and the amount paid can differ. The calculator assumes you stay to the end.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--newspaper"></i>
                  </span>
                  <div>
                    <h3>Tax</h3>
                    <p>Tax on the interest and any TDS are not included. Check the current rules.</p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--monitoring"></i>
                  </span>
                  <div>
                    <h3>Reinvesting the income</h3>
                    <p>
                      The interest is paid out and spent or reinvested by you. Anything it earns after that is not shown.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="faq">
              <h2>SCSS Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is the SCSS interest rate?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The government sets it and revises it every quarter, so it changes. This calculator starts at an assumed 8.2% that you can change. Check the current rate on the India Post and Ministry of Finance sites before you rely on the result.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much interest will I get on ₹10 lakh in SCSS every quarter?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      At the calculator’s starting rate of 8.2%, ₹10 lakh pays ₹20,500 every quarter, ₹82,000 a year. At 7.5% it would be ₹18,750 a quarter and at 9% ₹22,500. The real rate changes.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is SCSS interest calculated?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The yearly interest is the deposit multiplied by the rate, and one quarter of it is paid each quarter: P × r ÷ 4. The interest is paid out, not added to the deposit, so it does not compound. The deposit is returned at the end of the term.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much monthly income can I get from ₹30 lakh in SCSS?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      At the calculator’s starting rate of 8.2%, ₹30,00,000 pays ₹61,500 every quarter, which averages ₹20,500 a month. The scheme pays quarterly, so you would set the money aside. The maximum deposit is set by the rules and can change.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is SCSS interest paid monthly or quarterly?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Quarterly. The calculator shows the amount for each quarter, plus the yearly and the total interest. If you want to spread it across months, divide by 3. For an income paid every month, look at the
                      {' '}
                      <a className="ds-link" href="/calculators/post-office-mis-calculator">Post Office MIS Calculator</a>
                      .
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Who can open an SCSS account?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      At the time of writing, people aged 60 and above can open one, and some retirees from 55 can, with conditions. Check the current age rules and the conditions for retirees with the post office or bank where you plan to open the account.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the maximum deposit in SCSS?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The maximum is ₹30,00,000 at the time of writing, which is the top of this calculator’s deposit range. The limit and any rules for several accounts are set by the government. Check the current rules before you plan.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the SCSS tenure, and can I extend it?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The tenure is 5 years and, at the time of writing, the account can be extended once by 3 years. At the calculator’s starting rate, ₹10,00,000 earns ₹4,10,000 over 5 years and ₹6,56,000 over 8 years.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is SCSS interest taxable?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      At the time of writing, yes: it is added to your income and taxed at your slab rate, and tax can be deducted at source above a limit. The calculator shows interest before tax. Check the current rules and thresholds, or ask a tax adviser.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>SCSS or a bank FD: which pays more?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It depends on the rates on the day. At the calculator’s starting rate of 8.2%, ₹9,00,000 gives ₹6,150 a month on average; a bank FD with a payout at 7% gives ₹5,250. Both rates are only assumptions, so compare current ones.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>SCSS or Post Office MIS: which is better?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      They differ in who can invest, how often they pay and the limit. SCSS is for seniors and pays quarterly; MIS pays monthly and is open to more people. Rates differ too, so compare them with the
                      {' '}
                      <a className="ds-link" href="/calculators/post-office-mis-calculator">Post Office MIS Calculator</a>
                      {' '}
                      and current rates.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I close my SCSS account before 5 years?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Closing early is allowed with conditions, and the amount paid can differ from what a full term gives. Check the current rules on the India Post site before you open the account, and keep enough money outside it for emergencies.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is the SCSS deposit returned at the end?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. You receive the quarterly interest through the term and the deposit itself at the end. In the calculator, the result adds the two: ₹10,00,000 back plus ₹4,10,000 of interest, ₹14,10,000 in all over 5 years.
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
                    <a href="/calculators/sukanya-samriddhi-yojana-calculator">Sukanya Samriddhi Yojana Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/nsc-calculator">NSC Calculator</a>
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
                  <a href="/calculators/sukanya-samriddhi-yojana-calculator">Sukanya Samriddhi Yojana Calculator</a>
                </li>
                <li>
                  <a href="/calculators/nsc-calculator">NSC Calculator</a>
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
                <span aria-current="page">SCSS Calculator</span>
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
