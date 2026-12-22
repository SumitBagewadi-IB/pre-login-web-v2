import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/position-size-calculator/index.html  (preview address /calculators/position-size-calculator/)
export const metadata: Metadata = {
  title: "Position Size Calculator: Units for Your Risk | Indiabulls",
  description: "Free position size calculator: enter capital, risk percent, entry and stop-loss to see the units to buy or sell, the loss at the stop and profit at target.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators/position-size-calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators/position-size-calculator",
      "x-default": "https://www.indiabullssecurities.com/calculators/position-size-calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Position Size Calculator: Units for Your Risk | Indiabulls Securities",
    description: "Free position size calculator: enter capital, risk percent, entry and stop-loss to see the units to buy or sell, the loss at the stop and profit at target.",
    url: "https://www.indiabullssecurities.com/calculators/position-size-calculator",
  },
  twitter: {
    card: "summary",
    title: "Position Size Calculator: Units for Your Risk | Indiabulls Securities",
    description: "Free position size calculator: enter capital, risk percent, entry and stop-loss to see the units to buy or sell, the loss at the stop and profit at target.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/position-size-calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/position-size-calculator\",\n   \"name\": \"Position Size Calculator: Units for Your Risk | Indiabulls\",\n   \"description\": \"Free position size calculator: enter capital, risk percent, entry and stop-loss to see the units to buy or sell, the loss at the stop and profit at target.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/position-size-calculator#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators/position-size-calculator#app\"\n   }\n  },\n  {\n   \"@type\": \"WebApplication\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/position-size-calculator#app\",\n   \"name\": \"Position Size Calculator\",\n   \"description\": \"Use this position size calculator to turn the loss you are willing to take on a trade into a number of units: enter your capital, the percent you risk, the entry price and the stop-loss, and read the position size, the loss at the stop and the profit at your target.\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators/position-size-calculator\",\n   \"applicationCategory\": \"FinanceApplication\",\n   \"operatingSystem\": \"Any\",\n   \"browserRequirements\": \"Requires JavaScript\",\n   \"inLanguage\": \"en-IN\",\n   \"isAccessibleForFree\": true,\n   \"offers\": {\n    \"@type\": \"Offer\",\n    \"price\": \"0\",\n    \"priceCurrency\": \"INR\"\n   },\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators/position-size-calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Position Size Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators/position-size-calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is a position size calculator?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It works out how many units to buy or sell so that the loss at your stop-loss stays within an amount you set. You enter capital, the percent you risk, the entry price and the stop-loss, and it gives the units, the position value and the loss and profit at the stop and the target.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate position size for a stock?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Money at risk = capital × risk percent. Risk per unit = entry price − stop-loss price. Units = money at risk ÷ risk per unit, rounded down. With ₹5,00,000, 1%, an entry of ₹500 and a stop-loss at ₹480, that is ₹5,000 ÷ ₹20 = 250 units.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How many shares can I buy with ₹5 lakh and 1% risk?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It depends on the stop-loss. The money at risk is ₹5,000. With a stop-loss ₹10 below the entry you can take 500 shares, at ₹20 below 250, and at ₹40 below 125. A wider stop-loss means fewer shares.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the position sizing formula?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Units = (capital × risk percent ÷ 100) ÷ |entry price − stop-loss price|, rounded down to a whole unit. The loss at the stop-loss is then units × the risk per unit, which is at or just below the money at risk. Position value is units × the entry price.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much of my capital should I risk on one trade?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No figure suits everyone, and this calculator does not give one. It shows how the units change with the percent: 125 units at 0.5%, 250 at 1% and 500 at 2% in the example. Some traders choose a small fraction of capital per trade; the choice is yours.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I work out position size for futures and options?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Work out the units as usual, then divide by the lot size and round down to whole lots. For 250 units and a lot of 75, that is 3 lots, or 225 units. If one lot already risks more than you chose, the answer is zero lots. Check the current lot size first.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What reward to risk ratio should I use?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"There is no right ratio. A higher ratio puts the target further away and lowers the win rate you need to break even, but a distant target is reached less often. The ratio sets the price of the target; your own analysis decides whether the target is realistic.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What win rate do I need to break even at 2 to 1?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"At a reward to risk of 2 to 1, you break even at 1 ÷ (1 + 2) = 33.33% wins, before charges. At 1 to 1 it is 50%, and at 3 to 1 it is 25%. Charges and slippage raise these figures a little, and this is arithmetic, not a forecast.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I calculate position size for a short sale?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The same way, with the sides flipped: the stop-loss sits above the entry, and the target below. The risk per unit is the stop-loss minus the entry. With a sell at ₹500 and a stop-loss at ₹520 the risk is ₹20 a unit and the units are 250. Check the current rules for short positions.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What if the position value is more than my capital?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"It means the stop-loss is close enough that the units cost more than you have. At a stop-loss of ₹498 the example allows 2,500 units worth ₹12,50,000, more than ₹5,00,000. You would need margin or a smaller risk, and the margin rules are your broker’s.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does the position size calculator include brokerage?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. It works on the prices you enter and does not subtract brokerage, STT, exchange charges, stamp duty, GST or slippage. These make the real loss larger and the real profit smaller. The Brokerage Calculator works out the charges for a trade.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I lose more than the money at risk?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. A stop-loss may fill at a worse price in a fast market or after a gap. A stop-loss at ₹480 that fills at ₹470 costs ₹7,500 on 250 units, not ₹5,000. Charges add to it. Sizing cannot control the fill price.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What if my stop-loss is above the entry price for a buy?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The calculator still uses the distance between the two prices, but it tells you that for a buy the stop-loss should sit below the entry, and for a sell above it. A stop-loss on the wrong side would not limit a loss, so check your inputs first.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does a tighter stop-loss let me buy more units?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes, because the risk per unit is smaller: ₹5 a unit allows 1,000 units, against 250 at ₹20. But a tight stop-loss is hit more easily, and each hit adds charges. The money at risk stays the same; only the units change.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Position Size Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Position Size Calculator">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Position Size Calculator
                  {' '}
                  <span>Units for the Risk You Choose</span>
                </h1>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Related calculators">
              <a href="/calculators/position-size-calculator" aria-current="page">Position Size</a>
              <a href="/calculators/brokerage-calculator">Brokerage</a>
              <a href="/calculators/margin-calculator">{"F&O Margin"}</a>
              <a href="/calculators/stock-average-calculator">Stock Average</a>
              <a href="/calculators/option-value-calculator">Option Value</a>
            </nav>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calculator">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Position Size Calculator</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#calculator">Calculator</a>
                  <a href="#what-is">What is a position size calculator</a>
                  <a href="#risk-first">Risk first</a>
                  <a href="#how-to">How to use it</a>
                  <a href="#formula">Formula and worked example</a>
                  <a href="#risk-percent">Units by risk percent</a>
                  <a href="#capital">Units by capital</a>
                  <a href="#stop-distance">Effect of the stop-loss distance</a>
                  <a href="#lots">Lot sizes in futures and options</a>
                  <a href="#reward-risk">Reward to risk</a>
                  <a href="#win-rate">Break-even win rate</a>
                  <a href="#losing-streak">Losses in a row</a>
                  <a href="#long-short">Long versus short</a>
                  <a href="#slippage">Gaps and slippage</a>
                  <a href="#costs">Effect of charges</a>
                  <a href="#mistakes">Mistakes to avoid</a>
                  <a href="#leaves-out">What it leaves out</a>
                  <a href="#next">Related calculators</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="calculator">
              <h2 className="ds-sr-only">Position Size Calculator</h2>
              <div className="ds-card ds-calculator" data-ds-calculator="possize">
                <div className="ds-calculator-body">
                  <div className="ds-calculator-panel">
                    <div className="ds-calculator-top">
                      <p className="ds-calculator-head">
                        <span data-o="head-label">Units you can take</span>
                        <b data-o="head">250</b>
                      </p>
                      <button className="ds-button ds-button--secondary ds-button--sm" type="button" data-ds-calc-reset="">Reset</button>
                    </div>
                    <p className="ds-calculator-note" data-o="sentence" aria-live="polite">
                      With ₹5,00,000 of capital and 1% of it at risk (₹5,000.00), a buy at ₹500.00 with a stop-loss at ₹480.00 (a risk of ₹20.00 a unit) allows 250 units: a position of ₹1,25,000.00. You lose about ₹5,000.00 if the stop is hit and make about ₹10,000.00 at a target of ₹540.00.
                    </p>
                    <div className="ds-calculator-out">
                      <div className="ds-calculator-split" data-split="">
                        <div className="ds-bar ds-bar--split" role="img" aria-label="Loss at the stop ₹5,000.00, Profit at the target ₹10,000.00">
                          <i style={{"--v": "33.33%"}}></i>
                          <i style={{"--v": "66.67%"}}></i>
                        </div>
                        <ul className="ds-legend">
                          <li className="ds-legend--1">
                            <span className="ds-legend-name" data-o="sn-0">Loss at the stop</span>
                            <b className="ds-legend-value" data-o="sv-0">₹5,000.00</b>
                          </li>
                          <li className="ds-legend--2">
                            <span className="ds-legend-name" data-o="sn-1">Profit at the target</span>
                            <b className="ds-legend-value" data-o="sv-1">₹10,000.00</b>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-0">Money at risk</span>
                          <b data-o="t-0">₹5,000.00</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-1">Risk per unit (entry to stop)</span>
                          <b data-o="t-1">₹20.00</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-2">Units you can take</span>
                          <b data-o="t-2">250</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-3">Position value</span>
                          <b data-o="t-3">₹1,25,000.00</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-4">Position as a share of your capital</span>
                          <b data-o="t-4">25%</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-5">Target price</span>
                          <b data-o="t-5">₹540.00</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-6">Loss if the stop is hit</span>
                          <b data-o="t-6">₹5,000.00</b>
                        </p>
                        <p className="ds-calculator-sum">
                          <span data-o="tl-7">Profit at the target</span>
                          <b data-o="t-7">₹10,000.00</b>
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="ds-calculator-in">
                    <div className="ds-field">
                      <span className="ds-field-label">Direction</span>
                      <div className="ds-chips ds-chips--fill" role="group" aria-label="Direction" data-seg="dir">
                        <button type="button" aria-pressed="true" data-value="long">Buy (long)</button>
                        <button type="button" aria-pressed="false" data-value="short">Sell (short)</button>
                      </div>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-cap">Trading capital</label>
                      <small className="ds-slider-hint" data-o="hint-cap">₹5 lakh</small>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-cap" type="number" inputMode="decimal" step="any" min="10000" max="100000000" defaultValue="500000" data-in="cap" />
                      </div>
                      <input type="range" aria-label="Trading capital, slider" min="0" max="1000" step="1" defaultValue="425" data-log="" aria-valuetext="500000" style={{"--p": "42.50%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹10,000</span>
                        <span>₹10,00,00,000</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-risk">Risk on this trade</label>
                      <div className="ds-field-control">
                        <input id="c-risk" type="number" inputMode="decimal" step="any" min="0.1" max="10" defaultValue="1" data-in="risk" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                      <input type="range" aria-label="Risk on this trade, slider" min="0.1" max="10" step="0.1" defaultValue="1" style={{"--p": "9.09%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>0.1%</span>
                        <span>10%</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-entry">Entry price</label>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-entry" type="number" inputMode="decimal" step="any" min="1" max="100000" defaultValue="500" data-in="entry" />
                      </div>
                      <input type="range" aria-label="Entry price, slider" min="0" max="1000" step="1" defaultValue="540" data-log="" aria-valuetext="500" style={{"--p": "54.00%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1.00</span>
                        <span>₹1,00,000.00</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-stop">Stop-loss price</label>
                      <div className="ds-field-control">
                        <span className="ds-field-prefix">₹</span>
                        <input id="c-stop" type="number" inputMode="decimal" step="any" min="1" max="100000" defaultValue="480" data-in="stop" />
                      </div>
                      <input type="range" aria-label="Stop-loss price, slider" min="0" max="1000" step="1" defaultValue="536" data-log="" aria-valuetext="480" style={{"--p": "53.60%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>₹1.00</span>
                        <span>₹1,00,000.00</span>
                      </small>
                    </div>
                    <div className="ds-slider">
                      <label htmlFor="c-rr">Reward to risk</label>
                      <div className="ds-field-control">
                        <input id="c-rr" type="number" inputMode="decimal" step="any" min="1" max="10" defaultValue="2" data-in="rr" />
                        <span className="ds-field-suffix">x</span>
                      </div>
                      <input type="range" aria-label="Reward to risk, slider" min="1" max="10" step="0.5" defaultValue="2" style={{"--p": "11.11%"}} />
                      <small className="ds-slider-ends" aria-hidden="true">
                        <span>1</span>
                        <span>10</span>
                      </small>
                    </div>
                  </div>
                </div>
                <script type="application/json" data-ds-calc-spec="" dangerouslySetInnerHTML={{ __html: "{\"kind\":\"possize\",\"inputs\":[{\"k\":\"dir\",\"t\":\"seg\",\"val\":\"long\"},{\"k\":\"cap\",\"f\":\"inr\",\"min\":10000,\"max\":100000000,\"val\":500000},{\"k\":\"risk\",\"f\":\"pct\",\"min\":0.1,\"max\":10,\"val\":1},{\"k\":\"entry\",\"f\":\"inr2\",\"min\":1,\"max\":100000,\"val\":500},{\"k\":\"stop\",\"f\":\"inr2\",\"min\":1,\"max\":100000,\"val\":480},{\"k\":\"rr\",\"f\":\"num\",\"min\":1,\"max\":10,\"val\":2}],\"head\":\"{hl}\",\"hf\":\"num\",\"sentence\":\"With {cap} of capital and {risk} of it at risk ({rm}), a {dirw} at {entry} with a stop-loss at {stop} (a risk of {dist} a unit) allows {head} units: a position of {pos}. You lose about {loss} if the stop is hit and make about {rew} at a target of {tgt}.{over}\",\"alt\":\"A stop-loss for a {dirw} should sit {wd} the entry price. This uses the distance between the two prices, {dist} a unit, and allows {head} units: a position of {pos}.{over}\"}" }} />
              </div>
              <p className="ds-asof">
                Estimates only. The result works on the prices you enter and leaves out brokerage and other charges, slippage, lot sizes, margin rules and tax. It does not choose your stop-loss or say whether to take a trade. Risking a fixed percent is a risk-management idea, not a guarantee against loss. Trading carries a risk of loss. Last updated 17 Dec 2026.
              </p>
              <p className="ds-prose">
                Use this position size calculator to turn the loss you are willing to take on a trade into a number of units: enter your capital, the percent you risk, the entry price and the stop-loss, and read the position size, the loss at the stop and the profit at your target.
              </p>
            </section>
            <section className="ds-section" id="what-is">
              <h2>What Is a Position Size Calculator?</h2>
              <p className="ds-prose">
                A position size calculator answers one question before you place a trade: how many units can I buy or sell if I lose no more than a set amount when my stop-loss is hit? It starts from the loss, not from the price. You decide the part of your capital you are prepared to lose on the trade, the calculator measures the gap between your entry and your stop-loss, and the number of units follows.
              </p>
              <p className="ds-prose">
                For example, with ₹5,00,000 of trading capital and 1% at risk, the money at risk is
                {' '}
                <b>₹5,000</b>
                . A buy at ₹500 with a stop-loss at ₹480 risks ₹20 on each unit, so the position is
                {' '}
                <b>250 units</b>
                {' '}
                (₹5,000 ÷ ₹20), a value of ₹1,25,000. If the stop-loss is hit you lose about ₹5,000. If the price reaches a target at 2 times the risk, ₹540, you make about ₹10,000.
              </p>
              <p className="ds-prose">
                The same 250 units would be a very different risk with a stop-loss ₹80 away: the loss would be ₹20,000. The stop-loss distance is what ties the number of units to the loss, which is why the calculator asks for it.
              </p>
              <p className="ds-asof">
                The ₹5,00,000, the 1%, the ₹500 and the ₹480 are inputs to show the arithmetic. They are not a recommendation, not the price of any share and not a rule for how much to risk. Enter your own numbers.
              </p>
            </section>
            <section className="ds-section" id="risk-first">
              <h2>Start From the Loss You Can Afford</h2>
              <p className="ds-prose">
                Most beginners start from the other end: they pick a share, pick a quantity and only then ask what a fall would cost. Position sizing reverses the order. The calculator works in four steps, and the loss is fixed in the first:
              </p>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--shield"></i>
                  </span>
                  <div>
                    <h3>Money at risk</h3>
                    <p>
                      Your capital × the percent you choose. This is the most the trade should cost you if the stop-loss works as planned. With ₹5,00,000 and 1% it is ₹5,000.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>Risk per unit</h3>
                    <p>
                      The gap between your entry price and your stop-loss price. A buy at ₹500 with a stop-loss at ₹480 risks ₹20 on every unit.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--candlestick-chart"></i>
                  </span>
                  <div>
                    <h3>Units</h3>
                    <p>
                      Money at risk ÷ risk per unit, rounded down to a whole unit. Here 250 units. A wider stop-loss gives fewer units, a tighter one gives more.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>Target and reward</h3>
                    <p>
                      Entry plus the reward to risk ratio × the risk per unit gives the target. At 2 to 1 the target is ₹540 and the profit there is ₹10,000.
                    </p>
                  </div>
                </li>
              </ul>
              <p className="ds-prose">
                Notice what the calculator does not ask: whether the trade is a good one. The entry, the stop-loss and the target come from your own analysis. The calculator only keeps the size of the loss in line with the figure you chose.
              </p>
            </section>
            <section className="ds-section" id="how-to">
              <h2>How to Use the Position Size Calculator</h2>
              <ol className="ds-steps ds-steps--stack">
                <li>
                  <div>
                    <b>Choose buy or sell</b>
                    <p>
                      Buy (long) if you gain when the price rises, sell (short) if you gain when it falls. This decides on which side of the entry the stop-loss and the target sit.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter your trading capital</b>
                    <p>
                      The money you treat as the base for risk. It can be the funds in your trading account or a part of them. The percent below is worked out on this number.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the percent you risk on this trade</b>
                    <p>
                      The part of that capital you accept losing if the stop-loss is hit. The calculator does not suggest a figure; the table below shows how the units change with it.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the entry price and the stop-loss price</b>
                    <p>
                      For a buy, the stop-loss sits below the entry; for a sell, above it. The calculator uses the distance between the two prices.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Enter the reward to risk ratio</b>
                    <p>
                      How far the target is from the entry, in multiples of the risk per unit. At 2, the target is twice as far as the stop-loss.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <b>Read the result</b>
                    <p>
                      Units, position value, the position as a share of your capital, the target price, the loss at the stop-loss and the profit at the target. If the position value is above your capital, the calculator says it needs margin or a smaller risk.
                    </p>
                  </div>
                </li>
              </ol>
              <p className="ds-prose">
                If you place the stop-loss on the wrong side of the entry (above it for a buy, below it for a sell), the calculator still works on the distance between the two prices and tells you where the stop-loss should sit. That is a prompt to check your inputs, not a sign that the trade works.
              </p>
            </section>
            <section className="ds-section" id="formula">
              <h2>Position Size Formula and a Worked Example</h2>
              <p className="ds-prose">
                Everything comes from the money at risk and the distance to the stop-loss. The result is rounded down, so the loss at the stop-loss never goes above the money at risk:
              </p>
              <p className="ds-card ds-calculator-formula">
                {"Money at risk = capital × risk percent ÷ 100     Risk per unit = | entry − stop-loss |"}
              </p>
              <p className="ds-card ds-calculator-formula">
                {"Units = money at risk ÷ risk per unit, rounded down     Position value = units × entry"}
              </p>
              <p className="ds-card ds-calculator-formula">
                {"Target = entry ± reward to risk × risk per unit     Loss at the stop = units × risk per unit"}
              </p>
              <p className="ds-prose">
                Worked out for ₹5,00,000 of capital, 1% at risk, a buy at ₹500, a stop-loss at ₹480 and a reward to risk ratio of 2:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The position size example, line by line" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The position size example, line by line</caption>
                    <thead>
                      <tr>
                        <th scope="col">Line</th>
                        <th scope="col">Value</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Money at risk</th>
                        <td>₹5,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">Risk per unit (entry to stop)</th>
                        <td>₹20.00</td>
                      </tr>
                      <tr>
                        <th scope="row">Units you can take</th>
                        <td>250</td>
                      </tr>
                      <tr>
                        <th scope="row">Position value</th>
                        <td>₹1,25,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">Position as a share of your capital</th>
                        <td>25%</td>
                      </tr>
                      <tr>
                        <th scope="row">Target price</th>
                        <td>₹540.00</td>
                      </tr>
                      <tr>
                        <th scope="row">Loss if the stop is hit</th>
                        <td>₹5,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">Profit at the target</th>
                        <td>₹10,000.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The money at risk is ₹5,00,000 × 1% = ₹5,000. Dividing by ₹20 gives exactly 250 units here. When the division does not come out even, the calculator rounds down, so you are never asked to risk more than you chose. The target is ₹500 + 2 × ₹20 = ₹540, and the profit there is 250 × ₹40 = ₹10,000.
              </p>
              <p className="ds-prose">
                The position is 25% of the capital, though only 1% of it is at risk. The two are different things: the position value is what you buy, the money at risk is what you lose if the stop-loss works.
              </p>
              <p className="ds-asof">
                For a sell, the stop-loss sits above the entry and the target below it. The target is never shown below zero.
              </p>
            </section>
            <section className="ds-section" id="risk-percent">
              <h2>How the Units Change With the Percent You Risk</h2>
              <p className="ds-prose">
                The table shows what different percents at risk do to the same trade: a buy at ₹500 with a stop-loss at ₹480 and a 2 to 1 target, on ₹5,00,000 of capital. Double the percent and the units double with it. Some traders choose a small fraction of their capital for each trade, so that one loss is a small dent; the table only shows the arithmetic and does not say what any trader should choose.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Money at risk, units, position and profit at the target, by percent of capital at risk" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Money at risk, units, position and profit at the target, by percent of capital at risk
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Risk on the trade</th>
                        <th scope="col">Money at risk</th>
                        <th scope="col">Units</th>
                        <th scope="col">Position value</th>
                        <th scope="col">Position as a share of capital</th>
                        <th scope="col">Profit at the target</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">0.5%</th>
                        <td>₹2,500.00</td>
                        <td>125</td>
                        <td>₹62,500.00</td>
                        <td>12.5%</td>
                        <td>₹5,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">1%</th>
                        <td>₹5,000.00</td>
                        <td>250</td>
                        <td>₹1,25,000.00</td>
                        <td>25%</td>
                        <td>₹10,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">2%</th>
                        <td>₹10,000.00</td>
                        <td>500</td>
                        <td>₹2,50,000.00</td>
                        <td>50%</td>
                        <td>₹20,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">3%</th>
                        <td>₹15,000.00</td>
                        <td>750</td>
                        <td>₹3,75,000.00</td>
                        <td>75%</td>
                        <td>₹30,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">5%</th>
                        <td>₹25,000.00</td>
                        <td>1,250</td>
                        <td>₹6,25,000.00</td>
                        <td>125%</td>
                        <td>₹50,000.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                At 5% the position is 125% of the capital: more than the capital itself, so it would need margin. The calculator says so in its sentence when that happens.
              </p>
              <h3>Units by risk percent and stop-loss distance</h3>
              <p className="ds-prose">
                A tighter stop-loss gives more units for the same risk, a wider one gives fewer. The table keeps the entry at ₹500 for a buy and moves the stop-loss below it.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Units by percent of capital at risk and stop-loss distance, for ₹5,00,000 of capital and an entry of ₹500" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Units by percent of capital at risk and stop-loss distance, for ₹5,00,000 of capital and an entry of ₹500
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Risk on the trade</th>
                        <th scope="col">₹5 away</th>
                        <th scope="col">₹10 away</th>
                        <th scope="col">₹20 away</th>
                        <th scope="col">₹40 away</th>
                        <th scope="col">₹50 away</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">0.5% of capital</th>
                        <td>500</td>
                        <td>250</td>
                        <td>125</td>
                        <td>62</td>
                        <td>50</td>
                      </tr>
                      <tr>
                        <th scope="row">1% of capital</th>
                        <td>1,000</td>
                        <td>500</td>
                        <td>250</td>
                        <td>125</td>
                        <td>100</td>
                      </tr>
                      <tr>
                        <th scope="row">2% of capital</th>
                        <td>2,000</td>
                        <td>1,000</td>
                        <td>500</td>
                        <td>250</td>
                        <td>200</td>
                      </tr>
                      <tr>
                        <th scope="row">3% of capital</th>
                        <td>3,000</td>
                        <td>1,500</td>
                        <td>750</td>
                        <td>375</td>
                        <td>300</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Risking a fixed percent of capital is a common risk-management idea. It limits the loss on one trade if the stop-loss works. It does not stop losses, and it does not make a losing approach profitable.
              </p>
            </section>
            <section className="ds-section" id="capital">
              <h2>How the Units Change With Your Capital</h2>
              <p className="ds-prose">
                Capital sets the money at risk, so a larger account allows more units for the same percent and the same stop-loss. The table keeps the trade the same (a buy at ₹500, stop-loss ₹480) and changes only the capital and the percent at risk.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Units by trading capital and percent at risk, for an entry of ₹500 and a stop-loss of ₹480" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Units by trading capital and percent at risk, for an entry of ₹500 and a stop-loss of ₹480
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Trading capital</th>
                        <th scope="col">0.5% at risk</th>
                        <th scope="col">1% at risk</th>
                        <th scope="col">2% at risk</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹1,00,000</th>
                        <td>25</td>
                        <td>50</td>
                        <td>100</td>
                      </tr>
                      <tr>
                        <th scope="row">₹2,50,000</th>
                        <td>62</td>
                        <td>125</td>
                        <td>250</td>
                      </tr>
                      <tr>
                        <th scope="row">₹5,00,000</th>
                        <td>125</td>
                        <td>250</td>
                        <td>500</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10,00,000</th>
                        <td>250</td>
                        <td>500</td>
                        <td>1,000</td>
                      </tr>
                      <tr>
                        <th scope="row">₹25,00,000</th>
                        <td>625</td>
                        <td>1,250</td>
                        <td>2,500</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                On ₹1,00,000 at 0.5% the money at risk is ₹500, which at ₹20 a unit allows only 25 units. A small account has little room for a wide stop-loss, and the rounding down matters more.
              </p>
            </section>
            <section className="ds-section" id="stop-distance">
              <h2>The Stop-Loss Distance Sets the Position</h2>
              <p className="ds-prose">
                With the money at risk fixed at ₹5,000, moving the stop-loss changes the number of units, the position value and the profit at the target. The table keeps the entry at ₹500, the risk at 1% and the target at 2 to 1.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Units, position and profit at the target for different stop-loss prices (a buy at ₹500)" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Units, position and profit at the target for different stop-loss prices (a buy at ₹500)
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Stop-loss price</th>
                        <th scope="col">Risk per unit</th>
                        <th scope="col">Units</th>
                        <th scope="col">Position value</th>
                        <th scope="col">Position as a share of capital</th>
                        <th scope="col">Fits in your capital?</th>
                        <th scope="col">Profit at the target</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹498</th>
                        <td>₹2.00</td>
                        <td>2,500</td>
                        <td>₹12,50,000.00</td>
                        <td>250%</td>
                        <td>Needs margin or a smaller risk</td>
                        <td>₹10,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹495</th>
                        <td>₹5.00</td>
                        <td>1,000</td>
                        <td>₹5,00,000.00</td>
                        <td>100%</td>
                        <td>Yes</td>
                        <td>₹10,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹490</th>
                        <td>₹10.00</td>
                        <td>500</td>
                        <td>₹2,50,000.00</td>
                        <td>50%</td>
                        <td>Yes</td>
                        <td>₹10,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹480</th>
                        <td>₹20.00</td>
                        <td>250</td>
                        <td>₹1,25,000.00</td>
                        <td>25%</td>
                        <td>Yes</td>
                        <td>₹10,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹460</th>
                        <td>₹40.00</td>
                        <td>125</td>
                        <td>₹62,500.00</td>
                        <td>12.5%</td>
                        <td>Yes</td>
                        <td>₹10,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">₹400</th>
                        <td>₹100.00</td>
                        <td>50</td>
                        <td>₹25,000.00</td>
                        <td>5%</td>
                        <td>Yes</td>
                        <td>₹10,000.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>A tight stop-loss gives a large position.</b>
                    {' '}
                    At ₹498 the risk is ₹2 a unit, so 2,500 units are allowed, a position of ₹12,50,000 which is 250% of the capital. That needs margin, and a stop-loss that close is easily hit by ordinary price movement.
                  </li>
                  <li>
                    <b>A wide stop-loss gives a small position.</b>
                    {' '}
                    At ₹400 the risk is ₹100 a unit and only 50 units are allowed, a position of ₹25,000. The loss is still ₹5,000 if the stop-loss is hit.
                  </li>
                  <li>
                    <b>The loss at the stop-loss stays near the money at risk.</b>
                    {' '}
                    Only the units change. The profit at the target changes with the units, since the target is a multiple of the risk per unit.
                  </li>
                </ul>
              </div>
              <p className="ds-prose">
                Where to put the stop-loss is a decision for your own analysis of the price and the risk. This calculator takes the stop-loss as given and does not suggest one.
              </p>
            </section>
            <section className="ds-section" id="lots">
              <h2>Futures and Options: Round Down to Whole Lots</h2>
              <p className="ds-prose">
                Shares trade in single units, but futures and options trade in lots, a fixed number of units that the exchange sets and can change. The calculator gives units, not lots, so you round the result down to a whole number of lots yourself. Check the current lot size of the contract on the exchange before you do.
              </p>
              <p className="ds-prose">
                Take the 250 units from the example and a lot size of 75 (an input here, not a contract quote). 250 ÷ 75 is 3.33, so you round down to
                {' '}
                <b>3 lots</b>
                , which is 225 units. The loss at the stop-loss is then 225 × ₹20 = ₹4,500, which is 90% of the ₹5,000 at risk. The rest of the allowance goes unused, because a part lot cannot be traded.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The 250 units from the example rounded down to whole lots, for different lot sizes" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      The 250 units from the example rounded down to whole lots, for different lot sizes
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Lot size (units)</th>
                        <th scope="col">Whole lots</th>
                        <th scope="col">Units</th>
                        <th scope="col">Loss at the stop</th>
                        <th scope="col">Share of money at risk used</th>
                        <th scope="col">Note</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">25</th>
                        <td>10</td>
                        <td>250</td>
                        <td>₹5,000</td>
                        <td>100%</td>
                        <td>₹1,25,000 position</td>
                      </tr>
                      <tr>
                        <th scope="row">50</th>
                        <td>5</td>
                        <td>250</td>
                        <td>₹5,000</td>
                        <td>100%</td>
                        <td>₹1,25,000 position</td>
                      </tr>
                      <tr>
                        <th scope="row">75</th>
                        <td>3</td>
                        <td>225</td>
                        <td>₹4,500</td>
                        <td>90%</td>
                        <td>₹1,12,500 position</td>
                      </tr>
                      <tr>
                        <th scope="row">100</th>
                        <td>2</td>
                        <td>200</td>
                        <td>₹4,000</td>
                        <td>80%</td>
                        <td>₹1,00,000 position</td>
                      </tr>
                      <tr>
                        <th scope="row">200</th>
                        <td>1</td>
                        <td>200</td>
                        <td>₹4,000</td>
                        <td>80%</td>
                        <td>₹1,00,000 position</td>
                      </tr>
                      <tr>
                        <th scope="row">400</th>
                        <td>0</td>
                        <td>0</td>
                        <td>₹0</td>
                        <td>0%</td>
                        <td>One lot loses ₹8,000 at the stop, more than the ₹5,000 at risk</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                When one lot is already more than you chose to risk, the answer is zero lots, not one. With a lot of 400 units, the stop-loss would have to be within ₹12.50 of the entry for one lot to fit in ₹5,000 (money at risk ÷ lot size). With a lot of 75 units the limit is ₹66.67. Otherwise the choices are a larger capital, a larger percent at risk or a smaller contract, and each of those is your decision.
              </p>
              <p className="ds-card ds-calculator-formula">
                {"Lots = units ÷ lot size, rounded down     Widest stop-loss for one lot = money at risk ÷ lot size"}
              </p>
              <p className="ds-asof">
                For options, the entry and the stop-loss are premiums, and a premium can move much faster than the price of the underlying. Buying an option risks the premium paid; selling needs margin and the loss can be large. Use the
                {' '}
                <a className="ds-link" href="/calculators/option-value-calculator">Option Value Calculator</a>
                {' '}
                to see how a premium is built, and the
                {' '}
                <a className="ds-link" href="/calculators/margin-calculator">{"F&O Margin Calculator"}</a>
                {' '}
                for margin. Options trading carries a high risk of loss.
              </p>
            </section>
            <section className="ds-section" id="reward-risk">
              <h2>The Reward to Risk Ratio and Your Target</h2>
              <p className="ds-prose">
                The reward to risk ratio compares what you stand to make at the target with what you stand to lose at the stop-loss. At 2 to 1 the target is twice as far from the entry as the stop-loss, so the profit at the target is twice the loss at the stop-loss. The calculator turns the ratio into a price and a profit:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Target price and profit at the target for different reward to risk ratios (a buy at ₹500, stop-loss ₹480, 250 units)" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Target price and profit at the target for different reward to risk ratios (a buy at ₹500, stop-loss ₹480, 250 units)
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Reward to risk</th>
                        <th scope="col">Target price</th>
                        <th scope="col">Loss if the stop is hit</th>
                        <th scope="col">Profit at the target</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">1 to 1</th>
                        <td>₹520.00</td>
                        <td>₹5,000.00</td>
                        <td>₹5,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">1.5 to 1</th>
                        <td>₹530.00</td>
                        <td>₹5,000.00</td>
                        <td>₹7,500.00</td>
                      </tr>
                      <tr>
                        <th scope="row">2 to 1</th>
                        <td>₹540.00</td>
                        <td>₹5,000.00</td>
                        <td>₹10,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">3 to 1</th>
                        <td>₹560.00</td>
                        <td>₹5,000.00</td>
                        <td>₹15,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">4 to 1</th>
                        <td>₹580.00</td>
                        <td>₹5,000.00</td>
                        <td>₹20,000.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                A higher ratio means a target further away, and a target further away is reached less often. The ratio says nothing about how likely the target is. That is the next question.
              </p>
            </section>
            <section className="ds-section" id="win-rate">
              <h2>Break-Even Win Rate and Expectancy</h2>
              <p className="ds-prose">
                If every winning trade makes rr times what every losing trade costs, you need to win a certain share of your trades just to come out even, before charges. Call the win rate w. Over many trades you break even when:
              </p>
              <p className="ds-card ds-calculator-formula">{"w × rr = (1 − w) × 1     so     break-even win rate = 1 ÷ (1 + rr)"}</p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The win rate at which a trader breaks even, for different reward to risk ratios (before charges)" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      The win rate at which a trader breaks even, for different reward to risk ratios (before charges)
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Reward to risk</th>
                        <th scope="col">Break-even win rate</th>
                        <th scope="col">Share of trades that can lose</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">0.5 to 1</th>
                        <td>66.67%</td>
                        <td>33.33%</td>
                      </tr>
                      <tr>
                        <th scope="row">1 to 1</th>
                        <td>50%</td>
                        <td>50%</td>
                      </tr>
                      <tr>
                        <th scope="row">1.5 to 1</th>
                        <td>40%</td>
                        <td>60%</td>
                      </tr>
                      <tr>
                        <th scope="row">2 to 1</th>
                        <td>33.33%</td>
                        <td>66.67%</td>
                      </tr>
                      <tr>
                        <th scope="row">3 to 1</th>
                        <td>25%</td>
                        <td>75%</td>
                      </tr>
                      <tr>
                        <th scope="row">4 to 1</th>
                        <td>20%</td>
                        <td>80%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                At 2 to 1, the break-even win rate is 33.33%: you can lose about two trades in three and still break even before charges. At 1 to 1 it is 50%. At 0.5 to 1 it is 66.67%. Charges and slippage push the true figure higher.
              </p>
              <h3>Expectancy: the average result of a trade</h3>
              <p className="ds-prose">
                Expectancy is the average profit or loss per trade if a given win rate and ratio held over many trades. It is the win rate × the profit at the target, minus the loss rate × the loss at the stop-loss. The table uses the ₹5,000 loss and the profit at the target of the example, so it is in rupees for this trade:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Average result of one trade for different win rates and reward to risk ratios, with ₹5,000 at risk (arithmetic, before charges)" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Average result of one trade for different win rates and reward to risk ratios, with ₹5,000 at risk (arithmetic, before charges)
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Win rate</th>
                        <th scope="col">1 to 1</th>
                        <th scope="col">1.5 to 1</th>
                        <th scope="col">2 to 1</th>
                        <th scope="col">3 to 1</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">30%</th>
                        <td>−₹2,000</td>
                        <td>−₹1,250</td>
                        <td>−₹500</td>
                        <td>₹1,000</td>
                      </tr>
                      <tr>
                        <th scope="row">40%</th>
                        <td>−₹1,000</td>
                        <td>₹0</td>
                        <td>₹1,000</td>
                        <td>₹3,000</td>
                      </tr>
                      <tr>
                        <th scope="row">50%</th>
                        <td>₹0</td>
                        <td>₹1,250</td>
                        <td>₹2,500</td>
                        <td>₹5,000</td>
                      </tr>
                      <tr>
                        <th scope="row">60%</th>
                        <td>₹1,000</td>
                        <td>₹2,500</td>
                        <td>₹4,000</td>
                        <td>₹7,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                For instance, at a 40% win rate and 2 to 1, ten trades with four wins and six losses give 4 × ₹10,000 − 6 × ₹5,000 = ₹10,000, or ₹1,000 a trade. In terms of the money at risk, that is 0.20 times ₹5,000 on each trade.
              </p>
              <p className="ds-asof">
                This table is arithmetic on assumed win rates, not a forecast. Nobody knows their win rate in advance, a past win rate may not repeat, and real trades do not arrive in neat sequences. A positive number here does not mean a strategy will earn money.
              </p>
            </section>
            <section className="ds-section" id="losing-streak">
              <h2>Why Many Traders Keep the Risk Small</h2>
              <p className="ds-prose">
                A fixed percent of your capital shrinks as the capital shrinks, which is one reason some traders pick a small percent. The table shows what is left of ₹5,00,000 after a number of losses in a row, if each loss is the whole money at risk and the next trade risks the same percent of what remains. It is arithmetic, not a prediction of how many losses will come.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Capital left after losses in a row, by percent risked on each trade" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Capital left after losses in a row, by percent risked on each trade</caption>
                    <thead>
                      <tr>
                        <th scope="col">Risk on each trade</th>
                        <th scope="col">After 5 losses</th>
                        <th scope="col">After 10 losses</th>
                        <th scope="col">After 20 losses</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">0.5% of capital</th>
                        <td>₹4,87,624</td>
                        <td>₹4,75,555</td>
                        <td>₹4,52,305</td>
                      </tr>
                      <tr>
                        <th scope="row">1% of capital</th>
                        <td>₹4,75,495</td>
                        <td>₹4,52,191</td>
                        <td>₹4,08,953</td>
                      </tr>
                      <tr>
                        <th scope="row">2% of capital</th>
                        <td>₹4,51,960</td>
                        <td>₹4,08,536</td>
                        <td>₹3,33,804</td>
                      </tr>
                      <tr>
                        <th scope="row">5% of capital</th>
                        <td>₹3,86,890</td>
                        <td>₹2,99,368</td>
                        <td>₹1,79,243</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                A loss is also harder to recover than it looks, because the gain is on a smaller base. The gain needed to get back to where you started is the loss ÷ (100 − loss):
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The gain needed to recover a fall in capital" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">The gain needed to recover a fall in capital</caption>
                    <thead>
                      <tr>
                        <th scope="col">Fall in capital</th>
                        <th scope="col">Gain needed to recover</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">5%</th>
                        <td>5.26%</td>
                      </tr>
                      <tr>
                        <th scope="row">10%</th>
                        <td>11.11%</td>
                      </tr>
                      <tr>
                        <th scope="row">20%</th>
                        <td>25%</td>
                      </tr>
                      <tr>
                        <th scope="row">30%</th>
                        <td>42.86%</td>
                      </tr>
                      <tr>
                        <th scope="row">50%</th>
                        <td>100%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                A 50% fall needs a 100% gain. Keeping each trade small gives you more trades to learn from before a run of losses becomes serious. What counts as small is your decision.
              </p>
            </section>
            <section className="ds-section" id="long-short">
              <h2>Buy (Long) Versus Sell (Short)</h2>
              <p className="ds-prose">
                The arithmetic is the same either way; the sides flip. For a buy, the stop-loss is below the entry and the target above. For a sell, the stop-loss is above the entry and the target below. The table sets the example beside a sell at the same entry, with the stop-loss ₹20 above it:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="A buy at ₹500 with a stop-loss at ₹480, and a sell at ₹500 with a stop-loss at ₹520" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      A buy at ₹500 with a stop-loss at ₹480, and a sell at ₹500 with a stop-loss at ₹520
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Line</th>
                        <th scope="col">Buy (long)</th>
                        <th scope="col">Sell (short)</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Money at risk</th>
                        <td>₹5,000.00</td>
                        <td>₹5,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">Risk per unit (entry to stop)</th>
                        <td>₹20.00</td>
                        <td>₹20.00</td>
                      </tr>
                      <tr>
                        <th scope="row">Units you can take</th>
                        <td>250</td>
                        <td>250</td>
                      </tr>
                      <tr>
                        <th scope="row">Position value</th>
                        <td>₹1,25,000.00</td>
                        <td>₹1,25,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">Position as a share of your capital</th>
                        <td>25%</td>
                        <td>25%</td>
                      </tr>
                      <tr>
                        <th scope="row">Target price</th>
                        <td>₹540.00</td>
                        <td>₹460.00</td>
                      </tr>
                      <tr>
                        <th scope="row">Loss if the stop is hit</th>
                        <td>₹5,000.00</td>
                        <td>₹5,000.00</td>
                      </tr>
                      <tr>
                        <th scope="row">Profit at the target</th>
                        <td>₹10,000.00</td>
                        <td>₹10,000.00</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                The units, the loss at the stop-loss and the profit at the target are the same: the target for the sell is ₹500 − 2 × ₹20 = ₹460 (never below zero).
              </p>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>A stop-loss on the wrong side.</b>
                    {' '}
                    If you enter a stop-loss at ₹520 for a buy at ₹500, the calculator still works on the ₹20 between the two prices and gives 250 units, but it says a stop-loss for a buy should sit below the entry. A stop-loss above the entry for a buy would not limit a loss.
                  </li>
                  <li>
                    <b>The two sides do not carry the same risk.</b>
                    {' '}
                    A price can fall only to zero, but it can rise without a fixed limit, so a short position can lose more than the capital behind it if a stop-loss fails.
                  </li>
                  <li>
                    <b>The rules differ.</b>
                    {' '}
                    Whether, how and until when you can sell first depends on the segment (cash, futures or options) and on exchange and broker rules, and margin applies. Check the current rules.
                  </li>
                </ul>
              </div>
              <p className="ds-asof">
                The calculator does not check whether you may take a position in a given segment. It only does the arithmetic on the prices you enter.
              </p>
            </section>
            <section className="ds-section" id="slippage">
              <h2>When the Stop-Loss Fills at a Worse Price</h2>
              <p className="ds-prose">
                A stop-loss is an instruction to sell once the price reaches a level; it is not a promise to sell at that price. In a fast market, or when the price opens well below the previous close, the order can fill lower, and the loss is larger than the one you sized the trade for. The table uses the 250 units from the example and a stop-loss at ₹480 that fills at different prices:
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="The loss when a stop-loss at ₹480 fills at a worse price (250 units, entry ₹500)" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      The loss when a stop-loss at ₹480 fills at a worse price (250 units, entry ₹500)
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Fill price</th>
                        <th scope="col">Loss per unit</th>
                        <th scope="col">Loss</th>
                        <th scope="col">Against the loss you planned</th>
                        <th scope="col">Share of capital</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹480</th>
                        <td>₹20 a unit</td>
                        <td>₹5,000</td>
                        <td>1.00 times</td>
                        <td>1%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹478</th>
                        <td>₹22 a unit</td>
                        <td>₹5,500</td>
                        <td>1.10 times</td>
                        <td>1.1%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹475</th>
                        <td>₹25 a unit</td>
                        <td>₹6,250</td>
                        <td>1.25 times</td>
                        <td>1.25%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹470</th>
                        <td>₹30 a unit</td>
                        <td>₹7,500</td>
                        <td>1.50 times</td>
                        <td>1.5%</td>
                      </tr>
                      <tr>
                        <th scope="row">₹460</th>
                        <td>₹40 a unit</td>
                        <td>₹10,000</td>
                        <td>2.00 times</td>
                        <td>2%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                A fill at ₹470 costs ₹7,500 against the ₹5,000 planned, which is 1.5% of the capital instead of 1%. Position sizing keeps the planned loss in line with your figure; it cannot control the price a stop-loss order fills at.
              </p>
            </section>
            <section className="ds-section" id="costs">
              <h2>Charges Reduce Your Reward to Risk Ratio</h2>
              <p className="ds-prose">
                The calculator works on prices only. In practice, brokerage, STT, exchange charges, stamp duty, GST and slippage take a little off every trade, a gain or a loss. Spread over the units, that is a cost per unit, and it matters most when the stop-loss is close. Let the cost per unit be c and the risk per unit d. A trade that is 2 to 1 on paper then works out at:
              </p>
              <p className="ds-card ds-calculator-formula">Reward to risk after costs = (rr × d − c) ÷ (d + c)</p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact" role="region" aria-label="Reward to risk after costs for a 2 to 1 trade, by risk per unit and cost per unit" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">
                      Reward to risk after costs for a 2 to 1 trade, by risk per unit and cost per unit
                    </caption>
                    <thead>
                      <tr>
                        <th scope="col">Risk per unit</th>
                        <th scope="col">No cost</th>
                        <th scope="col">₹0.50 a unit</th>
                        <th scope="col">₹1.00 a unit</th>
                        <th scope="col">₹2.00 a unit</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">₹5 stop distance</th>
                        <td>2.00 to 1</td>
                        <td>1.73 to 1</td>
                        <td>1.50 to 1</td>
                        <td>1.14 to 1</td>
                      </tr>
                      <tr>
                        <th scope="row">₹10 stop distance</th>
                        <td>2.00 to 1</td>
                        <td>1.86 to 1</td>
                        <td>1.73 to 1</td>
                        <td>1.50 to 1</td>
                      </tr>
                      <tr>
                        <th scope="row">₹20 stop distance</th>
                        <td>2.00 to 1</td>
                        <td>1.93 to 1</td>
                        <td>1.86 to 1</td>
                        <td>1.73 to 1</td>
                      </tr>
                      <tr>
                        <th scope="row">₹40 stop distance</th>
                        <td>2.00 to 1</td>
                        <td>1.96 to 1</td>
                        <td>1.93 to 1</td>
                        <td>1.86 to 1</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-prose">
                A cost of ₹1.00 a unit takes a 2 to 1 trade with a ₹20 stop-loss to 1.86 to 1, and the same cost takes one with a ₹5 stop-loss to 1.50 to 1. The costs per unit are inputs to try. Use the
                {' '}
                <a className="ds-link" href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                {' '}
                to find what a trade costs you, and divide by the units.
              </p>
            </section>
            <section className="ds-section" id="mistakes">
              <h2>Common Mistakes With Position Sizing</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>Trading with no stop-loss.</b>
                    {' '}
                    Without one there is no risk per unit to divide by, so the calculator has nothing to work on, and nothing limits the loss on the trade.
                  </li>
                  <li>
                    <b>A stop-loss that is too tight.</b>
                    {' '}
                    A tight stop-loss gives a large position, as the table shows, but ordinary price movement can hit it. You then take many small losses, each with its own charges.
                  </li>
                  <li>
                    <b>Moving the stop-loss further away after entering.</b>
                    {' '}
                    This raises the loss per unit and breaks the sizing. The loss is then larger than the figure you chose.
                  </li>
                  <li>
                    <b>Ignoring charges, slippage and gaps.</b>
                    {' '}
                    The loss at the stop-loss in the result is the best case. Charges and a worse fill make the real loss larger, and a gap can make it much larger.
                  </li>
                  <li>
                    <b>Averaging down without resizing.</b>
                    {' '}
                    Say you buy 250 units at ₹500 with a stop-loss at ₹480 and add 250 units at ₹490 without moving the stop-loss. The loss at ₹480 is then ₹7,500, which is 1.50 times the ₹5,000 you chose, on an average price of ₹495.00. The
                    {' '}
                    <a className="ds-link" href="/calculators/stock-average-calculator">Stock Average Calculator</a>
                    {' '}
                    gives the new average price.
                  </li>
                  <li>
                    <b>Forgetting lots.</b>
                    {' '}
                    In futures and options, units must be whole lots. Rounding up instead of down takes more risk than you chose.
                  </li>
                  <li>
                    <b>Treating the target as certain.</b>
                    {' '}
                    A target is a hope, not a price the market owes you. Sizing keeps the loss in line, not the profit.
                  </li>
                  <li>
                    <b>Reading the percent at risk as the position size.</b>
                    {' '}
                    A position of 25% of capital here risks 1%. They are different numbers.
                  </li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="leaves-out">
              <h2>What the Position Size Calculator Leaves Out</h2>
              <div className="ds-prose">
                <ul>
                  <li>
                    <b>Brokerage and other charges.</b>
                    {' '}
                    They are not in the result. The
                    {' '}
                    <a className="ds-link" href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                    {' '}
                    works them out.
                  </li>
                  <li>
                    <b>Slippage and gaps.</b>
                    {' '}
                    The loss at the stop-loss assumes the order fills at the price you entered. A fast market or a gap can fill it at a worse price.
                  </li>
                  <li>
                    <b>Lot sizes.</b>
                    {' '}
                    The result is in units. For futures and options you round down to whole lots yourself, as the table above shows.
                  </li>
                  <li>
                    <b>Margin rules.</b>
                    {' '}
                    The calculator says when the position is above your capital but does not work out margin. See the
                    {' '}
                    <a className="ds-link" href="/calculators/margin-calculator">{"F&O Margin Calculator"}</a>
                    {' '}
                    and check your broker’s rules.
                  </li>
                  <li>
                    <b>Where to put the stop-loss.</b>
                    {' '}
                    It takes your stop-loss as given and gives no view on whether it is a sensible level.
                  </li>
                  <li>
                    <b>Whether to take the trade.</b>
                    {' '}
                    It does not rate a trade, say how likely a target is or suggest an entry.
                  </li>
                  <li>
                    <b>How much to risk.</b>
                    {' '}
                    The percent is your choice. The tables show the arithmetic of different percents, not a rule.
                  </li>
                  <li>
                    <b>Several trades at once.</b>
                    {' '}
                    It sizes one trade. Open positions can move together, and the total risk can be larger than each one suggests.
                  </li>
                  <li>
                    <b>Tax.</b>
                    {' '}
                    Tax on a gain or a loss is not worked out. Check the current rules.
                  </li>
                </ul>
              </div>
              <p className="ds-asof">
                Risking a fixed percent of capital is a risk-management idea, not a guarantee against loss. Trading carries a risk of loss, and you can lose all the money you put in a trade.
              </p>
            </section>
            <section className="ds-section" id="next">
              <h2>Calculators to Use With This One</h2>
              <ul className="ds-features ds-features--web-3 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--candlestick-chart"></i>
                  </span>
                  <div>
                    <h3>Trading costs</h3>
                    <p>
                      Work out the brokerage, STT and other charges on the trade with the
                      {' '}
                      <a className="ds-link" href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                      .
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>Margin</h3>
                    <p>
                      For futures and sold options, see the margin you would need with the
                      {' '}
                      <a className="ds-link" href="/calculators/margin-calculator">{"F&O Margin Calculator"}</a>
                      .
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>Average price</h3>
                    <p>
                      If you add to a position, the
                      {' '}
                      <a className="ds-link" href="/calculators/stock-average-calculator">Stock Average Calculator</a>
                      {' '}
                      gives your new average price and shows what it does to your risk.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="faq">
              <h2>Position Size Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is a position size calculator?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It works out how many units to buy or sell so that the loss at your stop-loss stays within an amount you set. You enter capital, the percent you risk, the entry price and the stop-loss, and it gives the units, the position value and the loss and profit at the stop and the target.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate position size for a stock?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Money at risk = capital × risk percent. Risk per unit = entry price − stop-loss price. Units = money at risk ÷ risk per unit, rounded down. With ₹5,00,000, 1%, an entry of ₹500 and a stop-loss at ₹480, that is ₹5,000 ÷ ₹20 = 250 units.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How many shares can I buy with ₹5 lakh and 1% risk?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It depends on the stop-loss. The money at risk is ₹5,000. With a stop-loss ₹10 below the entry you can take 500 shares, at ₹20 below 250, and at ₹40 below 125. A wider stop-loss means fewer shares.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the position sizing formula?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Units = (capital × risk percent ÷ 100) ÷ |entry price − stop-loss price|, rounded down to a whole unit. The loss at the stop-loss is then units × the risk per unit, which is at or just below the money at risk. Position value is units × the entry price.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much of my capital should I risk on one trade?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No figure suits everyone, and this calculator does not give one. It shows how the units change with the percent: 125 units at 0.5%, 250 at 1% and 500 at 2% in the example. Some traders choose a small fraction of capital per trade; the choice is yours.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I work out position size for futures and options?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Work out the units as usual, then divide by the lot size and round down to whole lots. For 250 units and a lot of 75, that is 3 lots, or 225 units. If one lot already risks more than you chose, the answer is zero lots. Check the current lot size first.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What reward to risk ratio should I use?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      There is no right ratio. A higher ratio puts the target further away and lowers the win rate you need to break even, but a distant target is reached less often. The ratio sets the price of the target; your own analysis decides whether the target is realistic.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What win rate do I need to break even at 2 to 1?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      At a reward to risk of 2 to 1, you break even at 1 ÷ (1 + 2) = 33.33% wins, before charges. At 1 to 1 it is 50%, and at 3 to 1 it is 25%. Charges and slippage raise these figures a little, and this is arithmetic, not a forecast.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I calculate position size for a short sale?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The same way, with the sides flipped: the stop-loss sits above the entry, and the target below. The risk per unit is the stop-loss minus the entry. With a sell at ₹500 and a stop-loss at ₹520 the risk is ₹20 a unit and the units are 250. Check the current rules for short positions.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What if the position value is more than my capital?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      It means the stop-loss is close enough that the units cost more than you have. At a stop-loss of ₹498 the example allows 2,500 units worth ₹12,50,000, more than ₹5,00,000. You would need margin or a smaller risk, and the margin rules are your broker’s.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does the position size calculator include brokerage?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. It works on the prices you enter and does not subtract brokerage, STT, exchange charges, stamp duty, GST or slippage. These make the real loss larger and the real profit smaller. The
                      {' '}
                      <a className="ds-link" href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                      {' '}
                      works out the charges for a trade.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I lose more than the money at risk?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. A stop-loss may fill at a worse price in a fast market or after a gap. A stop-loss at ₹480 that fills at ₹470 costs ₹7,500 on 250 units, not ₹5,000. Charges add to it. Sizing cannot control the fill price.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What if my stop-loss is above the entry price for a buy?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The calculator still uses the distance between the two prices, but it tells you that for a buy the stop-loss should sit below the entry, and for a sell above it. A stop-loss on the wrong side would not limit a loss, so check your inputs first.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Does a tighter stop-loss let me buy more units?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes, because the risk per unit is smaller: ₹5 a unit allows 1,000 units, against 250 at ₹20. But a tight stop-loss is hit more easily, and each hit adds charges. The money at risk stays the same; only the units change.
                    </p>
                  </div>
                </details>
              </div>
            </section>
            <aside className="ds-cta ds-cta--inline ds-cta--no-rail" aria-label="Open a demat account">
              <div>
                <h3>Open a Demat account with Indiabulls</h3>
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
                    <a href="/calculators/stock-average-calculator">Stock Average Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/mtf-calculator">MTF Calculator</a>
                  </li>
                  <li>
                    <a href="/calculators/option-value-calculator">Option Value Calculator</a>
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
                  <h3>Open a Demat account</h3>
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
                  <a href="/calculators/stock-average-calculator">Stock Average Calculator</a>
                </li>
                <li>
                  <a href="/calculators/mtf-calculator">MTF Calculator</a>
                </li>
                <li>
                  <a href="/calculators/option-value-calculator">Option Value Calculator</a>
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
                <span aria-current="page">Position Size Calculator</span>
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
