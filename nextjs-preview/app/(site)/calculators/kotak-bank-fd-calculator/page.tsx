import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/kotak-bank-fd-calculator/index.html  (preview address /calculators/kotak-bank-fd-calculator/)
export const metadata: Metadata = {
  title: "Kotak Bank FD Calculator: Maturity Amount | Indiabulls",
  description: "Free Kotak Bank FD Calculator with the published interest rates as on 15 Dec 2026: see the maturity amount and interest for your deposit and tenure.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/kotak-bank-fd-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/kotak-bank-fd-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/kotak-bank-fd-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Kotak Bank FD Calculator: Maturity Amount | Indiabulls Securities",
    description: "Free Kotak Bank FD Calculator with the published interest rates as on 15 Dec 2026: see the maturity amount and interest for your deposit and tenure.",
    url: "https://www.indiabullssecurities.com/calculators/kotak-bank-fd-calculator",
  },
  twitter: {
    card: "summary",
    title: "Kotak Bank FD Calculator: Maturity Amount | Indiabulls Securities",
    description: "Free Kotak Bank FD Calculator with the published interest rates as on 15 Dec 2026: see the maturity amount and interest for your deposit and tenure.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-fd-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-fd-calculator\",\n   \"name\": \"Kotak Bank FD Calculator: Maturity Amount | Indiabulls\",\n   \"description\": \"Free Kotak Bank FD Calculator with the published interest rates as on 15 Dec 2026: see the maturity amount and interest for your deposit and tenure.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-fd-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-fd-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-fd-calculator#app\",\n   \"name\": \"Kotak Bank FD Calculator\",\n   \"description\": \"Work out what a Kotak Bank fixed deposit could pay at maturity. Enter the deposit, the interest rate Kotak Bank gives for your term and the number of years. The table below lists Kotak Bank’s published rates.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-fd-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-fd-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Kotak Bank FD Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-fd-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate my Kotak Bank FD maturity amount?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Enter the deposit, the interest rate Kotak Bank gives for your term and the number of years. The calculator adds the interest every quarter and shows the maturity amount, the interest earned and the value at the end of each year.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the Kotak Bank FD interest rate?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"On 15 dec 2026, Kotak Bank published FD rates from 2.75% to 7.00% a year for the general public and 3.25% to 7.75% for senior citizens, depending on the tenure. The table on this page lists every tenure. Rates change, so confirm the current rate with Kotak Bank.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Which tenure gives the highest Kotak Bank FD rate?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The highest general rate on 15 Dec 2026 was 7.00%, for 2 years to less than 3 years. A longer tenure does not always pay more, so compare the table, then choose the term that matches when you need the money.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the Kotak Bank FD rate for senior citizens?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"On 15 dec 2026, Kotak Bank’s senior citizen rates were 3.25% to 7.75% a year, against 2.75% to 7.00% for the general public. The highest senior rate was 7.75%, for 2 years to less than 3 years. Check the age and eligibility rules with Kotak Bank.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much will ₹1,00,000 become in a Kotak Bank FD?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"At 6.75% a year, the rate Kotak Bank published on 15 Dec 2026 for 5 years, ₹100,000 for 5 years matures at about ₹1,39,750, an interest of ₹39,750, before tax. The calculator adds interest every quarter; Kotak Bank’s own figure can differ slightly.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Should I choose a Kotak Bank FD or RD?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Choose an FD if you have a sum to put away once, and an RD if you want to save a fixed amount every month. You can try both: see the Kotak Bank RD calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is this the official Kotak Bank FD calculator?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. It is a general calculator from Indiabulls Securities and is not issued by or linked to Kotak Bank. For the exact figure on your receipt, use Kotak Bank’s own; small differences come from how a bank counts days and adds interest.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Are deposits with Kotak Bank insured?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Deposits in banks in India are insured by the DICGC up to ₹5 lakh per depositor per bank, principal and interest together. The interest rate on a fixed deposit is fixed for its term, so the maturity amount is known when you start.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is FD interest calculated?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Most banks compound interest every quarter: A = P × (1 + r ÷ 4)^(4t). This calculator uses that method.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Why does my bank show a different maturity amount?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Banks differ in how often they add interest (monthly, quarterly, yearly) and in how they count days. Use the bank’s own figure for the receipt; use this one to compare.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is the interest on an FD taxable?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. It is added to your income and taxed at your slab rate. The result here is before tax.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What happens if I break the FD early?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Banks usually pay a lower rate and may charge a penalty. Check your bank’s terms before you choose the term.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is an FD safer than a mutual fund?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"An FD pays a known rate for a fixed term and a mutual fund’s value moves with markets, so they carry different risks. Deposits up to a limit are insured; check the current limit.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the FD maturity formula?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"For quarterly compounding, A = P × (1 + r ÷ 4)^(4t), where P is the deposit, r the yearly rate as a decimal and t the years. ₹1,00,000 at 7% for 5 years gives ₹1,41,478.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is TDS deducted on FD interest?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Banks deduct tax at source (TDS) when the interest on your deposits with them goes above a yearly limit set by the tax rules, and the limit is higher for senior citizens. A declaration can avoid it if your income is below the taxable limit. Rules change, so check with your bank.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"FD or RD: which is better?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"An FD suits a sum you already have: you deposit once and the rate is fixed. An RD suits saving a fixed amount every month. Compare the maturity of each in the calculators with the rate your bank offers.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Do senior citizens get a higher FD rate?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Many banks offer senior citizens an extra interest on fixed deposits. Enter the rate on your deposit receipt to get the exact figure.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I get monthly interest on my FD?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. Most banks offer a payout option that pays the interest monthly, quarterly or yearly instead of adding it to the deposit. The total you receive is lower than the cumulative option, which compounds.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is the penalty for breaking an FD early worked out?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Banks usually pay the rate for the period the money stayed in, less a penalty, and some do not allow a break at all. The penalty is in your bank’s terms, so check it before you open the deposit.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does the FD calculator show the return after tax?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. It shows the interest and the maturity amount before tax. Interest is added to your income and taxed at your slab rate, so your return after tax is lower.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Should I choose a cumulative or a payout FD?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Choose cumulative to let interest compound for a goal. Choose a payout option if you need the interest as regular income. The calculator shows the cumulative option, so a payout deposit returns less in total.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the maximum term?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Most banks offer terms from a few days up to 10 years. This calculator covers 1 to 10 years.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Kotak Bank FD Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Kotak Bank FD Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Kotak Bank FD Calculator
                  {' '}
                  <span>Fixed Deposit Maturity Amount</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/kotak-bank-fd-calculator" aria-current="page">Kotak Bank FD</a>
              <a href="/calculators/kotak-bank-rd-calculator">Kotak Bank RD</a>
              <a href="/calculators/kotak-bank-ppf-calculator">Kotak Bank PPF</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Kotak Bank FD Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is an FD calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#rates">Kotak Bank rates</a>
                  <a href="#brand">Kotak Bank FD</a>
                  <a href="#formula">Formula</a>
                  <a href="#returns-table">Maturity table</a>
                  <a href="#payout">Cumulative or payout</a>
                  <a href="#points">Good to know</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">Kotak Bank FD Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="fd">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Maturity value after 5 years</span>
                        <b data-o="head">₹1,39,750</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      A fixed deposit of ₹1,00,000 for 5 years at 6.75% a year, compounded every quarter, matures at about ₹1,39,750. The interest is ₹39,750.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-legend-card" data-ds-linked="">
                        <div className="ds-donut ds-donut--lg" role="img" aria-label="Invested amount ₹1,00,000, Interest earned ₹39,750">
                          <svg viewBox="0 0 36 36" aria-hidden="true">
                            <circle className="ds-donut-track" cx="18" cy="18" r="15.9155" pathLength="100" />
                            <circle className="ds-donut-slice ds-donut-slice--1" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "71.56", "--o": "0.00"}} />
                            <circle className="ds-donut-slice ds-donut-slice--2" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "28.44", "--o": "71.56"}} />
                          </svg>
                          <div className="ds-donut-label">
                            <b data-o="share">28.4%</b>
                            <span data-o="dn">interest</span>
                          </div>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="n-0">Invested amount</span>
                            <b className="ds-legend-value" data-o="v-0">₹1,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="n-1">Interest earned</span>
                            <b className="ds-legend-value" data-o="v-1">₹39,750</b>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Total investment</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹1 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="10000" max="10000000" defaultValue="100000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Total investment, slider" min="0" max="1000" step="1" defaultValue="333" data-log="" aria-valuetext="100000" style={{"--p": "33.30%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹10,000</span>
                        <span>₹1,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rate">Interest rate (p.a.)</label>
                      <div className="ds-field-control">
                        <input id="c-rate" type="number" inputMode="decimal" step="any" min="1" max="15" defaultValue="6.75" data-in="rate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Interest rate (p.a.), slider" min="1" max="15" step="0.1" defaultValue="6.75" style={{"--p": "41.07%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1%</span>
                        <span>15%</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-yrs">Time period</label>
                      <div className="ds-field-control">
                        <input id="c-yrs" type="number" inputMode="decimal" step="any" min="1" max="10" defaultValue="5" data-in="yrs" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Time period, slider" min="1" max="10" step="1" defaultValue="5" style={{"--p": "44.44%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1 Yr</span>
                        <span>10 Yr</span>
                      </small>
                    </div>
                  </div>
                  <div className="ds-calculator-chart">
                    <div className="ds-bar-chart">
                      <div className="ds-bar-chart-top">
                        <p className="ds-bar-chart-cap" data-o="cap">
                          <b>Year 5</b>
                          {' '}
                          · ₹, K = thousand, L = lakh, Cr = crore
                        </p>
                      </div>
                      <div className="ds-bar-chart-keys">
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--rev" data-series="a" aria-pressed="true">
                          <span data-o="kn-a">Deposit</span>
                          <div>
                            <b data-o="k-a">₹1L</b>
                          </div>
                        </button>
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--pro" data-series="b" aria-pressed="true">
                          <span data-o="kn-b">Interest</span>
                          <div>
                            <b data-o="k-b">₹39.75K</b>
                          </div>
                        </button>
                        <p className="ds-bar-chart-margin">
                          <span>Maturity</span>
                          <span>
                            <b data-o="k-t">₹1.4L</b>
                          </span>
                        </p>
                      </div>
                      <div className="ds-bar-chart-plot" role="group" aria-label="Deposit and interest by year, by year">
                        <div className="ds-bar-chart-grid" aria-hidden="true" data-o="grid">
                          <span style={{"--i": "0"}}>0</span>
                          <span style={{"--i": "1"}}>25K</span>
                          <span style={{"--i": "2"}}>50K</span>
                          <span style={{"--i": "3"}}>75K</span>
                          <span style={{"--i": "4"}}>1L</span>
                        </div>
                        <div className="ds-bar-chart-cols" data-o="bars">
                          <button type="button" aria-pressed="false" aria-label="Year 1: Invested amount ₹1,00,000, Interest earned ₹6,923" style={{"--r": "1.0000", "--p": "0.0692"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 1</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 2: Invested amount ₹1,00,000, Interest earned ₹14,325" style={{"--r": "1.0000", "--p": "0.1432"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 2</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 3: Invested amount ₹1,00,000, Interest earned ₹22,239" style={{"--r": "1.0000", "--p": "0.2224"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 3</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 4: Invested amount ₹1,00,000, Interest earned ₹30,702" style={{"--r": "1.0000", "--p": "0.3070"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 4</span>
                          </button>
                          <button type="button" aria-pressed="true" aria-label="Year 5: Invested amount ₹1,00,000, Interest earned ₹39,750" style={{"--r": "1.0000", "--p": "0.3975"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 5</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    <details className="ds-accordion">
                      <summary>Year-by-year table</summary>
                      <div className="ds-accordion-body">
                        <div className="ds-card ds-card--flush">
                          <div className="ds-table ds-table--even" role="region" aria-label="Kotak Bank FD Calculator: year by year" tabIndex={0}>
                            <table>
                              <caption className="ds-sr-only">Kotak Bank FD Calculator: year by year</caption>
                              <thead>
                                <tr>
                                  <th scope="col">Year</th>
                                  <th scope="col">Deposit</th>
                                  <th scope="col" data-o="th-2">Interest</th>
                                  <th scope="col">Value</th>
                                </tr>
                              </thead>
                              <tbody data-o="rows">
                                <tr>
                                  <th scope="row">1</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹6,923</span>
                                    <span className="ds-phone-only">₹6.92K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,06,923</span>
                                    <span className="ds-phone-only">₹1.07L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">2</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹14,325</span>
                                    <span className="ds-phone-only">₹14.32K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,14,325</span>
                                    <span className="ds-phone-only">₹1.14L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">3</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹22,239</span>
                                    <span className="ds-phone-only">₹22.24K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,22,239</span>
                                    <span className="ds-phone-only">₹1.22L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">4</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹30,702</span>
                                    <span className="ds-phone-only">₹30.7K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,30,702</span>
                                    <span className="ds-phone-only">₹1.31L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">5</th>
                                  <td>
                                    <span className="ds-web-only">₹1,00,000</span>
                                    <span className="ds-phone-only">₹1L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹39,750</span>
                                    <span className="ds-phone-only">₹39.75K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,39,750</span>
                                    <span className="ds-phone-only">₹1.4L</span>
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
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"fd\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":10000,\"max\":10000000,\"val\":100000},{\"k\":\"rate\",\"f\":\"pct\",\"min\":1,\"max\":15,\"val\":6.75},{\"k\":\"yrs\",\"f\":\"yr\",\"min\":1,\"max\":10,\"val\":5}],\"head\":\"Maturity value after {yrs}\",\"hf\":\"inr\",\"sentence\":\"A fixed deposit of {amt} for {yrs} at {rate} a year, compounded every quarter, matures at about {head}. The interest is {b}.\",\"names\":[\"Invested amount\",\"Interest earned\"],\"bars\":\"Deposit and interest by year\",\"k3\":[\"Maturity\",3],\"dn\":\"interest\",\"cols\":[\"Year\",\"Deposit\",\"Interest\",\"Value\"],\"kn\":[\"Deposit\",\"Interest\"]}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. Banks differ in how often interest is added and in their rates. Tax on interest is not included. This is an independent calculator from Indiabulls Securities; it is not issued by Kotak Bank. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Work out what a Kotak Bank fixed deposit could pay at maturity. Enter the deposit, the interest rate Kotak Bank gives for your term and the number of years. The table below lists Kotak Bank’s published rates.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is the Kotak Bank FD Calculator?</h2>
              <p className="ds-prose">
                A fixed deposit (FD) calculator works out what you get back when a deposit matures. You enter the amount, the interest rate and the term, and it shows the interest earned and the maturity amount.
              </p>
              <p className="ds-prose">
                Most banks add the interest to the deposit every quarter, so you earn interest on interest. A ₹1 lakh deposit for 5 years at 7% matures at
                {' '}
                <b>₹1,41,478</b>
                , an interest of ₹41,478.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the Kotak Bank FD Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the deposit</b>
                    <p>The amount you will put in once.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the interest rate</b>
                    <p>The yearly rate your bank offers for that term.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Choose the term</b>
                    <p>The number of years, up to 10.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>The interest earned, the maturity amount and the value at the end of each year.</p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="rates">
              <h2>Kotak Bank FD Interest Rates as on 15 Dec 2026</h2>
              <p className="ds-prose">
                These are the rates Kotak Bank published, in effect from 15 Dec 2026, for deposits below ₹3 crore, in percent a year. They are copied from
                {' '}
                <a className="ds-link" href="https://www.kotak.bank.in/en/rates/interest-rates.html" rel="noopener">Kotak Mahindra Bank’s interest rates</a>
                {' '}
                and were checked on 21 Dec 2026. Rates change without notice, so confirm the current rate with Kotak Bank before you invest. Indiabulls Securities is not Kotak Bank.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Kotak Bank FD interest rates by tenure" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Kotak Bank FD interest rates by tenure</caption>
                    <thead>
                      <tr>
                        <th scope="col">Tenure</th>
                        <th scope="col">General public</th>
                        <th scope="col">Senior citizens</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">7 to 14 days</th>
                        <td>2.75%</td>
                        <td>3.25%</td>
                      </tr>
                      <tr>
                        <th scope="row">15 to 30 days</th>
                        <td>2.75%</td>
                        <td>3.25%</td>
                      </tr>
                      <tr>
                        <th scope="row">31 to 45 days</th>
                        <td>3.00%</td>
                        <td>3.50%</td>
                      </tr>
                      <tr>
                        <th scope="row">46 to 90 days</th>
                        <td>3.50%</td>
                        <td>4.00%</td>
                      </tr>
                      <tr>
                        <th scope="row">91 days</th>
                        <td>4.00%</td>
                        <td>4.50%</td>
                      </tr>
                      <tr>
                        <th scope="row">92 to 179 days</th>
                        <td>4.25%</td>
                        <td>4.75%</td>
                      </tr>
                      <tr>
                        <th scope="row">180 days</th>
                        <td>5.25%</td>
                        <td>5.75%</td>
                      </tr>
                      <tr>
                        <th scope="row">181 to 269 days</th>
                        <td>5.65%</td>
                        <td>6.15%</td>
                      </tr>
                      <tr>
                        <th scope="row">270 days</th>
                        <td>5.65%</td>
                        <td>6.15%</td>
                      </tr>
                      <tr>
                        <th scope="row">271 to 363 days</th>
                        <td>6.15%</td>
                        <td>6.65%</td>
                      </tr>
                      <tr>
                        <th scope="row">364 days</th>
                        <td>6.15%</td>
                        <td>6.65%</td>
                      </tr>
                      <tr>
                        <th scope="row">365 days to less than 15 months</th>
                        <td>6.60%</td>
                        <td>7.35%</td>
                      </tr>
                      <tr>
                        <th scope="row">15 months to less than 18 months</th>
                        <td>6.75%</td>
                        <td>7.50%</td>
                      </tr>
                      <tr>
                        <th scope="row">18 months to less than 2 years</th>
                        <td>6.75%</td>
                        <td>7.50%</td>
                      </tr>
                      <tr>
                        <th scope="row">2 years to less than 3 years</th>
                        <td>7.00%</td>
                        <td>7.75%</td>
                      </tr>
                      <tr>
                        <th scope="row">3 years to less than 4 years</th>
                        <td>6.75%</td>
                        <td>7.25%</td>
                      </tr>
                      <tr>
                        <th scope="row">4 years to less than 5 years</th>
                        <td>6.75%</td>
                        <td>7.25%</td>
                      </tr>
                      <tr>
                        <th scope="row">5 years to 10 years</th>
                        <td>6.75%</td>
                        <td>7.25%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                This is Kotak’s table for deposits that allow premature withdrawal. Kotak says deposits of less than 181 days earn simple interest at maturity, and that senior citizen rates do not apply to NRO and NRE deposits.
              </p>
            </section>
            <section className="ds-section" id="brand">
              <h2>Kotak Bank FD: What to Check Before You Invest</h2>
              <p className="ds-prose">
                This calculator works a cumulative fixed deposit the way banks do, with interest added every quarter. It starts at 6.75%, the rate Kotak Bank published on 15 Dec 2026 for 5 years; change it to the rate for your own term.
              </p>
              <p className="ds-prose">
                To see your own result, note the rate Kotak Bank gives for your term, in its app, on its website or at a branch, and type it in. Then try a nearby term, because the rate and the maturity amount both change with it.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="What to check on a Kotak Bank fixed deposit" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">What to check on a Kotak Bank fixed deposit</caption>
                    <thead>
                      <tr>
                        <th scope="col">Check</th>
                        <th scope="col">Why it matters</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Interest rate for your term</th>
                        <td>
                          Rates differ by term, amount and age group. Enter the rate Kotak Bank shows for your exact term.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">How often interest is added</th>
                        <td>
                          Quarterly compounding is assumed here. A different frequency changes the maturity amount a little.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Cumulative or payout</th>
                        <td>
                          A payout deposit pays the interest out instead of adding it, so the deposit itself matures at less.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Minimum amount and term</th>
                        <td>
                          Check the smallest deposit and the shortest and longest term Kotak Bank accepts.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Early withdrawal</th>
                        <td>
                          Closing a fixed deposit early usually earns a lower rate and may cost a penalty.
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Tax at source</th>
                        <td>Interest above a yearly limit can have tax deducted before you receive it.</td>
                      </tr>
                      <tr>
                        <th scope="row">Backing</th>
                        <td>
                          Deposits in banks are insured by the DICGC up to ₹5 lakh per depositor per bank, principal and interest together.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <h3>What ₹1,00,000 could become at different rates</h3>
              <p className="ds-prose">
                The same fixed deposit at a range of yearly rates, so you can read off the one that matches the rate you were quoted:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Maturity amount of ₹1,00,000 for a fixed deposit at different yearly rates" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Maturity amount of ₹1,00,000 for a fixed deposit at different yearly rates</caption>
                    <thead>
                      <tr>
                        <th scope="col">Rate</th>
                        <th scope="col">1 year</th>
                        <th scope="col">3 years</th>
                        <th scope="col">5 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">6% a year</th>
                        <td>₹1,06,136</td>
                        <td>₹1,19,562</td>
                        <td>₹1,34,686</td>
                      </tr>
                      <tr>
                        <th scope="row">6.5% a year</th>
                        <td>₹1,06,660</td>
                        <td>₹1,21,341</td>
                        <td>₹1,38,042</td>
                      </tr>
                      <tr>
                        <th scope="row">7% a year</th>
                        <td>₹1,07,186</td>
                        <td>₹1,23,144</td>
                        <td>₹1,41,478</td>
                      </tr>
                      <tr>
                        <th scope="row">7.5% a year</th>
                        <td>₹1,07,714</td>
                        <td>₹1,24,972</td>
                        <td>₹1,44,995</td>
                      </tr>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>₹1,08,243</td>
                        <td>₹1,26,824</td>
                        <td>₹1,48,595</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">These are rates to test, not rates Kotak Bank offers.</p>
            </section>
            <section className="ds-section" id="formula">
              <h2>Kotak Bank FD Interest Formula: How the Maturity Amount Is Calculated</h2>
              <p className="ds-prose">With interest added every quarter:</p>
              <p className="ds-card ds-calculator-formula">
                A = P × (1 + r ÷ 4)
                <sup>4t</sup>
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>A</b>
                    {' '}
                    is the maturity amount.
                  </li>
                  <li>
                    <b>P</b>
                    {' '}
                    is the deposit.
                  </li>
                  <li>
                    <b>r</b>
                    {' '}
                    is the yearly interest rate as a decimal.
                  </li>
                  <li>
                    <b>t</b>
                    {' '}
                    is the term in years.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                Worked out: ₹1,00,000 × (1 + 0.07 ÷ 4)
                <sup>20</sup>
                {' '}
                =
                {' '}
                <b>₹1,41,478</b>
                . If the bank added interest only once a year, the same deposit would give ₹1,40,255, so how often interest is added matters.
              </p>
            </section>
            <section className="ds-section" id="returns-table">
              <h2>Maturity Amount at 7% a Year</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Fixed deposit maturity amount at 7 percent a year" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Fixed deposit maturity amount at 7 percent a year</caption>
                    <thead>
                      <tr>
                        <th scope="col">Deposit</th>
                        <th scope="col">1 year</th>
                        <th scope="col">3 years</th>
                        <th scope="col">5 years</th>
                        <th scope="col">10 years</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>₹1,07,186</td>
                        <td>₹1,23,144</td>
                        <td>₹1,41,478</td>
                        <td>₹2,00,160</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>₹5,35,930</td>
                        <td>₹6,15,720</td>
                        <td>₹7,07,389</td>
                        <td>₹10,00,799</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,00,000</th>
                        <td>₹10,71,859</td>
                        <td>₹12,31,439</td>
                        <td>₹14,14,778</td>
                        <td>₹20,01,597</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Rates change with the bank, the term and your age. Put in the rate on your deposit receipt.
              </p>
            </section>
            <section className="ds-section" id="payout">
              <h2>Cumulative or Payout: Which FD Option?</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="Cumulative fixed deposit compared with a payout fixed deposit" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Cumulative fixed deposit compared with a payout fixed deposit</caption>
                    <thead>
                      <tr>
                        <th scope="col"></th>
                        <th scope="col">Cumulative</th>
                        <th scope="col">Payout</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Interest</th>
                        <td>Added to the deposit and paid at maturity</td>
                        <td>Paid out monthly, quarterly or yearly</td>
                      </tr>
                      <tr>
                        <th scope="row">Compounding</th>
                        <td>Yes, interest earns interest</td>
                        <td>No, the principal stays the same</td>
                      </tr>
                      <tr>
                        <th scope="row">Maturity amount</th>
                        <td>Higher</td>
                        <td>The principal only</td>
                      </tr>
                      <tr>
                        <th scope="row">Suits</th>
                        <td>Growing a sum for a goal</td>
                        <td>A regular income</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                This calculator shows the cumulative option, where interest compounds. A payout deposit pays you less in total because the interest you receive is not reinvested in the deposit.
              </p>
            </section>
            <section className="ds-section" id="points">
              <h2>Good to Know About Fixed Deposits</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--lock"></i>
                  </span>
                  <div>
                    <h3>A fixed term</h3>
                    <p>
                      Breaking an FD early usually costs a part of the interest. Match the term to when you need the money.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--newspaper"></i>
                  </span>
                  <div>
                    <h3>Tax on interest</h3>
                    <p>
                      Interest is added to your income and taxed at your rate. Banks may deduct tax at source above a limit.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>Rates differ</h3>
                    <p>
                      Banks and terms offer different rates, and many give senior citizens a little more.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>Inflation</h3>
                    <p>
                      If prices rise faster than your interest, your money buys less at maturity. Check with the
                      {' '}
                      <a className="ds-link" href="/calculators/inflation-calculator">Inflation Calculator</a>
                      .
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="faq">
              <h2>Kotak Bank FD Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>How do I calculate my Kotak Bank FD maturity amount?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Enter the deposit, the interest rate Kotak Bank gives for your term and the number of years. The calculator adds the interest every quarter and shows the maturity amount, the interest earned and the value at the end of each year.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the Kotak Bank FD interest rate?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      On 15 dec 2026, Kotak Bank published FD rates from 2.75% to 7.00% a year for the general public and 3.25% to 7.75% for senior citizens, depending on the tenure. The table on this page lists every tenure. Rates change, so confirm the current rate with Kotak Bank.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Which tenure gives the highest Kotak Bank FD rate?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The highest general rate on 15 Dec 2026 was 7.00%, for 2 years to less than 3 years. A longer tenure does not always pay more, so compare the table, then choose the term that matches when you need the money.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the Kotak Bank FD rate for senior citizens?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      On 15 dec 2026, Kotak Bank’s senior citizen rates were 3.25% to 7.75% a year, against 2.75% to 7.00% for the general public. The highest senior rate was 7.75%, for 2 years to less than 3 years. Check the age and eligibility rules with Kotak Bank.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much will ₹1,00,000 become in a Kotak Bank FD?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      At 6.75% a year, the rate Kotak Bank published on 15 Dec 2026 for 5 years, ₹100,000 for 5 years matures at about ₹1,39,750, an interest of ₹39,750, before tax. The calculator adds interest every quarter; Kotak Bank’s own figure can differ slightly.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Should I choose a Kotak Bank FD or RD?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Choose an FD if you have a sum to put away once, and an RD if you want to save a fixed amount every month. You can try both: see the
                      {' '}
                      <a className="ds-link" href="/calculators/kotak-bank-rd-calculator">Kotak Bank RD calculator</a>
                      .
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is this the official Kotak Bank FD calculator?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. It is a general calculator from Indiabulls Securities and is not issued by or linked to Kotak Bank. For the exact figure on your receipt, use Kotak Bank’s own; small differences come from how a bank counts days and adds interest.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Are deposits with Kotak Bank insured?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Deposits in banks in India are insured by the DICGC up to ₹5 lakh per depositor per bank, principal and interest together. The interest rate on a fixed deposit is fixed for its term, so the maturity amount is known when you start.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is FD interest calculated?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Most banks compound interest every quarter: A = P × (1 + r ÷ 4)^(4t). This calculator uses that method.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Why does my bank show a different maturity amount?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Banks differ in how often they add interest (monthly, quarterly, yearly) and in how they count days. Use the bank’s own figure for the receipt; use this one to compare.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is the interest on an FD taxable?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. It is added to your income and taxed at your slab rate. The result here is before tax.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What happens if I break the FD early?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Banks usually pay a lower rate and may charge a penalty. Check your bank’s terms before you choose the term.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is an FD safer than a mutual fund?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      An FD pays a known rate for a fixed term and a mutual fund’s value moves with markets, so they carry different risks. Deposits up to a limit are insured; check the current limit.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the FD maturity formula?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      For quarterly compounding, A = P × (1 + r ÷ 4)^(4t), where P is the deposit, r the yearly rate as a decimal and t the years. ₹1,00,000 at 7% for 5 years gives ₹1,41,478.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is TDS deducted on FD interest?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Banks deduct tax at source (TDS) when the interest on your deposits with them goes above a yearly limit set by the tax rules, and the limit is higher for senior citizens. A declaration can avoid it if your income is below the taxable limit. Rules change, so check with your bank.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>FD or RD: which is better?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      An FD suits a sum you already have: you deposit once and the rate is fixed. An RD suits saving a fixed amount every month. Compare the maturity of each in the calculators with the rate your bank offers.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Do senior citizens get a higher FD rate?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Many banks offer senior citizens an extra interest on fixed deposits. Enter the rate on your deposit receipt to get the exact figure.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I get monthly interest on my FD?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. Most banks offer a payout option that pays the interest monthly, quarterly or yearly instead of adding it to the deposit. The total you receive is lower than the cumulative option, which compounds.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is the penalty for breaking an FD early worked out?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Banks usually pay the rate for the period the money stayed in, less a penalty, and some do not allow a break at all. The penalty is in your bank’s terms, so check it before you open the deposit.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does the FD calculator show the return after tax?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. It shows the interest and the maturity amount before tax. Interest is added to your income and taxed at your slab rate, so your return after tax is lower.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Should I choose a cumulative or a payout FD?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Choose cumulative to let interest compound for a goal. Choose a payout option if you need the interest as regular income. The calculator shows the cumulative option, so a payout deposit returns less in total.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the maximum term?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Most banks offer terms from a few days up to 10 years. This calculator covers 1 to 10 years.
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
                  <h3>Bank FD Calculators</h3>
                </div>
                <ul className="ds-calculator-list">
                  <li>
                    <a href="/calculators/sbi-fd-calculator">SBI FD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/hdfc-bank-fd-calculator">HDFC Bank FD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/icici-bank-fd-calculator">ICICI Bank FD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/axis-bank-fd-calculator">Axis Bank FD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/post-office-fd-calculator">Post Office FD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/pnb-fd-calculator">PNB FD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/bank-of-baroda-fd-calculator">Bank of Baroda FD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/canara-bank-fd-calculator">Canara Bank FD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/union-bank-fd-calculator">Union Bank of India FD Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/bank-of-india-fd-calculator">Bank of India FD Calculator</a>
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
                <h3>Bank FD Calculators</h3>
              </div>
              <ul className="ds-calculator-list">
                <li>
                  <a href="/calculators/sbi-fd-calculator">SBI FD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/hdfc-bank-fd-calculator">HDFC Bank FD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/icici-bank-fd-calculator">ICICI Bank FD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/axis-bank-fd-calculator">Axis Bank FD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/post-office-fd-calculator">Post Office FD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/pnb-fd-calculator">PNB FD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/bank-of-baroda-fd-calculator">Bank of Baroda FD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/canara-bank-fd-calculator">Canara Bank FD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/union-bank-fd-calculator">Union Bank of India FD Calculator</a>
                </li>
                <li>
                  <a href="/calculators/bank-of-india-fd-calculator">Bank of India FD Calculator</a>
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
                <span aria-current="page">Kotak Bank FD Calculator</span>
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
