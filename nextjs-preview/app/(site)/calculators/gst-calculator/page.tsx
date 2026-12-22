import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/gst-calculator/index.html  (preview address /calculators/gst-calculator/)
export const metadata: Metadata = {
  title: "GST Calculator: Add or Remove GST Online | Indiabulls",
  description: "Free GST calculator: add GST to a price or take it out of one that includes it, and see CGST, SGST and IGST, with tables for the 5%, 18% and 40% rates.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/gst-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/gst-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/gst-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "GST Calculator: Add or Remove GST Online | Indiabulls Securities",
    description: "Free GST calculator: add GST to a price or take it out of one that includes it, and see CGST, SGST and IGST, with tables for the 5%, 18% and 40% rates.",
    url: "https://www.indiabullssecurities.com/calculators/gst-calculator",
  },
  twitter: {
    card: "summary",
    title: "GST Calculator: Add or Remove GST Online | Indiabulls Securities",
    description: "Free GST calculator: add GST to a price or take it out of one that includes it, and see CGST, SGST and IGST, with tables for the 5%, 18% and 40% rates.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/gst-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/gst-calculator\",\n   \"name\": \"GST Calculator: Add or Remove GST Online | Indiabulls\",\n   \"description\": \"Free GST calculator: add GST to a price or take it out of one that includes it, and see CGST, SGST and IGST, with tables for the 5%, 18% and 40% rates.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/gst-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/gst-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/gst-calculator#app\",\n   \"name\": \"GST Calculator\",\n   \"description\": \"Use this GST calculator to add GST to a price or to take it out of a price that already includes it. Enter the amount and the rate and see the GST, the split into CGST and SGST or IGST, and the total.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/gst-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/gst-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"GST Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/gst-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate GST on a price?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Multiply the price before GST by the rate and divide by 100. On ₹10,000 at 18%, the GST is ₹1,800.00 and the price with GST is ₹11,800.00. Choose “Price before GST” in the calculator and it shows the CGST, SGST and total.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I remove GST from a price that includes it?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Divide the GST-inclusive price by one plus the rate. ₹11,800 at 18% gives ₹10,000.00 before GST, with ₹1,800.00 of GST inside. Choose “Price with GST” in the calculator to do this for any amount and rate.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate 18% GST on an amount?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Multiply by 0.18 for the GST, or by 1.18 for the price with GST. On ₹10,000 that is ₹1,800.00 of GST and ₹11,800.00 in all. To remove 18% from a price that includes it, divide by 1.18 instead.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate 5% GST?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Multiply the price before GST by 0.05 for the GST, or by 1.05 for the total. On ₹10,000 the GST is ₹500.00 and the total ₹10,500.00. To take 5% out of a bill that includes it, divide by 1.05.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What are the GST rates in India now?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Since 22 September 2025 the rates are 0%, 5%, 18% and 40%, after the GST Council cut the earlier 5%, 12%, 18% and 28% slabs to 5% and 18%, with 40% on sin and select luxury goods. Some items have special rates. Check the official notification for yours.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between CGST, SGST and IGST?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"CGST is the central government’s half of GST on a sale within a state, and SGST is the state’s half. IGST is the whole tax charged on a sale between states. The total is the same either way; only the way it is shared differs.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is UTGST?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"UTGST is the union territory’s share of GST, charged in place of SGST on a sale within a union territory. It is equal to the central half, so on an 18% bill, UTGST is 9% and CGST is 9%. The calculator labels it together with SGST.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"When is IGST charged instead of CGST and SGST?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"IGST is generally charged when the place of supply is in a different state from the supplier, and on imports. Within a state the tax splits into CGST and SGST. Your invoice shows which applies; the place of supply rules can be technical.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Why does subtracting 18% not give the price before GST?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Because the 18% was charged on the smaller price before GST, not on the total. Taking 18% off ₹11,800 gives ₹9,676.00 instead of ₹10,000.00. Divide by 1.18 instead, as the calculator does.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What GST rate should I use for gold or other special items?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Use the rate in the official notification for that item. Gold and some other goods have their own special rates, separate from the main slabs. The calculator takes any rate from 0% to 40%, so enter the one that applies. Check the current rules.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is GST charged on brokerage and other financial charges?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Fees for services, including broking, are generally subject to GST, which your contract note or invoice shows as a separate line. Check the rate charged on yours. The Brokerage Calculator shows how the charges on a trade add up.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I claim input tax credit on the GST I pay?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A registered business can generally claim credit for GST paid on purchases used for business, subject to conditions. A consumer buying for personal use cannot. The rules are detailed, so check the current rules or ask a tax professional.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is GST worked out before or after a discount?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"GST is generally charged on the price after a discount that is shown on the invoice at the time of the sale. Discounts given later may be treated differently. Check the current rules for your case or ask your accountant.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Why does my bill differ by a few paise from the calculator?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The calculator shows the exact figure to the paise. A seller’s billing software may round each line or the whole bill to the nearest rupee. A small difference is usually rounding, but ask the seller if the gap is large.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">GST Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="GST Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  GST Calculator
                  {' '}
                  <span>Add or Remove GST</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/gst-calculator" aria-current="page">GST</a>
              <a href="/calculators/income-tax-calculator">Income Tax</a>
              <a href="/calculators/hra-calculator">HRA</a>
              <a href="/calculators/gratuity-calculator">Gratuity</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>GST Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is a GST calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">GST formula</a>
                  <a href="#add-table">Add GST</a>
                  <a href="#remove-table">Remove GST</a>
                  <a href="#rates">GST rates</a>
                  <a href="#split">CGST, SGST and IGST</a>
                  <a href="#invoice">Bill with several rates</a>
                  <a href="#mistakes">Common mistakes</a>
                  <a href="#who-uses">Who uses it</a>
                  <a href="#leaves-out">What it leaves out</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">GST Calculator</h2>
              <div className="ds-card ds-calculator is-cost" data-ds-calculator="gst">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Amount including GST</span>
                        <b data-o="head">₹11,800.00</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      ₹10,000 plus GST at 18% comes to ₹11,800.00. The GST is ₹1,800.00: ₹900.00 central (CGST) and ₹900.00 state or union territory (SGST or UTGST), or ₹1,800.00 as IGST on a sale between states.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-calculator-split" data-split="">
                        <div className="ds-bar ds-bar--split" role="img" aria-label="Price before GST ₹10,000.00, GST ₹1,800.00">
                          <i style={{"--v": "84.75%"}}></i>
                          <i style={{"--v": "15.25%"}}></i>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="sn-0">Price before GST</span>
                            <b className="ds-legend-value" data-o="sv-0">₹10,000.00</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="sn-1">GST</span>
                            <b className="ds-legend-value" data-o="sv-1">₹1,800.00</b>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-0">Amount before GST</span>
                          <b data-o="t-0">₹10,000.00</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-1">CGST (central)</span>
                          <b data-o="t-1">₹900.00</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-2">SGST or UTGST (state or territory)</span>
                          <b data-o="t-2">₹900.00</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-3">Total GST</span>
                          <b data-o="t-3">₹1,800.00</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-4">Amount including GST</span>
                          <b data-o="t-4">₹11,800.00</b>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-field">
                      <span className="ds-field-label">What you enter</span>
                      <div className="ds-chips ds-chips--fill" role="group" aria-label="What you enter" data-seg="mode">
                        <button type="button" aria-pressed="true" data-value="add">Price before GST</button>
                        <button type="button" aria-pressed="false" data-value="remove">Price with GST</button>
                      </div>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-amt">Amount</label>
                      <small className="ds-slider-hint" data-o="hint-amt">₹10 thousand</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-amt" type="number" inputMode="decimal" step="any" min="100" max="10000000" defaultValue="10000" data-in="amt" />
                      </div>
                      <input type="range" aria-label="Amount, slider" min="0" max="1000" step="1" defaultValue="400" data-log="" aria-valuetext="10000" style={{"--p": "40.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹100</span>
                        <span>₹1,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rate">GST rate</label>
                      <div className="ds-field-control">
                        <input id="c-rate" type="number" inputMode="decimal" step="any" min="0" max="40" defaultValue="18" data-in="rate" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="GST rate, slider" min="0" max="40" step="0.5" defaultValue="18" style={{"--p": "45.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>0%</span>
                        <span>40%</span>
                      </small>
                    </div>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"gst\",\"inputs\":[{\"k\":\"mode\",\"t\":\"seg\",\"val\":\"add\"},{\"k\":\"amt\",\"f\":\"inr\",\"min\":100,\"max\":10000000,\"val\":10000},{\"k\":\"rate\",\"f\":\"pct\",\"min\":0,\"max\":40,\"val\":18}],\"head\":\"{hl}\",\"hf\":\"inr2\",\"sentence\":\"{amt} plus GST at {rate} comes to {tot}. The GST is {gst}: {half} central (CGST) and {half} state or union territory (SGST or UTGST), or {gst} as IGST on a sale between states.\",\"alt\":\"{amt} includes GST at {rate}. The price before GST is {net} and the GST in it is {gst}: {half} CGST and {half} SGST or UTGST, or {gst} as IGST on a sale between states.\"}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. Use the rate on the product’s or service’s official notification and on your invoice. The calculator shows paise; an invoice may round differently. Cess, input tax credit and other levies are not included. Check the current rules. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this GST calculator to add GST to a price or to take it out of a price that already includes it. Enter the amount and the rate and see the GST, the split into CGST and SGST or IGST, and the total.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is a GST Calculator?</h2>
              <p className="ds-prose">
                GST, the Goods and Services Tax, is the tax added to most goods and services sold in India. A GST calculator does the sum for you in either direction: it adds GST to a price that is before tax, or it works backwards from a price that already includes GST to find the price before tax and the tax inside it.
              </p>
              <p className="ds-prose">
                Take a price of ₹10,000 before GST. At 18% the GST is
                {' '}
                <b>₹1,800.00</b>
                {' '}
                and the price with GST is
                {' '}
                <b>₹11,800.00</b>
                . Going the other way, a bill of ₹11,800 that includes 18% GST is a price of
                {' '}
                <b>₹10,000.00</b>
                {' '}
                plus
                {' '}
                <b>₹1,800.00</b>
                {' '}
                of tax. The calculator also shows how the tax splits between the central and state governments, which is what an invoice shows.
              </p>
              <p className="ds-asof">
                The calculator applies the rate you enter. It does not know which rate belongs to your product or service; that comes from the official rate notification and your invoice.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the GST Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Choose what you enter</b>
                    <p>
                      Pick “Price before GST” if the amount is the base price and GST is still to be added. Pick “Price with GST” if the amount is what you paid, tax included.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the amount</b>
                    <p>Type the amount or drag the slider, from ₹100 up to ₹1 crore.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Set the GST rate</b>
                    <p>
                      Use the rate that applies, from 0% to 40% in steps of 0.5. Common rates are in the table further down.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the breakdown</b>
                    <p>
                      See the price before GST, the CGST and the SGST or UTGST, the total GST and the price with GST. On a sale between states, read the total GST as IGST.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="formula">
              <h2>GST Formula: How to Calculate GST</h2>
              <p className="ds-prose">
                To add GST, multiply the price before GST by the rate. To take GST out, divide the price that includes it by one plus the rate:
              </p>
              <p className="ds-card ds-calculator-formula">
                {"GST = Price before GST × Rate ÷ 100     Price with GST = Price before GST + GST"}
              </p>
              <p className="ds-card ds-calculator-formula">
                {"Price before GST = Price with GST ÷ ( 1 + Rate ÷ 100 )     GST = Price with GST − Price before GST"}
              </p>
              <p className="ds-prose">
                Worked out, to add: ₹10,000 × 18 ÷ 100 =
                {' '}
                <b>₹1,800.00</b>
                , so the price with GST is ₹10,000 + ₹1,800.00 =
                {' '}
                <b>₹11,800.00</b>
                .
              </p>
              <p className="ds-prose">
                Worked out, to remove: ₹11,800 ÷ 1.18 =
                {' '}
                <b>₹10,000.00</b>
                , so the GST inside the bill is ₹11,800 − ₹10,000.00 =
                {' '}
                <b>₹1,800.00</b>
                .
              </p>
              <p className="ds-prose">
                The tax is the same ₹1,800.00 both ways. What changes is the number you start from, and that is the one thing people most often get wrong, as the section on common mistakes shows.
              </p>
            </section>
            <section className="ds-section" id="add-table">
              <h2>GST and Total Price on Common Amounts</h2>
              <p className="ds-prose">
                The GST, and then the price with GST, on some round prices before GST, at the three rates most often quoted. Find your amount, or add up two rows for a bigger one.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="GST to add to a price, at 5, 18 and 40 percent" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">GST to add to a price, at 5, 18 and 40 percent</caption>
                    <thead>
                      <tr>
                        <th scope="col">Price before GST</th>
                        <th scope="col">5% GST</th>
                        <th scope="col">18% GST</th>
                        <th scope="col">40% GST</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,000</th>
                        <td>₹50.00</td>
                        <td>₹180.00</td>
                        <td>₹400.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,000</th>
                        <td>₹250.00</td>
                        <td>₹900.00</td>
                        <td>₹2,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,000</th>
                        <td>₹500.00</td>
                        <td>₹1,800.00</td>
                        <td>₹4,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50,000</th>
                        <td>₹2,500.00</td>
                        <td>₹9,000.00</td>
                        <td>₹20,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>₹5,000.00</td>
                        <td>₹18,000.00</td>
                        <td>₹40,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>₹25,000.00</td>
                        <td>₹90,000.00</td>
                        <td>₹2,00,000.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Price with GST, at 5, 18 and 40 percent" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Price with GST, at 5, 18 and 40 percent</caption>
                    <thead>
                      <tr>
                        <th scope="col">Price before GST</th>
                        <th scope="col">5% GST</th>
                        <th scope="col">18% GST</th>
                        <th scope="col">40% GST</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,000</th>
                        <td>₹1,050.00</td>
                        <td>₹1,180.00</td>
                        <td>₹1,400.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,000</th>
                        <td>₹5,250.00</td>
                        <td>₹5,900.00</td>
                        <td>₹7,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,000</th>
                        <td>₹10,500.00</td>
                        <td>₹11,800.00</td>
                        <td>₹14,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50,000</th>
                        <td>₹52,500.00</td>
                        <td>₹59,000.00</td>
                        <td>₹70,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>₹1,05,000.00</td>
                        <td>₹1,18,000.00</td>
                        <td>₹1,40,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>₹5,25,000.00</td>
                        <td>₹5,90,000.00</td>
                        <td>₹7,00,000.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                GST is a percentage, so the table scales: GST on ₹10,000 is ten times the GST on ₹1,000.
              </p>
            </section>
            <section className="ds-section" id="remove-table">
              <h2>Price Before GST When the Bill Includes It</h2>
              <p className="ds-prose">
                A shop price or a bill is often GST-inclusive. The price before GST, and the GST inside it, for some round GST-inclusive amounts:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Price before GST, when the price includes GST" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Price before GST, when the price includes GST</caption>
                    <thead>
                      <tr>
                        <th scope="col">Price with GST</th>
                        <th scope="col">5% GST</th>
                        <th scope="col">18% GST</th>
                        <th scope="col">40% GST</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,000</th>
                        <td>₹952.38</td>
                        <td>₹847.46</td>
                        <td>₹714.29</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,000</th>
                        <td>₹4,761.90</td>
                        <td>₹4,237.29</td>
                        <td>₹3,571.43</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,000</th>
                        <td>₹9,523.81</td>
                        <td>₹8,474.58</td>
                        <td>₹7,142.86</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50,000</th>
                        <td>₹47,619.05</td>
                        <td>₹42,372.88</td>
                        <td>₹35,714.29</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>₹95,238.10</td>
                        <td>₹84,745.76</td>
                        <td>₹71,428.57</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>₹4,76,190.48</td>
                        <td>₹4,23,728.81</td>
                        <td>₹3,57,142.86</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="GST inside a price that includes it" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">GST inside a price that includes it</caption>
                    <thead>
                      <tr>
                        <th scope="col">Price with GST</th>
                        <th scope="col">5% GST</th>
                        <th scope="col">18% GST</th>
                        <th scope="col">40% GST</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,000</th>
                        <td>₹47.62</td>
                        <td>₹152.54</td>
                        <td>₹285.71</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,000</th>
                        <td>₹238.10</td>
                        <td>₹762.71</td>
                        <td>₹1,428.57</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,000</th>
                        <td>₹476.19</td>
                        <td>₹1,525.42</td>
                        <td>₹2,857.14</td>
                      </tr>
                      <tr>
                        <th scope="row">₹50,000</th>
                        <td>₹2,380.95</td>
                        <td>₹7,627.12</td>
                        <td>₹14,285.71</td>
                      </tr>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>₹4,761.90</td>
                        <td>₹15,254.24</td>
                        <td>₹28,571.43</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>₹23,809.52</td>
                        <td>₹76,271.19</td>
                        <td>₹1,42,857.14</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Notice that the GST inside a ₹10,000 bill at 18% is not ₹1,800. It is ₹1,525.42, because the ₹10,000 already contains the tax and the rate applies to the smaller price before it.
              </p>
            </section>
            <section className="ds-section" id="rates">
              <h2>GST Rates in India</h2>
              <p className="ds-prose">
                GST has had rates of 0%, 5%, 18% and 40% since 22 September 2025, when the GST Council cut the earlier 5%, 12%, 18% and 28% slabs to two main rates, 5% and 18%, and kept a 40% rate for sin goods and select luxury goods. A bill dated before that day can still show the older rates. Some items, gold for example, have their own special rates.
              </p>
              <p className="ds-prose">The same ₹10,000 price before GST, at each rate:</p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="GST on a price of ten thousand rupees at each rate" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">GST on a price of ten thousand rupees at each rate</caption>
                    <thead>
                      <tr>
                        <th scope="col">GST rate</th>
                        <th scope="col">GST</th>
                        <th scope="col">Price with GST</th>
                        <th scope="col">GST as a share of the price with GST</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">0%</th>
                        <td>₹0.00</td>
                        <td>₹10,000.00</td>
                        <td>0%</td>
                      </tr>
                      <tr>
                        <th scope="row">5%</th>
                        <td>₹500.00</td>
                        <td>₹10,500.00</td>
                        <td>4.76%</td>
                      </tr>
                      <tr>
                        <th scope="row">18%</th>
                        <td>₹1,800.00</td>
                        <td>₹11,800.00</td>
                        <td>15.25%</td>
                      </tr>
                      <tr>
                        <th scope="row">40%</th>
                        <td>₹4,000.00</td>
                        <td>₹14,000.00</td>
                        <td>28.57%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The last column is a useful check on a bill. At 18%, the tax is 15.25% of what you pay, not 18%.
              </p>
              <p className="ds-asof">
                Which rate applies depends on the item, its HSN code for goods or SAC code for services, and the notification in force on the date of supply. Rates can change; check the current rules and the rate on your invoice.
              </p>
            </section>
            <section className="ds-section" id="split">
              <h2>CGST, SGST, UTGST and IGST: How the GST Splits</h2>
              <p className="ds-prose">
                GST is collected as one tax but shared between governments. On a sale within one state, half goes to the central government as CGST and half to the state as SGST, or to a union territory as UTGST. On a sale from one state to another, the whole amount is charged as IGST, which the system then shares. The total is the same either way.
              </p>
              <p className="ds-prose">
                For a price before GST of ₹50,000 at 18%, the total GST is ₹9,000.00: ₹4,500.00 CGST and ₹4,500.00 SGST or UTGST within a state, or ₹9,000.00 IGST between states.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="How the GST splits on a price of fifty thousand rupees" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">How the GST splits on a price of fifty thousand rupees</caption>
                    <thead>
                      <tr>
                        <th scope="col">GST rate</th>
                        <th scope="col">CGST</th>
                        <th scope="col">SGST or UTGST</th>
                        <th scope="col">Or IGST between states</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">5%</th>
                        <td>₹1,250.00</td>
                        <td>₹1,250.00</td>
                        <td>₹2,500.00</td>
                      </tr>
                      <tr>
                        <th scope="row">18%</th>
                        <td>₹4,500.00</td>
                        <td>₹4,500.00</td>
                        <td>₹9,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">40%</th>
                        <td>₹10,000.00</td>
                        <td>₹10,000.00</td>
                        <td>₹20,000.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Whether a sale is within a state or between states is decided by the place of supply, not just by where the buyer lives. Your invoice shows which applies.
              </p>
            </section>
            <section className="ds-section" id="invoice">
              <h2>GST on a Bill With More Than One Rate</h2>
              <p className="ds-prose">
                A single bill can carry items at different rates. Work out each line on its own, then add up. Here is a bill of three items, each at a different rate, with every line worked out by the calculator:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="GST on a bill with items at 5, 18 and 40 percent" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">GST on a bill with items at 5, 18 and 40 percent</caption>
                    <thead>
                      <tr>
                        <th scope="col">Item</th>
                        <th scope="col">Price before GST</th>
                        <th scope="col">Rate</th>
                        <th scope="col">GST</th>
                        <th scope="col">With GST</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Item A</th>
                        <td>₹20,000</td>
                        <td>5%</td>
                        <td>₹1,000.00</td>
                        <td>₹21,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">Item B</th>
                        <td>₹30,000</td>
                        <td>18%</td>
                        <td>₹5,400.00</td>
                        <td>₹35,400.00</td>
                      </tr>
                      <tr>
                        <th scope="row">Item C</th>
                        <td>₹10,000</td>
                        <td>40%</td>
                        <td>₹4,000.00</td>
                        <td>₹14,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <b>Whole bill</b>
                        </th>
                        <td>
                          <b>₹60,000</b>
                        </td>
                        <td></td>
                        <td>
                          <b>₹10,400.00</b>
                        </td>
                        <td>
                          <b>₹70,400.00</b>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The bill’s average rate is 17.33% of the price before GST, which is a blend of the three. So never apply a single rate to a mixed bill; add the lines.
              </p>
            </section>
            <section className="ds-section" id="mistakes">
              <h2>Common Mistakes When Working Out GST</h2>
              <h3>Taking the percentage off the total</h3>
              <p className="ds-prose">
                To remove 18% GST from ₹11,800, many people subtract 18% of ₹11,800, which gives ₹9,676.00. The correct price before GST is ₹10,000.00, so the shortcut is out by ₹324.00. The error grows with the rate:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Taking the percentage off a price that includes GST, against dividing by one plus the rate" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Taking the percentage off a price that includes GST, against dividing by one plus the rate
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">GST rate</th>
                        <th scope="col">Price with GST</th>
                        <th scope="col">Wrong: subtract the rate</th>
                        <th scope="col">Right: divide by 1 + rate</th>
                        <th scope="col">Out by</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">5%</th>
                        <td>₹10,000</td>
                        <td>₹9,500.00</td>
                        <td>₹9,523.81</td>
                        <td>₹23.81</td>
                      </tr>
                      <tr>
                        <th scope="row">18%</th>
                        <td>₹10,000</td>
                        <td>₹8,200.00</td>
                        <td>₹8,474.58</td>
                        <td>₹274.58</td>
                      </tr>
                      <tr>
                        <th scope="row">40%</th>
                        <td>₹10,000</td>
                        <td>₹6,000.00</td>
                        <td>₹7,142.86</td>
                        <td>₹1,142.86</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>Using the wrong rate.</b>
                    {' '}
                    The rate depends on the item and the date. Do not carry one rate over from another product.
                  </li>
                  <li>
                    <b>Using an old rate.</b>
                    {' '}
                    A bill from before 22 September 2025 can show a rate that no longer applies to new sales.
                  </li>
                  <li>
                    <b>Mixing the two modes.</b>
                    {' '}
                    Check whether the price you start with includes GST before you choose a mode.
                  </li>
                  <li>
                    <b>Ignoring discounts.</b>
                    {' '}
                    The tax is generally worked out on the price after a discount shown on the invoice. Check the current rules for your case.
                  </li>
                  <li>
                    <b>Expecting a rounded bill.</b>
                    {' '}
                    The calculator shows paise. A seller may round the final bill to the rupee.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="who-uses">
              <h2>Who Uses a GST Calculator?</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--person"></i>
                  </span>
                  <div>
                    <h3>Shoppers and buyers</h3>
                    <p>
                      To see how much of a price is tax, to check that a bill adds up, or to compare a GST-inclusive price with a quote that is before GST.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--apartment"></i>
                  </span>
                  <div>
                    <h3>Small businesses and freelancers</h3>
                    <p>
                      To price a product or an invoice, and to show the GST as a separate line. A registered business can generally claim credit for GST paid on business purchases; ask your accountant how.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--account-balance-wallet"></i>
                  </span>
                  <div>
                    <h3>Investors and traders</h3>
                    <p>
                      Charges for services, brokerage among them, can carry GST too. See the
                      {' '}
                      <a className="ds-link" href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                      {' '}
                      for every charge on a trade.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--newspaper"></i>
                  </span>
                  <div>
                    <h3>Salaried people</h3>
                    <p>
                      To compare quotes for a service, or to check the tax inside a bill you want to claim back from an employer. For your own income tax, use the
                      {' '}
                      <a className="ds-link" href="/calculators/income-tax-calculator">Income Tax Calculator</a>
                      .
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the GST Calculator Leaves Out</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>Which rate applies.</b>
                    {' '}
                    You enter the rate; the calculator does not look up your product or service.
                  </li>
                  <li>
                    <b>Cess and other levies.</b>
                    {' '}
                    A cess or another charge on some goods is not included.
                  </li>
                  <li>
                    <b>Input tax credit.</b>
                    {' '}
                    Credit a business may claim on its purchases is not worked out.
                  </li>
                  <li>
                    <b>Rounding rules.</b>
                    {' '}
                    The calculator shows paise; an invoice may round differently.
                  </li>
                  <li>
                    <b>Registration and filing.</b>
                    {' '}
                    Whether you must register, and when to file, are not covered. Check the current rules or ask a tax professional.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>GST Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>How do I calculate GST on a price?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Multiply the price before GST by the rate and divide by 100. On ₹10,000 at 18%, the GST is ₹1,800.00 and the price with GST is ₹11,800.00. Choose “Price before GST” in the calculator and it shows the CGST, SGST and total.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I remove GST from a price that includes it?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Divide the GST-inclusive price by one plus the rate. ₹11,800 at 18% gives ₹10,000.00 before GST, with ₹1,800.00 of GST inside. Choose “Price with GST” in the calculator to do this for any amount and rate.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate 18% GST on an amount?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Multiply by 0.18 for the GST, or by 1.18 for the price with GST. On ₹10,000 that is ₹1,800.00 of GST and ₹11,800.00 in all. To remove 18% from a price that includes it, divide by 1.18 instead.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate 5% GST?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Multiply the price before GST by 0.05 for the GST, or by 1.05 for the total. On ₹10,000 the GST is ₹500.00 and the total ₹10,500.00. To take 5% out of a bill that includes it, divide by 1.05.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What are the GST rates in India now?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Since 22 September 2025 the rates are 0%, 5%, 18% and 40%, after the GST Council cut the earlier 5%, 12%, 18% and 28% slabs to 5% and 18%, with 40% on sin and select luxury goods. Some items have special rates. Check the official notification for yours.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between CGST, SGST and IGST?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      CGST is the central government’s half of GST on a sale within a state, and SGST is the state’s half. IGST is the whole tax charged on a sale between states. The total is the same either way; only the way it is shared differs.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is UTGST?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      UTGST is the union territory’s share of GST, charged in place of SGST on a sale within a union territory. It is equal to the central half, so on an 18% bill, UTGST is 9% and CGST is 9%. The calculator labels it together with SGST.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>When is IGST charged instead of CGST and SGST?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      IGST is generally charged when the place of supply is in a different state from the supplier, and on imports. Within a state the tax splits into CGST and SGST. Your invoice shows which applies; the place of supply rules can be technical.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Why does subtracting 18% not give the price before GST?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Because the 18% was charged on the smaller price before GST, not on the total. Taking 18% off ₹11,800 gives ₹9,676.00 instead of ₹10,000.00. Divide by 1.18 instead, as the calculator does.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What GST rate should I use for gold or other special items?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Use the rate in the official notification for that item. Gold and some other goods have their own special rates, separate from the main slabs. The calculator takes any rate from 0% to 40%, so enter the one that applies. Check the current rules.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is GST charged on brokerage and other financial charges?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Fees for services, including broking, are generally subject to GST, which your contract note or invoice shows as a separate line. Check the rate charged on yours. The
                      {' '}
                      <a className="ds-link" href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                      {' '}
                      shows how the charges on a trade add up.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I claim input tax credit on the GST I pay?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A registered business can generally claim credit for GST paid on purchases used for business, subject to conditions. A consumer buying for personal use cannot. The rules are detailed, so check the current rules or ask a tax professional.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is GST worked out before or after a discount?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      GST is generally charged on the price after a discount that is shown on the invoice at the time of the sale. Discounts given later may be treated differently. Check the current rules for your case or ask your accountant.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Why does my bill differ by a few paise from the calculator?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The calculator shows the exact figure to the paise. A seller’s billing software may round each line or the whole bill to the nearest rupee. A small difference is usually rounding, but ask the seller if the gap is large.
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
                  <a href="/calculators/hra-calculator">HRA Calculator</a>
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
                <span aria-current="page">GST Calculator</span>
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
