import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/hra-calculator/index.html  (preview address /calculators/hra-calculator/)
export const metadata: Metadata = {
  title: "HRA Calculator: Calculate HRA Exemption | Indiabulls",
  description: "Free HRA calculator: enter basic salary with DA, HRA and rent to see tax-exempt and taxable HRA, with the three limits and tables for metros and other cities.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/hra-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/hra-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/hra-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "HRA Calculator: Calculate HRA Exemption | Indiabulls Securities",
    description: "Free HRA calculator: enter basic salary with DA, HRA and rent to see tax-exempt and taxable HRA, with the three limits and tables for metros and other cities.",
    url: "https://www.indiabullssecurities.com/calculators/hra-calculator",
  },
  twitter: {
    card: "summary",
    title: "HRA Calculator: Calculate HRA Exemption | Indiabulls Securities",
    description: "Free HRA calculator: enter basic salary with DA, HRA and rent to see tax-exempt and taxable HRA, with the three limits and tables for metros and other cities.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/hra-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/hra-calculator\",\n   \"name\": \"HRA Calculator: Calculate HRA Exemption | Indiabulls\",\n   \"description\": \"Free HRA calculator: enter basic salary with DA, HRA and rent to see tax-exempt and taxable HRA, with the three limits and tables for metros and other cities.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/hra-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/hra-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/hra-calculator#app\",\n   \"name\": \"HRA Calculator\",\n   \"description\": \"Use this HRA calculator to find how much of your house rent allowance is tax-exempt under the old tax regime. Enter your monthly basic salary with DA, your HRA and your rent, and choose your city.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/hra-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/hra-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"HRA Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/hra-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is HRA exemption calculated?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The exempt HRA for a year is the least of three amounts: the HRA you receive, your rent minus 10% of basic salary plus DA, and 50% of that salary in a metro or 40% elsewhere. The part not exempt is taxable. The calculator shows all three.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is HRA exemption available in the new tax regime?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. The HRA exemption is available only in the old tax regime. In the new regime, the full HRA is added to your income and taxed. Compare the two regimes in the Income Tax Calculator and ask a tax professional.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Which cities are metro cities for HRA?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Under the Income-tax Rules, 2026, effective 1 April 2026, the 50% rate applies to Mumbai, Delhi, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad. All other cities get 40%. Check the current rules, as lists can change.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What salary is used to calculate HRA exemption?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The calculator uses basic salary plus dearness allowance, as shown on your payslip. Other allowances are normally left out, and some employers’ definitions differ. Check with your employer or a tax professional which components count for you.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the 10% of salary rule in HRA?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"One of the three limits is the rent you pay minus 10% of your salary. If your rent is no more than 10% of salary, that limit is nil and so is the exemption. Rent above that level counts toward the exemption.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I claim HRA if I pay rent to my parents?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It can be allowed if the rent is genuine, paid to them and supported by an agreement and bank transfers, and they declare it as income. The rules and the tax effect on them matter, so take advice before you claim.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What documents do I need to claim HRA?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Usually a rent agreement or rent receipts, proof of payment such as bank transfers, and your landlord’s name and address. Above a certain rent, the landlord’s PAN is generally needed. Ask your employer what it needs and by when.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Do I need the landlord’s PAN for HRA?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Generally, when the yearly rent crosses a level set in the rules, the landlord’s PAN is needed. The level can change, so check the current rules and ask your employer. Below it, the landlord’s name and address may be enough.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I claim both HRA and home loan benefits?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"In some cases, for example when you own a home in one city and rent in another because you work there. Conditions apply and the home loan benefits differ by regime. Check the current rules or consult a tax professional.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What if I do not receive HRA in my salary?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The HRA exemption needs HRA from your employer, so it does not apply. A separate deduction for rent exists for some people who get no HRA, subject to conditions and the regime. Check the current rules or ask a tax professional.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What happens to the HRA that is not exempt?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It is taxable and added to your income, taxed at your slab rate. In the example above, ₹84,000 of the ₹2,40,000 HRA is taxable. Use the Income Tax Calculator to see the effect on your tax.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I calculate HRA exemption monthly?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. The exemption is worked out for the year, so divide by 12 for a monthly figure. In the example above it is ₹13,000 a month. If your rent, HRA or city changed during the year, work out each period separately.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is the metro percentage based on where I work or where I live?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It is based on the city in which you live and pay rent, which is usually where you work. Rent paid for a home in a metro counts at 50% of salary; a home elsewhere at 40%. Ask your employer if your case is unusual.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">HRA Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="HRA Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  HRA Calculator
                  {' '}
                  <span>Tax-Exempt House Rent Allowance</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/gst-calculator">GST</a>
              <a href="/calculators/income-tax-calculator">Income Tax</a>
              <a href="/calculators/hra-calculator" aria-current="page">HRA</a>
              <a href="/calculators/gratuity-calculator">Gratuity</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>HRA Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is an HRA calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">HRA formula</a>
                  <a href="#cities">Metro and other cities</a>
                  <a href="#metro-table">Exemption table: metro</a>
                  <a href="#other-table">Exemption table: other cities</a>
                  <a href="#which-limit">Which limit applies</a>
                  <a href="#who-can-claim">Who can claim HRA</a>
                  <a href="#home-loan">HRA and home loan</a>
                  <a href="#regime">HRA in the new regime</a>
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
              <h2 className="ds-sr-only">HRA Calculator</h2>
              <div className="ds-card ds-calculator is-cost" data-ds-calculator="hra">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Tax-exempt HRA in a year</span>
                        <b data-o="head">₹1,56,000</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      On a salary of ₹50,000 a month, HRA of ₹20,000 and rent of ₹18,000, the least of the three limits is ₹1,56,000 a year (₹13,000 a month). The other ₹84,000 of your HRA is taxable.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-calculator-split" data-split="">
                        <div className="ds-bar ds-bar--split" role="img" aria-label="Exempt HRA ₹1,56,000, Taxable HRA ₹84,000">
                          <i style={{"--v": "65.00%"}}></i>
                          <i style={{"--v": "35.00%"}}></i>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="sn-0">Exempt HRA</span>
                            <b className="ds-legend-value" data-o="sv-0">₹1,56,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="sn-1">Taxable HRA</span>
                            <b className="ds-legend-value" data-o="sv-1">₹84,000</b>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-0">HRA you receive</span>
                          <b data-o="t-0">₹2,40,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-1">Rent paid minus 10% of salary</span>
                          <b data-o="t-1">₹1,56,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-2">50% of salary</span>
                          <b data-o="t-2">₹3,00,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-3">Exempt HRA (the least of the three)</span>
                          <b data-o="t-3">₹1,56,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-4">Taxable HRA</span>
                          <b data-o="t-4">₹84,000</b>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-sal">Basic salary + DA (a month)</label>
                      <small className="ds-slider-hint" data-o="hint-sal">₹50 thousand</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-sal" type="number" inputMode="decimal" step="any" min="5000" max="500000" defaultValue="50000" data-in="sal" />
                      </div>
                      <input type="range" aria-label="Basic salary + DA (a month), slider" min="5000" max="500000" step="1000" defaultValue="50000" style={{"--p": "9.09%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹5,000</span>
                        <span>₹5,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-hra">HRA you receive (a month)</label>
                      <small className="ds-slider-hint" data-o="hint-hra">₹20 thousand</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-hra" type="number" inputMode="decimal" step="any" min="0" max="300000" defaultValue="20000" data-in="hra" />
                      </div>
                      <input type="range" aria-label="HRA you receive (a month), slider" min="0" max="300000" step="500" defaultValue="20000" style={{"--p": "6.67%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹0</span>
                        <span>₹3,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rent">Rent you pay (a month)</label>
                      <small className="ds-slider-hint" data-o="hint-rent">₹18 thousand</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-rent" type="number" inputMode="decimal" step="any" min="0" max="300000" defaultValue="18000" data-in="rent" />
                      </div>
                      <input type="range" aria-label="Rent you pay (a month), slider" min="0" max="300000" step="500" defaultValue="18000" style={{"--p": "6.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹0</span>
                        <span>₹3,00,000</span>
                      </small>
                    </div>
                    <div className="ds-field">
                      <span className="ds-field-label">Where you live</span>
                      <div className="ds-chips ds-chips--fill" role="group" aria-label="Where you live" data-seg="city">
                        <button type="button" aria-pressed="true" data-value="metro">Metro city</button>
                        <button type="button" aria-pressed="false" data-value="other">Other city</button>
                      </div>
                    </div>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"hra\",\"inputs\":[{\"k\":\"sal\",\"f\":\"inr\",\"min\":5000,\"max\":500000,\"val\":50000},{\"k\":\"hra\",\"f\":\"inr\",\"min\":0,\"max\":300000,\"val\":20000},{\"k\":\"rent\",\"f\":\"inr\",\"min\":0,\"max\":300000,\"val\":18000},{\"k\":\"city\",\"t\":\"seg\",\"val\":\"metro\"}],\"head\":\"{hl}\",\"hf\":\"inr\",\"sentence\":\"On a salary of {sal} a month, HRA of {hra} and rent of {rent}, the least of the three limits is {head} a year ({mex} a month). The other {taxable} of your HRA is taxable.\"}" }} />
              </div>
              <p className="ds-asof">
                Estimates only, for the old tax regime; the HRA exemption is not available in the new regime. The calculator uses whole-year amounts and your entered figures; proof, your employer’s treatment and the current rules decide your actual exemption. Consult a tax professional. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this HRA calculator to find how much of your house rent allowance is tax-exempt under the old tax regime. Enter your monthly basic salary with DA, your HRA and your rent, and choose your city.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is an HRA Calculator?</h2>
              <p className="ds-prose">
                House rent allowance, or HRA, is a part of the salary that many employers pay to cover rent. If you pay rent, part or all of that allowance can be exempt from income tax. An HRA calculator finds the exempt part for a year, and so also the part that stays taxable, from your salary, your HRA, your rent and the city you live in.
              </p>
              <p className="ds-prose">
                On a basic salary of ₹50,000 a month, HRA of ₹20,000 and rent of ₹18,000 in a metro, the exempt HRA is
                {' '}
                <b>₹1,56,000</b>
                {' '}
                a year, or
                {' '}
                <b>₹13,000</b>
                {' '}
                a month. The other
                {' '}
                <b>₹84,000</b>
                {' '}
                is taxable. The next sections show where that figure comes from.
              </p>
              <p className="ds-asof">
                The HRA exemption belongs to the old tax regime. It is not available in the new tax regime. For which regime suits you, try the
                {' '}
                <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                {' '}
                and consult a tax professional.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the HRA Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter your basic salary with DA</b>
                    <p>
                      The monthly basic salary plus dearness allowance, from your payslip. This is the “salary” the HRA rule uses.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the HRA you receive</b>
                    <p>The monthly HRA paid by your employer, shown on your payslip.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the rent you pay</b>
                    <p>The monthly rent you actually pay for the home you live in.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Choose your city</b>
                    <p>Pick “Metro city” or “Other city”. The metro list is in the next sections.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the three limits</b>
                    <p>
                      The calculator shows each limit, the exempt HRA (the least of the three) and the taxable HRA.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>HRA Exemption Formula: The Three Limits</h2>
              <p className="ds-prose">
                The exempt HRA for a year is the least of three amounts. Salary here means basic salary plus dearness allowance:
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>(a)</b>
                    {' '}
                    The HRA you actually receive in the year.
                  </li>
                  <li>
                    <b>(b)</b>
                    {' '}
                    The rent you pay in the year, minus 10% of your salary.
                  </li>
                  <li>
                    <b>(c)</b>
                    {' '}
                    50% of your salary if you live in a metro, or 40% of your salary in any other city.
                  </li>
                </ul>
              </div>
              <p className="ds-card ds-calculator-formula">
                Exempt HRA = least of ( HRA received , Rent paid − 10% of salary , 50% or 40% of salary )
              </p>
              <p className="ds-prose">
                Worked out for a salary of ₹50,000 a month, HRA of ₹20,000, rent of ₹18,000, in a metro (yearly figures):
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    (a) HRA received: ₹20,000 × 12 =
                    {' '}
                    <b>₹2,40,000</b>
                  </li>
                  <li>
                    (b) Rent minus 10% of salary: ₹18,000 × 12 − 10% of ₹50,000 × 12 =
                    {' '}
                    <b>₹1,56,000</b>
                  </li>
                  <li>
                    (c) 50% of salary: 50% of ₹50,000 × 12 =
                    {' '}
                    <b>₹3,00,000</b>
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                The least of the three is (b), so the exempt HRA is
                {' '}
                <b>₹1,56,000</b>
                {' '}
                and the taxable HRA is ₹2,40,000 − ₹1,56,000 =
                {' '}
                <b>₹84,000</b>
                .
              </p>
              <p className="ds-prose">
                If the same person lived in a city that is not a metro, limit (c) would be 40% of salary, ₹2,40,000, which is still above (b), so the exempt HRA would stay at ₹1,56,000. The city matters only when limit (c) is the lowest, as the later table shows.
              </p>
            </section>
            <section className="ds-section" id="cities">
              <h2>Metro Cities and Other Cities for HRA</h2>
              <p className="ds-prose">
                Under the Income-tax Rules, 2026, effective 1 April 2026, the 50% rate applies to eight cities: Mumbai, Delhi, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad. Every other city gets 40%. Articles written before this change may show a shorter list, so check the date of what you read, and check the current rules.
              </p>
              <p className="ds-prose">
                The city that counts is the city where you live and pay rent, not necessarily where your office is. Here is the exempt HRA for the same HRA and rent as the salary changes, in a metro and in another city, with HRA of ₹20,000 and rent of ₹20,000 a month:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Exempt HRA in a year, metro and other city, HRA and rent of twenty thousand rupees a month" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Exempt HRA in a year, metro and other city, HRA and rent of twenty thousand rupees a month
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Basic salary with DA</th>
                        <th scope="col">Metro city</th>
                        <th scope="col">Other city</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹30,000 a month</th>
                        <td>₹1,80,000</td>
                        <td>₹1,44,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹40,000 a month</th>
                        <td>₹1,92,000</td>
                        <td>₹1,92,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50,000 a month</th>
                        <td>₹1,80,000</td>
                        <td>₹1,80,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹60,000 a month</th>
                        <td>₹1,68,000</td>
                        <td>₹1,68,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                A higher metro percentage only helps when limit (c) is the one holding your exemption down, which happens when your salary is low next to your rent and HRA.
              </p>
            </section>
            <section className="ds-section" id="metro-table">
              <h2>Exempt HRA in a Metro: Salary and Rent</h2>
              <p className="ds-prose">
                The yearly exempt HRA in a metro city for different monthly salaries (basic with DA) and rents. For each row, the HRA you receive is taken as half of the salary, so you can read the effect of salary and rent on their own.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Exempt HRA in a year in a metro city, with HRA at half of salary" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Exempt HRA in a year in a metro city, with HRA at half of salary</caption>
                    <thead>
                      <tr>
                        <th scope="col">Salary</th>
                        <th scope="col">₹10,000 rent</th>
                        <th scope="col">₹15,000 rent</th>
                        <th scope="col">₹20,000 rent</th>
                        <th scope="col">₹30,000 rent</th>
                        <th scope="col">₹40,000 rent</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹25,000 a month</th>
                        <td>₹90,000</td>
                        <td>₹1,50,000</td>
                        <td>₹1,50,000</td>
                        <td>₹1,50,000</td>
                        <td>₹1,50,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹40,000 a month</th>
                        <td>₹72,000</td>
                        <td>₹1,32,000</td>
                        <td>₹1,92,000</td>
                        <td>₹2,40,000</td>
                        <td>₹2,40,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹60,000 a month</th>
                        <td>₹48,000</td>
                        <td>₹1,08,000</td>
                        <td>₹1,68,000</td>
                        <td>₹2,88,000</td>
                        <td>₹3,60,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹80,000 a month</th>
                        <td>₹24,000</td>
                        <td>₹84,000</td>
                        <td>₹1,44,000</td>
                        <td>₹2,64,000</td>
                        <td>₹3,84,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,000 a month</th>
                        <td>₹0</td>
                        <td>₹60,000</td>
                        <td>₹1,20,000</td>
                        <td>₹2,40,000</td>
                        <td>₹3,60,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Read across a row: the exemption rises with the rent until it reaches a cap, the HRA you receive or 50% of salary. A zero means the rent is no more than 10% of the salary, so limit (b) is nil.
              </p>
            </section>
            <section className="ds-section" id="other-table">
              <h2>Exempt HRA in Other Cities: Salary and Rent</h2>
              <p className="ds-prose">
                The same table for a city that is not on the metro list, with the 40% limit in place of 50%, and the HRA you receive again half of the salary:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Exempt HRA in a year in another city, with HRA at half of salary" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Exempt HRA in a year in another city, with HRA at half of salary</caption>
                    <thead>
                      <tr>
                        <th scope="col">Salary</th>
                        <th scope="col">₹10,000 rent</th>
                        <th scope="col">₹15,000 rent</th>
                        <th scope="col">₹20,000 rent</th>
                        <th scope="col">₹30,000 rent</th>
                        <th scope="col">₹40,000 rent</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹25,000 a month</th>
                        <td>₹90,000</td>
                        <td>₹1,20,000</td>
                        <td>₹1,20,000</td>
                        <td>₹1,20,000</td>
                        <td>₹1,20,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹40,000 a month</th>
                        <td>₹72,000</td>
                        <td>₹1,32,000</td>
                        <td>₹1,92,000</td>
                        <td>₹1,92,000</td>
                        <td>₹1,92,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹60,000 a month</th>
                        <td>₹48,000</td>
                        <td>₹1,08,000</td>
                        <td>₹1,68,000</td>
                        <td>₹2,88,000</td>
                        <td>₹2,88,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹80,000 a month</th>
                        <td>₹24,000</td>
                        <td>₹84,000</td>
                        <td>₹1,44,000</td>
                        <td>₹2,64,000</td>
                        <td>₹3,84,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,000 a month</th>
                        <td>₹0</td>
                        <td>₹60,000</td>
                        <td>₹1,20,000</td>
                        <td>₹2,40,000</td>
                        <td>₹3,60,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Compare the two tables cell by cell. They match wherever rent minus 10% of salary is the lowest limit, and differ only where the percentage of salary is the limit that applies, which is where the rent is high.
              </p>
            </section>
            <section className="ds-section" id="which-limit">
              <h2>Which of the Three Limits Holds Your Exemption Down</h2>
              <p className="ds-prose">
                It helps to know which limit applies, because that is the one to look at if you want to understand the figure. Three people in a metro city, each with a different limit as the lowest:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="The three limits for three people in a metro city, in rupees a year" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The three limits for three people in a metro city, in rupees a year</caption>
                    <thead>
                      <tr>
                        <th scope="col">Case</th>
                        <th scope="col">(a) HRA received</th>
                        <th scope="col">(b) Rent minus 10% of salary</th>
                        <th scope="col">(c) 50% of salary</th>
                        <th scope="col">Exempt HRA</th>
                        <th scope="col">Limit that applied</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Rent is low: salary ₹50,000, HRA ₹20,000, rent ₹10,000 a month</th>
                        <td>₹2,40,000</td>
                        <td>₹60,000</td>
                        <td>₹3,00,000</td>
                        <td>
                          <b>₹60,000</b>
                        </td>
                        <td>Rent minus 10% of salary</td>
                      </tr>
                      <tr>
                        <th scope="row">HRA is low: salary ₹50,000, HRA ₹8,000, rent ₹25,000 a month</th>
                        <td>₹96,000</td>
                        <td>₹2,40,000</td>
                        <td>₹3,00,000</td>
                        <td>
                          <b>₹96,000</b>
                        </td>
                        <td>HRA you receive</td>
                      </tr>
                      <tr>
                        <th scope="row">Salary is low, rent is high: salary ₹20,000, HRA ₹15,000, rent ₹20,000 a month</th>
                        <td>₹1,80,000</td>
                        <td>₹2,16,000</td>
                        <td>₹1,20,000</td>
                        <td>
                          <b>₹1,20,000</b>
                        </td>
                        <td>50% of salary</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="ds-prose">
                <ul>
                  <li>
                    If the limit is
                    {' '}
                    <b>(a)</b>
                    , you already get less HRA than the rule would allow. More HRA from the employer would raise your exemption, up to the next limit.
                  </li>
                  <li>
                    If the limit is
                    {' '}
                    <b>(b)</b>
                    , your rent decides the figure. Paying more rent raises the exemption, until (a) or (c) takes over.
                  </li>
                  <li>
                    If the limit is
                    {' '}
                    <b>(c)</b>
                    , your salary decides the figure, and the city matters because it sets 50% or 40%.
                  </li>
                </ul>
              </div>
              <p className="ds-asof">
                Changing how your pay is split between basic and allowances changes the limits. Ask your employer or a tax professional before you change anything.
              </p>
            </section>
            <section className="ds-section" id="who-can-claim">
              <h2>Who Can Claim HRA, and What You Need</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>You must get HRA.</b>
                    {' '}
                    The exemption applies to the HRA your employer pays you. If your salary has no HRA, this exemption does not apply. A separate deduction for rent exists for some people who get no HRA; check the current rules.
                  </li>
                  <li>
                    <b>You must pay rent.</b>
                    {' '}
                    No rent, no exemption. The rent must be for the home you live in.
                  </li>
                  <li>
                    <b>You must be in the old regime.</b>
                    {' '}
                    The HRA exemption is not available in the new tax regime.
                  </li>
                  <li>
                    <b>Rent to a family member.</b>
                    {' '}
                    Rent paid to a parent, for example, can be accepted if it is genuine and the owner declares it as income. Take advice, because the proof and the tax effect on the owner matter.
                  </li>
                  <li>
                    <b>Part of a year.</b>
                    {' '}
                    If your rent, HRA or city changed during the year, the figures are worked out for each period and added. The calculator takes one set of monthly figures.
                  </li>
                </ul>
              </div>
              <h3>Documents and the landlord’s PAN</h3>
              <p className="ds-prose">
                Employers usually ask for proof that you pay rent: a rent agreement, rent receipts, and often the landlord’s name and address. Above a certain yearly rent, the landlord’s PAN is generally needed as well. The level is set in the rules and can change, so check the current rules, and ask your employer what it needs and by when. Paying by bank transfer leaves a record that helps.
              </p>
              <p className="ds-prose">
                If you did not claim HRA through your employer, you may still be able to claim it when you file your tax return, if you can show the proof. Ask a tax professional.
              </p>
            </section>
            <section className="ds-section" id="home-loan">
              <h2>HRA vs Home Loan Benefit: How They Fit Together</h2>
              <p className="ds-prose">
                Renting and owning get different tax treatment, and some people have both: they own a home in one city and rent in another. In general terms:
              </p>
              <ul className="ds-features ds-features--web-3 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--home"></i>
                  </span>
                  <div>
                    <h3>If you rent</h3>
                    <p>
                      You may be able to claim HRA, if you get it in your salary, pay rent and are in the old regime.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--apartment"></i>
                  </span>
                  <div>
                    <h3>If you own and live in your home</h3>
                    <p>
                      You do not pay rent, so there is no HRA exemption. The home loan interest may qualify for a deduction, with a ceiling, in the old regime. Check the current rules.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--info"></i>
                  </span>
                  <div>
                    <h3>If you own one home and rent another</h3>
                    <p>
                      You may be able to claim both, for example if you work in a city away from the home you own. The rules have conditions; take advice.
                    </p>
                  </div>
                </li>
              </ul>
              <p className="ds-prose">
                Which gives the larger tax saving depends on your income, your tax slab and your regime. Compare the old regime, with HRA and loan interest, against the new regime in the
                {' '}
                <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                , and size a loan with the
                {' '}
                <a className="ds-link" href="/calculators/home-loan-emi-calculator">Home Loan EMI Calculator</a>
                . This is general information, not tax advice.
              </p>
            </section>
            <section className="ds-section" id="regime">
              <h2>HRA and the New Tax Regime</h2>
              <p className="ds-prose">
                In the new tax regime there is no HRA exemption: the whole HRA is added to your income and taxed. For a person with HRA of ₹20,000 a month, that is ₹2,40,000 a year that is taxable in full. In the old regime, part of it could be exempt, but then the old regime’s slab rates apply instead.
              </p>
              <p className="ds-prose">
                So the exempt HRA from this calculator is one input to the choice, not the whole answer. The old regime lets you claim HRA and other deductions, such as those on investments, insurance and home loan interest. Add them up, enter them in the old regime deductions box of the
                {' '}
                <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                , and see which regime leaves you with less tax. If you are unsure, ask a tax professional.
              </p>
            </section>
            <section className="ds-section" id="mistakes">
              <h2>Common Mistakes When Claiming HRA</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>Using the full salary.</b>
                    {' '}
                    The rule uses basic salary plus dearness allowance, not the total pay. Check with your employer which pay components count.
                  </li>
                  <li>
                    <b>Forgetting the 10% of salary.</b>
                    {' '}
                    Limit (b) is rent minus 10% of salary, not the whole rent.
                  </li>
                  <li>
                    <b>Using the wrong city.</b>
                    {' '}
                    The 50% rate is for the eight metros in the rules; other cities, including large ones not on the list, get 40%.
                  </li>
                  <li>
                    <b>Claiming without paying rent.</b>
                    {' '}
                    The exemption needs rent that you actually paid, with proof.
                  </li>
                  <li>
                    <b>Claiming in the new regime.</b>
                    {' '}
                    HRA exemption is not available there. If you move to the new regime, the full HRA is taxable.
                  </li>
                  <li>
                    <b>Missing the landlord’s PAN.</b>
                    {' '}
                    If the rent crosses the level in the rules, your employer may need the PAN.
                  </li>
                  <li>
                    <b>Ignoring a change in the year.</b>
                    {' '}
                    A new job, a new city or a change in rent means the figures are worked out in parts.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the HRA Calculator Leaves Out</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>Your total tax.</b>
                    {' '}
                    The calculator finds the exempt HRA only; it does not work out your tax. Use the
                    {' '}
                    <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                    .
                  </li>
                  <li>
                    <b>Salary components.</b>
                    {' '}
                    It uses the basic salary plus DA you enter. If your employer’s definition has more or less in it, your figure will differ.
                  </li>
                  <li>
                    <b>Part-year and changing figures.</b>
                    {' '}
                    It takes one set of monthly figures for the whole year.
                  </li>
                  <li>
                    <b>Proof and conditions.</b>
                    {' '}
                    Rent proof, the landlord’s PAN and your employer’s deadlines decide what you can claim.
                  </li>
                  <li>
                    <b>Rule changes.</b>
                    {' '}
                    The metro list and the limits can change. Check the current rules and consult a tax professional.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>HRA Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>How is HRA exemption calculated?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The exempt HRA for a year is the least of three amounts: the HRA you receive, your rent minus 10% of basic salary plus DA, and 50% of that salary in a metro or 40% elsewhere. The part not exempt is taxable. The calculator shows all three.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is HRA exemption available in the new tax regime?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. The HRA exemption is available only in the old tax regime. In the new regime, the full HRA is added to your income and taxed. Compare the two regimes in the
                      {' '}
                      <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                      {' '}
                      and ask a tax professional.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Which cities are metro cities for HRA?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Under the Income-tax Rules, 2026, effective 1 April 2026, the 50% rate applies to Mumbai, Delhi, Kolkata, Chennai, Bengaluru, Hyderabad, Pune and Ahmedabad. All other cities get 40%. Check the current rules, as lists can change.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What salary is used to calculate HRA exemption?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The calculator uses basic salary plus dearness allowance, as shown on your payslip. Other allowances are normally left out, and some employers’ definitions differ. Check with your employer or a tax professional which components count for you.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the 10% of salary rule in HRA?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      One of the three limits is the rent you pay minus 10% of your salary. If your rent is no more than 10% of salary, that limit is nil and so is the exemption. Rent above that level counts toward the exemption.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I claim HRA if I pay rent to my parents?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It can be allowed if the rent is genuine, paid to them and supported by an agreement and bank transfers, and they declare it as income. The rules and the tax effect on them matter, so take advice before you claim.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What documents do I need to claim HRA?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Usually a rent agreement or rent receipts, proof of payment such as bank transfers, and your landlord’s name and address. Above a certain rent, the landlord’s PAN is generally needed. Ask your employer what it needs and by when.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Do I need the landlord’s PAN for HRA?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Generally, when the yearly rent crosses a level set in the rules, the landlord’s PAN is needed. The level can change, so check the current rules and ask your employer. Below it, the landlord’s name and address may be enough.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I claim both HRA and home loan benefits?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      In some cases, for example when you own a home in one city and rent in another because you work there. Conditions apply and the home loan benefits differ by regime. Check the current rules or consult a tax professional.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What if I do not receive HRA in my salary?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The HRA exemption needs HRA from your employer, so it does not apply. A separate deduction for rent exists for some people who get no HRA, subject to conditions and the regime. Check the current rules or ask a tax professional.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What happens to the HRA that is not exempt?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It is taxable and added to your income, taxed at your slab rate. In the example above, ₹84,000 of the ₹2,40,000 HRA is taxable. Use the
                      {' '}
                      <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                      {' '}
                      to see the effect on your tax.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I calculate HRA exemption monthly?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. The exemption is worked out for the year, so divide by 12 for a monthly figure. In the example above it is ₹13,000 a month. If your rent, HRA or city changed during the year, work out each period separately.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is the metro percentage based on where I work or where I live?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It is based on the city in which you live and pay rent, which is usually where you work. Rent paid for a home in a metro counts at 50% of salary; a home elsewhere at 40%. Ask your employer if your case is unusual.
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
                  <a href="/calculators/gratuity-calculator">Gratuity Calculator</a>
                </li>
                <li>
                  <a href="/calculators/income-tax-calculator">Income Tax Calculator</a>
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
                <span aria-current="page">HRA Calculator</span>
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
