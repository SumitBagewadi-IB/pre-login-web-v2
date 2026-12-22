import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: pricing/index.html  (preview address /pricing/)
export const metadata: Metadata = {
  title: "Brokerage Charges and Pricing: Flat ₹11 per Order | Indiabulls",
  description: "Indiabulls Securities pricing: flat ₹11 per executed order (or 2.5% if lower), no account opening fee, AMC ₹25 + GST a month. Every charge for equity, F&O, currency and commodity.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/pricing",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/pricing",
      "x-default": "https://www.indiabullssecurities.com/pricing",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Brokerage Charges and Pricing | Indiabulls Securities",
    description: "Indiabulls Securities pricing: flat ₹11 per executed order (or 2.5% if lower), no account opening fee, AMC ₹25 + GST a month. Every charge for equity, F&O, currency and commodity.",
    url: "https://www.indiabullssecurities.com/pricing",
  },
  twitter: {
    card: "summary",
    title: "Brokerage Charges and Pricing | Indiabulls Securities",
    description: "Indiabulls Securities pricing: flat ₹11 per executed order (or 2.5% if lower), no account opening fee, AMC ₹25 + GST a month. Every charge for equity, F&O, currency and commodity.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\",\n   \"identifier\": {\n    \"@type\": \"PropertyValue\",\n    \"propertyID\": \"SEBI registration (stock broker)\",\n    \"value\": \"INZ000036136\"\n   }\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/pricing#page\",\n   \"url\": \"https://www.indiabullssecurities.com/pricing\",\n   \"name\": \"Brokerage Charges and Pricing: Flat ₹11 per Order | Indiabulls\",\n   \"description\": \"Indiabulls Securities pricing: flat ₹11 per executed order (or 2.5% if lower), no account opening fee, AMC ₹25 + GST a month. Every charge for equity, F&O, currency and commodity.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/pricing#crumbs\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/pricing#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Pricing\",\n     \"item\": \"https://www.indiabullssecurities.com/pricing\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What are the brokerage charges for intraday trading?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Flat ₹11 per executed order, or 2.5% of the order value if that is lower. There are no percentage-based fees on larger trades, so the brokerage stays at ₹11 however big the order is.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the brokerage for options trading?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Flat ₹11 per executed order, or 2.5% if that is lower, on equity, currency and commodity options. STT and the exchange charges on the premium are extra.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is brokerage worked out?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It is ₹11 per executed order, or 2.5% of the order value if that is lower. An order under ₹440 therefore pays 2.5% and a larger one pays ₹11. Taxes and exchange charges are added to it.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Are there any hidden charges with Indiabulls Securities?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. Statutory charges such as STT, exchange transaction charges, GST and stamp duty apply as the regulations set them, and each one is listed on this page.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is AMC, and how much does Indiabulls Securities charge?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"AMC is the fee for maintaining a Demat account. Indiabulls Securities charges ₹25 + GST a month, which is ₹300 + GST a year.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Are there any charges for inactive accounts?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. Indiabulls Securities does not charge for an inactive account, so the account suits both frequent and occasional traders.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is there any charge for Call and Trade?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. ₹50 + GST is charged for each executed order placed through the Call and Trade service.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What are DP charges, and when are they applied?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"DP (depository participant) charges are ₹20 + GST per transaction. They apply when shares are debited from your Demat account, for example when you sell them.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is GST charged on trades?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"GST is 18% of the brokerage, the SEBI charges and the exchange transaction charges added together. It is not charged on STT or stamp duty.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Which charges does Indiabulls Securities set, and which are fixed by others?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Indiabulls Securities sets the brokerage, the AMC and the Call and Trade charge. STT and CTT, exchange transaction charges, SEBI charges, stamp duty and GST are fixed by the government, the exchanges and the regulator, and are the same at every broker.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much does it cost to pledge shares?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Creating, confirming, closing or invoking a pledge costs ₹35 or 0.02% of the transaction value, whichever is higher. Creating or closing a margin pledge costs ₹15.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I work out my charges before I trade?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. Use the brokerage calculator to add the brokerage and every statutory charge for a trade and see the total.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
      <a className="ds-skip" href="#main">Skip to main content</a>
      <Header />
      <div className="ds-wrap">
        <div className="ds-layout ds-layout--full ds-layout--spacious">
          <main id="main">
            <nav aria-label="Breadcrumb">
              <ol className="ds-crumbs">
                <li>
                  <a href="/">Home</a>
                </li>
                <li>
                  <span aria-current="page">Pricing</span>
                </li>
              </ol>
            </nav>
            <section className="ds-hero ds-hero--center ds-dots-host ds-dots-host--page" id="top" aria-labelledby="h1">
              <canvas className="ds-dots" data-ds-dots="" aria-hidden="true"></canvas>
              <div className="ds-hero-copy">
                <h1 className="ds-hero-title" id="h1">
                  Transparent Pricing,
                  {' '}
                  <span>No Hidden Charges</span>
                </h1>
                <p className="ds-hero-lead">
                  {"Simple, affordable pricing for equity, F&O, currency and commodity trading, with every charge listed below."}
                </p>
                <p className="ds-hero-price">
                  <b>₹11</b>
                  <span>per executed order</span>
                  <small>or 2.5% of the order value, if that is lower</small>
                </p>
                <form className="ds-hero-form" action="https://stocks-onboarding.indiabullssecurities.com" method="post">
                  <div className="ds-field">
                    <label htmlFor="hero-mobile">Mobile number</label>
                    <div className="ds-field-control">
                      <span className="ds-field-prefix" id="hero-mobile-cc">+91</span>
                      <input id="hero-mobile" name="mobile" type="tel" inputMode="numeric" autoComplete="tel-national" pattern={"[6-9][0-9]{9}"} maxLength={10} placeholder="10-digit mobile number" title="A 10-digit Indian mobile number" required aria-describedby="hero-mobile-cc" />
                    </div>
                  </div>
                  <button className="ds-button ds-button--primary" type="submit">Open free Demat account</button>
                </form>
              </div>
              <dl className="ds-hero-facts">
                <div>
                  <dt>Account opening</dt>
                  <dd>₹0</dd>
                </div>
                <div>
                  <dt>AMC a month + GST</dt>
                  <dd>₹25</dd>
                </div>
                <div>
                  <dt>Inactive account fee</dt>
                  <dd>₹0</dd>
                </div>
                <div>
                  <dt>DP charge + GST</dt>
                  <dd>₹20</dd>
                </div>
              </dl>
            </section>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#segments">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Pricing</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#segments">Brokerage</a>
                  <a href="#charges">All charges</a>
                  <a href="#demat-charges">Demat charges</a>
                  <a href="#example">Example</a>
                  <a href="#charges-explained">Charges explained</a>
                  <a href="#why-indiabulls">Why us</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="segments">
              <h2>Brokerage by Segment</h2>
              <p className="ds-prose">The same brokerage in every segment. Taxes and exchange fees are added to it.</p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text" role="region" aria-label="Brokerage and STT by segment at Indiabulls Securities" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Brokerage and STT by segment at Indiabulls Securities</caption>
                    <thead>
                      <tr>
                        <th scope="col">Segment</th>
                        <th scope="col" className="ds-web-only">Brokerage</th>
                        <th scope="col">STT / CTT</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          Equity delivery
                          <small className="ds-phone-only">
                            <b>₹11</b>
                            {' '}
                            per executed order, or 2.5% if lower
                          </small>
                        </th>
                        <td className="ds-web-only">
                          <b>₹11</b>
                          {' '}
                          per executed order, or 2.5% if lower
                        </td>
                        <td>0.1% on buy and sell</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Equity intraday
                          <small className="ds-phone-only">
                            <b>₹11</b>
                            {' '}
                            per executed order, or 2.5% if lower
                          </small>
                        </th>
                        <td className="ds-web-only">
                          <b>₹11</b>
                          {' '}
                          per executed order, or 2.5% if lower
                        </td>
                        <td>0.025% on the sell side</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Futures (equity)
                          <small className="ds-phone-only">
                            <b>₹11</b>
                            {' '}
                            per executed order, or 2.5% if lower
                          </small>
                        </th>
                        <td className="ds-web-only">
                          <b>₹11</b>
                          {' '}
                          per executed order, or 2.5% if lower
                        </td>
                        <td>0.05% on the sell side</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Options (equity)
                          <small className="ds-phone-only">
                            <b>₹11</b>
                            {' '}
                            per executed order, or 2.5% if lower
                          </small>
                        </th>
                        <td className="ds-web-only">
                          <b>₹11</b>
                          {' '}
                          per executed order, or 2.5% if lower
                        </td>
                        <td>0.15% on the sell side, on the premium</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Currency futures
                          <small className="ds-phone-only">
                            <b>₹11</b>
                            {' '}
                            per executed order, or 2.5% if lower
                          </small>
                        </th>
                        <td className="ds-web-only">
                          <b>₹11</b>
                          {' '}
                          per executed order, or 2.5% if lower
                        </td>
                        <td>None</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Currency options
                          <small className="ds-phone-only">
                            <b>₹11</b>
                            {' '}
                            per executed order, or 2.5% if lower
                          </small>
                        </th>
                        <td className="ds-web-only">
                          <b>₹11</b>
                          {' '}
                          per executed order, or 2.5% if lower
                        </td>
                        <td>None</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Commodity futures
                          <small className="ds-phone-only">
                            <b>₹11</b>
                            {' '}
                            per executed order, or 2.5% if lower
                          </small>
                        </th>
                        <td className="ds-web-only">
                          <b>₹11</b>
                          {' '}
                          per executed order, or 2.5% if lower
                        </td>
                        <td>0.01% on the sell side</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Commodity options
                          <small className="ds-phone-only">
                            <b>₹11</b>
                            {' '}
                            per executed order, or 2.5% if lower
                          </small>
                        </th>
                        <td className="ds-web-only">
                          <b>₹11</b>
                          {' '}
                          per executed order, or 2.5% if lower
                        </td>
                        <td>0.05% on the sell side</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                See every charge for each segment
                {' '}
                <a className="ds-link" href="#charges">below</a>
                , or work out the cost of a trade with the
                {' '}
                <a className="ds-link" href="/calculators/brokerage-calculator">brokerage calculator</a>
                .
              </p>
            </section>
            <section className="ds-section" id="charges">
              <h2>All Charges by Segment</h2>
              <p className="ds-prose">
                Brokerage, taxes and fees for each segment. Choose a segment to see its charges.
              </p>
              <div className="ds-tabs" role="tablist" aria-label="Segment">
                <button role="tab" id="ch-t-equity" aria-selected="true" aria-controls="ch-p-equity" data-value="equity">Equity</button>
                <button role="tab" id="ch-t-currency" aria-selected="false" aria-controls="ch-p-currency" tabIndex={-1} data-value="currency">Currency</button>
                <button role="tab" id="ch-t-commodity" aria-selected="false" aria-controls="ch-p-commodity" tabIndex={-1} data-value="commodity">Commodity</button>
              </div>
              <div role="tabpanel" id="ch-p-equity" aria-labelledby="ch-t-equity" tabIndex={0}>
                <div className="ds-card ds-card--flush">
                  <div className="ds-table ds-table--text ds-table--wide" role="region" aria-label="Equity charges at Indiabulls Securities" tabIndex={0}>
                    <table>
                      <caption className="ds-sr-only">Equity charges at Indiabulls Securities</caption>
                      <thead>
                        <tr>
                          <th scope="col">Charge</th>
                          <th scope="col">Equity delivery</th>
                          <th scope="col">Equity intraday</th>
                          <th scope="col">Futures</th>
                          <th scope="col">Options</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">Brokerage</th>
                          <td>₹11 per executed order, or 2.5% if lower</td>
                          <td>₹11 per executed order, or 2.5% if lower</td>
                          <td>₹11 per executed order, or 2.5% if lower</td>
                          <td>₹11 per executed order, or 2.5% if lower</td>
                        </tr>
                        <tr>
                          <th scope="row">STT / CTT</th>
                          <td>0.1% on buy and sell</td>
                          <td>0.025% on the sell side</td>
                          <td>0.05% on the sell side</td>
                          <td>0.15% on the sell side, on the premium</td>
                        </tr>
                        <tr>
                          <th scope="row">Transaction charges</th>
                          <td>
                            NSE 0.00307%
                            <br />
                            BSE 0.00375%
                          </td>
                          <td>
                            NSE 0.00307%
                            <br />
                            BSE 0.00375%
                          </td>
                          <td>
                            NSE 0.00183%
                            <br />
                            BSE 0
                          </td>
                          <td>
                            NSE 0.03553% on the premium
                            <br />
                            BSE 0.0325% on the premium
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">GST</th>
                          <td>18% on brokerage, SEBI and transaction charges</td>
                          <td>18% on brokerage, SEBI and transaction charges</td>
                          <td>18% on brokerage, SEBI and transaction charges</td>
                          <td>18% on brokerage, SEBI and transaction charges</td>
                        </tr>
                        <tr>
                          <th scope="row">SEBI charges</th>
                          <td>₹10 per crore</td>
                          <td>₹10 per crore</td>
                          <td>₹10 per crore</td>
                          <td>₹10 per crore</td>
                        </tr>
                        <tr>
                          <th scope="row">Stamp duty</th>
                          <td>0.015% (₹1,500 per crore) on the buy side</td>
                          <td>0.003% (₹300 per crore) on the buy side</td>
                          <td>0.002% (₹200 per crore) on the buy side</td>
                          <td>0.003% (₹300 per crore) on the buy side</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div role="tabpanel" id="ch-p-currency" aria-labelledby="ch-t-currency" tabIndex={0}>
                <div className="ds-card ds-card--flush">
                  <div className="ds-table ds-table--text ds-table--wide" role="region" aria-label="Currency charges at Indiabulls Securities" tabIndex={0}>
                    <table>
                      <caption className="ds-sr-only">Currency charges at Indiabulls Securities</caption>
                      <thead>
                        <tr>
                          <th scope="col">Charge</th>
                          <th scope="col">Currency futures</th>
                          <th scope="col">Currency options</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">Brokerage</th>
                          <td>₹11 per executed order, or 2.5% if lower</td>
                          <td>₹11 per executed order, or 2.5% if lower</td>
                        </tr>
                        <tr>
                          <th scope="row">STT / CTT</th>
                          <td>None</td>
                          <td>None</td>
                        </tr>
                        <tr>
                          <th scope="row">Transaction charges</th>
                          <td>NSE 0.0004%</td>
                          <td>NSE 0.0331%</td>
                        </tr>
                        <tr>
                          <th scope="row">GST</th>
                          <td>18% on brokerage, SEBI and transaction charges</td>
                          <td>18% on brokerage, SEBI and transaction charges</td>
                        </tr>
                        <tr>
                          <th scope="row">SEBI charges</th>
                          <td>₹10 per crore</td>
                          <td>₹10 per crore</td>
                        </tr>
                        <tr>
                          <th scope="row">Stamp duty</th>
                          <td>0.0001% on the buy side</td>
                          <td>0.0001% on the buy side</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <div role="tabpanel" id="ch-p-commodity" aria-labelledby="ch-t-commodity" tabIndex={0}>
                <div className="ds-card ds-card--flush">
                  <div className="ds-table ds-table--text ds-table--wide" role="region" aria-label="Commodity charges at Indiabulls Securities" tabIndex={0}>
                    <table>
                      <caption className="ds-sr-only">Commodity charges at Indiabulls Securities</caption>
                      <thead>
                        <tr>
                          <th scope="col">Charge</th>
                          <th scope="col">Commodity futures</th>
                          <th scope="col">Commodity options</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">Brokerage</th>
                          <td>₹11 per executed order, or 2.5% if lower</td>
                          <td>₹11 per executed order, or 2.5% if lower</td>
                        </tr>
                        <tr>
                          <th scope="row">STT / CTT</th>
                          <td>0.01% on the sell side</td>
                          <td>0.05% on the sell side</td>
                        </tr>
                        <tr>
                          <th scope="row">Transaction charges</th>
                          <td>MCX 0.00210% of the turnover</td>
                          <td>MCX 0.04180% of the turnover</td>
                        </tr>
                        <tr>
                          <th scope="row">GST</th>
                          <td>18% on brokerage, SEBI and transaction charges</td>
                          <td>18% on brokerage, SEBI and transaction charges</td>
                        </tr>
                        <tr>
                          <th scope="row">SEBI charges</th>
                          <td>₹5 per crore</td>
                          <td>₹5 per crore</td>
                        </tr>
                        <tr>
                          <th scope="row">Stamp duty</th>
                          <td>0.002% on the buy side</td>
                          <td>0.003% on the buy side</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
              <p className="ds-asof">{"Applicable in all segments of NSE (CM, F&O, CD), BSE (CM, F&O) and MCX."}</p>
            </section>
            <section className="ds-section" id="demat-charges">
              <h2>Demat Account and Other Charges</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text" role="region" aria-label="Demat account and other charges at Indiabulls Securities" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Demat account and other charges at Indiabulls Securities</caption>
                    <thead>
                      <tr>
                        <th scope="col">Charge</th>
                        <th scope="col" className="ds-web-only">When it applies</th>
                        <th scope="col">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          Account opening
                          <small className="ds-phone-only">When you open the account</small>
                        </th>
                        <td className="ds-web-only">When you open the account</td>
                        <td>
                          <b>₹0</b>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Annual maintenance (AMC)
                          <small className="ds-phone-only">Every month the account is open</small>
                        </th>
                        <td className="ds-web-only">Every month the account is open</td>
                        <td>
                          <b>₹25</b>
                          {' '}
                          + GST a month (₹300 + GST a year)
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Inactive account
                          <small className="ds-phone-only">An account with no trades</small>
                        </th>
                        <td className="ds-web-only">An account with no trades</td>
                        <td>
                          <b>No charge</b>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          DP charge
                          <small className="ds-phone-only">Shares are debited from your Demat account, as on a sale</small>
                        </th>
                        <td className="ds-web-only">Shares are debited from your Demat account, as on a sale</td>
                        <td>
                          <b>₹20</b>
                          {' '}
                          + GST per transaction
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Pledge
                          <small className="ds-phone-only">Creation, confirmation, closure or invocation</small>
                        </th>
                        <td className="ds-web-only">Creation, confirmation, closure or invocation</td>
                        <td>
                          <b>₹35</b>
                          {' '}
                          or 0.02% of the value, whichever is higher
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Margin pledge
                          <small className="ds-phone-only">Creation or closure</small>
                        </th>
                        <td className="ds-web-only">Creation or closure</td>
                        <td>
                          <b>₹15</b>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Call and Trade
                          <small className="ds-phone-only">An order placed through the Call and Trade service</small>
                        </th>
                        <td className="ds-web-only">An order placed through the Call and Trade service</td>
                        <td>
                          <b>₹50</b>
                          {' '}
                          + GST per executed order
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Opening a Demat account takes about 10 minutes and nothing is charged for it.
                {' '}
                <a className="ds-link" href="/open-demat-account">Open a Demat account</a>
                .
              </p>
            </section>
            <section className="ds-section ds-section--band" id="example">
              <h2>What a Trade Costs: An Example</h2>
              <p className="ds-prose">Every charge on one intraday round trip, added up.</p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--even" role="region" aria-label="Charges on an intraday trade of 100 shares at Indiabulls Securities" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Charges on an intraday trade of 100 shares at Indiabulls Securities</caption>
                    <thead>
                      <tr>
                        <th scope="col">Charge</th>
                        <th scope="col">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          Brokerage
                          <small>₹11 on each of the two orders (2.5% of an order would be more)</small>
                        </th>
                        <td>₹22.00</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          STT
                          <small>0.025% of the sell value, ₹51,000</small>
                        </th>
                        <td>₹12.75</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Exchange transaction charges
                          <small>NSE 0.00307% of the turnover, ₹1,01,000</small>
                        </th>
                        <td>₹3.10</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          SEBI charges
                          <small>₹10 per crore of the turnover</small>
                        </th>
                        <td>₹0.10</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Stamp duty
                          <small>0.003% of the buy value, ₹50,000</small>
                        </th>
                        <td>₹1.50</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          GST
                          <small>18% of the brokerage, SEBI and transaction charges, ₹25.20</small>
                        </th>
                        <td>₹4.54</td>
                      </tr>
                      <tr className="is-key">
                        <th scope="row">
                          Total charges
                          <small>On a turnover of ₹1,01,000</small>
                        </th>
                        <td>
                          <b>₹43.99</b>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Intraday on NSE: 100 shares bought at ₹500 and sold at ₹510, a gain of ₹1,000 before charges and ₹956.01 after them. Worked out from the rates above and rounded to the paisa; your contract note is the record.
                {' '}
                <a className="ds-link" href="/calculators/brokerage-calculator">Try your own trade</a>
                .
              </p>
            </section>
            <section className="ds-section" id="charges-explained">
              <h2>Trading Charges Explained</h2>
              <p className="ds-prose">What each line on the contract note means, and who sets it.</p>
              <ul className="ds-features ds-features--web-3 ds-features--plain">
                <li>
                  <div>
                    <h3>Brokerage</h3>
                    <p>
                      What Indiabulls charges for each executed order: ₹11, or 2.5% of the order value if that is lower. Orders under ₹440 pay the 2.5%.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>STT and CTT</h3>
                    <p>
                      The Securities Transaction Tax and the Commodities Transaction Tax. The government sets them, and they differ by segment and by buy or sell.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Exchange transaction charges</h3>
                    <p>
                      A fee on your turnover that NSE, BSE or MCX collects for matching the trade. It is the same at every broker.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>SEBI charges</h3>
                    <p>
                      A turnover fee for the market regulator: ₹10 per crore, and ₹5 per crore on commodities.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Stamp duty</h3>
                    <p>A state levy on the buy side of a trade, as a share of the value bought.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>GST</h3>
                    <p>
                      Charged at 18% on the brokerage, the SEBI charges and the exchange transaction charges, not on STT or stamp duty.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section ds-section--band" id="why-indiabulls">
              <h2>Why Trade with Indiabulls Securities</h2>
              <ul className="ds-features ds-features--web-4 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>One flat price across segments</h3>
                    <p>
                      The same ₹11 per executed order on equity delivery and intraday, futures and options, currency and commodity, and never more than 2.5% of an order.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--account-balance-wallet"></i>
                  </span>
                  <div>
                    <h3>No opening or inactivity fee</h3>
                    <p>
                      Opening the account costs nothing, and an account you do not trade in is not charged.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--visibility"></i>
                  </span>
                  <div>
                    <h3>Every charge on one page</h3>
                    <p>
                      Brokerage, taxes, exchange and SEBI fees, stamp duty and the demat fees are listed above, segment by segment.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>Work out your cost first</h3>
                    <p>
                      Put in the trade you have in mind and see the total before you place it, with the brokerage calculator.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section ds-split" id="faq">
              <div className="ds-split-intro">
                <h2>Pricing and Brokerage FAQs</h2>
                <p className="ds-prose">
                  Quick answers on brokerage, taxes and account fees. Still unsure? Call us on 022-61446300 or visit
                  {' '}
                  <a className="ds-link" href="/support">Help and Support</a>
                  .
                </p>
              </div>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What are the brokerage charges for intraday trading?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Flat ₹11 per executed order, or 2.5% of the order value if that is lower. There are no percentage-based fees on larger trades, so the brokerage stays at ₹11 however big the order is.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the brokerage for options trading?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Flat ₹11 per executed order, or 2.5% if that is lower, on equity, currency and commodity options. STT and the exchange charges on the premium are extra.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is brokerage worked out?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It is ₹11 per executed order, or 2.5% of the order value if that is lower. An order under ₹440 therefore pays 2.5% and a larger one pays ₹11. Taxes and exchange charges are added to it.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Are there any hidden charges with Indiabulls Securities?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. Statutory charges such as STT, exchange transaction charges, GST and stamp duty apply as the regulations set them, and each one is listed on this page.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is AMC, and how much does Indiabulls Securities charge?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      AMC is the fee for maintaining a Demat account. Indiabulls Securities charges ₹25 + GST a month, which is ₹300 + GST a year.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Are there any charges for inactive accounts?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. Indiabulls Securities does not charge for an inactive account, so the account suits both frequent and occasional traders.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is there any charge for Call and Trade?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. ₹50 + GST is charged for each executed order placed through the Call and Trade service.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What are DP charges, and when are they applied?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      DP (depository participant) charges are ₹20 + GST per transaction. They apply when shares are debited from your Demat account, for example when you sell them.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is GST charged on trades?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      GST is 18% of the brokerage, the SEBI charges and the exchange transaction charges added together. It is not charged on STT or stamp duty.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Which charges does Indiabulls Securities set, and which are fixed by others?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Indiabulls Securities sets the brokerage, the AMC and the Call and Trade charge. STT and CTT, exchange transaction charges, SEBI charges, stamp duty and GST are fixed by the government, the exchanges and the regulator, and are the same at every broker.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much does it cost to pledge shares?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Creating, confirming, closing or invoking a pledge costs ₹35 or 0.02% of the transaction value, whichever is higher. Creating or closing a margin pledge costs ₹15.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I work out my charges before I trade?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. Use the brokerage calculator to add the brokerage and every statutory charge for a trade and see the total.
                    </p>
                  </div>
                </details>
              </div>
            </section>
            <aside className="ds-cta ds-cta--inline ds-cta--band" aria-label="Open a demat account">
              <div>
                <h2>Start trading at ₹11 an order</h2>
                <p>
                  No account opening fee, paperless KYC in about 10 minutes and no charge on an inactive account.
                </p>
              </div>
              <a className="ds-button ds-button--primary" href="https://stocks-onboarding.indiabullssecurities.com" rel="noopener">Open free Demat account</a>
            </aside>
            <p className="ds-link-list">
              <span>Also see:</span>
              <a className="ds-link" href="/open-demat-account">Open Demat account</a>
              <a className="ds-link" href="/calculators/brokerage-calculator">Brokerage calculator</a>
              <a className="ds-link" href="/stock">Stocks A to Z</a>
              <a className="ds-link" href="/indices">All indices</a>
              <a className="ds-link" href="/blog">Learn to invest</a>
            </p>
          </main>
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
                <span aria-current="page">Pricing</span>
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
              <button role="tab" id="ft-t1" aria-selected="true" aria-controls="ft-1" data-value="similar">Popular</button>
              {' '}
              <button role="tab" id="ft-t2" aria-selected="false" aria-controls="ft-2" tabIndex={-1} data-value="calc">Calculators</button>
              {' '}
              <button role="tab" id="ft-t3" aria-selected="false" aria-controls="ft-3" tabIndex={-1} data-value="learn">Learn</button>
            </div>
            <div className="ds-footer-panel" role="tabpanel" id="ft-1" aria-labelledby="ft-t1">
              <h4>Popular</h4>
              <ul>
                <li>
                  <a href="/open-demat-account">Open Demat Account</a>
                </li>
                <li>
                  <a href="/stock">Stocks A to Z</a>
                </li>
                <li>
                  <a href="/indices">All indices</a>
                </li>
                <li>
                  <a href="/pricing">Pricing</a>
                </li>
                <li>
                  <a href="/calculators">Calculators</a>
                </li>
              </ul>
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
          <small>Brokerage per order</small>
          <b>₹11</b>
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
