import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/elss-calculator/index.html  (preview address /calculators/elss-calculator/)
export const metadata: Metadata = {
  title: "ELSS Calculator: Tax Saved and Returns | Indiabulls",
  description: "Free ELSS calculator: see the tax an ELSS investment saves under the old regime and what it could grow to, from your yearly amount, slab, return and years.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/elss-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/elss-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/elss-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "ELSS Calculator: Tax Saved and Returns | Indiabulls Securities",
    description: "Free ELSS calculator: see the tax an ELSS investment saves under the old regime and what it could grow to, from your yearly amount, slab, return and years.",
    url: "https://www.indiabullssecurities.com/calculators/elss-calculator",
  },
  twitter: {
    card: "summary",
    title: "ELSS Calculator: Tax Saved and Returns | Indiabulls Securities",
    description: "Free ELSS calculator: see the tax an ELSS investment saves under the old regime and what it could grow to, from your yearly amount, slab, return and years.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/elss-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/elss-calculator\",\n   \"name\": \"ELSS Calculator: Tax Saved and Returns | Indiabulls\",\n   \"description\": \"Free ELSS calculator: see the tax an ELSS investment saves under the old regime and what it could grow to, from your yearly amount, slab, return and years.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/elss-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/elss-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/elss-calculator#app\",\n   \"name\": \"ELSS Tax Saving Calculator\",\n   \"description\": \"Use this ELSS calculator to see how much tax an ELSS investment could save you in a year, and what the money could grow to. Enter what you invest each year, your old-regime tax slab, a return you want to test and the years.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/elss-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/elss-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"ELSS Tax Saving Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/elss-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much tax can I save with ELSS?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The saving is the amount you claim, up to ₹1.5 lakh a year, times your slab rate, plus 4% cess. For ₹1.5 lakh it is ₹46,800 at the 30% slab, ₹31,200 at 20% and ₹7,800 at 5%. It applies only in the old tax regime.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is ELSS tax saving available in the new tax regime?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. The deduction for ELSS investments is available only in the old tax regime. If you choose the new regime you can still invest in ELSS, but the investment does not reduce your tax. Compare the regimes on the Income Tax Calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the lock-in period of an ELSS fund?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Three years, counted from the date of each investment. With a monthly SIP, every instalment has its own three-year lock-in, so the units bought first become free first. Within the lock-in you cannot redeem those units.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the maximum I can invest in ELSS for tax saving?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"You can invest any amount, but the deduction stops at ₹1.5 lakh a year, and that limit is shared with other eligible investments such as provident fund contributions and life insurance premiums. Check the current rules for the full list.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate the tax saved on ₹50,000 invested in ELSS?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Multiply the amount by your slab rate and by 1.04 for cess. At the 20% slab, ₹50,000 × 20% × 1.04 = ₹10,400. Enter ₹50,000 and a 20% slab in the calculator to see it, along with the value it could grow to.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Which section gives the ELSS tax deduction?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Older articles quote a section number for it. The Income-tax Act, 2025 renumbered the sections from 1 April 2026, so check the current section on the Income Tax Department’s website or with a tax professional rather than relying on an older number.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Are ELSS returns guaranteed?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. ELSS funds invest mostly in shares, so their value moves with the market and can fall below what you put in. The calculator shows what would happen if the fund earned the yearly return you type, every year, which is an assumption and not a promise.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What return should I enter in an ELSS calculator?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"There is no right number. Past returns do not guarantee future ones, and a fund’s return changes every year. Many people try a low rate, a middle rate and a high rate, so that a plan still holds up if returns come in lower.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is ELSS better as a SIP or a lumpsum?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Neither always wins. A lumpsum at the start of the year has more time to grow, as ₹29,48,187 against ₹28,00,449 for the same ₹1.5 lakh a year over 10 years at 12%. A SIP spreads the entry across months. It depends on when your money is available.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is the gain on an ELSS fund taxed?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The gain is taxed when you redeem, under the capital gains rules for equity funds, and the rate and any exemption can change. This calculator does not include that tax, so check the current rules or ask a tax professional before you rely on the value shown.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I take money out of ELSS before three years?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Generally not. The units are locked for three years from the date of purchase, and the fund house will not redeem them earlier. Keep money you may need sooner in something else, and check the scheme’s terms for any exceptions.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What happens to my ELSS investment after the lock-in?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The units stay invested until you redeem them, and you can keep them for as long as you like. After the lock-in ends, they behave like units of any equity fund. Redeeming them may have tax on the gain. The calculator shows the value at the end of the years you enter.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does the ELSS calculator include surcharge?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It includes the 4% cess but not the surcharge that applies to higher incomes, and it does not apply the rebate on lower ones. The tax saved is the deduction times your slab rate and cess. For your full tax, use the Income Tax Calculator.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">ELSS Tax Saving Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="ELSS Tax Saving Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  ELSS Calculator
                  {' '}
                  <span>Tax Saved and Possible Growth</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/elss-calculator" aria-current="page">ELSS Tax Saving</a>
              <a href="/calculators/sip-calculator">SIP</a>
              <a href="/calculators/ppf-calculator">PPF</a>
              <a href="/calculators/nps-calculator">NPS</a>
              <a href="/calculators/income-tax-calculator">Income Tax</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>ELSS Tax Saving Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is an ELSS calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#tax-table">Tax saved table</a>
                  <a href="#value-table">Value table</a>
                  <a href="#yearly-or-monthly">Yearly or monthly</a>
                  <a href="#regime">Old vs new regime</a>
                  <a href="#compare">ELSS and other options</a>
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
              <h2 className="ds-sr-only">ELSS Tax Saving Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="elss">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Tax saved in a year</span>
                        <b data-o="head">₹46,800</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      Investing ₹1,50,000 a year in an ELSS fund at a 30% slab saves about ₹46,800 in tax a year, ₹4,68,000 over 10 years. At 12% a year the fund could be worth about ₹29,48,187 by then.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-calculator-split" data-split="">
                        <div className="ds-bar ds-bar--split" role="img" aria-label="Total invested ₹15,00,000, Growth ₹14,48,187">
                          <i style={{"--v": "50.88%"}}></i>
                          <i style={{"--v": "49.12%"}}></i>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="sn-0">Total invested</span>
                            <b className="ds-legend-value" data-o="sv-0">₹15,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="sn-1">Growth</span>
                            <b className="ds-legend-value" data-o="sv-1">₹14,48,187</b>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-0">You invest in a year</span>
                          <b data-o="t-0">₹1,50,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-1">Deduction you can claim</span>
                          <b data-o="t-1">₹1,50,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-2">Tax saved in a year (with cess)</span>
                          <b data-o="t-2">₹46,800</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-3">Tax saved over 10 years</span>
                          <b data-o="t-3">₹4,68,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-4">Total invested</span>
                          <b data-o="t-4">₹15,00,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-5">Value after 10 years</span>
                          <b data-o="t-5">₹29,48,187</b>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Invest in a year</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹1.5 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="500" max="500000" defaultValue="150000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Invest in a year, slider" min="0" max="1000" step="1" defaultValue="826" data-log="" aria-valuetext="150000" style={{"--p": "82.60%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹500</span>
                        <span>₹5,00,000</span>
                      </small>
                    </div>
                    <div className="ds-field">
                      <span className="ds-field-label">Your tax slab (old regime)</span>
                      <div className="ds-chips ds-chips--fill" role="group" aria-label="Your tax slab (old regime)" data-seg="slab">
                        <button type="button" aria-pressed="false" data-value="5">5%</button>
                        <button type="button" aria-pressed="false" data-value="20">20%</button>
                        <button type="button" aria-pressed="true" data-value="30">30%</button>
                      </div>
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
                      <label htmlFor="c-yrs">Time period</label>
                      <div className="ds-field-control">
                        <input id="c-yrs" type="number" inputMode="decimal" step="any" min="3" max="40" defaultValue="10" data-in="yrs" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Time period, slider" min="3" max="40" step="1" defaultValue="10" style={{"--p": "18.92%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>3 Yr</span>
                        <span>40 Yr</span>
                      </small>
                    </div>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"elss\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":500,\"max\":500000,\"val\":150000},{\"k\":\"slab\",\"t\":\"seg\",\"val\":\"30\"},{\"k\":\"rate\",\"f\":\"pct\",\"min\":1,\"max\":30,\"val\":12},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":3,\"max\":40,\"val\":10}],\"head\":\"{hl}\",\"hf\":\"inr\",\"sentence\":\"Investing {amt} a year in an ELSS fund at a {sl} slab saves about {head} in tax a year, {saved} over {yrs}. At {rate} a year the fund could be worth about {corpus} by then.\"}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. The tax deduction is available in the old tax regime, not the new one, and the rules can change. The return is your assumption, not a promise, and ELSS funds invest mostly in equity, so the value can fall. Surcharge, other deductions and tax on gains are not included. Consult a tax professional. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this ELSS calculator to see how much tax an ELSS investment could save you in a year, and what the money could grow to. Enter what you invest each year, your old-regime tax slab, a return you want to test and the years.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is an ELSS Calculator?</h2>
              <p className="ds-prose">
                An equity linked savings scheme (ELSS) is a mutual fund that invests mostly in shares and carries a three-year lock-in. Under the old tax regime, money you put into it in a year can be deducted from your taxable income, up to ₹1.5 lakh. An ELSS calculator does two sums at once: the tax that deduction saves you, and what the invested money could grow to at a return you choose.
              </p>
              <p className="ds-prose">
                Take ₹1.5 lakh invested every year at the 30% slab, with a return of 12% a year for 10 years. The tax saved is
                {' '}
                <b>₹46,800</b>
                {' '}
                a year, or
                {' '}
                <b>₹4,68,000</b>
                {' '}
                over the 10 years, on
                {' '}
                <b>₹15,00,000</b>
                {' '}
                invested. At that return the fund could be worth about
                {' '}
                <b>₹29,48,187</b>
                .
              </p>
              <p className="ds-asof">
                The tax saving is arithmetic: a deduction times your slab rate. The growth is an assumption. ELSS funds are market-linked, so the real value can be lower or higher than the figure shown.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the ELSS Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter what you invest in a year</b>
                    <p>
                      The amount you plan to put into ELSS funds each financial year, from ₹500 to ₹5 lakh.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Pick your tax slab</b>
                    <p>
                      Choose 5%, 20% or 30%, the old-regime slab your top rupee of income falls in. The new regime has no such deduction.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set a return and the years</b>
                    <p>
                      Enter a yearly return to test and how many years you will keep investing. The minimum is 3, the length of the lock-in.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      See the tax saved in a year, the tax saved over all the years, the total you invested and the value after the last year.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>ELSS Tax Saving and Growth: How It Is Worked Out</h2>
              <p className="ds-prose">
                The deduction is the amount you invest, capped at ₹1.5 lakh a year. The tax it saves is that deduction at your slab rate, plus the 4% health and education cess that is charged on tax:
              </p>
              <p className="ds-card ds-calculator-formula">Tax saved = min( Amount invested, ₹1,50,000 ) × Slab ÷ 100 × 1.04</p>
              <p className="ds-prose">
                For the growth, the calculator assumes the whole year’s amount goes in at the start of each year and grows at your yearly return:
              </p>
              <p className="ds-card ds-calculator-formula">
                Value = A × [ (1 + r)
                <sup>n</sup>
                {' '}
                − 1 ] ÷ r × (1 + r)
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>A</b>
                    {' '}
                    is the amount invested each year.
                  </li>
                  <li>
                    <b>r</b>
                    {' '}
                    is the yearly return as a decimal, 12% being 0.12.
                  </li>
                  <li>
                    <b>n</b>
                    {' '}
                    is the number of years.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                Worked out for ₹1.5 lakh a year: the tax saved is ₹1,50,000 × 30% × 1.04 =
                {' '}
                <b>₹46,800</b>
                . The growth factor for 10 years at 12% is 19.6546, so the value is ₹1,50,000 × 19.6546 =
                {' '}
                <b>₹29,48,187</b>
                , of which ₹15,00,000 is what you paid in.
              </p>
              <p className="ds-asof">
                Invest more than ₹1.5 lakh and the extra grows but saves no more tax. At ₹3,00,000 a year the tax saved is still ₹46,800 a year, while the value after 10 years rises to ₹58,96,375.
              </p>
            </section>
            <section className="ds-section" id="tax-table">
              <h2>How Much Tax Does ELSS Save at Each Slab?</h2>
              <p className="ds-prose">
                The tax saved in one year for some common yearly amounts, at each old-regime slab. It includes the 4% cess.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Tax saved in a year by an ELSS investment at each old regime slab" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Tax saved in a year by an ELSS investment at each old regime slab</caption>
                    <thead>
                      <tr>
                        <th scope="col">Invested in a year</th>
                        <th scope="col">5% slab</th>
                        <th scope="col">20% slab</th>
                        <th scope="col">30% slab</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹25,000</th>
                        <td>₹1,300</td>
                        <td>₹5,200</td>
                        <td>₹7,800</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50,000</th>
                        <td>₹2,600</td>
                        <td>₹10,400</td>
                        <td>₹15,600</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>₹5,200</td>
                        <td>₹20,800</td>
                        <td>₹31,200</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,50,000</th>
                        <td>₹7,800</td>
                        <td>₹31,200</td>
                        <td>₹46,800</td>
                      </tr>
                      <tr>
                        <th scope="row">₹2,00,000</th>
                        <td>₹7,800</td>
                        <td>₹31,200</td>
                        <td>₹46,800</td>
                      </tr>
                      <tr>
                        <th scope="row">₹3,00,000</th>
                        <td>₹7,800</td>
                        <td>₹31,200</td>
                        <td>₹46,800</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The last two rows give the same saving: the deduction stops at ₹1.5 lakh. And the ₹1.5 lakh is shared with every other eligible investment and payment you claim in the same year, such as provident fund contributions and life insurance premiums, so ELSS may use only part of it.
              </p>
              <h3>What the saving adds up to over 10 years</h3>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Tax saved, and what is left to pay out of pocket, on 1.5 lakh rupees a year for 10 years" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Tax saved, and what is left to pay out of pocket, on 1.5 lakh rupees a year for 10 years
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Slab</th>
                        <th scope="col">Tax saved a year</th>
                        <th scope="col">Saved over 10 years</th>
                        <th scope="col">Paid in, less tax saved</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">5%</th>
                        <td>₹7,800</td>
                        <td>₹78,000</td>
                        <td>₹14,22,000</td>
                      </tr>
                      <tr>
                        <th scope="row">20%</th>
                        <td>₹31,200</td>
                        <td>₹3,12,000</td>
                        <td>₹11,88,000</td>
                      </tr>
                      <tr>
                        <th scope="row">30%</th>
                        <td>₹46,800</td>
                        <td>₹4,68,000</td>
                        <td>₹10,32,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                The last column is the amount you put in over 10 years (₹15,00,000) less the tax saved. It is not a return on the investment; the tax saved is a reduction in your tax bill, and it is only there if you stay in the old regime and have enough taxable income to use the deduction.
              </p>
            </section>
            <section className="ds-section" id="value-table">
              <h2>What the Money Could Grow To</h2>
              <p className="ds-prose">
                The value of ₹1.5 lakh invested at the start of each year, after different numbers of years, at different yearly returns:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Value of 1.5 lakh rupees invested each year at different returns and periods" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Value of 1.5 lakh rupees invested each year at different returns and periods</caption>
                    <thead>
                      <tr>
                        <th scope="col">Period</th>
                        <th scope="col">8% a year</th>
                        <th scope="col">10% a year</th>
                        <th scope="col">12% a year</th>
                        <th scope="col">15% a year</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">3 years</th>
                        <td>₹5,25,917</td>
                        <td>₹5,46,150</td>
                        <td>₹5,66,899</td>
                        <td>₹5,99,006</td>
                      </tr>
                      <tr>
                        <th scope="row">5 years</th>
                        <td>₹9,50,389</td>
                        <td>₹10,07,342</td>
                        <td>₹10,67,278</td>
                        <td>₹11,63,061</td>
                      </tr>
                      <tr>
                        <th scope="row">10 years</th>
                        <td>₹23,46,823</td>
                        <td>₹26,29,675</td>
                        <td>₹29,48,187</td>
                        <td>₹35,02,391</td>
                      </tr>
                      <tr>
                        <th scope="row">15 years</th>
                        <td>₹43,98,642</td>
                        <td>₹52,42,459</td>
                        <td>₹62,62,992</td>
                        <td>₹82,07,621</td>
                      </tr>
                      <tr>
                        <th scope="row">20 years</th>
                        <td>₹74,13,438</td>
                        <td>₹94,50,375</td>
                        <td>₹1,21,04,810</td>
                        <td>₹1,76,71,518</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                These returns are assumptions to test, not predictions for any fund. ELSS funds invest mostly in shares and can fall, including in the first three years. Many people test a low rate as well as a high one.
              </p>
              <h3>The same plan at different yearly amounts</h3>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Value after 10 years at 12 percent a year for different yearly amounts, with the tax saved" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Value after 10 years at 12 percent a year for different yearly amounts, with the tax saved
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Invested in a year</th>
                        <th scope="col">Value after 10 years</th>
                        <th scope="col">Tax saved in a year</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹50,000</th>
                        <td>₹9,82,729</td>
                        <td>₹15,600</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>₹19,65,458</td>
                        <td>₹31,200</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,50,000</th>
                        <td>₹29,48,187</td>
                        <td>₹46,800</td>
                      </tr>
                      <tr>
                        <th scope="row">₹3,00,000</th>
                        <td>₹58,96,375</td>
                        <td>₹46,800</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">The tax saved is shown at the 30% slab. The value does not depend on your slab.</p>
            </section>
            <section className="ds-section" id="yearly-or-monthly">
              <h2>A Yearly Amount or a Monthly SIP?</h2>
              <p className="ds-prose">
                This calculator puts the whole year’s amount in at the start of each year. Most people instead invest a little every month through a SIP, which is slower to go in. The same ₹1.5 lakh a year, as a SIP of ₹12,500 a month, for 10 years at 12%:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The same yearly amount invested at the start of each year and as a monthly SIP" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The same yearly amount invested at the start of each year and as a monthly SIP</caption>
                    <thead>
                      <tr>
                        <th scope="col">How it goes in</th>
                        <th scope="col">Value after 10 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,50,000 at the start of each year</th>
                        <td>₹29,48,187</td>
                      </tr>
                      <tr>
                        <th scope="row">₹12,500 a month as a SIP</th>
                        <td>₹28,00,449</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The SIP ends lower because each month’s money is invested later in the year. Both fit within the same ₹1.5 lakh deduction. Try your own SIP in the
                {' '}
                <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                . Each SIP instalment has its own three-year lock-in, counted from its own date.
              </p>
            </section>
            <section className="ds-section" id="regime">
              <h2>ELSS and the Old and New Tax Regimes</h2>
              <p className="ds-prose">
                The ELSS deduction exists only in the old tax regime. If you choose the new regime, which has lower slabs and a higher rebate, an ELSS investment can still be a sensible investment, but it saves no tax. So the useful question is not what ELSS saves in isolation, but which regime leaves you with less tax after all your deductions.
              </p>
              <p className="ds-prose">
                For salaried income, the tax at four income levels: under the new regime, under the old regime with no deductions other than the standard deduction, and under the old regime with a ₹1.5 lakh deduction.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Income tax at four salaried incomes under the new regime and under the old regime with and without a 1.5 lakh rupee deduction" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Income tax at four salaried incomes under the new regime and under the old regime with and without a 1.5 lakh rupee deduction
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Income</th>
                        <th scope="col">New regime</th>
                        <th scope="col">Old, no deduction</th>
                        <th scope="col">Old, ₹1.5 lakh deduction</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹10 lakh</th>
                        <td>₹0</td>
                        <td>₹1,06,600</td>
                        <td>₹75,400</td>
                      </tr>
                      <tr>
                        <th scope="row">₹15 lakh</th>
                        <td>₹97,500</td>
                        <td>₹2,57,400</td>
                        <td>₹2,10,600</td>
                      </tr>
                      <tr>
                        <th scope="row">₹20 lakh</th>
                        <td>₹1,92,400</td>
                        <td>₹4,13,400</td>
                        <td>₹3,66,600</td>
                      </tr>
                      <tr>
                        <th scope="row">₹30 lakh</th>
                        <td>₹4,75,800</td>
                        <td>₹7,25,400</td>
                        <td>₹6,78,600</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Where the old regime with ₹1.5 lakh of deductions still costs more than the new regime, ELSS alone does not close the gap; a larger set of deductions, such as rent allowance and home loan interest, might. The
                {' '}
                <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                {' '}
                compares the two regimes on your own figures.
              </p>
              <p className="ds-asof">
                These figures use the slabs and standard deductions in the calculator for FY 2026-27 and include cess. Check the current rules and consult a tax professional before you choose a regime.
              </p>
            </section>
            <section className="ds-section" id="compare">
              <h2>ELSS Compared With Other Tax-Saving Options</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="ELSS compared with PPF, NPS and a tax-saving fixed deposit" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">ELSS compared with PPF, NPS and a tax-saving fixed deposit</caption>
                    <thead>
                      <tr>
                        <th scope="col"></th>
                        <th scope="col">ELSS</th>
                        <th scope="col">PPF</th>
                        <th scope="col">NPS</th>
                        <th scope="col">Tax-saving FD</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Lock-in</th>
                        <td>3 years from each investment</td>
                        <td>15 years, with part withdrawal after a few</td>
                        <td>Until retirement age, with limited exits</td>
                        <td>5 years</td>
                      </tr>
                      <tr>
                        <th scope="row">Return</th>
                        <td>Market-linked, not fixed</td>
                        <td>Set by the Government</td>
                        <td>Market-linked, not fixed</td>
                        <td>Fixed by the bank</td>
                      </tr>
                      <tr>
                        <th scope="row">Where it goes</th>
                        <td>Mostly shares</td>
                        <td>A government scheme</td>
                        <td>A mix of equity and debt</td>
                        <td>A bank deposit</td>
                      </tr>
                      <tr>
                        <th scope="row">Risk of loss</th>
                        <td>Yes</td>
                        <td>No market risk</td>
                        <td>Yes</td>
                        <td>Low, a bank deposit</td>
                      </tr>
                      <tr>
                        <th scope="row">Calculator</th>
                        <td>
                          <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                        </td>
                        <td>
                          <a className="ds-link" href="/calculators/ppf-calculator">PPF Calculator</a>
                        </td>
                        <td>
                          <a className="ds-link" href="/calculators/nps-calculator">NPS Calculator</a>
                        </td>
                        <td>
                          <a className="ds-link" href="/calculators/fd-calculator">FD Calculator</a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The tax saved depends on the amount you claim and your slab, not on which product you pick. What differs is how long the money is locked and how the return behaves. Most of these also count toward the same ₹1.5 lakh yearly limit, and NPS may allow further deductions under its own rules. Check the current rules before you decide.
              </p>
            </section>
            <section className="ds-section" id="mistakes">
              <h2>Common Mistakes When Planning Around ELSS</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--info"></i>
                  </span>
                  <div>
                    <h3>Investing for the tax alone</h3>
                    <p>
                      A deduction is a reason to look at ELSS, not a reason to ignore what the fund invests in. It is a share-based fund that can fall.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--lock"></i>
                  </span>
                  <div>
                    <h3>Forgetting the lock-in</h3>
                    <p>
                      Each investment is locked for three years. Money you may need before then does not belong here.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--calendar-month"></i>
                  </span>
                  <div>
                    <h3>Leaving it to March</h3>
                    <p>
                      A lumpsum put in at the end of the year has less time than a monthly SIP spread across it. The same total can end in a different place.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--shield"></i>
                  </span>
                  <div>
                    <h3>Counting the same ₹1.5 lakh twice</h3>
                    <p>
                      The limit is shared with PF, life insurance and other eligible items. Add them up before you invest more.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--newspaper"></i>
                  </span>
                  <div>
                    <h3>Assuming it works in the new regime</h3>
                    <p>
                      The deduction is for the old regime only. Choose your regime first, then decide how much to invest.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>Treating the return as a promise</h3>
                    <p>
                      The growth figure multiplies the rate you enter. Real returns change every year.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the ELSS Calculator Leaves Out</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>The new regime.</b>
                    {' '}
                    The tax saved is for the old regime only; the new regime has no such deduction.
                  </li>
                  <li>
                    <b>Surcharge.</b>
                    {' '}
                    It adds the 4% cess but not the surcharge that applies to very high incomes.
                  </li>
                  <li>
                    <b>The rebate.</b>
                    {' '}
                    If your taxable income after all deductions is already within the rebate limit, your tax may be nil, and the saving can be smaller than shown.
                  </li>
                  <li>
                    <b>Other deductions.</b>
                    {' '}
                    The ₹1.5 lakh limit is shared with other eligible investments and payments. The calculator does not know what you have already claimed.
                  </li>
                  <li>
                    <b>Tax on gains.</b>
                    {' '}
                    Gains on ELSS are taxed when you sell, under the rules for equity funds. Check the current rules.
                  </li>
                  <li>
                    <b>Fund costs and the timing of investments.</b>
                    {' '}
                    Enter a return you expect after the fund’s expenses. The calculator assumes one investment at the start of each year.
                  </li>
                  <li>
                    <b>Your advice.</b>
                    {' '}
                    Nothing here is tax or investment advice. Consult a tax professional.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>ELSS Tax Saving Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>How much tax can I save with ELSS?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The saving is the amount you claim, up to ₹1.5 lakh a year, times your slab rate, plus 4% cess. For ₹1.5 lakh it is ₹46,800 at the 30% slab, ₹31,200 at 20% and ₹7,800 at 5%. It applies only in the old tax regime.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is ELSS tax saving available in the new tax regime?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. The deduction for ELSS investments is available only in the old tax regime. If you choose the new regime you can still invest in ELSS, but the investment does not reduce your tax. Compare the regimes on the
                      {' '}
                      <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                      .
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the lock-in period of an ELSS fund?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Three years, counted from the date of each investment. With a monthly SIP, every instalment has its own three-year lock-in, so the units bought first become free first. Within the lock-in you cannot redeem those units.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the maximum I can invest in ELSS for tax saving?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      You can invest any amount, but the deduction stops at ₹1.5 lakh a year, and that limit is shared with other eligible investments such as provident fund contributions and life insurance premiums. Check the current rules for the full list.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate the tax saved on ₹50,000 invested in ELSS?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Multiply the amount by your slab rate and by 1.04 for cess. At the 20% slab, ₹50,000 × 20% × 1.04 = ₹10,400. Enter ₹50,000 and a 20% slab in the calculator to see it, along with the value it could grow to.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Which section gives the ELSS tax deduction?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Older articles quote a section number for it. The Income-tax Act, 2025 renumbered the sections from 1 April 2026, so check the current section on the Income Tax Department’s website or with a tax professional rather than relying on an older number.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Are ELSS returns guaranteed?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. ELSS funds invest mostly in shares, so their value moves with the market and can fall below what you put in. The calculator shows what would happen if the fund earned the yearly return you type, every year, which is an assumption and not a promise.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What return should I enter in an ELSS calculator?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      There is no right number. Past returns do not guarantee future ones, and a fund’s return changes every year. Many people try a low rate, a middle rate and a high rate, so that a plan still holds up if returns come in lower.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is ELSS better as a SIP or a lumpsum?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Neither always wins. A lumpsum at the start of the year has more time to grow, as ₹29,48,187 against ₹28,00,449 for the same ₹1.5 lakh a year over 10 years at 12%. A SIP spreads the entry across months. It depends on when your money is available.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is the gain on an ELSS fund taxed?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The gain is taxed when you redeem, under the capital gains rules for equity funds, and the rate and any exemption can change. This calculator does not include that tax, so check the current rules or ask a tax professional before you rely on the value shown.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I take money out of ELSS before three years?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Generally not. The units are locked for three years from the date of purchase, and the fund house will not redeem them earlier. Keep money you may need sooner in something else, and check the scheme’s terms for any exceptions.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What happens to my ELSS investment after the lock-in?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The units stay invested until you redeem them, and you can keep them for as long as you like. After the lock-in ends, they behave like units of any equity fund. Redeeming them may have tax on the gain. The calculator shows the value at the end of the years you enter.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does the ELSS calculator include surcharge?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It includes the 4% cess but not the surcharge that applies to higher incomes, and it does not apply the rebate on lower ones. The tax saved is the deduction times your slab rate and cess. For your full tax, use the
                      {' '}
                      <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                      .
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
                  <a href="/calculators/hra-calculator">HRA Calculator</a>
                </li>
                <li>
                  <a href="/calculators/gst-calculator">GST Calculator</a>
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
                <span aria-current="page">ELSS Tax Saving Calculator</span>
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
