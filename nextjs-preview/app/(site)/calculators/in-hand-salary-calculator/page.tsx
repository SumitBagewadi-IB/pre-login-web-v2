import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/in-hand-salary-calculator/index.html  (preview address /calculators/in-hand-salary-calculator/)
export const metadata: Metadata = {
  title: "In-Hand Salary Calculator: CTC to Take-Home | Indiabulls",
  description: "Free in-hand salary calculator: turn your yearly CTC into monthly take-home pay after PF, professional tax and income tax, under the new or old tax regime.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/in-hand-salary-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/in-hand-salary-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/in-hand-salary-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "In-Hand Salary Calculator: CTC to Take-Home | Indiabulls Securities",
    description: "Free in-hand salary calculator: turn your yearly CTC into monthly take-home pay after PF, professional tax and income tax, under the new or old tax regime.",
    url: "https://www.indiabullssecurities.com/calculators/in-hand-salary-calculator",
  },
  twitter: {
    card: "summary",
    title: "In-Hand Salary Calculator: CTC to Take-Home | Indiabulls Securities",
    description: "Free in-hand salary calculator: turn your yearly CTC into monthly take-home pay after PF, professional tax and income tax, under the new or old tax regime.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/in-hand-salary-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/in-hand-salary-calculator\",\n   \"name\": \"In-Hand Salary Calculator: CTC to Take-Home | Indiabulls\",\n   \"description\": \"Free in-hand salary calculator: turn your yearly CTC into monthly take-home pay after PF, professional tax and income tax, under the new or old tax regime.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/in-hand-salary-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/in-hand-salary-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/in-hand-salary-calculator#app\",\n   \"name\": \"In-Hand Salary Calculator\",\n   \"description\": \"Use this in-hand salary calculator to turn your yearly CTC into the monthly salary that reaches your bank account. Enter your CTC and how your pay is split, choose a tax regime, and see every deduction.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/in-hand-salary-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/in-hand-salary-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"In-Hand Salary Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/in-hand-salary-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate in-hand salary from CTC?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Take the CTC, subtract the employer’s PF to get the gross salary, then subtract your own PF, the professional tax and the income tax. Divide the remainder by 12. The calculator does these steps for you under the new or the old regime, and shows each one.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between CTC, gross salary and in-hand salary?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"CTC is the total yearly cost to the company, including the employer’s PF. Gross salary is the pay before deductions. In-hand salary is what reaches your bank account after PF, professional tax and income tax. Each is lower than the one before it.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the in-hand salary on a ₹6 lakh or ₹8 lakh CTC?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"With 50% basic, the new regime and PF on the full basic, ₹6 lakh gives about ₹43,800 a month and ₹8 lakh about ₹58,467. Income tax is nil at these levels, so the gap from the CTC is the PF contributions and professional tax.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the in-hand salary on a ₹10 lakh CTC?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"With 50% basic, PF on the full basic and the new regime, about ₹73,133 a month. Under the old regime with no deductions beyond PF and the standard deduction it is about ₹66,372. Your payslip can differ with your structure and state.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the in-hand salary on a ₹12 lakh CTC?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"About ₹87,800 a month under the new regime, and ₹77,956 under the old regime with no deductions beyond PF and the standard deduction, with 50% basic and PF on the full basic. Under the new regime the income tax is nil at this level.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the in-hand salary on a ₹15 lakh CTC?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"With 50% basic and PF on the full basic, about ₹1,02,845 a month under the new regime and ₹93,092 under the old regime with no other deductions. Annual income tax under the new regime is ₹83,460.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the in-hand salary on a ₹20 lakh CTC?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"About ₹1,32,513 a month under the new regime and ₹1,18,319 under the old regime with no other deductions, with 50% basic and PF on the full basic. Income tax under the new regime is ₹1,67,440 a year.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the in-hand salary on a ₹30 lakh CTC?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"With 50% basic and PF on the full basic, about ₹1,84,830 a month under the new regime and ₹1,67,992 under the old regime with no other deductions. The annual income tax under the new regime is ₹4,19,640.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Why is my in-hand salary less than my CTC?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Because part of the CTC never reaches you as cash. The employer’s PF, your own PF, professional tax and income tax come out first, and benefits such as gratuity or insurance sit in the CTC as well. The calculator shows each piece.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does the PF ceiling change my take-home salary?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. With PF on the ₹15,000 monthly ceiling instead of the full basic, less goes into PF and more reaches you. At a ₹15 lakh CTC the difference is about ₹10,511 a month. Check which one your employer uses.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Which regime gives a higher in-hand salary?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"On this calculator’s assumptions, the new regime gives more in hand at most CTCs, as the table shows, because the old regime is given only PF, professional tax and the standard deduction. With rent allowance, a home loan or other deductions the old regime can come out higher. Compare on your own figures.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much professional tax is deducted from salary?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It is a state tax, so the amount depends on the state and on your pay. The calculator assumes ₹2,400 a year, which is ₹200 a month, so your figure can differ. A few states charge no professional tax. Check your payslip.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does a bonus or variable pay change my in-hand salary?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes, but the calculator does not split it out; it treats the whole CTC as fixed salary. If a part of your CTC is variable pay, the fixed monthly take-home is lower than shown, and the variable amount is taxed when it is paid.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">In-Hand Salary Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="In-Hand Salary Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  In-Hand Salary Calculator
                  {' '}
                  <span>From CTC to Take-Home Pay</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/in-hand-salary-calculator" aria-current="page">In-Hand Salary</a>
              <a href="/calculators/income-tax-calculator">Income Tax</a>
              <a href="/calculators/hra-calculator">HRA</a>
              <a href="/calculators/epf-calculator">EPF</a>
              <a href="/calculators/gratuity-calculator">Gratuity</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>In-Hand Salary Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is an in-hand salary calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#working">How it is worked out</a>
                  <a href="#ctc-table">Salary table</a>
                  <a href="#new-vs-old">New vs old regime</a>
                  <a href="#pf">PF on the ceiling</a>
                  <a href="#basic">Basic salary share</a>
                  <a href="#ctc-parts">CTC, gross and net</a>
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
              <h2 className="ds-sr-only">In-Hand Salary Calculator</h2>
              <div className="ds-card ds-calculator is-cost" data-ds-calculator="salary">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Monthly in-hand salary</span>
                        <b data-o="head">₹87,800</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      On a CTC of ₹12,00,000 a year you could take home about ₹87,800 a month (₹10,53,600 a year) under the new regime, after your PF, professional tax and ₹0 of income tax.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-calculator-split" data-split="">
                        <div className="ds-bar ds-bar--split" role="img" aria-label="In hand ₹10,53,600, PF, tax and deductions ₹1,46,400">
                          <i style={{"--v": "87.80%"}}></i>
                          <i style={{"--v": "12.20%"}}></i>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="sn-0">In hand</span>
                            <b className="ds-legend-value" data-o="sv-0">₹10,53,600</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="sn-1">PF, tax and deductions</span>
                            <b className="ds-legend-value" data-o="sv-1">₹1,46,400</b>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-0">Annual CTC</span>
                          <b data-o="t-0">₹12,00,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-1">Gross salary (CTC less employer PF)</span>
                          <b data-o="t-1">₹11,28,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-2">Your PF contribution</span>
                          <b data-o="t-2">₹72,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-3">Professional tax (assumed)</span>
                          <b data-o="t-3">₹2,400</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-4">Income tax (with cess)</span>
                          <b data-o="t-4">₹0</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-5">In hand in a year</span>
                          <b data-o="t-5">₹10,53,600</b>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-ctc">Annual CTC</label>
                      <small className="ds-slider-hint" data-o="hint-ctc">₹12 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-ctc" type="number" inputMode="decimal" step="any" min="120000" max="50000000" defaultValue="1200000" data-in="ctc" />
                      </div>
                      <input type="range" aria-label="Annual CTC, slider" min="0" max="1000" step="1" defaultValue="382" data-log="" aria-valuetext="1200000" style={{"--p": "38.20%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,20,000</span>
                        <span>₹5,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-field">
                      <span className="ds-field-label">Basic salary share of CTC</span>
                      <div className="ds-chips ds-chips--fill" role="group" aria-label="Basic salary share of CTC" data-seg="basic">
                        <button type="button" aria-pressed="false" data-value="40">40%</button>
                        <button type="button" aria-pressed="true" data-value="50">50%</button>
                      </div>
                    </div>
                    <div className="ds-field">
                      <span className="ds-field-label">Tax regime</span>
                      <div className="ds-chips ds-chips--fill" role="group" aria-label="Tax regime" data-seg="reg">
                        <button type="button" aria-pressed="true" data-value="new">New regime</button>
                        <button type="button" aria-pressed="false" data-value="old">Old regime</button>
                      </div>
                    </div>
                    <div className="ds-field">
                      <span className="ds-field-label">Provident fund</span>
                      <div className="ds-chips ds-chips--fill" role="group" aria-label="Provident fund" data-seg="pf">
                        <button type="button" aria-pressed="true" data-value="full">On full basic</button>
                        <button type="button" aria-pressed="false" data-value="cap">On the ₹15,000 ceiling</button>
                      </div>
                    </div>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"salary\",\"inputs\":[{\"k\":\"ctc\",\"f\":\"inr\",\"min\":120000,\"max\":50000000,\"val\":1200000},{\"k\":\"basic\",\"t\":\"seg\",\"val\":\"50\"},{\"k\":\"reg\",\"t\":\"seg\",\"val\":\"new\"},{\"k\":\"pf\",\"t\":\"seg\",\"val\":\"full\"}],\"head\":\"{hl}\",\"hf\":\"inr\",\"sentence\":\"On a CTC of {ctc} a year you could take home about {head} a month ({yr} a year) under the {rg} regime, after your PF, professional tax and {tax} of income tax.\"}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. Your payslip decides your actual take-home. The calculator assumes a ₹2,400 yearly professional tax (it varies by state), no HRA or other deductions, no bonus or variable pay and no other income. Check the current rules and consult a tax professional. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this in-hand salary calculator to turn your yearly CTC into the monthly salary that reaches your bank account. Enter your CTC and how your pay is split, choose a tax regime, and see every deduction.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is an In-Hand Salary Calculator?</h2>
              <p className="ds-prose">
                Your cost to company (CTC) is what an employer spends on you in a year. Your in-hand salary, also called take-home pay, is what reaches your bank account each month, after the provident fund, professional tax and income tax are taken out. The two are never the same. An in-hand salary calculator closes the gap: it starts from the yearly CTC and shows each deduction.
              </p>
              <p className="ds-prose">
                On a CTC of ₹18 lakh, with 50% of it as basic salary, the new tax regime and PF on the full basic, the take-home pay is about
                {' '}
                <b>₹1,21,105</b>
                {' '}
                a month, or
                {' '}
                <b>₹14,53,264</b>
                {' '}
                a year. The other ₹3,46,736 goes to PF (₹2,16,000 counting both your share and the employer’s), professional tax and ₹1,28,336 of income tax.
              </p>
              <p className="ds-asof">
                The result depends on how your company splits the CTC and what it deducts. The calculator shows a clear estimate on stated assumptions; your offer letter and payslip show the real figures.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the In-Hand Salary Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter your annual CTC</b>
                    <p>The total package in your offer letter, from ₹1.2 lakh to ₹5 crore a year.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Choose the basic salary share</b>
                    <p>
                      Pick 40% or 50% of the CTC. Basic salary is the base on which PF is worked out, so the share matters.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Pick the tax regime</b>
                    <p>
                      Choose the new or the old regime. The calculator applies each regime’s slabs and standard deduction.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Choose how PF is counted</b>
                    <p>
                      Pick “On full basic” for 12% of the whole basic salary, or “On the ₹15,000 ceiling” for 12% of ₹15,000 a month.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the take-home</b>
                    <p>
                      See the monthly in-hand salary, the gross salary, your PF, the professional tax and the income tax for the year.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="working">
              <h2>From CTC to In-Hand: the Working in Words</h2>
              <p className="ds-prose">
                The calculator follows the usual order of a payslip. It assumes the employer’s PF contribution is part of the CTC and equals yours, so the gross salary is the CTC less that contribution:
              </p>
              <p className="ds-card ds-calculator-formula">{"Gross salary = CTC − Employer PF     PF = 12% × Basic salary"}</p>
              <p className="ds-card ds-calculator-formula">In hand = Gross salary − Your PF − Professional tax − Income tax</p>
              <p className="ds-prose">
                Basic salary is the chosen share of the CTC. Under the new regime, income tax is on the gross salary less the ₹75,000 standard deduction. Under the old regime it is on the gross salary less your PF (up to ₹1.5 lakh), the professional tax and the ₹50,000 standard deduction. The calculator uses the same slab tables, rebate and cess as the
                {' '}
                <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                .
              </p>
              <p className="ds-prose">
                Here is the whole working for a CTC of ₹18 lakh, 50% basic, the new regime and PF on the full basic:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="From a CTC of 18 lakh rupees to the in-hand salary, a year and a month" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">From a CTC of 18 lakh rupees to the in-hand salary, a year and a month</caption>
                    <thead>
                      <tr>
                        <th scope="col">Step</th>
                        <th scope="col">A year</th>
                        <th scope="col">A month</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Annual CTC</th>
                        <td>₹18,00,000</td>
                        <td>₹1,50,000</td>
                      </tr>
                      <tr>
                        <th scope="row">Less the employer’s PF</th>
                        <td>₹1,08,000</td>
                        <td>₹9,000</td>
                      </tr>
                      <tr>
                        <th scope="row">Gross salary</th>
                        <td>₹16,92,000</td>
                        <td>₹1,41,000</td>
                      </tr>
                      <tr>
                        <th scope="row">Less your PF</th>
                        <td>₹1,08,000</td>
                        <td>₹9,000</td>
                      </tr>
                      <tr>
                        <th scope="row">Less professional tax</th>
                        <td>₹2,400</td>
                        <td>₹200</td>
                      </tr>
                      <tr>
                        <th scope="row">Less income tax</th>
                        <td>₹1,28,336</td>
                        <td>₹10,695</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <b>In hand</b>
                        </th>
                        <td>
                          <b>₹14,53,264</b>
                        </td>
                        <td>
                          <b>₹1,21,105</b>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Professional tax is assumed at ₹2,400 a year. In practice it is set by each state, and a few states charge none, so your figure can differ a little.
              </p>
            </section>
            <section className="ds-section" id="ctc-table">
              <h2>In-Hand Salary for CTCs From ₹5 Lakh to ₹50 Lakh</h2>
              <p className="ds-prose">
                The monthly take-home pay for common CTCs under both tax regimes, with 50% of the CTC as basic salary and PF on the full basic:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Monthly in-hand salary for different CTCs under the new and old tax regimes" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Monthly in-hand salary for different CTCs under the new and old tax regimes</caption>
                    <thead>
                      <tr>
                        <th scope="col">CTC</th>
                        <th scope="col">New regime</th>
                        <th scope="col">Old regime</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹5 lakh</th>
                        <td>₹36,467</td>
                        <td>₹36,467</td>
                      </tr>
                      <tr>
                        <th scope="row">₹6 lakh</th>
                        <td>₹43,800</td>
                        <td>₹43,800</td>
                      </tr>
                      <tr>
                        <th scope="row">₹8 lakh</th>
                        <td>₹58,467</td>
                        <td>₹54,756</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10 lakh</th>
                        <td>₹73,133</td>
                        <td>₹66,372</td>
                      </tr>
                      <tr>
                        <th scope="row">₹12 lakh</th>
                        <td>₹87,800</td>
                        <td>₹77,956</td>
                      </tr>
                      <tr>
                        <th scope="row">₹15 lakh</th>
                        <td>₹1,02,845</td>
                        <td>₹93,092</td>
                      </tr>
                      <tr>
                        <th scope="row">₹20 lakh</th>
                        <td>₹1,32,513</td>
                        <td>₹1,18,319</td>
                      </tr>
                      <tr>
                        <th scope="row">₹25 lakh</th>
                        <td>₹1,59,842</td>
                        <td>₹1,43,546</td>
                      </tr>
                      <tr>
                        <th scope="row">₹30 lakh</th>
                        <td>₹1,84,830</td>
                        <td>₹1,67,992</td>
                      </tr>
                      <tr>
                        <th scope="row">₹40 lakh</th>
                        <td>₹2,33,723</td>
                        <td>₹2,16,886</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50 lakh</th>
                        <td>₹2,82,617</td>
                        <td>₹2,65,779</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Under the new regime, income tax is nil for a CTC up to about
                {' '}
                <b>₹13.56 lakh</b>
                {' '}
                with these settings, because the rebate makes the tax nil up to a taxable income of ₹12 lakh and the ₹75,000 standard deduction takes the gross salary to about ₹12.75 lakh. Above it, the tax starts, with marginal relief just over the limit. The old regime is nil to about ₹6.27 lakh on the same assumptions.
              </p>
              <p className="ds-asof">
                The old-regime column assumes no deductions other than PF, professional tax and the standard deduction. With house rent allowance, home loan interest or other deductions, the old regime’s take-home can be higher.
              </p>
            </section>
            <section className="ds-section" id="new-vs-old">
              <h2>New Regime vs Old Regime: Which Leaves More In Hand?</h2>
              <p className="ds-prose">
                On the assumptions in this calculator, here is the monthly take-home under each regime, and which is higher:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Monthly in-hand salary under the new and the old regime at six CTCs, with the higher one" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Monthly in-hand salary under the new and the old regime at six CTCs, with the higher one
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">CTC</th>
                        <th scope="col">New regime</th>
                        <th scope="col">Old regime</th>
                        <th scope="col">Higher in hand</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹8 lakh</th>
                        <td>₹58,467</td>
                        <td>₹54,756</td>
                        <td>New regime</td>
                      </tr>
                      <tr>
                        <th scope="row">₹12 lakh</th>
                        <td>₹87,800</td>
                        <td>₹77,956</td>
                        <td>New regime</td>
                      </tr>
                      <tr>
                        <th scope="row">₹15 lakh</th>
                        <td>₹1,02,845</td>
                        <td>₹93,092</td>
                        <td>New regime</td>
                      </tr>
                      <tr>
                        <th scope="row">₹20 lakh</th>
                        <td>₹1,32,513</td>
                        <td>₹1,18,319</td>
                        <td>New regime</td>
                      </tr>
                      <tr>
                        <th scope="row">₹30 lakh</th>
                        <td>₹1,84,830</td>
                        <td>₹1,67,992</td>
                        <td>New regime</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50 lakh</th>
                        <td>₹2,82,617</td>
                        <td>₹2,65,779</td>
                        <td>New regime</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The new regime has lower slabs and a higher rebate and standard deduction; the old regime has higher slabs but lets you deduct more. This calculator gives the old regime only a PF, professional tax and standard deduction, so it understates what the old regime offers if you also claim rent allowance, a home loan or an
                {' '}
                <a className="ds-link" href="/calculators/elss-calculator">ELSS Tax Saving Calculator</a>
                {' '}
                investment. Try the
                {' '}
                <a className="ds-link" href="/calculators/hra-calculator">HRA Calculator</a>
                {' '}
                to see one of those, then compare on the
                {' '}
                <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                .
              </p>
              <p className="ds-asof">
                The new regime is the default for most salaried people unless you choose the old one. The rules and the slabs can change, so check the current rules.
              </p>
            </section>
            <section className="ds-section" id="pf">
              <h2>PF on the Full Basic or on the ₹15,000 Ceiling</h2>
              <p className="ds-prose">
                Your PF contribution is 12% of your basic salary. Many employers, though, count it on a wage ceiling of ₹15,000 a month instead of the whole basic salary, which caps the contribution at 12% of ₹15,000, or ₹1,800 a month. Which one applies depends on your company’s policy and, in some cases, on your choice. Your offer letter or HR can tell you. The calculator lets you try both, with 50% of the CTC as basic salary and the new regime:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Monthly PF contribution on the full basic and on the 15,000 rupee ceiling" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Monthly PF contribution on the full basic and on the 15,000 rupee ceiling</caption>
                    <thead>
                      <tr>
                        <th scope="col">CTC</th>
                        <th scope="col">PF on full basic</th>
                        <th scope="col">PF on the ceiling</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹6 lakh</th>
                        <td>₹3,000</td>
                        <td>₹1,800</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10 lakh</th>
                        <td>₹5,000</td>
                        <td>₹1,800</td>
                      </tr>
                      <tr>
                        <th scope="row">₹15 lakh</th>
                        <td>₹7,500</td>
                        <td>₹1,800</td>
                      </tr>
                      <tr>
                        <th scope="row">₹25 lakh</th>
                        <td>₹12,500</td>
                        <td>₹1,800</td>
                      </tr>
                      <tr>
                        <th scope="row">₹40 lakh</th>
                        <td>₹20,000</td>
                        <td>₹1,800</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Monthly in-hand salary with PF on the full basic and on the 15,000 rupee ceiling" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Monthly in-hand salary with PF on the full basic and on the 15,000 rupee ceiling
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">CTC</th>
                        <th scope="col">On full basic</th>
                        <th scope="col">On the ceiling</th>
                        <th scope="col">Extra in hand</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹6 lakh</th>
                        <td>₹43,800</td>
                        <td>₹46,200</td>
                        <td>₹2,400</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10 lakh</th>
                        <td>₹73,133</td>
                        <td>₹79,533</td>
                        <td>₹6,400</td>
                      </tr>
                      <tr>
                        <th scope="row">₹15 lakh</th>
                        <td>₹1,02,845</td>
                        <td>₹1,13,356</td>
                        <td>₹10,511</td>
                      </tr>
                      <tr>
                        <th scope="row">₹25 lakh</th>
                        <td>₹1,59,842</td>
                        <td>₹1,78,445</td>
                        <td>₹18,603</td>
                      </tr>
                      <tr>
                        <th scope="row">₹40 lakh</th>
                        <td>₹2,33,723</td>
                        <td>₹2,64,445</td>
                        <td>₹30,722</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                A lower PF means more in hand today, and less saved in your provident fund. The calculator also assumes the employer’s contribution is on the same base and inside the CTC. Use the
                {' '}
                <a className="ds-link" href="/calculators/epf-calculator">EPF Calculator</a>
                {' '}
                to see what your PF could grow to.
              </p>
            </section>
            <section className="ds-section" id="basic">
              <h2>Why the Basic Salary Share Changes Your Take-Home</h2>
              <p className="ds-prose">
                Basic salary is the base for PF, gratuity and some allowances. A higher share of the CTC as basic means a higher PF, and so a lower in-hand salary, with the difference going into your own provident fund. With the new regime and PF on the full basic:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Monthly in-hand salary with 40 percent and 50 percent of the CTC as basic salary" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Monthly in-hand salary with 40 percent and 50 percent of the CTC as basic salary
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">CTC</th>
                        <th scope="col">40% basic</th>
                        <th scope="col">50% basic</th>
                        <th scope="col">Extra at 40%</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹8 lakh</th>
                        <td>₹60,067</td>
                        <td>₹58,467</td>
                        <td>₹1,600</td>
                      </tr>
                      <tr>
                        <th scope="row">₹12 lakh</th>
                        <td>₹90,200</td>
                        <td>₹87,800</td>
                        <td>₹2,400</td>
                      </tr>
                      <tr>
                        <th scope="row">₹18 lakh</th>
                        <td>₹1,24,331</td>
                        <td>₹1,21,105</td>
                        <td>₹3,226</td>
                      </tr>
                      <tr>
                        <th scope="row">₹25 lakh</th>
                        <td>₹1,64,192</td>
                        <td>₹1,59,842</td>
                        <td>₹4,350</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The difference is money moved into PF, not money lost. It is yours when you withdraw, within the provident fund’s rules, and it earns interest meanwhile. The
                {' '}
                <a className="ds-link" href="/calculators/gratuity-calculator">Gratuity Calculator</a>
                {' '}
                shows another benefit that is worked out from basic salary.
              </p>
            </section>
            <section className="ds-section" id="ctc-parts">
              <h2>CTC, Gross Salary and In-Hand Salary: What Is What</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="The parts of a salary package and what happens to each" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The parts of a salary package and what happens to each</caption>
                    <thead>
                      <tr>
                        <th scope="col">Term</th>
                        <th scope="col">What it is</th>
                        <th scope="col">In your take-home?</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">CTC</th>
                        <td>
                          The total yearly cost of employing you, including benefits that you may not see monthly
                        </td>
                        <td>Only in part</td>
                      </tr>
                      <tr>
                        <th scope="row">Gross salary</th>
                        <td>The pay before deductions, here the CTC less the employer’s PF</td>
                        <td>Before deductions</td>
                      </tr>
                      <tr>
                        <th scope="row">Basic salary</th>
                        <td>The fixed core of the pay, and the base for PF</td>
                        <td>Yes, taxable</td>
                      </tr>
                      <tr>
                        <th scope="row">Employer’s PF</th>
                        <td>Your employer’s contribution to your provident fund, counted inside the CTC</td>
                        <td>No, it is saved for you</td>
                      </tr>
                      <tr>
                        <th scope="row">Your PF</th>
                        <td>Your own contribution, taken from your pay</td>
                        <td>No, it is saved for you</td>
                      </tr>
                      <tr>
                        <th scope="row">Gratuity, bonus and variable pay</th>
                        <td>Benefits that depend on years of service or on performance; not split out here</td>
                        <td>Not worked out here</td>
                      </tr>
                      <tr>
                        <th scope="row">Income tax and professional tax</th>
                        <td>Deducted every month by the employer</td>
                        <td>No</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The structure of a package differs between companies. If some of your CTC is paid as a variable amount, a joining bonus or a benefit that is not cash, your monthly take-home will be lower than a calculator that treats the whole CTC as salary.
              </p>
            </section>
            <section className="ds-section" id="mistakes">
              <h2>Common Mistakes When Estimating Take-Home Pay</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--info"></i>
                  </span>
                  <div>
                    <h3>Dividing the CTC by 12</h3>
                    <p>
                      That gives the CTC a month, not the pay you receive. The PF contributions and the tax come out before it reaches you.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--account-balance-wallet"></i>
                  </span>
                  <div>
                    <h3>Forgetting the employer’s PF</h3>
                    <p>
                      It is usually inside the CTC. Pay that you never see in hand is still part of the package.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>Using the wrong regime</h3>
                    <p>
                      The two regimes can leave very different amounts in hand. Check which one your employer is deducting under.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--schedule"></i>
                  </span>
                  <div>
                    <h3>Counting the variable pay as monthly</h3>
                    <p>
                      A bonus or incentive paid once a year or on performance is not in the monthly pay.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--home"></i>
                  </span>
                  <div>
                    <h3>Ignoring rent allowance and other deductions</h3>
                    <p>
                      In the old regime, these can lower your tax. The calculator assumes none, so enter your own on the
                      {' '}
                      <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                      .
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--newspaper"></i>
                  </span>
                  <div>
                    <h3>Treating the result as the payslip</h3>
                    <p>The calculator is an estimate. Your payslip is the final word.</p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the In-Hand Salary Calculator Leaves Out</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>HRA and other deductions.</b>
                    {' '}
                    No house rent allowance, home loan interest, insurance or other deduction is taken. Under the old regime these can raise your take-home.
                  </li>
                  <li>
                    <b>Bonus, variable pay and joining payments.</b>
                    {' '}
                    The whole CTC is treated as fixed salary.
                  </li>
                  <li>
                    <b>Gratuity and other benefits.</b>
                    {' '}
                    Gratuity and any benefit that is not paid in cash are not split out.
                  </li>
                  <li>
                    <b>Other income.</b>
                    {' '}
                    Interest, rent, capital gains and a second income are not added.
                  </li>
                  <li>
                    <b>The state’s professional tax.</b>
                    {' '}
                    It is set at ₹2,400 a year here. States differ.
                  </li>
                  <li>
                    <b>Other levies.</b>
                    {' '}
                    Surcharge and cess are included through the same tax tables as the
                    {' '}
                    <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                    ; nothing else is.
                  </li>
                  <li>
                    <b>Your advice.</b>
                    {' '}
                    Nothing here is tax advice. Check the current rules and consult a tax professional.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>In-Hand Salary Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>How do I calculate in-hand salary from CTC?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Take the CTC, subtract the employer’s PF to get the gross salary, then subtract your own PF, the professional tax and the income tax. Divide the remainder by 12. The calculator does these steps for you under the new or the old regime, and shows each one.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between CTC, gross salary and in-hand salary?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      CTC is the total yearly cost to the company, including the employer’s PF. Gross salary is the pay before deductions. In-hand salary is what reaches your bank account after PF, professional tax and income tax. Each is lower than the one before it.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the in-hand salary on a ₹6 lakh or ₹8 lakh CTC?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      With 50% basic, the new regime and PF on the full basic, ₹6 lakh gives about ₹43,800 a month and ₹8 lakh about ₹58,467. Income tax is nil at these levels, so the gap from the CTC is the PF contributions and professional tax.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the in-hand salary on a ₹10 lakh CTC?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      With 50% basic, PF on the full basic and the new regime, about ₹73,133 a month. Under the old regime with no deductions beyond PF and the standard deduction it is about ₹66,372. Your payslip can differ with your structure and state.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the in-hand salary on a ₹12 lakh CTC?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      About ₹87,800 a month under the new regime, and ₹77,956 under the old regime with no deductions beyond PF and the standard deduction, with 50% basic and PF on the full basic. Under the new regime the income tax is nil at this level.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the in-hand salary on a ₹15 lakh CTC?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      With 50% basic and PF on the full basic, about ₹1,02,845 a month under the new regime and ₹93,092 under the old regime with no other deductions. Annual income tax under the new regime is ₹83,460.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the in-hand salary on a ₹20 lakh CTC?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      About ₹1,32,513 a month under the new regime and ₹1,18,319 under the old regime with no other deductions, with 50% basic and PF on the full basic. Income tax under the new regime is ₹1,67,440 a year.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the in-hand salary on a ₹30 lakh CTC?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      With 50% basic and PF on the full basic, about ₹1,84,830 a month under the new regime and ₹1,67,992 under the old regime with no other deductions. The annual income tax under the new regime is ₹4,19,640.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Why is my in-hand salary less than my CTC?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Because part of the CTC never reaches you as cash. The employer’s PF, your own PF, professional tax and income tax come out first, and benefits such as gratuity or insurance sit in the CTC as well. The calculator shows each piece.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does the PF ceiling change my take-home salary?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. With PF on the ₹15,000 monthly ceiling instead of the full basic, less goes into PF and more reaches you. At a ₹15 lakh CTC the difference is about ₹10,511 a month. Check which one your employer uses.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Which regime gives a higher in-hand salary?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      On this calculator’s assumptions, the new regime gives more in hand at most CTCs, as the table shows, because the old regime is given only PF, professional tax and the standard deduction. With rent allowance, a home loan or other deductions the old regime can come out higher. Compare on your own figures.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much professional tax is deducted from salary?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It is a state tax, so the amount depends on the state and on your pay. The calculator assumes ₹2,400 a year, which is ₹200 a month, so your figure can differ. A few states charge no professional tax. Check your payslip.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does a bonus or variable pay change my in-hand salary?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes, but the calculator does not split it out; it treats the whole CTC as fixed salary. If a part of your CTC is variable pay, the fixed monthly take-home is lower than shown, and the variable amount is taxed when it is paid.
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
                    <a href="/calculators/gratuity-calculator">Gratuity Calculator</a>
                  </li>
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
                  <a href="/calculators/gratuity-calculator">Gratuity Calculator</a>
                </li>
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
                <span aria-current="page">In-Hand Salary Calculator</span>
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
