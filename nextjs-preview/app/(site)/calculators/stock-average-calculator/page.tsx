import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/stock-average-calculator/index.html  (preview address /calculators/stock-average-calculator/)
export const metadata: Metadata = {
  title: "Stock Average Calculator: Average Buy Price | Indiabulls",
  description: "Free stock average calculator: enter your shares and a new purchase to see the new average buy price, total cost and change, plus a target-price guide.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/stock-average-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/stock-average-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/stock-average-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Stock Average Calculator: Average Buy Price | Indiabulls Securities",
    description: "Free stock average calculator: enter your shares and a new purchase to see the new average buy price, total cost and change, plus a target-price guide.",
    url: "https://www.indiabullssecurities.com/calculators/stock-average-calculator",
  },
  twitter: {
    card: "summary",
    title: "Stock Average Calculator: Average Buy Price | Indiabulls Securities",
    description: "Free stock average calculator: enter your shares and a new purchase to see the new average buy price, total cost and change, plus a target-price guide.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/stock-average-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/stock-average-calculator\",\n   \"name\": \"Stock Average Calculator: Average Buy Price | Indiabulls\",\n   \"description\": \"Free stock average calculator: enter your shares and a new purchase to see the new average buy price, total cost and change, plus a target-price guide.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/stock-average-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/stock-average-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/stock-average-calculator#app\",\n   \"name\": \"Stock Average Calculator\",\n   \"description\": \"Use this stock average calculator to find your new average buy price after you buy more shares of the same stock. Enter what you hold and what you are about to buy.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/stock-average-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/stock-average-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Stock Average Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/stock-average-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate the average price of shares?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Add up what you paid for every purchase and divide by the total number of shares: average = (q1 × p1 + q2 × p2) ÷ (q1 + q2). For 100 shares at ₹500 and 50 at ₹400 it is ₹70,000 ÷ 150 = ₹466.67.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the formula for the average buy price of a stock?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"New average = (shares held × average price + new shares × new price) ÷ (shares held + new shares). It is a weighted average, so a larger purchase counts for more. The calculator above uses this formula and does not include brokerage or taxes.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is averaging down in stocks?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Buying more of a share after its price has fallen below your average cost, which lowers your average. It also raises the amount invested in that stock, so it increases the loss if the price keeps falling. It is not a way to guarantee a return.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is averaging up?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Buying more of a share at a price above your average cost, which raises your average. For example, adding 100 shares at ₹600 to 100 shares at ₹500 gives an average of ₹550.00. Your break-even price is then higher than before, so the share has to rise further for you to be ahead.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How many shares do I need to buy to bring my average down to a target?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Use q2 = q1 × (p1 − T) ÷ (T − p2). To go from ₹500 to ₹470 on 100 shares when buying at ₹420 you need 60 shares. The target must lie between your old average and the new price, or it cannot be reached.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"At what price should I buy to get a target average?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"For a second buy of q2 shares, use p2 = [T × (q1 + q2) − q1 × p1] ÷ q2. To bring 100 shares at ₹500 to an average of ₹470 with another 100 shares you need a price of ₹440. Whether that price is available is a matter for the market.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does the stock average calculator include brokerage and taxes?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. It uses only the prices and share counts you enter. Brokerage, STT, stamp duty, exchange charges and GST add to your cost, so your true average is slightly higher. Check the current charges, or see the Brokerage Calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does averaging down always reduce my loss?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. It lowers the price you need to get back to for break-even, but you then hold more shares, so a further fall costs more. With 200 shares at an average of ₹450.00 a fall to ₹300 costs ₹30,000, against ₹20,000 on the original 100 shares.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I average across more than two purchases?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. Add up the cost of all purchases and divide by all the shares, or chain the calculator: use the new average and total shares as the holding, then enter the next buy. Three buys of 100 at ₹500, 50 at ₹460 and 50 at ₹420 average ₹470.00.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is the average price in my demat account the same as this result?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It can differ. Brokers and platforms may include charges, use a different rounding, or adjust for corporate actions. If the number on your statement is different, check how your broker calculates it.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do splits and bonus shares change the average price?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"They change the number of shares and the price per share together, so the total cost stays the same. A one-for-one bonus on 100 shares at ₹500 gives 200 shares at an average of ₹250. Enter the adjusted figures in the calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is averaging the same as rupee-cost averaging in a SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The arithmetic is the same, but the idea is different. A SIP buys a fixed amount at set dates whatever the price, while averaging down is a choice to buy more after a fall. See the SIP Calculator for the first.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is the stock average calculator free to use?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. It is free, needs no sign-in and runs in your browser, so the numbers you enter stay on your device. You can use it as often as you like, for any share, and try different buy sizes and prices.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Stock Average Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Stock Average Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Stock Average Calculator
                  {' '}
                  <span>Find Your Average Buy Price</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/stock-average-calculator" aria-current="page">Stock Average</a>
              <a href="/calculators/greeks-calculator">Greeks</a>
              <a href="/calculators/sip-calculator">SIP</a>
              <a href="/calculators/lumpsum-calculator">Lumpsum</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Stock Average Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is a stock average calculator</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula</a>
                  <a href="#down-up">Averaging down and up</a>
                  <a href="#size-price">Size and price of the buy</a>
                  <a href="#target">Reach a target average</a>
                  <a href="#risk">The risk of averaging down</a>
                  <a href="#points">Practical points</a>
                  <a href="#leaves-out">What it leaves out</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">Stock Average Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="avg">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">New average price</span>
                        <b data-o="head">₹466.67</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      Buying 50 more shares at ₹400 on top of 100 bought at ₹500 brings your average price to ₹466.67, ₹33.33 lower than before.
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
                          <span data-o="tl-0">Shares you hold now</span>
                          <b data-o="t-0">100</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-1">Invested so far</span>
                          <b data-o="t-1">₹50,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-2">Cost of this purchase</span>
                          <b data-o="t-2">₹20,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-3">Total shares</span>
                          <b data-o="t-3">150</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-4">Total invested</span>
                          <b data-o="t-4">₹70,000</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-5">Change in your average price</span>
                          <b data-o="t-5">−₹33.33 (−6.67%)</b>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-slider">
                      <label htmlFor="c-q1">Shares you hold</label>
                      <div className="ds-field-control">
                        <input id="c-q1" type="number" inputMode="decimal" step="any" min="1" max="1000000" defaultValue="100" data-in="q1" />
                        <span className="ds-field-suffix">Qty</span>
                      </div>
                      <input type="range" aria-label="Shares you hold, slider" min="0" max="1000" step="1" defaultValue="333" data-log="" aria-valuetext="100" style={{"--p": "33.30%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1</span>
                        <span>10,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-p1">Your average buy price</label>
                      <small className="ds-slider-hint" data-o="hint-p1"></small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-p1" type="number" inputMode="decimal" step="any" min="1" max="100000" defaultValue="500" data-in="p1" />
                      </div>
                      <input type="range" aria-label="Your average buy price, slider" min="0" max="1000" step="1" defaultValue="540" data-log="" aria-valuetext="500" style={{"--p": "54.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1</span>
                        <span>₹1,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-q2">Shares you buy now</label>
                      <div className="ds-field-control">
                        <input id="c-q2" type="number" inputMode="decimal" step="any" min="1" max="1000000" defaultValue="50" data-in="q2" />
                        <span className="ds-field-suffix">Qty</span>
                      </div>
                      <input type="range" aria-label="Shares you buy now, slider" min="0" max="1000" step="1" defaultValue="283" data-log="" aria-valuetext="50" style={{"--p": "28.30%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1</span>
                        <span>10,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-p2">Price you buy at</label>
                      <small className="ds-slider-hint" data-o="hint-p2"></small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-p2" type="number" inputMode="decimal" step="any" min="1" max="100000" defaultValue="400" data-in="p2" />
                      </div>
                      <input type="range" aria-label="Price you buy at, slider" min="0" max="1000" step="1" defaultValue="520" data-log="" aria-valuetext="400" style={{"--p": "52.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1</span>
                        <span>₹1,00,000</span>
                      </small>
                    </div>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"avg\",\"inputs\":[{\"k\":\"q1\",\"f\":\"num\",\"min\":1,\"max\":1000000,\"val\":100},{\"k\":\"p1\",\"f\":\"inr\",\"min\":1,\"max\":100000,\"val\":500},{\"k\":\"q2\",\"f\":\"num\",\"min\":1,\"max\":1000000,\"val\":50},{\"k\":\"p2\",\"f\":\"inr\",\"min\":1,\"max\":100000,\"val\":400}],\"head\":\"{hl}\",\"hf\":\"inr2\",\"sentence\":\"Buying {q2} more shares at {p2} on top of {q1} bought at {p1} brings your average price to {head}, {chg} {dir} than before.\"}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. The average price counts the price and the number of shares you enter. Brokerage, taxes and other charges are not included. This is a calculation tool and does not suggest buying or selling any share. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this stock average calculator to find your new average buy price after you buy more shares of the same stock. Enter what you hold and what you are about to buy.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is a Stock Average Calculator?</h2>
              <p className="ds-prose">
                A stock average calculator works out your average buy price when you buy the same share more than once, at different prices. It weights each purchase by the number of shares, so a large buy moves the average more than a small one. Many people use it before placing an order, to see what a second purchase would do to the price they have to get back to.
              </p>
              <p className="ds-prose">
                Say you hold 100 shares bought at ₹500 and you buy 50 more at ₹400. You hold 150 shares that cost ₹70,000 in all, so the new average is
                {' '}
                <b>₹466.67</b>
                , which is ₹33.33 lower than before.
              </p>
              <p className="ds-asof">
                A lower average does not make a share a better buy. It only changes the price at which you break even. The calculator does not look at the market, and nothing on this page is a suggestion to buy or sell.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the Stock Average Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Enter what you hold</b>
                    <p>
                      The number of shares you own and the average price you paid. If you bought once, this is just that price.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the new purchase</b>
                    <p>
                      The number of shares you plan to buy now and the price you expect to pay for them.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the new average</b>
                    <p>
                      The calculator shows the total shares, the total invested and your new average price.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Check the change</b>
                    <p>
                      It also shows how much the average moved, in rupees and as a percentage of your old average.
                    </p>
                  </div>
                </li>
              </ol>
              <p className="ds-prose">
                To add a third or fourth purchase, enter the new average and the total shares as the shares you hold, then add the next buy.
              </p>
            </section>
            <section className="ds-section" id="formula">
              <h2>Average Price Formula: How to Calculate Average Cost of Shares</h2>
              <p className="ds-prose">The new average is the total money spent divided by the total shares held:</p>
              <p className="ds-card ds-calculator-formula">
                New average = (q
                <sub>1</sub>
                {' '}
                × p
                <sub>1</sub>
                {' '}
                + q
                <sub>2</sub>
                {' '}
                × p
                <sub>2</sub>
                ) ÷ (q
                <sub>1</sub>
                {' '}
                + q
                <sub>2</sub>
                )
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>
                      q
                      <sub>1</sub>
                    </b>
                    {' '}
                    and
                    {' '}
                    <b>
                      p
                      <sub>1</sub>
                    </b>
                    {' '}
                    are the shares you hold and your average price.
                  </li>
                  <li>
                    <b>
                      q
                      <sub>2</sub>
                    </b>
                    {' '}
                    and
                    {' '}
                    <b>
                      p
                      <sub>2</sub>
                    </b>
                    {' '}
                    are the shares you buy now and their price.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                Worked out: (100 × ₹500 + 50 × ₹400) ÷ (100 + 50) = ₹70,000 ÷ 150 =
                {' '}
                <b>₹466.67</b>
                . The calculator uses the price and share count you enter; brokerage, taxes and other charges are not included.
              </p>
              <h3>More than two purchases</h3>
              <p className="ds-prose">
                The same formula works for any number of buys: add up every purchase’s cost and divide by every share. Done one buy at a time, the running average after each purchase is:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Running average price over three purchases" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Running average price over three purchases</caption>
                    <thead>
                      <tr>
                        <th scope="col">Purchase</th>
                        <th scope="col">Shares bought</th>
                        <th scope="col">Price</th>
                        <th scope="col">Total shares</th>
                        <th scope="col">Average after</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Purchase 1</th>
                        <td>100</td>
                        <td>₹500</td>
                        <td>100</td>
                        <td>₹500.00</td>
                      </tr>
                      <tr>
                        <th scope="row">Purchase 2</th>
                        <td>50</td>
                        <td>₹460</td>
                        <td>150</td>
                        <td>₹486.67</td>
                      </tr>
                      <tr>
                        <th scope="row">Purchase 3</th>
                        <td>50</td>
                        <td>₹420</td>
                        <td>200</td>
                        <td>₹470.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The result, ₹470.00, is the same whether you add the buys one at a time or all at once.
              </p>
            </section>
            <section className="ds-section" id="down-up">
              <h2>Averaging Down vs Averaging Up</h2>
              <p className="ds-prose">
                <b>Averaging down</b>
                {' '}
                means buying more of a share after its price has fallen below your average, which pulls your average cost down.
                {' '}
                <b>Averaging up</b>
                {' '}
                means buying more at a price above your average, which pushes it up. Either way the new average always lies between your old average and the new price, and closer to the price of the larger lot.
              </p>
              <p className="ds-prose">
                Here is a holding of 100 shares at ₹500 with a second buy of another 100 shares at different prices:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="New average price after buying 100 more shares at different prices, starting from 100 shares at 500 rupees" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      New average price after buying 100 more shares at different prices, starting from 100 shares at 500 rupees
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Price of second buy</th>
                        <th scope="col">What it is</th>
                        <th scope="col">Cost of second buy</th>
                        <th scope="col">New average</th>
                        <th scope="col">Change in average</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹350</th>
                        <td>Averaging down</td>
                        <td>₹35,000</td>
                        <td>₹425.00</td>
                        <td>−₹75.00 (−15.00%)</td>
                      </tr>
                      <tr>
                        <th scope="row">₹400</th>
                        <td>Averaging down</td>
                        <td>₹40,000</td>
                        <td>₹450.00</td>
                        <td>−₹50.00 (−10.00%)</td>
                      </tr>
                      <tr>
                        <th scope="row">₹450</th>
                        <td>Averaging down</td>
                        <td>₹45,000</td>
                        <td>₹475.00</td>
                        <td>−₹25.00 (−5.00%)</td>
                      </tr>
                      <tr>
                        <th scope="row">₹500</th>
                        <td>Same price</td>
                        <td>₹50,000</td>
                        <td>₹500.00</td>
                        <td>₹0.00 (0.00%)</td>
                      </tr>
                      <tr>
                        <th scope="row">₹550</th>
                        <td>Averaging up</td>
                        <td>₹55,000</td>
                        <td>₹525.00</td>
                        <td>₹25.00 (5.00%)</td>
                      </tr>
                      <tr>
                        <th scope="row">₹600</th>
                        <td>Averaging up</td>
                        <td>₹60,000</td>
                        <td>₹550.00</td>
                        <td>₹50.00 (10.00%)</td>
                      </tr>
                      <tr>
                        <th scope="row">₹650</th>
                        <td>Averaging up</td>
                        <td>₹65,000</td>
                        <td>₹575.00</td>
                        <td>₹75.00 (15.00%)</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                When the second buy is the same size as the first, the new average is exactly halfway between the two prices.
              </p>
            </section>
            <section className="ds-section" id="size-price">
              <h2>How the Average Moves With the Size and Price of Your Second Buy</h2>
              <p className="ds-prose">
                Two things move the average: how many shares you add and the price you add them at. The table starts from 100 shares at ₹500 and shows the new average for different second buys.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="New average price for different sizes and prices of a second buy" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">New average price for different sizes and prices of a second buy</caption>
                    <thead>
                      <tr>
                        <th scope="col">Second buy</th>
                        <th scope="col">₹400</th>
                        <th scope="col">₹450</th>
                        <th scope="col">₹550</th>
                        <th scope="col">₹600</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">25 shares</th>
                        <td>₹480.00</td>
                        <td>₹490.00</td>
                        <td>₹510.00</td>
                        <td>₹520.00</td>
                      </tr>
                      <tr>
                        <th scope="row">50 shares</th>
                        <td>₹466.67</td>
                        <td>₹483.33</td>
                        <td>₹516.67</td>
                        <td>₹533.33</td>
                      </tr>
                      <tr>
                        <th scope="row">100 shares</th>
                        <td>₹450.00</td>
                        <td>₹475.00</td>
                        <td>₹525.00</td>
                        <td>₹550.00</td>
                      </tr>
                      <tr>
                        <th scope="row">200 shares</th>
                        <td>₹433.33</td>
                        <td>₹466.67</td>
                        <td>₹533.33</td>
                        <td>₹566.67</td>
                      </tr>
                      <tr>
                        <th scope="row">400 shares</th>
                        <td>₹420.00</td>
                        <td>₹460.00</td>
                        <td>₹540.00</td>
                        <td>₹580.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                Read along a row and the average moves further as the price gets further from ₹500. Read down a column and it moves further as you buy more shares. The same ₹40,000 can buy 100 shares at ₹400 or 80 at ₹500, so the size of the buy depends on the price too.
              </p>
              <p className="ds-asof">
                Averaging down has a limit. Even a very large buy can only take the average close to the new price, never below it.
              </p>
            </section>
            <section className="ds-section" id="target">
              <h2>What Price or How Many Shares Do You Need to Reach a Target Average?</h2>
              <p className="ds-prose">
                You can also work backwards from the average you want. Two rearrangements of the formula answer the two usual questions. To find the
                {' '}
                <b>price</b>
                {' '}
                a second buy of q
                <sub>2</sub>
                {' '}
                shares must be at to reach a target average T:
              </p>
              <p className="ds-card ds-calculator-formula">
                p
                <sub>2</sub>
                {' '}
                = [ T × (q
                <sub>1</sub>
                {' '}
                + q
                <sub>2</sub>
                ) − q
                <sub>1</sub>
                {' '}
                × p
                <sub>1</sub>
                {' '}
                ] ÷ q
                <sub>2</sub>
              </p>
              <p className="ds-prose">
                To find the
                {' '}
                <b>number of shares</b>
                {' '}
                to buy at a price p
                <sub>2</sub>
                {' '}
                to reach T:
              </p>
              <p className="ds-card ds-calculator-formula">
                q
                <sub>2</sub>
                {' '}
                = q
                <sub>1</sub>
                {' '}
                × (p
                <sub>1</sub>
                {' '}
                − T) ÷ (T − p
                <sub>2</sub>
                )
              </p>
              <p className="ds-prose">
                Worked out: holding 100 shares at ₹500 and wanting an average of ₹470, buying 100 shares needs a price of ₹440 (₹94,000 total less ₹50,000 already spent, over 100 shares). If the price is ₹420 instead, you need 100 × (500 − 470) ÷ (470 − 420) =
                {' '}
                <b>60 shares</b>
                . Check: ₹50,000 + 60 × ₹420 = ₹75,200, over 160 shares, is ₹470.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Price a second buy must be at to reach a target average, starting from 100 shares at 500 rupees" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Price a second buy must be at to reach a target average, starting from 100 shares at 500 rupees
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Target average</th>
                        <th scope="col">Buy 50 shares at</th>
                        <th scope="col">Buy 100 shares at</th>
                        <th scope="col">Buy 200 shares at</th>
                        <th scope="col">Buy 400 shares at</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹490</th>
                        <td>₹470</td>
                        <td>₹480</td>
                        <td>₹485</td>
                        <td>₹488</td>
                      </tr>
                      <tr>
                        <th scope="row">₹480</th>
                        <td>₹440</td>
                        <td>₹460</td>
                        <td>₹470</td>
                        <td>₹475</td>
                      </tr>
                      <tr>
                        <th scope="row">₹470</th>
                        <td>₹410</td>
                        <td>₹440</td>
                        <td>₹455</td>
                        <td>₹463</td>
                      </tr>
                      <tr>
                        <th scope="row">₹460</th>
                        <td>₹380</td>
                        <td>₹420</td>
                        <td>₹440</td>
                        <td>₹450</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Shares to buy to reach a target average, starting from 100 shares at 500 rupees" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Shares to buy to reach a target average, starting from 100 shares at 500 rupees</caption>
                    <thead>
                      <tr>
                        <th scope="col">Price you buy at</th>
                        <th scope="col">For an average of ₹480</th>
                        <th scope="col">For an average of ₹460</th>
                        <th scope="col">For an average of ₹440</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹450</th>
                        <td>67</td>
                        <td>400</td>
                        <td>Not possible</td>
                      </tr>
                      <tr>
                        <th scope="row">₹400</th>
                        <td>25</td>
                        <td>67</td>
                        <td>150</td>
                      </tr>
                      <tr>
                        <th scope="row">₹350</th>
                        <td>16</td>
                        <td>37</td>
                        <td>67</td>
                      </tr>
                      <tr>
                        <th scope="row">₹300</th>
                        <td>12</td>
                        <td>25</td>
                        <td>43</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                A target that is not between the price you buy at and your old average cannot be reached, because the new average always lies between the two. The share counts are rounded up to a whole share.
              </p>
            </section>
            <section className="ds-section" id="risk">
              <h2>The Risk of Averaging Down: A Neutral Look</h2>
              <p className="ds-prose">
                Averaging down lowers your break-even price, so the share has to rise less for you to get your money back. It also means you hold more shares of a stock that has fallen, which raises the amount you have at stake. Both things are true at once. The table shows the gain or loss on 100 shares bought at ₹500, against the same holding after a further 100 shares at ₹400 (average ₹450.00).
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Gain or loss at different later prices, before brokerage and taxes" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Gain or loss at different later prices, before brokerage and taxes</caption>
                    <thead>
                      <tr>
                        <th scope="col">Price later</th>
                        <th scope="col">Keep 100 shares (average ₹500)</th>
                        <th scope="col">Buy 100 more at ₹400 (average ₹450.00)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹300</th>
                        <td>−₹20,000</td>
                        <td>−₹30,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹350</th>
                        <td>−₹15,000</td>
                        <td>−₹20,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹400</th>
                        <td>−₹10,000</td>
                        <td>−₹10,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹450</th>
                        <td>−₹5,000</td>
                        <td>₹0</td>
                      </tr>
                      <tr>
                        <th scope="row">₹500</th>
                        <td>₹0</td>
                        <td>+₹10,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹550</th>
                        <td>+₹5,000</td>
                        <td>+₹20,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>If the price recovers</b>
                    , the lower average means a smaller rise gets you back to even, and the extra shares add to the gain.
                  </li>
                  <li>
                    <b>If the price keeps falling</b>
                    , the loss is larger than it would have been without the second buy, because you hold twice the shares.
                  </li>
                  <li>
                    <b>The average says nothing about direction.</b>
                    {' '}
                    A stock can keep falling for a long time, and a low average cost does not change what it is worth now.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                Some investors set a limit before they begin, such as the most they are willing to put into one stock, so that a second buy is a planned decision and not a reaction. The
                {' '}
                <a className="ds-link" href="/calculators/margin-calculator">{"F&O Margin Calculator"}</a>
                {' '}
                and
                {' '}
                <a className="ds-link" href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                {' '}
                help you see the cost of a position before you take it.
              </p>
              <p className="ds-asof">
                Investing in shares carries a risk of loss, and you can lose part or all of what you invest. This page explains arithmetic. It does not advise you to buy, hold or sell.
              </p>
            </section>
            <section className="ds-section" id="points">
              <h2>Practical Points When You Average a Holding</h2>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--check-circle"></i>
                  </span>
                  <div>
                    <h3>Decide the amount first</h3>
                    <p>
                      Work out how much you are willing to hold in one stock before the first buy. It is easier to stay within a limit you set in advance.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--account-balance-wallet"></i>
                  </span>
                  <div>
                    <h3>Count the charges</h3>
                    <p>
                      Every purchase carries brokerage, taxes and other charges, so your true cost per share is a little higher than the price. The
                      {' '}
                      <a className="ds-link" href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                      {' '}
                      shows them for a trade.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--info"></i>
                  </span>
                  <div>
                    <h3>Compare with your statement</h3>
                    <p>
                      Your broker’s average price can differ from this result if it includes charges or adjusts for a split or bonus. Check the statement for the figure it uses.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--calendar-month"></i>
                  </span>
                  <div>
                    <h3>Keep your purchase dates</h3>
                    <p>
                      The holding period of each purchase decides how its gain is taxed. Keep a record of every buy and check the current tax rules.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>Spread over time</h3>
                    <p>
                      Buying a fixed amount at regular intervals, as in a
                      {' '}
                      <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                      , is a different idea from averaging down after a fall. It is planned in advance, not decided by the price.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--edit"></i>
                  </span>
                  <div>
                    <h3>Allow for splits and bonuses</h3>
                    <p>
                      A split or bonus changes your share count and your average price. A one-for-one bonus on 100 shares bought at ₹500 gives 200 shares at an average of ₹250. Enter the adjusted figures.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the Stock Average Calculator Leaves Out</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>Brokerage, taxes and charges.</b>
                    {' '}
                    Only the price and share count you enter are used. Brokerage, STT, stamp duty, exchange charges and GST are not included. Check the current charges.
                  </li>
                  <li>
                    <b>Tax on gains.</b>
                    {' '}
                    The calculator does not work out tax. Check the current tax rules for the holding period of each purchase.
                  </li>
                  <li>
                    <b>Corporate actions.</b>
                    {' '}
                    Splits, bonus issues, rights issues and dividends are not applied. Enter figures already adjusted for them.
                  </li>
                  <li>
                    <b>Other prices.</b>
                    {' '}
                    It does not know the market price, so it does not show a profit or a loss on the holding.
                  </li>
                  <li>
                    <b>Selling.</b>
                    {' '}
                    It works for buys of the same share. It does not work out the profit on a partial sale.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>Stock Average Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>How do I calculate the average price of shares?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Add up what you paid for every purchase and divide by the total number of shares: average = (q1 × p1 + q2 × p2) ÷ (q1 + q2). For 100 shares at ₹500 and 50 at ₹400 it is ₹70,000 ÷ 150 = ₹466.67.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the formula for the average buy price of a stock?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      New average = (shares held × average price + new shares × new price) ÷ (shares held + new shares). It is a weighted average, so a larger purchase counts for more. The calculator above uses this formula and does not include brokerage or taxes.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is averaging down in stocks?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Buying more of a share after its price has fallen below your average cost, which lowers your average. It also raises the amount invested in that stock, so it increases the loss if the price keeps falling. It is not a way to guarantee a return.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is averaging up?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Buying more of a share at a price above your average cost, which raises your average. For example, adding 100 shares at ₹600 to 100 shares at ₹500 gives an average of ₹550.00. Your break-even price is then higher than before, so the share has to rise further for you to be ahead.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How many shares do I need to buy to bring my average down to a target?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Use q2 = q1 × (p1 − T) ÷ (T − p2). To go from ₹500 to ₹470 on 100 shares when buying at ₹420 you need 60 shares. The target must lie between your old average and the new price, or it cannot be reached.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>At what price should I buy to get a target average?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      For a second buy of q2 shares, use p2 = [T × (q1 + q2) − q1 × p1] ÷ q2. To bring 100 shares at ₹500 to an average of ₹470 with another 100 shares you need a price of ₹440. Whether that price is available is a matter for the market.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does the stock average calculator include brokerage and taxes?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. It uses only the prices and share counts you enter. Brokerage, STT, stamp duty, exchange charges and GST add to your cost, so your true average is slightly higher. Check the current charges, or see the
                      {' '}
                      <a className="ds-link" href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                      .
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does averaging down always reduce my loss?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. It lowers the price you need to get back to for break-even, but you then hold more shares, so a further fall costs more. With 200 shares at an average of ₹450.00 a fall to ₹300 costs ₹30,000, against ₹20,000 on the original 100 shares.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I average across more than two purchases?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. Add up the cost of all purchases and divide by all the shares, or chain the calculator: use the new average and total shares as the holding, then enter the next buy. Three buys of 100 at ₹500, 50 at ₹460 and 50 at ₹420 average ₹470.00.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is the average price in my demat account the same as this result?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It can differ. Brokers and platforms may include charges, use a different rounding, or adjust for corporate actions. If the number on your statement is different, check how your broker calculates it.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do splits and bonus shares change the average price?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      They change the number of shares and the price per share together, so the total cost stays the same. A one-for-one bonus on 100 shares at ₹500 gives 200 shares at an average of ₹250. Enter the adjusted figures in the calculator.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is averaging the same as rupee-cost averaging in a SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The arithmetic is the same, but the idea is different. A SIP buys a fixed amount at set dates whatever the price, while averaging down is a choice to buy more after a fall. See the
                      {' '}
                      <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                      {' '}
                      for the first.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is the stock average calculator free to use?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. It is free, needs no sign-in and runs in your browser, so the numbers you enter stay on your device. You can use it as often as you like, for any share, and try different buy sizes and prices.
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
                  <h3>Trading Calculators</h3>
                </div>
                <ul className="ds-calculator-list">
                  <li>
                    <a href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/margin-calculator">{"F&O Margin Calculator"}</a>
                  </li>
                  <li>
                    <a href="/calculators/greeks-calculator">Greeks Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/mtf-calculator">MTF Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/option-value-calculator">Option Value Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/position-size-calculator">Position Size Calculator</a>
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
                <h3>Trading Calculators</h3>
              </div>
              <ul className="ds-calculator-list">
                <li>
                  <a href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                </li>
                <li>
                  <a href="/calculators/margin-calculator">{"F&O Margin Calculator"}</a>
                </li>
                <li>
                  <a href="/calculators/greeks-calculator">Greeks Calculator</a>
                </li>
                <li>
                  <a href="/calculators/mtf-calculator">MTF Calculator</a>
                </li>
                <li>
                  <a href="/calculators/option-value-calculator">Option Value Calculator</a>
                </li>
                <li>
                  <a href="/calculators/position-size-calculator">Position Size Calculator</a>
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
                <span aria-current="page">Stock Average Calculator</span>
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
