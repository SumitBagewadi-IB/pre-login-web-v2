import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/nps-calculator/index.html  (preview address /calculators/nps-calculator/)
export const metadata: Metadata = {
  title: "NPS Calculator: Corpus, Lump Sum and Pension | Indiabulls",
  description: "Free NPS calculator: enter your monthly contribution, age, return and annuity share to see your NPS corpus at 60, the lump sum and the monthly pension.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/nps-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/nps-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/nps-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "NPS Calculator: Corpus, Lump Sum and Pension | Indiabulls Securities",
    description: "Free NPS calculator: enter your monthly contribution, age, return and annuity share to see your NPS corpus at 60, the lump sum and the monthly pension.",
    url: "https://www.indiabullssecurities.com/calculators/nps-calculator",
  },
  twitter: {
    card: "summary",
    title: "NPS Calculator: Corpus, Lump Sum and Pension | Indiabulls Securities",
    description: "Free NPS calculator: enter your monthly contribution, age, return and annuity share to see your NPS corpus at 60, the lump sum and the monthly pension.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/nps-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/nps-calculator\",\n   \"name\": \"NPS Calculator: Corpus, Lump Sum and Pension | Indiabulls\",\n   \"description\": \"Free NPS calculator: enter your monthly contribution, age, return and annuity share to see your NPS corpus at 60, the lump sum and the monthly pension.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/nps-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/nps-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/nps-calculator#app\",\n   \"name\": \"NPS Calculator\",\n   \"description\": \"This NPS calculator estimates the corpus a National Pension System account could build by age 60, how it splits into a lump sum and an annuity, and the monthly pension the annuity could pay.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/nps-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/nps-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"NPS Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/nps-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How does the NPS calculator work?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It grows your monthly contribution to age 60 at the yearly return you enter, paying each contribution at the start of the month and compounding at a monthly rate. It then puts your chosen share of the corpus into an annuity at your annuity rate and shows the rest as a lump sum.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is the NPS pension calculated?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Monthly pension = corpus × share used for the annuity × annuity rate ÷ 12. At the starting inputs that is ₹1,03,96,464 × 40% × 6% ÷ 12 = ₹20,793 a month. A real annuity depends on the plan, the provider and the rate when you buy it.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much pension will I get from NPS if I invest ₹5,000 a month?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Starting at 30, ₹5,000 a month at 10% a year builds about ₹1.04 crore by 60, and a 40% annuity at 6% pays about ₹20,793 a month. ₹10,000 a month would pay about ₹41,586. These are estimates, not promises.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Do I have to buy an annuity with NPS?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"In general, yes: a part of the corpus must buy an annuity when you exit. The calculator uses 40% as its minimum, the long-standing share. The rules for how much must go into an annuity differ by type of subscriber and have been revised, so check the current rules.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What return should I assume for NPS?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"There is no fixed figure, because NPS is market-linked and depends on your mix of equity, bonds and government securities. The calculator starts at 10%. Many people test a lower rate as well. Past returns do not guarantee future returns.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is the NPS pension guaranteed?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. The corpus depends on market returns, and the pension depends on the annuity you buy at retirement. The calculator shows the result of the rates you enter. Treat it as a planning aid.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is the NPS lump sum taxable?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Tax on the lump sum and the pension depends on the rules in force when you exit, and those are revised from time to time. The calculator does not include tax. Check the current rules or ask a tax adviser.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between NPS Tier I and Tier II?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Tier I is the pension account, with a lock-in to retirement and limited part withdrawals for specified needs. Tier II is optional and has no lock-in, so you can withdraw when you want. This calculator is for the Tier I pension path.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is NPS better than a mutual fund SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"They do different jobs. NPS is a pension product with a lock-in, a mandatory annuity share and lower charges. A mutual fund SIP is more flexible, with no annuity requirement. Compare the growth with the SIP Calculator, and decide on flexibility as well as returns.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much does starting NPS late cost me?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A lot. At ₹10,000 a month and 10% a year, starting at 30 builds about ₹2.08 crore by 60, starting at 40 builds ₹72.4 lakh and starting at 50 builds ₹20.1 lakh. Time does most of the work.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does the NPS pension rise with inflation?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Most plain annuities pay a fixed monthly amount that does not rise. The pension you start with buys less each year. At 6% inflation the starting-inputs pension of ₹20,793 buys about ₹3,620 of today’s goods when it begins.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I withdraw from NPS before 60?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"In general, Tier I allows limited part withdrawals for specified needs after some years, and an early exit has stricter rules on how much must go into an annuity. The rules change, so check the current ones. This calculator assumes contributions run to 60.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What annuity rate should I use?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Use a cautious rate and check current quotes from annuity providers, because the rate depends on the provider, the plan and your age. The calculator starts at 6% and takes 4% to 10%. A higher rate raises the pension but is only worth using if a provider offers it.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How can I increase my NPS pension?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Three ways: contribute more, start earlier, or put a larger share into the annuity. For ₹10,000 a month from age 30, a 60% share pays about ₹62,379 a month, against ₹41,586 with 40%, but leaves a smaller lump sum.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">NPS Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="NPS Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  NPS Calculator
                  {' '}
                  <span>Corpus, Lump Sum and Pension</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/epf-calculator">EPF</a>
              <a href="/calculators/nps-calculator" aria-current="page">NPS</a>
              <a href="/calculators/sukanya-samriddhi-yojana-calculator">Sukanya Samriddhi Yojana</a>
              <a href="/calculators/ppf-calculator">PPF</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>NPS Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is an NPS calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">How it is worked out</a>
                  <a href="#corpus-table">Corpus and pension table</a>
                  <a href="#annuity">Annuity and lump sum</a>
                  <a href="#returns">Effect of the return</a>
                  <a href="#tiers">NPS at a glance</a>
                  <a href="#leaves-out">What it leaves out</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">NPS Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="nps">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">NPS corpus at age 60</span>
                        <b data-o="head">₹1,03,96,464</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      Investing ₹5,000 a month from age 30 to 60 at 10% a year builds about ₹1,03,96,464. Putting 40% of it into an annuity at 6% pays about ₹20,793 a month, and you take ₹62,37,878 as a lump sum.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-legend-card" data-ds-linked="">
                        <div className="ds-donut ds-donut--lg" role="img" aria-label="Invested amount ₹18,00,000, Est. returns ₹85,96,464">
                          <svg viewBox="0 0 36 36" aria-hidden="true">
                            <circle className="ds-donut-track" cx="18" cy="18" r="15.9155" pathLength="100" />
                            <circle className="ds-donut-slice ds-donut-slice--1" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "17.31", "--o": "0.00"}} />
                            <circle className="ds-donut-slice ds-donut-slice--2" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "82.69", "--o": "17.31"}} />
                          </svg>
                          <div className="ds-donut-label">
                            <b data-o="share">82.7%</b>
                            <span data-o="dn">est. returns</span>
                          </div>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="n-0">Invested amount</span>
                            <b className="ds-legend-value" data-o="v-0">₹18,00,000</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="n-1">Est. returns</span>
                            <b className="ds-legend-value" data-o="v-1">₹85,96,464</b>
                          </li>
                        </ul>
                      </div>
                      <p className="ds-calculator-sum">
                        <span>Monthly pension</span>
                        <b data-o="sum">₹20,793</b>
                      </p>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Monthly contribution</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹5 thousand</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="500" max="100000" defaultValue="5000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Monthly contribution, slider" min="500" max="100000" step="500" defaultValue="5000" style={{"--p": "4.52%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹500</span>
                        <span>₹1,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-age">Your age</label>
                      <div className="ds-field-control">
                        <input id="c-age" type="number" inputMode="decimal" step="any" min="18" max="59" defaultValue="30" data-in="age" />
                        <span className="ds-field-suffix">Yr</span>
                      </div>
                      <input type="range" aria-label="Your age, slider" min="18" max="59" step="1" defaultValue="30" style={{"--p": "29.27%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>18</span>
                        <span>59</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rate">Expected return (p.a.)</label>
                      <div className="ds-field-control">
                        <input id="c-rate" type="number" inputMode="decimal" step="any" min="4" max="15" defaultValue="10" data-in="rate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Expected return (p.a.), slider" min="4" max="15" step="0.5" defaultValue="10" style={{"--p": "54.55%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>4%</span>
                        <span>15%</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-ann">Share used to buy an annuity</label>
                      <div className="ds-field-control">
                        <input id="c-ann" type="number" inputMode="decimal" step="any" min="40" max="100" defaultValue="40" data-in="ann" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Share used to buy an annuity, slider" min="40" max="100" step="5" defaultValue="40" style={{"--p": "0.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>40%</span>
                        <span>100%</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-arate">Annuity rate (p.a.)</label>
                      <div className="ds-field-control">
                        <input id="c-arate" type="number" inputMode="decimal" step="any" min="4" max="10" defaultValue="6" data-in="arate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Annuity rate (p.a.), slider" min="4" max="10" step="0.5" defaultValue="6" style={{"--p": "33.33%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>4%</span>
                        <span>10%</span>
                      </small>
                    </div>
                  </div>
                  <div className="ds-calculator-chart">
                    <div className="ds-bar-chart">
                      <div className="ds-bar-chart-top">
                        <p className="ds-bar-chart-cap" data-o="cap">
                          <b>Year 30</b>
                          {' '}
                          · ₹, K = thousand, L = lakh, Cr = crore
                        </p>
                      </div>
                      <div className="ds-bar-chart-keys">
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--rev" data-series="a" aria-pressed="true">
                          <span data-o="kn-a">Invested</span>
                          <div>
                            <b data-o="k-a">₹18L</b>
                          </div>
                        </button>
                        <button type="button" className="ds-bar-chart-key ds-bar-chart-key--pro" data-series="b" aria-pressed="true">
                          <span data-o="kn-b">Returns</span>
                          <div>
                            <b data-o="k-b">₹85.96L</b>
                          </div>
                        </button>
                        <p className="ds-bar-chart-margin">
                          <span>Balance</span>
                          <span>
                            <b data-o="k-t">₹1.04Cr</b>
                          </span>
                        </p>
                      </div>
                      <div className="ds-bar-chart-plot" role="group" aria-label="Invested and estimated returns by year, by year">
                        <div className="ds-bar-chart-grid" aria-hidden="true" data-o="grid">
                          <span style={{"--i": "0"}}>0</span>
                          <span style={{"--i": "1"}}>25L</span>
                          <span style={{"--i": "2"}}>50L</span>
                          <span style={{"--i": "3"}}>75L</span>
                          <span style={{"--i": "4"}}>1Cr</span>
                        </div>
                        <div className="ds-bar-chart-cols" data-o="bars">
                          <button type="button" aria-pressed="false" aria-label="Year 4: Invested amount ₹2,40,000, Est. returns ₹53,324" style={{"--r": "0.0240", "--p": "0.0053"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 4</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 8: Invested amount ₹4,80,000, Est. returns ₹2,42,779" style={{"--r": "0.0480", "--p": "0.0243"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 8</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 12: Invested amount ₹7,20,000, Est. returns ₹6,31,544" style={{"--r": "0.0720", "--p": "0.0632"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 12</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 16: Invested amount ₹9,60,000, Est. returns ₹13,12,119" style={{"--r": "0.0960", "--p": "0.1312"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 16</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 20: Invested amount ₹12,00,000, Est. returns ₹24,19,934" style={{"--r": "0.1200", "--p": "0.2420"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 20</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 24: Invested amount ₹14,40,000, Est. returns ₹41,53,268" style={{"--r": "0.1440", "--p": "0.4153"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 24</span>
                          </button>
                          <button type="button" aria-pressed="false" aria-label="Year 28: Invested amount ₹16,80,000, Est. returns ₹68,02,428" style={{"--r": "0.1680", "--p": "0.6802"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 28</span>
                          </button>
                          <button type="button" aria-pressed="true" aria-label="Year 30: Invested amount ₹18,00,000, Est. returns ₹85,96,464" style={{"--r": "0.1800", "--p": "0.8596"}}>
                            <i></i>
                            <i className="ds-bar-chart-pro"></i>
                            <span>Yr 30</span>
                          </button>
                        </div>
                      </div>
                    </div>
                    <details className="ds-accordion">
                      <summary>Year-by-year table</summary>
                      <div className="ds-accordion-body">
                        <div className="ds-card ds-card--flush">
                          <div className="ds-table ds-table--even" role="region" aria-label="NPS Calculator: year by year" tabIndex={0}>
                            <table>
                              <caption className="ds-sr-only">NPS Calculator: year by year</caption>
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
                                    <span className="ds-web-only">₹60,000</span>
                                    <span className="ds-phone-only">₹60K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹3,203</span>
                                    <span className="ds-phone-only">₹3.2K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹63,203</span>
                                    <span className="ds-phone-only">₹63.2K</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">2</th>
                                  <td>
                                    <span className="ds-web-only">₹1,20,000</span>
                                    <span className="ds-phone-only">₹1.2L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹12,726</span>
                                    <span className="ds-phone-only">₹12.73K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,32,726</span>
                                    <span className="ds-phone-only">₹1.33L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">3</th>
                                  <td>
                                    <span className="ds-web-only">₹1,80,000</span>
                                    <span className="ds-phone-only">₹1.8L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹29,201</span>
                                    <span className="ds-phone-only">₹29.2K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,09,201</span>
                                    <span className="ds-phone-only">₹2.09L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">4</th>
                                  <td>
                                    <span className="ds-web-only">₹2,40,000</span>
                                    <span className="ds-phone-only">₹2.4L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹53,324</span>
                                    <span className="ds-phone-only">₹53.32K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,93,324</span>
                                    <span className="ds-phone-only">₹2.93L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">5</th>
                                  <td>
                                    <span className="ds-web-only">₹3,00,000</span>
                                    <span className="ds-phone-only">₹3L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹85,859</span>
                                    <span className="ds-phone-only">₹85.86K</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹3,85,859</span>
                                    <span className="ds-phone-only">₹3.86L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">6</th>
                                  <td>
                                    <span className="ds-web-only">₹3,60,000</span>
                                    <span className="ds-phone-only">₹3.6L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,27,647</span>
                                    <span className="ds-phone-only">₹1.28L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹4,87,647</span>
                                    <span className="ds-phone-only">₹4.88L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">7</th>
                                  <td>
                                    <span className="ds-web-only">₹4,20,000</span>
                                    <span className="ds-phone-only">₹4.2L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,79,615</span>
                                    <span className="ds-phone-only">₹1.8L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹5,99,615</span>
                                    <span className="ds-phone-only">₹6L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">8</th>
                                  <td>
                                    <span className="ds-web-only">₹4,80,000</span>
                                    <span className="ds-phone-only">₹4.8L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹2,42,779</span>
                                    <span className="ds-phone-only">₹2.43L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹7,22,779</span>
                                    <span className="ds-phone-only">₹7.23L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">9</th>
                                  <td>
                                    <span className="ds-web-only">₹5,40,000</span>
                                    <span className="ds-phone-only">₹5.4L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹3,18,259</span>
                                    <span className="ds-phone-only">₹3.18L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹8,58,259</span>
                                    <span className="ds-phone-only">₹8.58L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">10</th>
                                  <td>
                                    <span className="ds-web-only">₹6,00,000</span>
                                    <span className="ds-phone-only">₹6L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹4,07,288</span>
                                    <span className="ds-phone-only">₹4.07L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹10,07,288</span>
                                    <span className="ds-phone-only">₹10.07L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">11</th>
                                  <td>
                                    <span className="ds-web-only">₹6,60,000</span>
                                    <span className="ds-phone-only">₹6.6L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹5,11,219</span>
                                    <span className="ds-phone-only">₹5.11L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹11,71,219</span>
                                    <span className="ds-phone-only">₹11.71L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">12</th>
                                  <td>
                                    <span className="ds-web-only">₹7,20,000</span>
                                    <span className="ds-phone-only">₹7.2L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹6,31,544</span>
                                    <span className="ds-phone-only">₹6.32L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹13,51,544</span>
                                    <span className="ds-phone-only">₹13.52L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">13</th>
                                  <td>
                                    <span className="ds-web-only">₹7,80,000</span>
                                    <span className="ds-phone-only">₹7.8L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹7,69,901</span>
                                    <span className="ds-phone-only">₹7.7L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹15,49,901</span>
                                    <span className="ds-phone-only">₹15.5L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">14</th>
                                  <td>
                                    <span className="ds-web-only">₹8,40,000</span>
                                    <span className="ds-phone-only">₹8.4L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹9,28,094</span>
                                    <span className="ds-phone-only">₹9.28L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹17,68,094</span>
                                    <span className="ds-phone-only">₹17.68L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">15</th>
                                  <td>
                                    <span className="ds-web-only">₹9,00,000</span>
                                    <span className="ds-phone-only">₹9L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹11,08,106</span>
                                    <span className="ds-phone-only">₹11.08L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹20,08,106</span>
                                    <span className="ds-phone-only">₹20.08L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">16</th>
                                  <td>
                                    <span className="ds-web-only">₹9,60,000</span>
                                    <span className="ds-phone-only">₹9.6L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹13,12,119</span>
                                    <span className="ds-phone-only">₹13.12L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹22,72,119</span>
                                    <span className="ds-phone-only">₹22.72L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">17</th>
                                  <td>
                                    <span className="ds-web-only">₹10,20,000</span>
                                    <span className="ds-phone-only">₹10.2L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹15,42,534</span>
                                    <span className="ds-phone-only">₹15.43L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹25,62,534</span>
                                    <span className="ds-phone-only">₹25.63L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">18</th>
                                  <td>
                                    <span className="ds-web-only">₹10,80,000</span>
                                    <span className="ds-phone-only">₹10.8L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹18,01,990</span>
                                    <span className="ds-phone-only">₹18.02L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹28,81,990</span>
                                    <span className="ds-phone-only">₹28.82L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">19</th>
                                  <td>
                                    <span className="ds-web-only">₹11,40,000</span>
                                    <span className="ds-phone-only">₹11.4L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹20,93,392</span>
                                    <span className="ds-phone-only">₹20.93L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹32,33,392</span>
                                    <span className="ds-phone-only">₹32.33L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">20</th>
                                  <td>
                                    <span className="ds-web-only">₹12,00,000</span>
                                    <span className="ds-phone-only">₹12L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹24,19,934</span>
                                    <span className="ds-phone-only">₹24.2L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹36,19,934</span>
                                    <span className="ds-phone-only">₹36.2L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">21</th>
                                  <td>
                                    <span className="ds-web-only">₹12,60,000</span>
                                    <span className="ds-phone-only">₹12.6L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹27,85,130</span>
                                    <span className="ds-phone-only">₹27.85L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹40,45,130</span>
                                    <span className="ds-phone-only">₹40.45L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">22</th>
                                  <td>
                                    <span className="ds-web-only">₹13,20,000</span>
                                    <span className="ds-phone-only">₹13.2L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹31,92,845</span>
                                    <span className="ds-phone-only">₹31.93L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹45,12,845</span>
                                    <span className="ds-phone-only">₹45.13L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">23</th>
                                  <td>
                                    <span className="ds-web-only">₹13,80,000</span>
                                    <span className="ds-phone-only">₹13.8L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹36,47,333</span>
                                    <span className="ds-phone-only">₹36.47L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹50,27,333</span>
                                    <span className="ds-phone-only">₹50.27L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">24</th>
                                  <td>
                                    <span className="ds-web-only">₹14,40,000</span>
                                    <span className="ds-phone-only">₹14.4L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹41,53,268</span>
                                    <span className="ds-phone-only">₹41.53L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹55,93,268</span>
                                    <span className="ds-phone-only">₹55.93L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">25</th>
                                  <td>
                                    <span className="ds-web-only">₹15,00,000</span>
                                    <span className="ds-phone-only">₹15L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹47,15,798</span>
                                    <span className="ds-phone-only">₹47.16L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹62,15,798</span>
                                    <span className="ds-phone-only">₹62.16L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">26</th>
                                  <td>
                                    <span className="ds-web-only">₹15,60,000</span>
                                    <span className="ds-phone-only">₹15.6L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹53,40,581</span>
                                    <span className="ds-phone-only">₹53.41L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹69,00,581</span>
                                    <span className="ds-phone-only">₹69.01L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">27</th>
                                  <td>
                                    <span className="ds-web-only">₹16,20,000</span>
                                    <span className="ds-phone-only">₹16.2L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹60,33,841</span>
                                    <span className="ds-phone-only">₹60.34L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹76,53,841</span>
                                    <span className="ds-phone-only">₹76.54L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">28</th>
                                  <td>
                                    <span className="ds-web-only">₹16,80,000</span>
                                    <span className="ds-phone-only">₹16.8L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹68,02,428</span>
                                    <span className="ds-phone-only">₹68.02L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹84,82,428</span>
                                    <span className="ds-phone-only">₹84.82L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">29</th>
                                  <td>
                                    <span className="ds-web-only">₹17,40,000</span>
                                    <span className="ds-phone-only">₹17.4L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹76,53,874</span>
                                    <span className="ds-phone-only">₹76.54L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹93,93,874</span>
                                    <span className="ds-phone-only">₹93.94L</span>
                                  </td>
                                </tr>
                                <tr>
                                  <th scope="row">30</th>
                                  <td>
                                    <span className="ds-web-only">₹18,00,000</span>
                                    <span className="ds-phone-only">₹18L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹85,96,464</span>
                                    <span className="ds-phone-only">₹85.96L</span>
                                  </td>
                                  <td>
                                    <span className="ds-web-only">₹1,03,96,464</span>
                                    <span className="ds-phone-only">₹1.04Cr</span>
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
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"nps\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":500,\"max\":100000,\"val\":5000},{\"k\":\"age\",\"f\":\"age\",\"min\":18,\"max\":59,\"val\":30},{\"k\":\"rate\",\"f\":\"pct\",\"min\":4,\"max\":15,\"val\":10},{\"k\":\"ann\",\"f\":\"pct\",\"min\":40,\"max\":100,\"val\":40},{\"k\":\"arate\",\"f\":\"pct\",\"min\":4,\"max\":10,\"val\":6}],\"head\":\"NPS corpus at age 60\",\"hf\":\"inr\",\"sentence\":\"Investing {amt} a month from age {age} to 60 at {rate} a year builds about {head}. Putting {ann} of it into an annuity at {arate} pays about {sum} a month, and you take {lump} as a lump sum.\",\"names\":[\"Invested amount\",\"Est. returns\"],\"bars\":\"Invested and estimated returns by year\",\"k3\":[\"Balance\",3],\"dn\":\"est. returns\",\"cols\":[\"Year\",\"Invested\",\"Est. returns\",\"Value\"],\"kn\":[\"Invested\",\"Returns\"]}" }} />
              </div>
              <p className="ds-asof">
                Estimates only, not guaranteed. NPS returns are market-linked and the annuity rate depends on the insurer and the plan you choose, so both are your assumptions. Fund charges, annuity charges, tax and changes in the rules on how much must go into an annuity are not included. Check the current rules. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                This NPS calculator estimates the corpus a National Pension System account could build by age 60, how it splits into a lump sum and an annuity, and the monthly pension the annuity could pay.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is an NPS Calculator?</h2>
              <p className="ds-prose">
                The National Pension System (NPS) is a voluntary pension scheme regulated by the Pension Fund Regulatory and Development Authority (PFRDA). You contribute during your working years, the money is invested by a pension fund, and at retirement it is split: a part buys an annuity that pays a pension, and the rest can be taken as a lump sum.
              </p>
              <p className="ds-prose">
                An NPS calculator follows that path in three numbers: the corpus at 60, the lump sum, and the monthly pension. At the starting inputs,
                {' '}
                <b>₹5,000</b>
                {' '}
                a month from age 30 at 10% a year builds about
                {' '}
                <b>₹1,03,96,464</b>
                . Putting 40% into an annuity at 6% pays about
                {' '}
                <b>₹20,793</b>
                {' '}
                a month and leaves
                {' '}
                <b>₹62,37,878</b>
                {' '}
                as a lump sum.
              </p>
              <p className="ds-asof">
                None of this is guaranteed. NPS is market-linked and the pension depends on the annuity you buy on the day you retire.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the NPS Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter your monthly contribution</b>
                    <p>The amount you will put into NPS every month until 60.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter your age today</b>
                    <p>The calculator runs contributions from your age to 60.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the return you expect</b>
                    <p>
                      Your assumption for the yearly return on the investments. It depends on the mix you choose and is not fixed.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the share that buys an annuity</b>
                    <p>
                      The calculator starts at 40%, the minimum it takes. A higher share gives a larger pension and a smaller lump sum.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the annuity rate</b>
                    <p>
                      The yearly rate the annuity pays on its purchase price. Check current quotes from annuity providers.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>How the NPS Corpus and Pension Are Calculated</h2>
              <p className="ds-prose">There are two steps: the SIP-style growth to age 60, then the split.</p>
              <h3>Step 1: the corpus at 60</h3>
              <p className="ds-prose">
                Each contribution is made at the start of the month and grows to age 60 at a monthly rate that compounds to your yearly return:
              </p>
              <p className="ds-card ds-calculator-formula">
                Corpus = P × [ (1 + i)
                <sup>n</sup>
                {' '}
                − 1 ] ÷ i × (1 + i)
              </p>
              <p className="ds-prose">
                <b>P</b>
                {' '}
                is the monthly contribution,
                {' '}
                <b>n</b>
                {' '}
                is the number of months to 60 and
                {' '}
                <b>i</b>
                {' '}
                is (1 + yearly return)
                <sup>1/12</sup>
                {' '}
                − 1. For ₹5,000 a month over 30 years at 10%, i =
                {' '}
                <b>0.7974%</b>
                {' '}
                and n = 360, so the corpus is
                {' '}
                <b>₹1,03,96,464</b>
                , of which ₹18,00,000 is what you put in.
              </p>
              <h3>Step 2: the lump sum and the pension</h3>
              <p className="ds-card ds-calculator-formula">
                {"Annuity = Corpus × share   |   Lump sum = Corpus − Annuity   |   Monthly pension = Annuity × annuity rate ÷ 12"}
              </p>
              <p className="ds-prose">
                With a 40% share, the annuity is
                {' '}
                <b>₹41,58,585</b>
                {' '}
                and the lump sum is
                {' '}
                <b>₹62,37,878</b>
                . An annuity rate of 6% a year on ₹41,58,585 pays
                {' '}
                <b>₹20,793</b>
                {' '}
                a month.
              </p>
              <p className="ds-asof">
                The pension is a simple estimate: the annuity amount times the rate, divided by 12. A real annuity depends on the plan: some pay more, some return the purchase price to your family, and the rate can differ with your age.
              </p>
            </section>
            <section className="ds-section" id="corpus-table">
              <h2>NPS Corpus and Monthly Pension for Different Contributions</h2>
              <p className="ds-prose">The corpus at 60 for each monthly contribution and starting age, at 10% a year:</p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="NPS corpus at 60 by monthly contribution and starting age" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">NPS corpus at 60 by monthly contribution and starting age</caption>
                    <thead>
                      <tr>
                        <th scope="col">Monthly contribution</th>
                        <th scope="col">Start at 25</th>
                        <th scope="col">Start at 30</th>
                        <th scope="col">Start at 35</th>
                        <th scope="col">Start at 40</th>
                        <th scope="col">Start at 45</th>
                        <th scope="col">Start at 50</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹2,000</th>
                        <td>₹68,51,787</td>
                        <td>₹41,58,585</td>
                        <td>₹24,86,319</td>
                        <td>₹14,47,973</td>
                        <td>₹8,03,242</td>
                        <td>₹4,02,915</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,000</th>
                        <td>₹1,71,29,467</td>
                        <td>₹1,03,96,464</td>
                        <td>₹62,15,798</td>
                        <td>₹36,19,934</td>
                        <td>₹20,08,106</td>
                        <td>₹10,07,288</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,000</th>
                        <td>₹3,42,58,935</td>
                        <td>₹2,07,92,927</td>
                        <td>₹1,24,31,596</td>
                        <td>₹72,39,867</td>
                        <td>₹40,16,212</td>
                        <td>₹20,14,576</td>
                      </tr>
                      <tr>
                        <th scope="row">₹25,000</th>
                        <td>₹8,56,47,336</td>
                        <td>₹5,19,82,318</td>
                        <td>₹3,10,78,990</td>
                        <td>₹1,80,99,668</td>
                        <td>₹1,00,40,530</td>
                        <td>₹50,36,440</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50,000</th>
                        <td>₹17,12,94,673</td>
                        <td>₹10,39,64,636</td>
                        <td>₹6,21,57,980</td>
                        <td>₹3,61,99,336</td>
                        <td>₹2,00,81,061</td>
                        <td>₹1,00,72,880</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <h3>The monthly pension from the annuity</h3>
              <p className="ds-prose">
                With 40% of the corpus in an annuity at 6% a year, the monthly pension from the same plans:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="NPS monthly pension by monthly contribution and starting age" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">NPS monthly pension by monthly contribution and starting age</caption>
                    <thead>
                      <tr>
                        <th scope="col">Monthly contribution</th>
                        <th scope="col">Start at 25</th>
                        <th scope="col">Start at 30</th>
                        <th scope="col">Start at 35</th>
                        <th scope="col">Start at 40</th>
                        <th scope="col">Start at 45</th>
                        <th scope="col">Start at 50</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹2,000</th>
                        <td>₹13,704</td>
                        <td>₹8,317</td>
                        <td>₹4,973</td>
                        <td>₹2,896</td>
                        <td>₹1,606</td>
                        <td>₹806</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,000</th>
                        <td>₹34,259</td>
                        <td>₹20,793</td>
                        <td>₹12,432</td>
                        <td>₹7,240</td>
                        <td>₹4,016</td>
                        <td>₹2,015</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,000</th>
                        <td>₹68,518</td>
                        <td>₹41,586</td>
                        <td>₹24,863</td>
                        <td>₹14,480</td>
                        <td>₹8,032</td>
                        <td>₹4,029</td>
                      </tr>
                      <tr>
                        <th scope="row">₹25,000</th>
                        <td>₹1,71,295</td>
                        <td>₹1,03,965</td>
                        <td>₹62,158</td>
                        <td>₹36,199</td>
                        <td>₹20,081</td>
                        <td>₹10,073</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50,000</th>
                        <td>₹3,42,589</td>
                        <td>₹2,07,929</td>
                        <td>₹1,24,316</td>
                        <td>₹72,399</td>
                        <td>₹40,162</td>
                        <td>₹20,146</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Starting five years earlier adds far more than five years of contributions, because the early money has the longest to grow. These are estimates from the assumptions shown.
              </p>
            </section>
            <section className="ds-section" id="annuity">
              <h2>Annuity, Lump Sum and Pension: What the Split Does</h2>
              <p className="ds-prose">
                At 60 you do not receive the whole corpus as cash. A minimum share must go into an annuity, which converts it into a regular pension. The rest can be taken as a lump sum. The calculator starts at the long-standing minimum of 40% and lets you raise it. For ₹10,000 a month from age 30 at 10%:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The effect of the annuity share" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The effect of the annuity share</caption>
                    <thead>
                      <tr>
                        <th scope="col">Share in annuity</th>
                        <th scope="col">Lump sum</th>
                        <th scope="col">Annuity purchase</th>
                        <th scope="col">Monthly pension</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">40%</th>
                        <td>₹1,24,75,756</td>
                        <td>₹83,17,171</td>
                        <td>₹41,586</td>
                      </tr>
                      <tr>
                        <th scope="row">50%</th>
                        <td>₹1,03,96,464</td>
                        <td>₹1,03,96,464</td>
                        <td>₹51,982</td>
                      </tr>
                      <tr>
                        <th scope="row">60%</th>
                        <td>₹83,17,171</td>
                        <td>₹1,24,75,756</td>
                        <td>₹62,379</td>
                      </tr>
                      <tr>
                        <th scope="row">80%</th>
                        <td>₹41,58,585</td>
                        <td>₹1,66,34,342</td>
                        <td>₹83,172</td>
                      </tr>
                      <tr>
                        <th scope="row">100%</th>
                        <td>₹0</td>
                        <td>₹2,07,92,927</td>
                        <td>₹1,03,965</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                A bigger share means a bigger pension and a smaller lump sum. The annuity rate matters as much, because it is what turns the corpus into a pension. With a 40% share, for the same plan:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The effect of the annuity rate" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The effect of the annuity rate</caption>
                    <thead>
                      <tr>
                        <th scope="col">Annuity rate</th>
                        <th scope="col">Monthly pension</th>
                        <th scope="col">Lump sum</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">4% a year</th>
                        <td>₹27,724</td>
                        <td>₹1,24,75,756</td>
                      </tr>
                      <tr>
                        <th scope="row">5% a year</th>
                        <td>₹34,655</td>
                        <td>₹1,24,75,756</td>
                      </tr>
                      <tr>
                        <th scope="row">6% a year</th>
                        <td>₹41,586</td>
                        <td>₹1,24,75,756</td>
                      </tr>
                      <tr>
                        <th scope="row">7% a year</th>
                        <td>₹48,517</td>
                        <td>₹1,24,75,756</td>
                      </tr>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>₹55,448</td>
                        <td>₹1,24,75,756</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Rules about how much must go into an annuity differ between kinds of subscriber and have been revised. The calculator takes a share between 40% and 100%. Check the current rules for your case.
              </p>
            </section>
            <section className="ds-section" id="returns">
              <h2>How the Return You Assume Changes the Corpus</h2>
              <p className="ds-prose">
                NPS invests in a mix of equity, corporate bonds and government securities, and the return depends on the mix and on markets. A cautious rate and a hopeful one give very different corpus values for the same contribution. For ₹10,000 a month from age 30:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The effect of the yearly return" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The effect of the yearly return</caption>
                    <thead>
                      <tr>
                        <th scope="col">Return</th>
                        <th scope="col">You invest</th>
                        <th scope="col">Corpus at 60</th>
                        <th scope="col">Lump sum (60%)</th>
                        <th scope="col">Monthly pension (40% at 6%)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">6% a year</th>
                        <td>₹36,00,000</td>
                        <td>₹97,92,565</td>
                        <td>₹58,75,539</td>
                        <td>₹19,585</td>
                      </tr>
                      <tr>
                        <th scope="row">8% a year</th>
                        <td>₹36,00,000</td>
                        <td>₹1,41,76,132</td>
                        <td>₹85,05,679</td>
                        <td>₹28,352</td>
                      </tr>
                      <tr>
                        <th scope="row">10% a year</th>
                        <td>₹36,00,000</td>
                        <td>₹2,07,92,927</td>
                        <td>₹1,24,75,756</td>
                        <td>₹41,586</td>
                      </tr>
                      <tr>
                        <th scope="row">12% a year</th>
                        <td>₹36,00,000</td>
                        <td>₹3,08,09,732</td>
                        <td>₹1,84,85,839</td>
                        <td>₹61,619</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                In today’s money the starting-inputs pension is smaller than it looks: a pension of ₹20,793 a month in 30 years buys about
                {' '}
                <b>₹3,620</b>
                {' '}
                of today’s goods, at 6% inflation. A level annuity does not rise with prices. Check how much you need in the
                {' '}
                <a className="ds-link" href="/calculators/retirement-calculator">Retirement Calculator</a>
                .
              </p>
              <p className="ds-asof">
                The return you assume is not a promise. Test a lower rate before you rely on the pension.
              </p>
            </section>
            <section className="ds-section" id="tiers">
              <h2>NPS in Brief: Tiers, Choices and Tax</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--lock"></i>
                  </span>
                  <div>
                    <h3>Tier I</h3>
                    <p>
                      The pension account. Money stays until retirement, with limited part withdrawals for specified needs. This is the account the calculator is about.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>Tier II</h3>
                    <p>
                      An optional account with no lock-in. It is a flexible savings account on the same platform and has no pension purpose.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--pie-chart"></i>
                  </span>
                  <div>
                    <h3>Your investment mix</h3>
                    <p>
                      You choose how much goes to equity, corporate bonds and government securities within the rules, or leave it to an automatic mix that moves toward safer assets as you age.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--newspaper"></i>
                  </span>
                  <div>
                    <h3>Tax</h3>
                    <p>
                      NPS contributions can carry a tax benefit, and the treatment of the lump sum and the pension is set by the tax rules. They change, so check the current rules.
                    </p>
                  </div>
                </li>
              </ul>
              <p className="ds-prose">
                See how NPS fits next to your provident fund and PPF in the
                {' '}
                <a className="ds-link" href="/calculators/epf-calculator">EPF Calculator</a>
                {' '}
                and
                {' '}
                <a className="ds-link" href="/calculators/ppf-calculator">PPF Calculator</a>
                .
              </p>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the NPS Calculator Leaves Out</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <div>
                    <h3>Changing returns</h3>
                    <p>
                      The estimate uses one return for every year. Real returns vary, and a bad stretch near 60 matters most.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Charges</h3>
                    <p>
                      Fund management and account charges, and the annuity provider’s charges, are not included.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Your actual annuity</h3>
                    <p>
                      The pension depends on the annuity plan you choose and the rate on the day you buy it. The calculator uses one rate.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Tax</h3>
                    <p>
                      Tax on the lump sum, the pension and the contributions is not included. Check the current rules.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Early exit or a late start</h3>
                    <p>
                      The calculator runs to age 60. Leaving earlier has different rules on how much must be put into an annuity.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="faq">
              <h2>NPS Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>How does the NPS calculator work?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It grows your monthly contribution to age 60 at the yearly return you enter, paying each contribution at the start of the month and compounding at a monthly rate. It then puts your chosen share of the corpus into an annuity at your annuity rate and shows the rest as a lump sum.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is the NPS pension calculated?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Monthly pension = corpus × share used for the annuity × annuity rate ÷ 12. At the starting inputs that is ₹1,03,96,464 × 40% × 6% ÷ 12 = ₹20,793 a month. A real annuity depends on the plan, the provider and the rate when you buy it.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much pension will I get from NPS if I invest ₹5,000 a month?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Starting at 30, ₹5,000 a month at 10% a year builds about ₹1.04 crore by 60, and a 40% annuity at 6% pays about ₹20,793 a month. ₹10,000 a month would pay about ₹41,586. These are estimates, not promises.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Do I have to buy an annuity with NPS?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      In general, yes: a part of the corpus must buy an annuity when you exit. The calculator uses 40% as its minimum, the long-standing share. The rules for how much must go into an annuity differ by type of subscriber and have been revised, so check the current rules.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What return should I assume for NPS?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      There is no fixed figure, because NPS is market-linked and depends on your mix of equity, bonds and government securities. The calculator starts at 10%. Many people test a lower rate as well. Past returns do not guarantee future returns.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is the NPS pension guaranteed?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. The corpus depends on market returns, and the pension depends on the annuity you buy at retirement. The calculator shows the result of the rates you enter. Treat it as a planning aid.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is the NPS lump sum taxable?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Tax on the lump sum and the pension depends on the rules in force when you exit, and those are revised from time to time. The calculator does not include tax. Check the current rules or ask a tax adviser.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between NPS Tier I and Tier II?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Tier I is the pension account, with a lock-in to retirement and limited part withdrawals for specified needs. Tier II is optional and has no lock-in, so you can withdraw when you want. This calculator is for the Tier I pension path.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is NPS better than a mutual fund SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      They do different jobs. NPS is a pension product with a lock-in, a mandatory annuity share and lower charges. A mutual fund SIP is more flexible, with no annuity requirement. Compare the growth with the
                      {' '}
                      <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                      , and decide on flexibility as well as returns.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much does starting NPS late cost me?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A lot. At ₹10,000 a month and 10% a year, starting at 30 builds about ₹2.08 crore by 60, starting at 40 builds ₹72.4 lakh and starting at 50 builds ₹20.1 lakh. Time does most of the work.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does the NPS pension rise with inflation?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Most plain annuities pay a fixed monthly amount that does not rise. The pension you start with buys less each year. At 6% inflation the starting-inputs pension of ₹20,793 buys about ₹3,620 of today’s goods when it begins.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I withdraw from NPS before 60?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      In general, Tier I allows limited part withdrawals for specified needs after some years, and an early exit has stricter rules on how much must go into an annuity. The rules change, so check the current ones. This calculator assumes contributions run to 60.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What annuity rate should I use?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Use a cautious rate and check current quotes from annuity providers, because the rate depends on the provider, the plan and your age. The calculator starts at 6% and takes 4% to 10%. A higher rate raises the pension but is only worth using if a provider offers it.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How can I increase my NPS pension?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Three ways: contribute more, start earlier, or put a larger share into the annuity. For ₹10,000 a month from age 30, a 60% share pays about ₹62,379 a month, against ₹41,586 with 40%, but leaves a smaller lump sum.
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
                    <a href="/calculators/sukanya-samriddhi-yojana-calculator">Sukanya Samriddhi Yojana Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/nsc-calculator">NSC Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/scss-calculator">SCSS Calculator</a>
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
                  <a href="/calculators/sukanya-samriddhi-yojana-calculator">Sukanya Samriddhi Yojana Calculator</a>
                </li>
                <li>
                  <a href="/calculators/nsc-calculator">NSC Calculator</a>
                </li>
                <li>
                  <a href="/calculators/scss-calculator">SCSS Calculator</a>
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
                <span aria-current="page">NPS Calculator</span>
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
