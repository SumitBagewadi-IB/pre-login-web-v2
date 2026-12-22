import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/tds-calculator/index.html  (preview address /calculators/tds-calculator/)
export const metadata: Metadata = {
  title: "TDS Calculator: Tax Deducted at Source | Indiabulls",
  description: "Free TDS calculator: enter a payment and the TDS rate to see the tax to deduct and the amount the person paid receives, with the effect of having no PAN.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/tds-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/tds-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/tds-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "TDS Calculator: Tax Deducted at Source | Indiabulls Securities",
    description: "Free TDS calculator: enter a payment and the TDS rate to see the tax to deduct and the amount the person paid receives, with the effect of having no PAN.",
    url: "https://www.indiabullssecurities.com/calculators/tds-calculator",
  },
  twitter: {
    card: "summary",
    title: "TDS Calculator: Tax Deducted at Source | Indiabulls Securities",
    description: "Free TDS calculator: enter a payment and the TDS rate to see the tax to deduct and the amount the person paid receives, with the effect of having no PAN.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/tds-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/tds-calculator\",\n   \"name\": \"TDS Calculator: Tax Deducted at Source | Indiabulls\",\n   \"description\": \"Free TDS calculator: enter a payment and the TDS rate to see the tax to deduct and the amount the person paid receives, with the effect of having no PAN.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/tds-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/tds-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/tds-calculator#app\",\n   \"name\": \"TDS Calculator\",\n   \"description\": \"Use this TDS calculator to work out the tax deducted at source on a payment and the amount that reaches the person paid. Enter the payment and the rate that applies, and say whether the PAN was given.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/tds-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/tds-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"TDS Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/tds-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is TDS?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Tax deducted at source is income tax that the person paying you holds back from a payment and deposits with the Government in your name. You see it as a credit in your Form 26AS and claim it against your tax when you file your return.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate TDS on a payment?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Multiply the payment by the TDS rate and divide by 100. On ₹1,00,000 at 10%, the TDS is ₹10,000 and you receive ₹90,000. Enter the payment, the rate and whether a PAN was given in the calculator to see both, with paise.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the TDS rate on my payment?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It depends on the type of payment, such as salary, interest, professional fees, rent or commission, and the rules were recently renumbered and changed. This calculator does not list rates, so enter the one from the current rules or from the payer’s TDS certificate.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much TDS is deducted on ₹50,000 at 5%?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"TDS at 5% on ₹50,000 is ₹2,500, and the person paid receives ₹47,500. Whether TDS applies to a payment of that size depends on the type of payment and on limits that change, so check the current rules.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What happens to TDS if I have no PAN?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A higher rate applies. The calculator uses at least 20%, so on ₹1,00,000 at 10% the TDS is ₹20,000 instead of ₹10,000. The tax is still credited to you, but less reaches you at the time. Give your PAN to the payer to avoid the higher rate.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Who is responsible for deducting TDS?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The person or company making the payment, if the rules require it. They must deposit the tax with the Government, file a TDS return and give you a certificate. If they fail to deduct or deposit, they can face interest and penalties, so you may want to remind a payer who has missed it.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How can I claim a refund of excess TDS?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"File your income tax return with all your income and the TDS credit as in your Form 26AS. If the TDS is more than your tax, the extra is refunded to your validated bank account. If the rate is too high in advance, a lower deduction can sometimes be requested. Check the current rules.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What are Form 16, Form 16A and Form 26AS?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Form 16 is a certificate of TDS on salary, and Form 16A is one for other payments. Form 26AS is your annual tax statement, listing the TDS reported against your PAN. The AIS is a wider statement. Names and numbers can change with the rules, so check the current ones.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can TDS be more than the tax I owe?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. TDS is worked out on the payment at a set rate, not on your total income. At a ₹6 lakh income with 10% held back, the TDS is ₹60,000 against a tax of ₹0 under the new regime, so the whole amount is refundable.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I work out the amount to bill so that I receive a set sum after TDS?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Divide the amount you want by one minus the rate. To receive ₹90,000 after 10% TDS, the payment must be ₹1,00,000. The table above shows more amounts and rates. Confirm what base the payer uses for the TDS before you quote.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is TDS deducted before or after GST on an invoice?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It depends on the rules and how the invoice is drawn, including whether the GST is shown separately. This calculator takes the payment amount you enter and does not add or remove GST. Check the current rules or ask your accountant, and see the GST Calculator for the GST itself.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does the TDS calculator work for salary?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Not exactly. On salary the employer deducts TDS every month on the estimate of your tax for the year, which depends on your regime and deductions, rather than at a single rate. The In-Hand Salary Calculator and the Income Tax Calculator are the better tools.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What if the payer deducted TDS but I cannot find it in my Form 26AS?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The payer may not have deposited it or reported it against your PAN. Ask for the TDS certificate and have the payer file a correction. Do not claim a credit you cannot see in your tax statement, and check with a tax professional if the amount is large.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">TDS Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="TDS Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  TDS Calculator
                  {' '}
                  <span>Tax Deducted at Source</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/tds-calculator" aria-current="page">TDS</a>
              <a href="/calculators/income-tax-calculator">Income Tax</a>
              <a href="/calculators/gst-calculator">GST</a>
              <a href="/calculators/in-hand-salary-calculator">In-Hand Salary</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>TDS Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is a TDS calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#tds-table">TDS table</a>
                  <a href="#no-pan">No PAN</a>
                  <a href="#who-deducts">How TDS works</a>
                  <a href="#refund">Refund of excess TDS</a>
                  <a href="#compare">TDS and other taxes</a>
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
              <h2 className="ds-sr-only">TDS Calculator</h2>
              <div className="ds-card ds-calculator is-cost" data-ds-calculator="tds">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">TDS to deduct</span>
                        <b data-o="head">₹10,000.00</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      TDS at 10% on a payment of ₹1,00,000 is ₹10,000.00, so the person paid receives ₹90,000.00.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-calculator-split" data-split="">
                        <div className="ds-bar ds-bar--split" role="img" aria-label="You receive ₹90,000.00, TDS ₹10,000.00">
                          <i style={{"--v": "90.00%"}}></i>
                          <i style={{"--v": "10.00%"}}></i>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="sn-0">You receive</span>
                            <b className="ds-legend-value" data-o="sv-0">₹90,000.00</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="sn-1">TDS</span>
                            <b className="ds-legend-value" data-o="sv-1">₹10,000.00</b>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-0">Payment</span>
                          <b data-o="t-0">₹1,00,000.00</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-1">TDS rate applied</span>
                          <b data-o="t-1">10%</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-2">TDS to deduct</span>
                          <b data-o="t-2">₹10,000.00</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-3">Amount received after TDS</span>
                          <b data-o="t-3">₹90,000.00</b>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Payment</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹1 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="1000" max="100000000" defaultValue="100000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Payment, slider" min="0" max="1000" step="1" defaultValue="400" data-log="" aria-valuetext="100000" style={{"--p": "40.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1,000</span>
                        <span>₹10,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rate">TDS rate</label>
                      <div className="ds-field-control">
                        <input id="c-rate" type="number" inputMode="decimal" step="any" min="0.1" max="30" defaultValue="10" data-in="rate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="TDS rate, slider" min="0.1" max="30" step="0.1" defaultValue="10" style={{"--p": "33.11%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>0.1%</span>
                        <span>30%</span>
                      </small>
                    </div>
                    <div className="ds-field">
                      <span className="ds-field-label">PAN of the person paid</span>
                      <div className="ds-chips ds-chips--fill" role="group" aria-label="PAN of the person paid" data-seg="pan">
                        <button type="button" aria-pressed="true" data-value="yes">PAN given</button>
                        <button type="button" aria-pressed="false" data-value="no">No PAN</button>
                      </div>
                    </div>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"tds\",\"inputs\":[{\"k\":\"amt\",\"f\":\"inr\",\"min\":1000,\"max\":100000000,\"val\":100000},{\"k\":\"rate\",\"f\":\"pct\",\"min\":0.1,\"max\":30,\"val\":10},{\"k\":\"pan\",\"t\":\"seg\",\"val\":\"yes\"}],\"head\":\"{hl}\",\"hf\":\"inr2\",\"sentence\":\"TDS at {eff} on a payment of {amt} is {head}, so the person paid receives {net}.{pan}\"}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. You enter the rate: the right rate and the payment level above which TDS applies depend on the type of payment and change with the rules. Check the current rules, the payer’s TDS certificate or a tax professional. Surcharge, cess, GST and interest for delay are not included. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this TDS calculator to work out the tax deducted at source on a payment and the amount that reaches the person paid. Enter the payment and the rate that applies, and say whether the PAN was given.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is a TDS Calculator?</h2>
              <p className="ds-prose">
                Tax deducted at source (TDS) is income tax that the person making a payment holds back before paying you, and deposits with the Government in your name. Salary, bank interest, professional fees, rent and commission are some of the payments it can apply to. A TDS calculator works out the amount held back, and the amount you actually receive, from the payment and the rate.
              </p>
              <p className="ds-prose">
                On a payment of ₹1,00,000 with TDS at 10%, the tax deducted is
                {' '}
                <b>₹10,000</b>
                {' '}
                and the person paid receives
                {' '}
                <b>₹90,000</b>
                . If that person has given no PAN, the calculator applies a rate of at least 20% instead, and the same payment would leave
                {' '}
                <b>₹80,000</b>
                .
              </p>
              <p className="ds-asof">
                The calculator multiplies a rate you enter. It does not know which rate belongs to your payment. That depends on what the payment is for, and the rules change, so check the current rules or the TDS certificate you receive.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the TDS Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter the payment</b>
                    <p>The amount before any tax is held back, from ₹1,000 to ₹10 crore.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the TDS rate</b>
                    <p>
                      The percentage that applies to your type of payment, from 0.1% to 30%. Take it from the current rules or the payer’s certificate.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Say whether a PAN was given</b>
                    <p>
                      Choose “PAN given” or “No PAN”. With no PAN, the calculator applies a rate of at least 20%.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      See the TDS to deduct, the rate applied and the amount the person paid receives after TDS.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>TDS Formula: How to Calculate TDS</h2>
              <p className="ds-prose">
                TDS is a percentage of the payment, and what the person receives is what is left:
              </p>
              <p className="ds-card ds-calculator-formula">{"TDS = Payment × Rate ÷ 100     Amount received = Payment − TDS"}</p>
              <p className="ds-prose">
                If no PAN is given, the rate used is the entered rate or 20%, whichever is higher:
              </p>
              <p className="ds-card ds-calculator-formula">Rate used = higher of ( Rate entered, 20% ), if there is no PAN</p>
              <p className="ds-prose">
                Worked out: ₹1,00,000 × 10 ÷ 100 =
                {' '}
                <b>₹10,000</b>
                , so the amount received is ₹1,00,000 − ₹10,000 =
                {' '}
                <b>₹90,000</b>
                . With no PAN, the rate used is 20%, so the TDS is
                {' '}
                <b>₹20,000</b>
                {' '}
                and the amount received is
                {' '}
                <b>₹80,000</b>
                .
              </p>
              <h3>Working backwards: what to bill to receive a set amount</h3>
              <p className="ds-prose">
                If you want a set amount after TDS, divide it by one minus the rate. To receive ₹90,000 after TDS at 10%, the payment has to be ₹90,000 ÷ 0.9 =
                {' '}
                <b>₹1,00,000</b>
                . The payment needed for some round amounts, rounded up to the next rupee:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The payment needed to receive a set amount after TDS at 2, 5 and 10 percent" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The payment needed to receive a set amount after TDS at 2, 5 and 10 percent</caption>
                    <thead>
                      <tr>
                        <th scope="col">You want to receive</th>
                        <th scope="col">TDS at 2%</th>
                        <th scope="col">TDS at 5%</th>
                        <th scope="col">TDS at 10%</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹50,000</th>
                        <td>₹51,021</td>
                        <td>₹52,632</td>
                        <td>₹55,556</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>₹1,02,041</td>
                        <td>₹1,05,264</td>
                        <td>₹1,11,112</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>₹5,10,205</td>
                        <td>₹5,26,316</td>
                        <td>₹5,55,556</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Always check the base the payer uses. Whether TDS is worked out on the amount before or after other taxes shown on the invoice depends on the rules and on how the bill is drawn. Check the current rules.
              </p>
            </section>
            <section className="ds-section" id="tds-table">
              <h2>TDS and Amount Received on Common Payments</h2>
              <p className="ds-prose">
                The TDS held back from some round payments at the rates people enter most often, with a PAN given:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="TDS on common payments at different rates" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">TDS on common payments at different rates</caption>
                    <thead>
                      <tr>
                        <th scope="col">Payment</th>
                        <th scope="col">1%</th>
                        <th scope="col">2%</th>
                        <th scope="col">5%</th>
                        <th scope="col">10%</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹10,000</th>
                        <td>₹100</td>
                        <td>₹200</td>
                        <td>₹500</td>
                        <td>₹1,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹25,000</th>
                        <td>₹250</td>
                        <td>₹500</td>
                        <td>₹1,250</td>
                        <td>₹2,500</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50,000</th>
                        <td>₹500</td>
                        <td>₹1,000</td>
                        <td>₹2,500</td>
                        <td>₹5,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>₹1,000</td>
                        <td>₹2,000</td>
                        <td>₹5,000</td>
                        <td>₹10,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>₹5,000</td>
                        <td>₹10,000</td>
                        <td>₹25,000</td>
                        <td>₹50,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,00,000</th>
                        <td>₹10,000</td>
                        <td>₹20,000</td>
                        <td>₹50,000</td>
                        <td>₹1,00,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">And the amount the person receives after the TDS in the table above:</p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Amount received after TDS at different rates" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Amount received after TDS at different rates</caption>
                    <thead>
                      <tr>
                        <th scope="col">Payment</th>
                        <th scope="col">1%</th>
                        <th scope="col">2%</th>
                        <th scope="col">5%</th>
                        <th scope="col">10%</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹10,000</th>
                        <td>₹9,900</td>
                        <td>₹9,800</td>
                        <td>₹9,500</td>
                        <td>₹9,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹25,000</th>
                        <td>₹24,750</td>
                        <td>₹24,500</td>
                        <td>₹23,750</td>
                        <td>₹22,500</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50,000</th>
                        <td>₹49,500</td>
                        <td>₹49,000</td>
                        <td>₹47,500</td>
                        <td>₹45,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>₹99,000</td>
                        <td>₹98,000</td>
                        <td>₹95,000</td>
                        <td>₹90,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>₹4,95,000</td>
                        <td>₹4,90,000</td>
                        <td>₹4,75,000</td>
                        <td>₹4,50,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,00,000</th>
                        <td>₹9,90,000</td>
                        <td>₹9,80,000</td>
                        <td>₹9,50,000</td>
                        <td>₹9,00,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                These are rates to try, not a list of the rates that apply. TDS applies to a payment only when the rules say so, often above a limit, so a small payment may have no TDS at all. Check the current rules.
              </p>
            </section>
            <section className="ds-section" id="no-pan">
              <h2>What Happens to TDS When There Is No PAN</h2>
              <p className="ds-prose">
                The rules set a higher rate when the person paid has not given a PAN (the Permanent Account Number). The calculator applies a rate of at least 20% in that case: the entered rate if it is higher, otherwise 20%. For a payment of ₹1,00,000:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="TDS and the amount received on one lakh rupees, with a PAN and with no PAN, at different entered rates" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      TDS and the amount received on one lakh rupees, with a PAN and with no PAN, at different entered rates
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Rate entered</th>
                        <th scope="col">TDS, PAN given</th>
                        <th scope="col">TDS, no PAN</th>
                        <th scope="col">Received, no PAN</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">1%</th>
                        <td>₹1,000</td>
                        <td>₹20,000</td>
                        <td>₹80,000</td>
                      </tr>
                      <tr>
                        <th scope="row">2%</th>
                        <td>₹2,000</td>
                        <td>₹20,000</td>
                        <td>₹80,000</td>
                      </tr>
                      <tr>
                        <th scope="row">5%</th>
                        <td>₹5,000</td>
                        <td>₹20,000</td>
                        <td>₹80,000</td>
                      </tr>
                      <tr>
                        <th scope="row">10%</th>
                        <td>₹10,000</td>
                        <td>₹20,000</td>
                        <td>₹80,000</td>
                      </tr>
                      <tr>
                        <th scope="row">20%</th>
                        <td>₹20,000</td>
                        <td>₹20,000</td>
                        <td>₹80,000</td>
                      </tr>
                      <tr>
                        <th scope="row">30%</th>
                        <td>₹30,000</td>
                        <td>₹30,000</td>
                        <td>₹70,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                At 1%, giving the PAN means ₹1,000 is held back instead of ₹20,000. The tax is not lost: it is credited against your tax in your name, whether the rate is low or high, and you recover any excess when you file your return. But the extra amount is out of your hands, sometimes for months.
              </p>
              <p className="ds-asof">
                The 20% minimum is the long-standing rule for a missing PAN. Exact rules, and exceptions, are set by the tax rules and change. Check the current rules.
              </p>
            </section>
            <section className="ds-section" id="who-deducts">
              <h2>How TDS Works: Who Deducts It and What You Get</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>The payer deducts</b>
                    <p>
                      A person or company that pays you an amount that the rules cover holds back the TDS before paying you the rest.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>The payer deposits it</b>
                    <p>
                      The payer pays the TDS to the Government and reports it in a TDS return, against the PAN of the person paid.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>You get a certificate</b>
                    <p>
                      The payer gives you a TDS certificate. For salary it is usually called Form 16; for other payments, Form 16A. Form names can change with the rules.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>It shows in your tax statements</b>
                    <p>
                      The tax appears in your Form 26AS, which is your annual tax statement, and in the Annual Information Statement (AIS), a wider list of what is reported against your PAN.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>You claim it when you file</b>
                    <p>
                      You report the TDS in your income tax return and set it against the tax you owe. If it is more, you claim a refund.
                    </p>
                  </div>
                </li>
              </ol>
              <p className="ds-prose">
                TDS is not an extra tax. It is an advance payment of your own income tax, collected earlier than your return is due. If the tax on your total income is less than the TDS, the difference comes back to you; if it is more, you pay the balance.
              </p>
            </section>
            <section className="ds-section" id="refund">
              <h2>TDS Is Not Your Final Tax: When You Get a Refund</h2>
              <p className="ds-prose">
                The rate on a payment is fixed by the rules, but your tax depends on your total income. Suppose a person with no other income is paid a single amount for professional work, and 10% is held back from all of it. The table below sets the TDS against the tax on the same amount as income, under the new regime with no deductions:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="TDS at 10 percent on the whole income, against the tax on that income under the new regime" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      TDS at 10 percent on the whole income, against the tax on that income under the new regime
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Income</th>
                        <th scope="col">TDS held back</th>
                        <th scope="col">Tax on the income</th>
                        <th scope="col">Refund or balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹6 lakh</th>
                        <td>₹60,000</td>
                        <td>₹0</td>
                        <td>Refund ₹60,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹12 lakh</th>
                        <td>₹1,20,000</td>
                        <td>₹0</td>
                        <td>Refund ₹1,20,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹20 lakh</th>
                        <td>₹2,00,000</td>
                        <td>₹2,08,000</td>
                        <td>To pay ₹8,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹30 lakh</th>
                        <td>₹3,00,000</td>
                        <td>₹4,99,200</td>
                        <td>To pay ₹1,99,200</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                At lower incomes the TDS can exceed the whole tax, and you would claim the excess back as a refund by filing your return. At higher incomes the TDS can fall short, and you pay the balance. Compare your own case on the
                {' '}
                <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                .
              </p>
              <h3>How to claim a refund of excess TDS</h3>
              <div className="ds-prose">
                <ul>
                  <li>Check Form 26AS and the AIS to see all the TDS reported against your PAN.</li>
                  <li>
                    File your income tax return and include all the income and the TDS credit. The refund is worked out after your tax is computed.
                  </li>
                  <li>
                    Make sure your bank account is validated for the refund, as the Income Tax Department requires.
                  </li>
                  <li>
                    If TDS was deducted at too high a rate, the tax rules can allow you to ask for a lower deduction in advance. Check the current rules or ask a tax professional.
                  </li>
                </ul>
              </div>
              <p className="ds-asof">
                The table is an illustration for one case. Your own refund depends on all your income, deductions and the regime you choose.
              </p>
            </section>
            <section className="ds-section" id="compare">
              <h2>TDS, TCS, Advance Tax and GST: How They Differ</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text ds-table--compact ds-table--prose" role="region" aria-label="TDS compared with TCS, advance tax and GST" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">TDS compared with TCS, advance tax and GST</caption>
                    <thead>
                      <tr>
                        <th scope="col"></th>
                        <th scope="col">Who pays</th>
                        <th scope="col">How it works</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">TDS</th>
                        <td>The payer holds it back from you</td>
                        <td>Held back from a payment to you and credited to your tax</td>
                      </tr>
                      <tr>
                        <th scope="row">TCS</th>
                        <td>The seller collects it from you</td>
                        <td>Added to what you pay on certain sales and credited to your tax</td>
                      </tr>
                      <tr>
                        <th scope="row">Advance tax</th>
                        <td>You pay it yourself</td>
                        <td>Paid in instalments during the year, when your tax is high enough</td>
                      </tr>
                      <tr>
                        <th scope="row">GST</th>
                        <td>The buyer pays it with the price</td>
                        <td>
                          A tax on supply, not on income. See the
                          {' '}
                          <a className="ds-link" href="/calculators/gst-calculator">GST Calculator</a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                On a salary, your employer deducts TDS each month on the estimate of your yearly tax. The
                {' '}
                <a className="ds-link" href="/calculators/in-hand-salary-calculator">In-Hand Salary Calculator</a>
                {' '}
                shows how that comes out of your pay. For interest on deposits, see the
                {' '}
                <a className="ds-link" href="/calculators/fd-calculator">FD Calculator</a>
                ; banks may deduct TDS on it above a limit.
              </p>
            </section>
            <section className="ds-section" id="mistakes">
              <h2>Common Mistakes With TDS</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--edit"></i>
                  </span>
                  <div>
                    <h3>Entering the wrong rate</h3>
                    <p>
                      The rate depends on the type of payment and can change. Take it from the current rules or the certificate, not from memory or an old article.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--person"></i>
                  </span>
                  <div>
                    <h3>Not giving a PAN</h3>
                    <p>
                      With no PAN, a higher rate of at least 20% applies, and more of your money is held back.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--check-circle"></i>
                  </span>
                  <div>
                    <h3>Treating TDS as the final tax</h3>
                    <p>
                      It is an advance against your tax. Your actual tax can be more or less, so file your return.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--lock"></i>
                  </span>
                  <div>
                    <h3>Not checking Form 26AS</h3>
                    <p>
                      A payer may deduct TDS but not report it correctly. Look at your Form 26AS and AIS before you file, and ask the payer to correct a mistake.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--info"></i>
                  </span>
                  <div>
                    <h3>Forgetting there is a limit</h3>
                    <p>
                      TDS often starts only above a level of payments in a year, so a small payment may carry none. Check the current rules.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--calendar-month"></i>
                  </span>
                  <div>
                    <h3>Ignoring the date</h3>
                    <p>
                      TDS rates and limits change, and the one in force when the payment is made applies.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the TDS Calculator Leaves Out</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>The right rate.</b>
                    {' '}
                    You enter it. The calculator does not list the rate for each type of payment, because the rate and the level above which TDS applies depend on the payment and change with the rules.
                  </li>
                  <li>
                    <b>Whether TDS applies at all.</b>
                    {' '}
                    It does not check any threshold or exemption.
                  </li>
                  <li>
                    <b>Surcharge, cess and GST.</b>
                    {' '}
                    They are not added. Whether the base includes the GST on a bill depends on the rules and on how the invoice is drawn.
                  </li>
                  <li>
                    <b>Payments to non-residents.</b>
                    {' '}
                    Different rates and rules can apply.
                  </li>
                  <li>
                    <b>Lower or nil deduction.</b>
                    {' '}
                    A certificate for a lower rate, or a declaration that no TDS is due, is not applied.
                  </li>
                  <li>
                    <b>Late deduction and deposit.</b>
                    {' '}
                    Interest and fees for deducting or depositing late are not included.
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
              <h2>TDS Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is TDS?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Tax deducted at source is income tax that the person paying you holds back from a payment and deposits with the Government in your name. You see it as a credit in your Form 26AS and claim it against your tax when you file your return.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate TDS on a payment?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Multiply the payment by the TDS rate and divide by 100. On ₹1,00,000 at 10%, the TDS is ₹10,000 and you receive ₹90,000. Enter the payment, the rate and whether a PAN was given in the calculator to see both, with paise.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the TDS rate on my payment?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It depends on the type of payment, such as salary, interest, professional fees, rent or commission, and the rules were recently renumbered and changed. This calculator does not list rates, so enter the one from the current rules or from the payer’s TDS certificate.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much TDS is deducted on ₹50,000 at 5%?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      TDS at 5% on ₹50,000 is ₹2,500, and the person paid receives ₹47,500. Whether TDS applies to a payment of that size depends on the type of payment and on limits that change, so check the current rules.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What happens to TDS if I have no PAN?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A higher rate applies. The calculator uses at least 20%, so on ₹1,00,000 at 10% the TDS is ₹20,000 instead of ₹10,000. The tax is still credited to you, but less reaches you at the time. Give your PAN to the payer to avoid the higher rate.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Who is responsible for deducting TDS?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The person or company making the payment, if the rules require it. They must deposit the tax with the Government, file a TDS return and give you a certificate. If they fail to deduct or deposit, they can face interest and penalties, so you may want to remind a payer who has missed it.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How can I claim a refund of excess TDS?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      File your income tax return with all your income and the TDS credit as in your Form 26AS. If the TDS is more than your tax, the extra is refunded to your validated bank account. If the rate is too high in advance, a lower deduction can sometimes be requested. Check the current rules.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What are Form 16, Form 16A and Form 26AS?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Form 16 is a certificate of TDS on salary, and Form 16A is one for other payments. Form 26AS is your annual tax statement, listing the TDS reported against your PAN. The AIS is a wider statement. Names and numbers can change with the rules, so check the current ones.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can TDS be more than the tax I owe?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. TDS is worked out on the payment at a set rate, not on your total income. At a ₹6 lakh income with 10% held back, the TDS is ₹60,000 against a tax of ₹0 under the new regime, so the whole amount is refundable.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I work out the amount to bill so that I receive a set sum after TDS?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Divide the amount you want by one minus the rate. To receive ₹90,000 after 10% TDS, the payment must be ₹1,00,000. The table above shows more amounts and rates. Confirm what base the payer uses for the TDS before you quote.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is TDS deducted before or after GST on an invoice?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It depends on the rules and how the invoice is drawn, including whether the GST is shown separately. This calculator takes the payment amount you enter and does not add or remove GST. Check the current rules or ask your accountant, and see the
                      {' '}
                      <a className="ds-link" href="/calculators/gst-calculator">GST Calculator</a>
                      {' '}
                      for the GST itself.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does the TDS calculator work for salary?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Not exactly. On salary the employer deducts TDS every month on the estimate of your tax for the year, which depends on your regime and deductions, rather than at a single rate. The
                      {' '}
                      <a className="ds-link" href="/calculators/in-hand-salary-calculator">In-Hand Salary Calculator</a>
                      {' '}
                      and the
                      {' '}
                      <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                      {' '}
                      are the better tools.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What if the payer deducted TDS but I cannot find it in my Form 26AS?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The payer may not have deposited it or reported it against your PAN. Ask for the TDS certificate and have the payer file a correction. Do not claim a credit you cannot see in your tax statement, and check with a tax professional if the amount is large.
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
                    <a href="/calculators/in-hand-salary-calculator">In-Hand Salary Calculator</a>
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
                  <a href="/calculators/in-hand-salary-calculator">In-Hand Salary Calculator</a>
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
                <span aria-current="page">TDS Calculator</span>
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
