import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/gratuity-calculator/index.html  (preview address /calculators/gratuity-calculator/)
export const metadata: Metadata = {
  title: "Gratuity Calculator: Calculate Gratuity Online | Indiabulls",
  description: "Free gratuity calculator: enter your last drawn basic with DA and years of service to see your gratuity, with the formula, tables and tax rules explained.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/gratuity-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/gratuity-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/gratuity-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Gratuity Calculator: Calculate Gratuity Online | Indiabulls Securities",
    description: "Free gratuity calculator: enter your last drawn basic with DA and years of service to see your gratuity, with the formula, tables and tax rules explained.",
    url: "https://www.indiabullssecurities.com/calculators/gratuity-calculator",
  },
  twitter: {
    card: "summary",
    title: "Gratuity Calculator: Calculate Gratuity Online | Indiabulls Securities",
    description: "Free gratuity calculator: enter your last drawn basic with DA and years of service to see your gratuity, with the formula, tables and tax rules explained.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/gratuity-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/gratuity-calculator\",\n   \"name\": \"Gratuity Calculator: Calculate Gratuity Online | Indiabulls\",\n   \"description\": \"Free gratuity calculator: enter your last drawn basic with DA and years of service to see your gratuity, with the formula, tables and tax rules explained.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/gratuity-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/gratuity-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/gratuity-calculator#app\",\n   \"name\": \"Gratuity Calculator\",\n   \"description\": \"Use this gratuity calculator to estimate the gratuity you could receive when you leave a job. Enter your last drawn basic salary with DA, your completed years of service, and whether the Payment of Gratuity Act covers you.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/gratuity-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/gratuity-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Gratuity Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/gratuity-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the gratuity formula?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"For an employee covered by the Payment of Gratuity Act, gratuity is last drawn basic salary plus DA × 15 ÷ 26 × completed years of service. If not covered, the divisor is 30 instead of 26. The calculator applies whichever you choose.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is gratuity calculated for 5 years of service?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"On ₹50,000 of last drawn basic with DA, covered by the Act, it is ₹50,000 × 15 ÷ 26 × 5, which is ₹1,44,231. Change the salary or the cover in the calculator to see your own figure.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Who is eligible for gratuity?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The usual rule is five years of continuous service with the employer, for an employee covered by the Payment of Gratuity Act. Under the new labour codes, fixed-term employees can be eligible after one year. Check the current rules and your employer’s policy.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is gratuity paid for less than 5 years of service?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The usual exception is death or disablement, where gratuity can be paid even if five years are not complete. Fixed-term employees can be eligible after one year under the new labour codes. Check the current rules and your terms.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Why is 26 used in the gratuity formula?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The Act takes a month as 26 working days, so a day’s pay is salary ÷ 26, and 15 days of that is salary × 15 ÷ 26. For employees not covered, a 30-day month is used, so the figure is smaller.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Which salary is used for gratuity?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The last drawn basic salary plus dearness allowance, for a month. Allowances, bonus and incentives are usually left out, though your employer’s terms can differ. Check your payslip to see which of your components count.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is gratuity taxable?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"In general, gratuity from a covered private employer is exempt up to the least of the amount received, the formula amount and the ceiling, with the rest taxed as salary. The rules differ by type of employer. Consult a tax professional.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the maximum tax-free gratuity?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The long-standing tax-free ceiling is ₹20 lakh. The exempt amount is also limited by the formula and by what you actually receive. This is the usual rule only, so check the current rules.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How are years rounded for gratuity?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Under the usual rule for covered employees, a part of a year of more than six months counts as a full year when working out the amount. The calculator takes whole years, so enter the rounded figure. Check the current rules and ask HR.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What if my employer is not covered by the Payment of Gratuity Act?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Your employer may still pay gratuity under its own policy, and the usual way is 15 days of salary on a 30-day month for each year. Choose “Not covered” in the calculator. Check your policy for the terms.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"When is gratuity paid after leaving a job?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It becomes payable when you leave through retirement, resignation, superannuation, or death or disablement. The law sets a time limit for the employer to pay, and interest can apply after it. Check the current rules and ask HR for your date.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is gratuity part of CTC?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Often, yes: many employers include a gratuity provision in the cost to company, so it is not extra to the pay on the offer. Others pay it on top. Your offer letter or salary structure says which applies to you.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does a pay rise just before I leave increase my gratuity?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes, because gratuity uses the last drawn salary and applies it to all your years. A rise from ₹50,000 to ₹55,000 adds ₹28,846 at 10 years of service. Check that the rise is in basic salary or DA.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Gratuity Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Gratuity Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Gratuity Calculator
                  {' '}
                  <span>Gratuity from Salary and Service</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/gst-calculator">GST</a>
              <a href="/calculators/income-tax-calculator">Income Tax</a>
              <a href="/calculators/hra-calculator">HRA</a>
              <a href="/calculators/gratuity-calculator" aria-current="page">Gratuity</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Gratuity Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is gratuity</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Gratuity formula</a>
                  <a href="#table">Gratuity table</a>
                  <a href="#covered">Covered vs not covered</a>
                  <a href="#eligibility">Eligibility</a>
                  <a href="#tax">Tax on gratuity</a>
                  <a href="#rounding">How years are counted</a>
                  <a href="#last-salary">Why last salary matters</a>
                  <a href="#mistakes">Points to know</a>
                  <a href="#leaves-out">What it leaves out</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">Gratuity Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="gratuity">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Gratuity you could receive</span>
                        <b data-o="head">₹2,88,462</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      A last drawn salary of ₹50,000 a month and 10 years of service give a gratuity of ₹2,88,462: ₹28,846 for each year, worked out on 26 days a month.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-calculator-split" data-split="" hidden>
                        <div className="ds-bar ds-bar--split" role="img" aria-label=" ,  ">
                          <i style={{"--v": "0.00%"}}></i>
                          <i style={{"--v": "0.00%"}}></i>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="sn-0"></span>
                            <b className="ds-legend-value" data-o="sv-0"></b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="sn-1"></span>
                            <b className="ds-legend-value" data-o="sv-1"></b>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-0">Last drawn salary (basic + DA)</span>
                          <b data-o="t-0">₹50,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-1">Years of service counted</span>
                          <b data-o="t-1">10</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-2">Gratuity for each year</span>
                          <b data-o="t-2">₹28,846</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-3">Total gratuity</span>
                          <b data-o="t-3">₹2,88,462</b>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-field">
                      <span className="ds-field-label">Covered by the Payment of Gratuity Act</span>
                      <div className="ds-chips ds-chips--fill" role="group" aria-label="Covered by the Payment of Gratuity Act" data-seg="cov">
                        <button type="button" aria-pressed="true" data-value="act">Covered</button>
                        <button type="button" aria-pressed="false" data-value="no">Not covered</button>
                      </div>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-sal">Last drawn basic + DA (a month)</label>
                      <small className="ds-slider-hint" data-o="hint-sal">₹50 thousand</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-sal" type="number" inputMode="decimal" step="any" min="5000" max="1000000" defaultValue="50000" data-in="sal" />
                      </div>
                      <input type="range" aria-label="Last drawn basic + DA (a month), slider" min="5000" max="1000000" step="1000" defaultValue="50000" style={{"--p": "4.52%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹5,000</span>
                        <span>₹10,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-yrs">Years of service</label>
                      <div className="ds-field-control">
                        <input id="c-yrs" type="number" inputMode="decimal" step="any" min="1" max="50" defaultValue="10" data-in="yrs" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Years of service, slider" min="1" max="50" step="1" defaultValue="10" style={{"--p": "18.37%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1 Yr</span>
                        <span>50 Yr</span>
                      </small>
                    </div>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"gratuity\",\"inputs\":[{\"k\":\"cov\",\"t\":\"seg\",\"val\":\"act\"},{\"k\":\"sal\",\"f\":\"inr\",\"min\":5000,\"max\":1000000,\"val\":50000},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":50,\"val\":10}],\"head\":\"{hl}\",\"hf\":\"inr\",\"sentence\":\"A last drawn salary of {sal} a month and {yrs} of service give a gratuity of {head}: {per} for each year, worked out on {days} days a month.\"}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. The calculator counts completed years you enter and applies no ceiling. Eligibility, the part-year rule, the amount actually payable and the tax-free limit depend on the law and on your employer’s terms. Check the current rules and consult a professional. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this gratuity calculator to estimate the gratuity you could receive when you leave a job. Enter your last drawn basic salary with DA, your completed years of service, and whether the Payment of Gratuity Act covers you.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is Gratuity, and What Does a Gratuity Calculator Do?</h2>
              <p className="ds-prose">
                Gratuity is a lump sum an employer pays an employee as thanks for long service, usually when the employee leaves through retirement, resignation, or on death or disablement. The Payment of Gratuity Act sets the rules for the employees it covers. A gratuity calculator turns your last drawn salary and your years of service into the amount.
              </p>
              <p className="ds-prose">
                For a last drawn basic salary with DA of ₹50,000 a month and 10 years of service, the gratuity under the Act’s formula is
                {' '}
                <b>₹2,88,462</b>
                : ₹28,846 for each year of service. If the Act does not cover you, the same figures give
                {' '}
                <b>₹2,50,000</b>
                .
              </p>
              <p className="ds-asof">
                The calculator is an estimate. The amount your employer pays depends on the law, your employer’s own policy and how your service is counted.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the Gratuity Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Choose your cover</b>
                    <p>
                      Pick “Covered” if the Payment of Gratuity Act applies to your employer, “Not covered” if it does not. Your offer letter or HR can tell you.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter your last drawn salary</b>
                    <p>
                      The monthly basic salary plus dearness allowance you were paid last, not the total pay.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter your years of service</b>
                    <p>
                      The number of completed years, from 1 to 50. For a part year, see the section on how years are counted.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>See the gratuity for each year of service and the total gratuity.</p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>Gratuity Formula: How to Calculate Gratuity</h2>
              <p className="ds-prose">
                Gratuity is 15 days of salary for every completed year of service. The month is taken as 26 days if the Act covers you, and 30 days if it does not:
              </p>
              <p className="ds-card ds-calculator-formula">
                {"Gratuity = Last drawn salary × 15 ÷ 26 × Years of service     (covered by the Act)"}
              </p>
              <p className="ds-card ds-calculator-formula">{"Gratuity = Last drawn salary × 15 ÷ 30 × Years of service     (not covered)"}</p>
              <p className="ds-prose">
                Here, salary means the last drawn basic salary plus dearness allowance for a month. Worked out for ₹50,000 and 10 years, covered: ₹50,000 × 15 ÷ 26 =
                {' '}
                <b>₹28,846</b>
                {' '}
                for each year, and ₹28,846 × 10 =
                {' '}
                <b>₹2,88,462</b>
                .
              </p>
              <p className="ds-prose">
                Not covered: ₹50,000 × 15 ÷ 30 =
                {' '}
                <b>₹25,000</b>
                {' '}
                for each year, and ₹25,000 × 10 =
                {' '}
                <b>₹2,50,000</b>
                .
              </p>
              <p className="ds-prose">
                The 26 comes from counting a month as 26 working days; the 30 counts a full calendar month. The Act’s divisor is smaller, so a day’s pay is worth more and the gratuity is larger.
              </p>
            </section>
            <section className="ds-section" id="table">
              <h2>Gratuity by Salary and Years of Service</h2>
              <p className="ds-prose">
                The gratuity for employees covered by the Payment of Gratuity Act, from the last drawn basic salary with DA and the completed years of service:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Gratuity by last drawn salary and years of service, for employees covered by the Act" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Gratuity by last drawn salary and years of service, for employees covered by the Act
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Last drawn salary</th>
                        <th scope="col">5 years</th>
                        <th scope="col">10 years</th>
                        <th scope="col">15 years</th>
                        <th scope="col">20 years</th>
                        <th scope="col">30 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹30,000 a month</th>
                        <td>₹86,538</td>
                        <td>₹1,73,077</td>
                        <td>₹2,59,615</td>
                        <td>₹3,46,154</td>
                        <td>₹5,19,231</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50,000 a month</th>
                        <td>₹1,44,231</td>
                        <td>₹2,88,462</td>
                        <td>₹4,32,692</td>
                        <td>₹5,76,923</td>
                        <td>₹8,65,385</td>
                      </tr>
                      <tr>
                        <th scope="row">₹75,000 a month</th>
                        <td>₹2,16,346</td>
                        <td>₹4,32,692</td>
                        <td>₹6,49,038</td>
                        <td>₹8,65,385</td>
                        <td>₹12,98,077</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,000 a month</th>
                        <td>₹2,88,462</td>
                        <td>₹5,76,923</td>
                        <td>₹8,65,385</td>
                        <td>₹11,53,846</td>
                        <td>₹17,30,769</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,50,000 a month</th>
                        <td>₹4,32,692</td>
                        <td>₹8,65,385</td>
                        <td>₹12,98,077</td>
                        <td>₹17,30,769</td>
                        <td>₹25,96,154</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                The amount rises in proportion to both: double the years or double the salary and you double the gratuity. The calculator applies no ceiling; see the tax section for the tax-free limit.
              </p>
            </section>
            <section className="ds-section" id="covered">
              <h2>Gratuity: Covered by the Act vs Not Covered</h2>
              <p className="ds-prose">
                The Act applies to establishments above a size set in the law, so some employees are covered and some are not. Those who are not may still get a gratuity under their employer’s own policy, and the usual way to work it out is on a 30-day month. For a last drawn salary of ₹50,000 a month:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Gratuity for a covered and a not covered employee, at fifty thousand rupees a month" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Gratuity for a covered and a not covered employee, at fifty thousand rupees a month
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Years of service</th>
                        <th scope="col">Covered (15 ÷ 26)</th>
                        <th scope="col">Not covered (15 ÷ 30)</th>
                        <th scope="col">Difference</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">5 years</th>
                        <td>₹1,44,231</td>
                        <td>₹1,25,000</td>
                        <td>₹19,231</td>
                      </tr>
                      <tr>
                        <th scope="row">10 years</th>
                        <td>₹2,88,462</td>
                        <td>₹2,50,000</td>
                        <td>₹38,462</td>
                      </tr>
                      <tr>
                        <th scope="row">15 years</th>
                        <td>₹4,32,692</td>
                        <td>₹3,75,000</td>
                        <td>₹57,692</td>
                      </tr>
                      <tr>
                        <th scope="row">20 years</th>
                        <td>₹5,76,923</td>
                        <td>₹5,00,000</td>
                        <td>₹76,923</td>
                      </tr>
                      <tr>
                        <th scope="row">25 years</th>
                        <td>₹7,21,154</td>
                        <td>₹6,25,000</td>
                        <td>₹96,154</td>
                      </tr>
                      <tr>
                        <th scope="row">30 years</th>
                        <td>₹8,65,385</td>
                        <td>₹7,50,000</td>
                        <td>₹1,15,385</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The covered amount is 1.154 times the other at every length of service, because 30 ÷ 26 is the same whatever the years or the salary.
              </p>
              <p className="ds-asof">
                Whether you are covered depends on the law and on your employer. Check your offer letter, your gratuity policy or ask HR.
              </p>
            </section>
            <section className="ds-section" id="eligibility">
              <h2>Who Is Eligible for Gratuity?</h2>
              <p className="ds-prose">
                The usual rule is that gratuity is payable to a covered employee who has completed five years of continuous service with the employer. The usual exceptions are death or disablement of the employee, where gratuity can be payable even if the five years are not complete. Under the new labour codes, fixed-term employees can be eligible after one year of service. This is the usual rule only; check the current rules and your employer’s policy.
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>When it is paid.</b>
                    {' '}
                    On leaving the job through retirement, resignation, superannuation, or death or disablement. The law sets a time limit by which the employer should pay; check the current rules.
                  </li>
                  <li>
                    <b>Continuous service.</b>
                    {' '}
                    Breaks that the law counts as service, such as authorised leave, usually do not interrupt it. Ask HR how yours is counted.
                  </li>
                  <li>
                    <b>Not the same as PF.</b>
                    {' '}
                    Provident fund is a separate saving. See the
                    {' '}
                    <a className="ds-link" href="/calculators/epf-calculator">EPF Calculator</a>
                    .
                  </li>
                  <li>
                    <b>Part of the pay package.</b>
                    {' '}
                    Some employers include gratuity in the cost to company. Read your offer letter.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="tax">
              <h2>Tax on Gratuity: How It Is Treated</h2>
              <p className="ds-prose">
                In general terms, gratuity from a covered private-sector employer is tax-free up to the least of three amounts: the gratuity actually received, the amount worked out by the formula above, and an overall ceiling. The long-standing ceiling is ₹20 lakh. Any gratuity above the exempt amount is added to your income and taxed as salary. The treatment differs for government employees, and for employees not covered by the Act. Check the current rules and consult a tax professional.
              </p>
              <p className="ds-prose">
                To see how far the formula takes you towards the ceiling, here are the years of service at which a covered employee’s gratuity reaches ₹20 lakh at different salaries:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Years of service at which gratuity reaches twenty lakh rupees, for employees covered by the Act" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Years of service at which gratuity reaches twenty lakh rupees, for employees covered by the Act
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Last drawn salary</th>
                        <th scope="col">Years to reach ₹20 lakh</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,00,000 a month</th>
                        <td>35 years</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,50,000 a month</th>
                        <td>24 years</td>
                      </tr>
                      <tr>
                        <th scope="row">₹2,00,000 a month</th>
                        <td>18 years</td>
                      </tr>
                      <tr>
                        <th scope="row">₹3,00,000 a month</th>
                        <td>12 years</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Gratuity is also treated differently when it is received in the middle of a career, and when an employer pays more than the formula. Ask a tax professional about your case.
              </p>
            </section>
            <section className="ds-section" id="rounding">
              <h2>How Years of Service Are Counted</h2>
              <p className="ds-prose">
                The formula uses completed years. Under the usual rule for covered employees, a part of a year of more than six months is rounded up to the next full year when working out the amount. The calculator takes whole years, so if the rule applies to you, enter the rounded figure. Whether the rounding applies, and how a part year counts toward the five-year test, can depend on the facts and the employer, so ask HR and check the current rules.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="How a part year changes the gratuity at fifty thousand rupees a month" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">How a part year changes the gratuity at fifty thousand rupees a month</caption>
                    <thead>
                      <tr>
                        <th scope="col">Service</th>
                        <th scope="col">Years to enter</th>
                        <th scope="col">Gratuity</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">7 years 3 months</th>
                        <td>7</td>
                        <td>₹2,01,923</td>
                      </tr>
                      <tr>
                        <th scope="row">7 years 8 months</th>
                        <td>7 (completed years), or 8 if the part year is rounded up</td>
                        <td>₹2,01,923 or ₹2,30,769</td>
                      </tr>
                      <tr>
                        <th scope="row">10 years exactly</th>
                        <td>10</td>
                        <td>₹2,88,462</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Count from the date of joining to the last working day. Your employer’s record of these dates is what is used, so check them before you leave.
              </p>
            </section>
            <section className="ds-section" id="last-salary">
              <h2>Why the Last Drawn Salary Matters</h2>
              <p className="ds-prose">
                Gratuity uses your last drawn salary, not an average over the years. A raise just before you leave lifts the whole gratuity, because it applies to every year of service. A rise from ₹50,000 to ₹55,000 for an employee with 10 years adds
                {' '}
                <b>₹28,846</b>
                {' '}
                to the gratuity.
              </p>
              <p className="ds-prose">
                Equally, a drop in basic salary or a switch of pay into allowances shrinks it. Because only basic salary and DA count, a pay package with a small basic and a large allowance gives a smaller gratuity than the same total pay with a larger basic.
              </p>
            </section>
            <section className="ds-section" id="mistakes">
              <h2>Common Mistakes When Estimating Gratuity</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>Using the total pay.</b>
                    {' '}
                    Only the basic salary and DA count, not allowances or bonus.
                  </li>
                  <li>
                    <b>Using an old salary.</b>
                    {' '}
                    The last drawn salary counts, not the salary when you joined.
                  </li>
                  <li>
                    <b>Choosing the wrong divisor.</b>
                    {' '}
                    26 for covered employees and 30 for the rest. The difference is 15.4% of the amount.
                  </li>
                  <li>
                    <b>Counting years you have not completed.</b>
                    {' '}
                    A part year is handled by the rounding rule above, not entered as a fraction.
                  </li>
                  <li>
                    <b>Assuming it is all tax-free.</b>
                    {' '}
                    Above the exempt amount, tax applies. Check the current rules.
                  </li>
                  <li>
                    <b>Assuming a payout after any short stay.</b>
                    {' '}
                    The usual rule needs five years, with the exceptions above. Check your policy.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the Gratuity Calculator Leaves Out</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>Eligibility.</b>
                    {' '}
                    The calculator works out an amount; it does not check that you qualify.
                  </li>
                  <li>
                    <b>Part years.</b>
                    {' '}
                    It takes completed years you enter; the part-year rule is for you to apply.
                  </li>
                  <li>
                    <b>A ceiling.</b>
                    {' '}
                    The law and your employer’s terms can cap the amount. The calculator does not.
                  </li>
                  <li>
                    <b>Tax.</b>
                    {' '}
                    It shows the gratuity before tax. Use the
                    {' '}
                    <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                    {' '}
                    to see the wider tax picture.
                  </li>
                  <li>
                    <b>Your employer’s policy.</b>
                    {' '}
                    A more generous policy, or one that includes gratuity in your pay, changes the amount. Check the current rules and consult a professional.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>Gratuity Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is the gratuity formula?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      For an employee covered by the Payment of Gratuity Act, gratuity is last drawn basic salary plus DA × 15 ÷ 26 × completed years of service. If not covered, the divisor is 30 instead of 26. The calculator applies whichever you choose.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is gratuity calculated for 5 years of service?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      On ₹50,000 of last drawn basic with DA, covered by the Act, it is ₹50,000 × 15 ÷ 26 × 5, which is ₹1,44,231. Change the salary or the cover in the calculator to see your own figure.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Who is eligible for gratuity?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The usual rule is five years of continuous service with the employer, for an employee covered by the Payment of Gratuity Act. Under the new labour codes, fixed-term employees can be eligible after one year. Check the current rules and your employer’s policy.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is gratuity paid for less than 5 years of service?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The usual exception is death or disablement, where gratuity can be paid even if five years are not complete. Fixed-term employees can be eligible after one year under the new labour codes. Check the current rules and your terms.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Why is 26 used in the gratuity formula?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The Act takes a month as 26 working days, so a day’s pay is salary ÷ 26, and 15 days of that is salary × 15 ÷ 26. For employees not covered, a 30-day month is used, so the figure is smaller.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Which salary is used for gratuity?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The last drawn basic salary plus dearness allowance, for a month. Allowances, bonus and incentives are usually left out, though your employer’s terms can differ. Check your payslip to see which of your components count.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is gratuity taxable?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      In general, gratuity from a covered private employer is exempt up to the least of the amount received, the formula amount and the ceiling, with the rest taxed as salary. The rules differ by type of employer. Consult a tax professional.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the maximum tax-free gratuity?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The long-standing tax-free ceiling is ₹20 lakh. The exempt amount is also limited by the formula and by what you actually receive. This is the usual rule only, so check the current rules.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How are years rounded for gratuity?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Under the usual rule for covered employees, a part of a year of more than six months counts as a full year when working out the amount. The calculator takes whole years, so enter the rounded figure. Check the current rules and ask HR.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What if my employer is not covered by the Payment of Gratuity Act?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Your employer may still pay gratuity under its own policy, and the usual way is 15 days of salary on a 30-day month for each year. Choose “Not covered” in the calculator. Check your policy for the terms.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>When is gratuity paid after leaving a job?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It becomes payable when you leave through retirement, resignation, superannuation, or death or disablement. The law sets a time limit for the employer to pay, and interest can apply after it. Check the current rules and ask HR for your date.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is gratuity part of CTC?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Often, yes: many employers include a gratuity provision in the cost to company, so it is not extra to the pay on the offer. Others pay it on top. Your offer letter or salary structure says which applies to you.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does a pay rise just before I leave increase my gratuity?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes, because gratuity uses the last drawn salary and applies it to all your years. A rise from ₹50,000 to ₹55,000 adds ₹28,846 at 10 years of service. Check that the rise is in basic salary or DA.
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
                  <h3>Tax and Salary Calculators</h3>
                </div>
                <ul className="ds-calculator-list">
                  <li>
                    <a href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/hra-calculator">HRA Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/gst-calculator">GST Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/elss-calculator">ELSS Tax Saving Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/in-hand-salary-calculator">In-Hand Salary Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/tds-calculator">TDS Calculator</a>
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
                <h3>Tax and Salary Calculators</h3>
              </div>
              <ul className="ds-calculator-list">
                <li>
                  <a href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                </li>
                <li>
                  <a href="/calculators/hra-calculator">HRA Calculator</a>
                </li>
                <li>
                  <a href="/calculators/gst-calculator">GST Calculator</a>
                </li>
                <li>
                  <a href="/calculators/elss-calculator">ELSS Tax Saving Calculator</a>
                </li>
                <li>
                  <a href="/calculators/in-hand-salary-calculator">In-Hand Salary Calculator</a>
                </li>
                <li>
                  <a href="/calculators/tds-calculator">TDS Calculator</a>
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
                <span aria-current="page">Gratuity Calculator</span>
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
