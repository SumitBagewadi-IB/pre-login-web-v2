import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: gold-rates/gold-rate-today-in-mumbai/calculator.html  (preview address /gold-rates/gold-rate-today-in-mumbai/calculator.html)
export const metadata: Metadata = {
  title: "Gold Price Calculator Mumbai: Making Charges, GST and Loan Value",
  description: "Work out what gold costs in Mumbai: weight, purity, making charges, 3% GST and the hallmarking fee, next to a Gold ETF. Also rupees to grams and gold loan value.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/calculator",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/calculator",
      "x-default": "https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/calculator",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Gold Price Calculator for Mumbai | Indiabulls Securities",
    description: "Work out what gold costs in Mumbai: weight, purity, making charges, 3% GST and the hallmarking fee, next to a Gold ETF. Also rupees to grams and gold loan value.",
    url: "https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/calculator",
  },
  twitter: {
    card: "summary",
    title: "Gold Price Calculator for Mumbai | Indiabulls Securities",
    description: "Work out what gold costs in Mumbai: weight, purity, making charges, 3% GST and the hallmarking fee, next to a Gold ETF. Also rupees to grams and gold loan value.",
  },
  other: {
    "og:updated_time": "2026-12-16T10:00:00+05:30",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\",\n   \"identifier\": {\n    \"@type\": \"PropertyValue\",\n    \"propertyID\": \"SEBI registration (stock broker)\",\n    \"value\": \"INZ000036136\"\n   }\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/calculator#page\",\n   \"url\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/calculator\",\n   \"name\": \"Gold Price Calculator Mumbai: Making Charges, GST and Loan Value\",\n   \"description\": \"Work out what gold costs in Mumbai: weight, purity, making charges, 3% GST and the hallmarking fee, next to a Gold ETF. Also rupees to grams and gold loan value.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-16T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/calculator#crumbs\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/calculator#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Markets\",\n     \"item\": \"https://www.indiabullssecurities.com/markets\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Gold Rates\",\n     \"item\": \"https://www.indiabullssecurities.com/gold-rates\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 4,\n     \"name\": \"Gold Rate in Maharashtra\",\n     \"item\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-maharashtra\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 5,\n     \"name\": \"Gold Rate Today in Mumbai\",\n     \"item\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 6,\n     \"name\": \"Calculator\",\n     \"item\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/calculator\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How are making charges and 3% GST calculated on gold jewellery?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The jeweller multiplies the weight by the day's rate, adds making charges and wastage as a percentage of that value, and charges 3% GST on the total, plus a small hallmarking fee. Gold ETFs bought on NSE or BSE carry no making charge or wastage.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Why is jewellery more expensive than the gold rate shown online?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The rate is for the gold alone. The bill adds making charges, wastage, 3% GST and hallmarking, and the price of any stones. In the calculator above, 10 grams of 24K gold with 14% making charges comes to ₹1,50,049, against ₹1,27,750 for the gold itself.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much gold can I buy for ₹1 lakh in Mumbai?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"At ₹12,775 per gram, ₹1,00,000 buys about 7.828 grams of 24K gold before GST, or 7.600 grams once 3% GST is added. Making charges, if you buy jewellery, reduce the grams further.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much gold loan can I get on 25 grams of 22K gold?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"25 grams of 22K gold is worth ₹2,92,750 at ₹11,710 per gram. At a loan-to-value ratio of 75% a lender could offer about ₹2,19,562. Each lender sets its own ratio, charges and the gold it accepts. Indiabulls Securities does not offer gold loans.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <a href="/markets">Markets</a>
                </li>
                <li>
                  <a href="/gold-rates">Gold Rates</a>
                </li>
                <li>
                  <a href="/gold-rates/gold-rate-today-in-maharashtra">Gold Rate in Maharashtra</a>
                </li>
                <li>
                  <a href="/gold-rates/gold-rate-today-in-mumbai">Gold Rate Today in Mumbai</a>
                </li>
                <li>
                  <span aria-current="page">Calculator</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Gold rate in Mumbai" data-ds-quote="">
              <script type="application/json" data-ds-rates="" dangerouslySetInnerHTML={{ __html: "{\"rates\":{\"24\":12775,\"22\":11710,\"18\":9581},\"prev\":{\"24\":12791,\"22\":11725,\"18\":9593},\"per\":{\"1\":\"per gram\",\"8\":\"per 8 grams (1 sovereign)\",\"10\":\"per 10 grams\",\"12\":\"per 12 grams (1 tola)\",\"100\":\"per 100 grams\"},\"names\":{\"24\":\"24K · 99.9% pure\",\"22\":\"22K · 91.6% hallmark\",\"18\":\"18K · 75% pure\"},\"gst\":0.03,\"hallmark\":45,\"etf_fee\":0.001}" }} />
              <div className="ds-calc">
                <div className="ds-price-block">
                  <div className="ds-price-block-top">
                    <span className="ds-avatar ds-avatar--lg ds-avatar--logo">
                      <img src="/dist/images/gold.png" alt="Gold" width="44" height="44" fetchPriority="high" />
                    </span>
                    <div className="ds-price-block-actions">
                      <label className="ds-sr-only" htmlFor="city">City</label>
                      <div className="ds-field-control ds-field-control--select">
                        <select id="city" data-ds-go="" defaultValue="/gold-rates/gold-rate-today-in-mumbai">
                          <option value="/gold-rates/gold-rate-today-in-mumbai">Mumbai</option>
                          <option value="/gold-rates/gold-rate-today-in-navi-mumbai">Navi Mumbai</option>
                          <option value="/gold-rates/gold-rate-today-in-thane">Thane</option>
                          <option value="/gold-rates/gold-rate-today-in-pune">Pune</option>
                          <option value="/gold-rates/gold-rate-today-in-nashik">Nashik</option>
                          <option value="/gold-rates/gold-rate-today-in-nagpur">Nagpur</option>
                          <option value="/gold-rates/gold-rate-today-in-ahmedabad">Ahmedabad</option>
                          <option value="/gold-rates/gold-rate-today-in-surat">Surat</option>
                          <option value="/gold-rates/gold-rate-today-in-new-delhi">New Delhi</option>
                          <option value="/gold-rates/gold-rate-today-in-jaipur">Jaipur</option>
                          <option value="/gold-rates/gold-rate-today-in-chennai">Chennai</option>
                          <option value="/gold-rates/gold-rate-today-in-bengaluru">Bengaluru</option>
                          <option value="/gold-rates/gold-rate-today-in-hyderabad">Hyderabad</option>
                          <option value="/gold-rates/gold-rate-today-in-kochi">Kochi</option>
                          <option value="/gold-rates/gold-rate-today-in-kolkata">Kolkata</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <h1 className="ds-price-block-title">
                    Gold Price Calculator
                    {' '}
                    <span>for Mumbai</span>
                  </h1>
                  <div className="ds-price-block-price">
                    <b className="ds-price-block-ltp" id="price" data-q="price" data-ds-announce="Gold price">₹1,27,750.00</b>
                    {' '}
                    <span className="ds-change ds-change--down ds-change--plain" id="chg" data-q="change">−160.00 (0.13%)</span>
                  </div>
                  <div className="ds-price-block-meta">
                    <span className="ds-asof">Last updated: 16 Dec 2026</span>
                    <span className="ds-price-block-per" data-q="per">24K · per 10 grams</span>
                  </div>
                  <p className="ds-price-block-lead">
                    Today's gold price in Mumbai is
                    {' '}
                    <b>₹12,775</b>
                    {' '}
                    per gram for 24 carat (99.9% pure),
                    {' '}
                    <b>₹11,710</b>
                    {' '}
                    for 22 carat (91.6%) and
                    {' '}
                    <b>₹9,581</b>
                    {' '}
                    for 18 carat (75%).
                  </p>
                </div>
                <dl className="ds-stats ds-stats--tiles ds-stats--phone-3 ds-stats--web-3">
                  <div className="ds-stat">
                    <dt>24K per gram</dt>
                    <dd>
                      ₹12,775
                      <small>
                        <span className="ds-change ds-change--plain ds-change--down">−0.13%</span>
                        {' '}
                        · 999
                      </small>
                    </dd>
                  </div>
                  <div className="ds-stat">
                    <dt>22K per gram</dt>
                    <dd>
                      ₹11,710
                      <small>
                        <span className="ds-change ds-change--plain ds-change--down">−0.13%</span>
                        {' '}
                        · 916
                      </small>
                    </dd>
                  </div>
                  <div className="ds-stat">
                    <dt>18K per gram</dt>
                    <dd>
                      ₹9,581
                      <small>
                        <span className="ds-change ds-change--plain ds-change--down">−0.13%</span>
                        {' '}
                        · 750
                      </small>
                    </dd>
                  </div>
                </dl>
                <div className="ds-calc-in ds-calc-in--2">
                  <div className="ds-field">
                    <span className="ds-field-label" id="lbl-karat">Purity</span>
                    <div className="ds-chips ds-chips--fill" role="group" aria-labelledby="lbl-karat" data-ds-quote-pick="karat">
                      <button type="button" aria-pressed="true" data-value="24">24K</button>
                      <button type="button" aria-pressed="false" data-value="22">22K</button>
                      <button type="button" aria-pressed="false" data-value="18">18K</button>
                    </div>
                  </div>
                  <div className="ds-field">
                    <span className="ds-field-label" id="lbl-grams">Weight</span>
                    <div className="ds-chips ds-web-only ds-chips--fill" role="group" aria-labelledby="lbl-grams" data-ds-quote-pick="grams">
                      <button type="button" aria-pressed="false" data-value="1">1 g</button>
                      <button type="button" aria-pressed="false" data-value="8">8 g</button>
                      <button type="button" aria-pressed="true" data-value="10">10 g</button>
                      <button type="button" aria-pressed="false" data-value="12">12 g</button>
                      <button type="button" aria-pressed="false" data-value="100">100 g</button>
                    </div>
                    <div className="ds-field-control ds-field-control--select ds-field-control--chip ds-phone-only">
                      <select aria-labelledby="lbl-grams" data-ds-quote-pick="grams" defaultValue="10">
                        <option value="1">1 gram</option>
                        <option value="8">8 g (sovereign)</option>
                        <option value="10">10 grams</option>
                        <option value="12">12 g (tola)</option>
                        <option value="100">100 grams</option>
                      </select>
                    </div>
                  </div>
                </div>
                <figure className="ds-price-chart ds-price-chart--down ds-price-chart--bare" data-ds-chart="" data-reveal="" data-range="10D" data-ds-price="#price" data-ds-change="#chg">
                  <div className="ds-price-chart-read">
                    <b data-r="price">₹1,27,750.00</b>
                    <span className="ds-change ds-change--down" data-r="change">−3,110.00 (−2.38%)</span>
                    <span data-r="time">10D</span>
                  </div>
                  <div className="ds-price-chart-plot" role="img" aria-label="Price, 10D, line: first 1,30,860.00, high 1,31,180.00, low 1,27,750.00, last 1,27,750.00" tabIndex={0}>
                    <div className="ds-price-chart-dots" style={{"--area": "polygon(0.00% 100%,0.00% 19.09%,11.11% 15.55%,22.22% 15.55%,33.33% 12.00%,44.44% 71.16%,55.56% 51.88%,66.67% 51.88%,77.78% 72.27%,88.89% 84.45%,100.00% 88.00%,100.00% 100%)"}}></div>
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <line className="ds-price-chart-grid" x1="0" x2="100" y1="38.15" y2="38.15" />
                      <polyline className="ds-price-chart-line" points="0.00,19.09 11.11,15.55 22.22,15.55 33.33,12.00 44.44,71.16 55.56,51.88 66.67,51.88 77.78,72.27 88.89,84.45 100.00,88.00" />
                    </svg>
                    <span className="ds-price-chart-tag ds-price-chart-tag--high" style={{"--x": "33.3%", "--y": "12.0%"}}>
                      High
                      {' '}
                      <b>₹1,31,180.00</b>
                    </span>
                    <span className="ds-price-chart-tag ds-price-chart-tag--low" style={{"--x": "100.0%", "--y": "88.0%"}}>
                      Low
                      {' '}
                      <b>₹1,27,750.00</b>
                    </span>
                    <span className="ds-price-chart-tick" style={{"--y": "38.1%"}}>1,30,000</span>
                    <span className="ds-price-chart-mark" style={{"--x": "33.33%", "--y": "12.00%"}}></span>
                    <span className="ds-price-chart-mark" style={{"--x": "100.00%", "--y": "88.00%"}}></span>
                    <span className="ds-price-chart-mark ds-price-chart-mark--end" style={{"--x": "100.00%", "--y": "88.00%"}}></span>
                  </div>
                  <div className="ds-price-chart-x" aria-hidden="true">
                    <span>07 Dec</span>
                    <span>12 Dec</span>
                    <span>16 Dec</span>
                  </div>
                  <div className="ds-price-chart-controls">
                    <div className="ds-chips ds-chips--fill" data-ds-chart-range="" role="group" aria-label="Chart period">
                      <button type="button" aria-pressed="true" data-value="10D">10D</button>
                      <button type="button" aria-pressed="false" data-value="1M">1M</button>
                      <button type="button" aria-pressed="false" data-value="3M">3M</button>
                      <button type="button" aria-pressed="false" data-value="6M">6M</button>
                      <button type="button" aria-pressed="false" data-value="1Y">1Y</button>
                      <button type="button" aria-pressed="false" data-value="3Y">3Y</button>
                      <button type="button" aria-pressed="false" data-value="5Y">5Y</button>
                    </div>
                  </div>
                  <script type="application/json" dangerouslySetInnerHTML={{ __html: "{\"prev\":null,\"ranges\":{\"10D\":[[\"2026-12-07\",130860.0,130860.0,130860.0,130860.0],[\"2026-12-08\",131020.0,131020.0,131020.0,131020.0],[\"2026-12-09\",131020.0,131020.0,131020.0,131020.0],[\"2026-12-10\",131180.0,131180.0,131180.0,131180.0],[\"2026-12-11\",128510.0,128510.0,128510.0,128510.0],[\"2026-12-12\",129380.0,129380.0,129380.0,129380.0],[\"2026-12-13\",129380.0,129380.0,129380.0,129380.0],[\"2026-12-14\",128460.0,128460.0,128460.0,128460.0],[\"2026-12-15\",127910.0,127910.0,127910.0,127910.0],[\"2026-12-16\",127750.0,127750.0,127750.0,127750.0]],\"1M\":[[\"2026-11-16\",131500,131500,131500,131500],[\"2026-11-25\",123280,123280,123280,123280],[\"2026-11-30\",127040,127040,127040,127040],[\"2026-12-06\",132000,132000,132000,132000],[\"2026-12-11\",128510,128510,128510,128510],[\"2026-12-16\",127750,127750,127750,127750]],\"3M\":[[\"2026-09-16\",151200,151200,151200,151200],[\"2026-10-11\",151420,151420,151420,151420],[\"2026-10-31\",138880,138880,138880,138880],[\"2026-11-25\",123280,123280,123280,123280],[\"2026-12-06\",132000,132000,132000,132000],[\"2026-12-16\",127750,127750,127750,127750]],\"6M\":[[\"2026-06-30\",140780,140780,140780,140780],[\"2026-07-31\",144600,144600,144600,144600],[\"2026-08-31\",156770,156770,156770,156770],[\"2026-09-30\",149570,149570,149570,149570],[\"2026-10-31\",138880,138880,138880,138880],[\"2026-11-30\",127040,127040,127040,127040],[\"2026-12-16\",127750,127750,127750,127750]],\"1Y\":[[\"2026-01-31\",118500,118500,118500,118500],[\"2026-02-28\",123140,123140,123140,123140],[\"2026-03-31\",124900,124900,124900,124900],[\"2026-04-30\",129600,129600,129600,129600],[\"2026-05-31\",136400,136400,136400,136400],[\"2026-06-30\",140780,140780,140780,140780],[\"2026-07-31\",144600,144600,144600,144600],[\"2026-08-31\",156770,156770,156770,156770],[\"2026-09-30\",149570,149570,149570,149570],[\"2026-10-31\",138880,138880,138880,138880],[\"2026-11-30\",127040,127040,127040,127040],[\"2026-12-16\",127750,127750,127750,127750]],\"3Y\":[[\"2023-12-31\",53270,53270,53270,53270],[\"2024-01-31\",53510,53510,53510,53510],[\"2024-02-29\",55120,55120,55120,55120],[\"2024-03-31\",56510,56510,56510,56510],[\"2024-04-30\",56300,56300,56300,56300],[\"2024-05-31\",57370,57370,57370,57370],[\"2024-06-30\",59240,59240,59240,59240],[\"2024-07-31\",59270,59270,59270,59270],[\"2024-08-31\",59680,59680,59680,59680],[\"2024-09-30\",61740,61740,61740,61740],[\"2024-10-31\",62330,62330,62330,62330],[\"2024-11-30\",62190,62190,62190,62190],[\"2024-12-31\",63820,63820,63820,63820],[\"2025-01-31\",65740,65740,65740,65740],[\"2025-02-28\",65740,65740,65740,65740],[\"2025-03-31\",67420,67420,67420,67420],[\"2025-04-30\",69780,69780,69780,69780],[\"2025-05-31\",69930,69930,69930,69930],[\"2025-06-30\",70850,70850,70850,70850],[\"2025-07-31\",73530,73530,73530,73530],[\"2025-08-31\",74270,74270,74270,74270],[\"2025-09-30\",74460,74460,74460,74460],[\"2025-10-31\",77030,77030,77030,77030],[\"2025-11-30\",78590,78590,78590,78590],[\"2025-12-31\",79200,79200,79200,79200],[\"2026-01-31\",118500,118500,118500,118500],[\"2026-02-28\",123140,123140,123140,123140],[\"2026-03-31\",124900,124900,124900,124900],[\"2026-04-30\",129600,129600,129600,129600],[\"2026-05-31\",136400,136400,136400,136400],[\"2026-06-30\",140780,140780,140780,140780],[\"2026-07-31\",144600,144600,144600,144600],[\"2026-08-31\",156770,156770,156770,156770],[\"2026-09-30\",149570,149570,149570,149570],[\"2026-10-31\",138880,138880,138880,138880],[\"2026-11-30\",127040,127040,127040,127040],[\"2026-12-16\",127750,127750,127750,127750]],\"5Y\":[[\"2021-12-31\",48720,48720,48720,48720],[\"2022-01-31\",48660,48660,48660,48660],[\"2022-02-28\",47750,47750,47750,47750],[\"2022-03-31\",48360,48360,48360,48360],[\"2022-04-30\",48350,48350,48350,48350],[\"2022-05-31\",47240,47240,47240,47240],[\"2022-06-30\",47450,47450,47450,47450],[\"2022-07-31\",47900,47900,47900,47900],[\"2022-08-31\",46880,46880,46880,46880],[\"2022-09-30\",46570,46570,46570,46570],[\"2022-10-31\",47260,47260,47260,47260],[\"2022-11-30\",46610,46610,46610,46610],[\"2022-12-31\",46360,46360,46360,46360],[\"2023-01-31\",47240,47240,47240,47240],[\"2023-02-28\",47870,47870,47870,47870],[\"2023-03-31\",47550,47550,47550,47550],[\"2023-04-30\",48650,48650,48650,48650],[\"2023-05-31\",49800,49800,49800,49800],[\"2023-06-30\",49460,49460,49460,49460],[\"2023-07-31\",50050,50050,50050,50050],[\"2023-08-31\",51560,51560,51560,51560],[\"2023-09-30\",51500,51500,51500,51500],[\"2023-10-31\",51540,51540,51540,51540],[\"2023-11-30\",53110,53110,53110,53110],[\"2023-12-31\",53270,53270,53270,53270],[\"2024-01-31\",53510,53510,53510,53510],[\"2024-02-29\",55120,55120,55120,55120],[\"2024-03-31\",56510,56510,56510,56510],[\"2024-04-30\",56300,56300,56300,56300],[\"2024-05-31\",57370,57370,57370,57370],[\"2024-06-30\",59240,59240,59240,59240],[\"2024-07-31\",59270,59270,59270,59270],[\"2024-08-31\",59680,59680,59680,59680],[\"2024-09-30\",61740,61740,61740,61740],[\"2024-10-31\",62330,62330,62330,62330],[\"2024-11-30\",62190,62190,62190,62190],[\"2024-12-31\",63820,63820,63820,63820],[\"2025-01-31\",65740,65740,65740,65740],[\"2025-02-28\",65740,65740,65740,65740],[\"2025-03-31\",67420,67420,67420,67420],[\"2025-04-30\",69780,69780,69780,69780],[\"2025-05-31\",69930,69930,69930,69930],[\"2025-06-30\",70850,70850,70850,70850],[\"2025-07-31\",73530,73530,73530,73530],[\"2025-08-31\",74270,74270,74270,74270],[\"2025-09-30\",74460,74460,74460,74460],[\"2025-10-31\",77030,77030,77030,77030],[\"2025-11-30\",78590,78590,78590,78590],[\"2025-12-31\",79200,79200,79200,79200],[\"2026-01-31\",118500,118500,118500,118500],[\"2026-02-28\",123140,123140,123140,123140],[\"2026-03-31\",124900,124900,124900,124900],[\"2026-04-30\",129600,129600,129600,129600],[\"2026-05-31\",136400,136400,136400,136400],[\"2026-06-30\",140780,140780,140780,140780],[\"2026-07-31\",144600,144600,144600,144600],[\"2026-08-31\",156770,156770,156770,156770],[\"2026-09-30\",149570,149570,149570,149570],[\"2026-10-31\",138880,138880,138880,138880],[\"2026-11-30\",127040,127040,127040,127040],[\"2026-12-16\",127750,127750,127750,127750]]}}" }} />
                </figure>
                <noscript>
                  <p className="ds-prose ds-prose--full">
                    24K gold in Mumbai: ₹12,775 per gram on 16 Dec 2026. Turn on JavaScript for the interactive chart and weight picker.
                  </p>
                </noscript>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Gold rate pages">
              <a href="/gold-rates/gold-rate-today-in-mumbai">Overview</a>
              <a href="/gold-rates/gold-rate-today-in-mumbai/price-history">Price history</a>
              <a href="/gold-rates/gold-rate-today-in-mumbai/calculator" aria-current="page">Calculator</a>
              <a href="/gold-rates/gold-rate-today-in-mumbai/invest-in-gold">Invest in gold</a>
              <a href="/gold-rates/gold-rate-today-in-mumbai/buying-guide">Buying guide</a>
            </nav>
            <div className="ds-secbar" data-ds-watch="#pagetabs">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Gold · Mumbai</b>
                  <span data-ds-mirror="#price">₹1,27,750.00</span>
                  <span className="ds-change ds-change--down ds-change--plain" data-ds-mirror-change="#chg">−160.00 (0.13%)</span>
                </div>
                <div className="ds-secbar-pgw">
                  <button className="ds-secbar-pg" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="secmenu">
                    Calculator
                    <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
                  </button>
                  <div className="ds-secbar-menu" id="secmenu" role="menu" hidden>
                    <a role="menuitem" href="/gold-rates/gold-rate-today-in-mumbai">Overview</a>
                    <a role="menuitem" href="/gold-rates/gold-rate-today-in-mumbai/price-history">Price history</a>
                    <a role="menuitem" href="/gold-rates/gold-rate-today-in-mumbai/calculator" aria-current="page">Calculator</a>
                    <a role="menuitem" href="/gold-rates/gold-rate-today-in-mumbai/invest-in-gold">Invest in gold</a>
                    <a role="menuitem" href="/gold-rates/gold-rate-today-in-mumbai/buying-guide">Buying guide</a>
                  </div>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#cost-calculator">Cost calculator</a>
                  <a href="#bill-steps">The bill</a>
                  <a href="#budget-loan">Budget and loan</a>
                  <a href="#gold-loan">Gold loan</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="cost-calculator">
              <h2>Gold Price Calculator: Making Charges, GST and Gold ETF Cost</h2>
              <p className="ds-prose ds-prose--full">
                Enter the weight, the purity and the jeweller's making charge to see what a piece really costs, next to buying the same weight of gold as an ETF.
              </p>
              <div className="ds-calc" data-ds-calc="cost">
                <div className="ds-calc-in ds-calc-in--3">
                  <div>
                    <div className="ds-field">
                      <label htmlFor="cost-grams">Weight</label>
                      <div className="ds-field-control">
                        <input id="cost-grams" data-in="grams" type="number" inputMode="decimal" min="1" max="1000" step="1" defaultValue="10" />
                        <span className="ds-field-suffix">g</span>
                      </div>
                    </div>
                    <div className="ds-chips" role="group" aria-label="Weight, quick picks" data-ds-preset="#cost-grams">
                      <button type="button" aria-pressed="false" data-value="5">5 g</button>
                      <button type="button" aria-pressed="true" data-value="10">10 g</button>
                      <button type="button" aria-pressed="false" data-value="25">25 g</button>
                      <button type="button" aria-pressed="false" data-value="50">50 g</button>
                    </div>
                  </div>
                  <div>
                    <div className="ds-field">
                      <label htmlFor="cost-karat">Purity</label>
                      <div className="ds-field-control ds-field-control--select">
                        <select id="cost-karat" data-in="karat" defaultValue="24">
                          <option value="24">24K (99.9%)</option>
                          <option value="22">22K (91.6%)</option>
                          <option value="18">18K (75%)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="ds-field">
                      <label htmlFor="cost-making">Making and wastage</label>
                      <div className="ds-field-control">
                        <input id="cost-making" data-in="making" type="number" inputMode="decimal" min="0" max="35" step="0.5" defaultValue="14" />
                        <span className="ds-field-suffix">%</span>
                      </div>
                    </div>
                    <div className="ds-chips" role="group" aria-label="Making and wastage, quick picks" data-ds-preset="#cost-making">
                      <button type="button" aria-pressed="false" data-value="8">8%</button>
                      <button type="button" aria-pressed="true" data-value="14">14%</button>
                      <button type="button" aria-pressed="false" data-value="20">20%</button>
                    </div>
                  </div>
                </div>
                <div className="ds-field">
                  <span className="ds-field-label" id="lbl-gst">GST (3%)</span>
                  <div className="ds-chips" role="group" aria-labelledby="lbl-gst" data-in="gst">
                    <button type="button" aria-pressed="true" data-value="1">Include</button>
                    <button type="button" aria-pressed="false" data-value="0">Leave out</button>
                  </div>
                </div>
                <dl className="ds-stats ds-stats--tiles ds-stats--phone-1 ds-stats--web-3" aria-live="polite">
                  <div className="ds-stat">
                    <dt>Physical gold, all in</dt>
                    <dd>
                      <span data-o="total-phys">₹1,50,049</span>
                    </dd>
                  </div>
                  <div className="ds-stat">
                    <dt>Gold ETF, all in</dt>
                    <dd>
                      <span data-o="total-etf">₹1,27,878</span>
                    </dd>
                  </div>
                  <div className="ds-stat">
                    <dt>You save with the ETF</dt>
                    <dd>
                      <span data-o="save">₹22,171</span>
                    </dd>
                  </div>
                </dl>
                <h3>Where the money goes on a jewellery bill</h3>
                <div className="ds-card ds-legend-card">
                  <div className="ds-donut ds-donut--lg" role="img" aria-label="Share of the jewellery bill: gold value, making and wastage, GST and the hallmarking fee">
                    <svg viewBox="0 0 36 36" aria-hidden="true">
                      <circle className="ds-donut-track" cx="18" cy="18" r="15.9155" pathLength="100" />
                      <circle className="ds-donut-slice" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "85.14", "--o": "0.00"}} />
                      <circle className="ds-donut-slice ds-donut-slice--2" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "11.92", "--o": "85.14"}} />
                      <circle className="ds-donut-slice ds-donut-slice--3" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "2.91", "--o": "97.06"}} />
                      <circle className="ds-donut-slice ds-donut-slice--4" cx="18" cy="18" r="15.9155" pathLength="100" style={{"--s": "0.03", "--o": "99.97"}} />
                    </svg>
                    <div className="ds-donut-label">
                      <b data-o="pct-0">85.1%</b>
                      <span>is gold</span>
                    </div>
                  </div>
                  <ul className="ds-legend">
                    <li className="ds-legend--1">
                      <span className="ds-legend-name">Gold value</span>
                      <b className="ds-legend-value" data-o="pct-0">85.14%</b>
                      <span className="ds-bar" aria-hidden="true" style={{"--v": "85.14%"}}>
                        <i></i>
                      </span>
                    </li>
                    <li className="ds-legend--2">
                      <span className="ds-legend-name">Making charges</span>
                      <b className="ds-legend-value" data-o="pct-1">11.92%</b>
                      <span className="ds-bar" aria-hidden="true" style={{"--v": "11.92%"}}>
                        <i></i>
                      </span>
                    </li>
                    <li className="ds-legend--3">
                      <span className="ds-legend-name">GST (3%)</span>
                      <b className="ds-legend-value" data-o="pct-2">2.91%</b>
                      <span className="ds-bar" aria-hidden="true" style={{"--v": "2.91%"}}>
                        <i></i>
                      </span>
                    </li>
                    <li className="ds-legend--4">
                      <span className="ds-legend-name">Hallmark fee</span>
                      <b className="ds-legend-value" data-o="pct-3">0.03%</b>
                      <span className="ds-bar" aria-hidden="true" style={{"--v": "0.03%"}}>
                        <i></i>
                      </span>
                    </li>
                  </ul>
                </div>
                <h3>Line by line, against a Gold ETF</h3>
                <div className="ds-card ds-card--flush">
                  <div className="ds-table ds-table--compact" role="region" aria-label="Cost of physical gold against a Gold ETF" tabIndex={0}>
                    <table>
                      <caption className="ds-sr-only">Cost of physical gold against a Gold ETF</caption>
                      <thead>
                        <tr>
                          <th scope="col">Cost</th>
                          <th scope="col">
                            Jewellery
                            <small data-o="head-phys">24K, 10 g</small>
                          </th>
                          <th scope="col">
                            Gold ETF
                            <small data-o="head-etf">10 g of 24K</small>
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <th scope="row">Gold value</th>
                          <td>
                            <span data-o="base-phys">₹1,27,750</span>
                          </td>
                          <td>
                            <span data-o="base-etf">₹1,27,750</span>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">
                            <span data-o="making-label">Making and wastage (14%)</span>
                          </th>
                          <td>
                            <span data-o="making-phys">+ ₹17,885</span>
                          </td>
                          <td>₹0</td>
                        </tr>
                        <tr>
                          <th scope="row">3% GST</th>
                          <td>
                            <span data-o="gst-phys">+ ₹4,369</span>
                          </td>
                          <td>₹0</td>
                        </tr>
                        <tr>
                          <th scope="row">Brokerage and exchange (0.1%)</th>
                          <td>₹0</td>
                          <td>
                            <span data-o="fee-etf">+ ₹128</span>
                          </td>
                        </tr>
                        <tr>
                          <th scope="row">Hallmark fee (HUID)</th>
                          <td>
                            <span data-o="hall-phys">+ ₹45</span>
                          </td>
                          <td>₹0</td>
                        </tr>
                        <tr className="is-key">
                          <th scope="row">
                            <b>Estimated total</b>
                          </th>
                          <td>
                            <b data-o="total-phys">₹1,50,049</b>
                          </td>
                          <td>
                            <b data-o="total-etf">₹1,27,878</b>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
                <p className="ds-asof">
                  Estimates. The ETF column assumes 0.1% brokerage and exchange charges; its yearly expense ratio is extra.
                </p>
              </div>
              <p className="ds-link-list">
                <span>Learn more:</span>
                <a className="ds-link" href="/calculators/brokerage-calculator">Brokerage calculator</a>
                <a className="ds-link" href="/calculators/cagr-calculator">CAGR calculator</a>
                <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai/invest-in-gold#invest-gold">Gold ETF and other ways to own gold</a>
              </p>
            </section>
            <section className="ds-section" id="bill-steps">
              <h2>How a Jeweller's Gold Bill Is Worked Out</h2>
              <p className="ds-prose ds-prose--full">
                Two jewellers can quote the same rate and still send different bills. Ask for each of these lines, in this order, before you compare.
              </p>
              <div className="ds-card">
                <ol className="ds-steps">
                  <li>
                    <div>
                      <b>Net gold weight × the day's rate</b>
                      <p>The weight of the gold alone, times the rate for its purity on the day you pay.</p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Making charge and wastage</b>
                      <p>
                        A percentage of the gold value, or a fixed amount per gram. Ask which, and ask for it in writing.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>3% GST</b>
                      <p>Charged on the gold value plus the making charge, not on the gold alone.</p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Hallmarking fee</b>
                      <p>A small fixed fee for each hallmarked piece, shown as its own line on the bill.</p>
                    </div>
                  </li>
                </ol>
              </div>
              <p className="ds-asof">
                Stones and other metals are priced and billed separately from the gold. Ask for the net gold weight, not the weight of the whole piece.
              </p>
            </section>
            <section className="ds-section" id="budget-loan">
              <h2>How Much Gold Can I Buy? Rupees to Grams and Gold Loan Value</h2>
              <div className="ds-calc-pair">
                <div className="ds-card" data-ds-calc="budget">
                  <h3>Rupees to grams</h3>
                  <div className="ds-calc-in">
                    <div>
                      <div className="ds-field">
                        <label htmlFor="bud-amt">Budget</label>
                        <div className="ds-field-control">
                          <span className="ds-field-prefix">₹</span>
                          <input id="bud-amt" data-in="budget" type="number" inputMode="decimal" min="500" max="10000000" step="1000" defaultValue="100000" />
                        </div>
                      </div>
                      <div className="ds-chips" role="group" aria-label="Budget, quick picks" data-ds-preset="#bud-amt">
                        <button type="button" aria-pressed="false" data-value="50000">₹50k</button>
                        <button type="button" aria-pressed="true" data-value="100000">₹1L</button>
                        <button type="button" aria-pressed="false" data-value="250000">₹2.5L</button>
                      </div>
                    </div>
                    <div>
                      <div className="ds-field">
                        <label htmlFor="bud-karat">Purity</label>
                        <div className="ds-field-control ds-field-control--select">
                          <select id="bud-karat" data-in="karat" defaultValue="24">
                            <option value="24">24K (99.9%)</option>
                            <option value="22">22K (91.6%)</option>
                            <option value="18">18K (75%)</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                  <dl className="ds-stats ds-stats--ends">
                    <div className="ds-stat">
                      <dt>Gold before GST</dt>
                      <dd data-o="grams">7.828 g</dd>
                    </div>
                    <div className="ds-stat">
                      <dt>Gold with 3% GST</dt>
                      <dd data-o="grams-gst">7.600 g</dd>
                    </div>
                  </dl>
                </div>
                <div className="ds-card" data-ds-calc="loan">
                  <h3>Gold loan value</h3>
                  <div className="ds-calc-in">
                    <div>
                      <div className="ds-field">
                        <label htmlFor="loan-g">Weight pledged</label>
                        <div className="ds-field-control">
                          <input id="loan-g" data-in="grams" type="number" inputMode="decimal" min="1" max="5000" step="1" defaultValue="25" />
                          <span className="ds-field-suffix">g</span>
                        </div>
                      </div>
                      <div className="ds-chips" role="group" aria-label="Weight pledged, quick picks" data-ds-preset="#loan-g">
                        <button type="button" aria-pressed="false" data-value="10">10 g</button>
                        <button type="button" aria-pressed="true" data-value="25">25 g</button>
                        <button type="button" aria-pressed="false" data-value="50">50 g</button>
                      </div>
                    </div>
                    <div>
                      <div className="ds-field">
                        <label htmlFor="loan-ltv">Loan to value</label>
                        <div className="ds-field-control ds-field-control--select">
                          <select id="loan-ltv" data-in="ltv" defaultValue="75">
                            <option value="70">70%</option>
                            <option value="75">75%</option>
                            <option value="80">80%</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>
                  <dl className="ds-stats ds-stats--ends">
                    <div className="ds-stat">
                      <dt>Value at the 22K rate</dt>
                      <dd data-o="value">₹2,92,750</dd>
                    </div>
                    <div className="ds-stat">
                      <dt data-o="ltv">Loan at 75% of value</dt>
                      <dd data-o="loan">₹2,19,562</dd>
                    </div>
                  </dl>
                </div>
              </div>
              <p className="ds-asof">Estimates. Each lender sets its own loan-to-value ratio.</p>
            </section>
            <section className="ds-section" id="gold-loan">
              <h2>Gold Loan: What to Compare Before You Pledge Gold</h2>
              <p className="ds-prose ds-prose--full">
                A gold loan lets you borrow against gold you already own, and you get the gold back when you repay. Banks and gold-loan companies both lend, on different terms, so compare more than the interest rate.
              </p>
              <ul className="ds-features ds-features--web-2">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>Interest rate and how it is charged</h3>
                    <p>
                      Ask whether interest is monthly or at the end, and whether it is on the full amount or the balance.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--bar-chart"></i>
                  </span>
                  <div>
                    <h3>Loan to value</h3>
                    <p>
                      The share of the gold's value you can borrow. Lenders set their own limit, so the same gold can fetch different amounts.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--account-balance-wallet"></i>
                  </span>
                  <div>
                    <h3>Processing fee and other charges</h3>
                    <p>
                      Add up the fee, the valuation charge and any charge for early repayment, not only the interest.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--lock"></i>
                  </span>
                  <div>
                    <h3>Valuation and safekeeping</h3>
                    <p>
                      Check how purity is tested, how the gold is stored and insured, and what happens if you miss a payment.
                    </p>
                  </div>
                </li>
              </ul>
              <p className="ds-asof">General information. Indiabulls Securities does not offer gold loans.</p>
            </section>
            <section className="ds-section" id="faq">
              <h2>Gold Calculator: Frequently Asked Questions</h2>
              <p className="ds-prose ds-prose--full">What people ask about making charges, GST, budgets and gold loans.</p>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>How are making charges and 3% GST calculated on gold jewellery?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The jeweller multiplies the weight by the day's rate, adds making charges and wastage as a percentage of that value, and charges 3% GST on the total, plus a small hallmarking fee. Gold ETFs bought on NSE or BSE carry no making charge or wastage.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Why is jewellery more expensive than the gold rate shown online?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The rate is for the gold alone. The bill adds making charges, wastage, 3% GST and hallmarking, and the price of any stones. In the calculator above, 10 grams of 24K gold with 14% making charges comes to ₹1,50,049, against ₹1,27,750 for the gold itself.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much gold can I buy for ₹1 lakh in Mumbai?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      At ₹12,775 per gram, ₹1,00,000 buys about 7.828 grams of 24K gold before GST, or 7.600 grams once 3% GST is added. Making charges, if you buy jewellery, reduce the grams further.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much gold loan can I get on 25 grams of 22K gold?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      25 grams of 22K gold is worth ₹2,92,750 at ₹11,710 per gram. At a loan-to-value ratio of 75% a lender could offer about ₹2,19,562. Each lender sets its own ratio, charges and the gold it accepts. Indiabulls Securities does not offer gold loans.
                    </p>
                  </div>
                </details>
              </div>
            </section>
            <section className="ds-section" id="other-cities">
              <h2>Gold Rate Today in Other Cities and States</h2>
              <p className="ds-prose ds-prose--full">
                Today's 24K, 22K and 18K gold rate in Maharashtra and 14 other major cities, and in 35 states and union territories. Rates differ a little from city to city with local transport costs, demand and the rate set by each city's jewellers' association.
              </p>
              <h3>Gold rate near Mumbai</h3>
              <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate near Mumbai">
                <a href="/gold-rates/gold-rate-today-in-navi-mumbai">Navi Mumbai</a>
                <a href="/gold-rates/gold-rate-today-in-thane">Thane</a>
                <a href="/gold-rates/gold-rate-today-in-pune">Pune</a>
                <a href="/gold-rates/gold-rate-today-in-nashik">Nashik</a>
                <a href="/gold-rates/gold-rate-today-in-surat">Surat</a>
              </nav>
              <h3>Gold rate in Maharashtra</h3>
              <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Maharashtra">
                <a href="/gold-rates/gold-rate-today-in-maharashtra">All Maharashtra cities</a>
                <a href="/gold-rates/gold-rate-today-in-navi-mumbai">Navi Mumbai</a>
                <a href="/gold-rates/gold-rate-today-in-thane">Thane</a>
                <a href="/gold-rates/gold-rate-today-in-pune">Pune</a>
                <a href="/gold-rates/gold-rate-today-in-nashik">Nashik</a>
                <a href="/gold-rates/gold-rate-today-in-nagpur">Nagpur</a>
                <a href="/gold-rates/gold-rate-today-in-aurangabad">Aurangabad</a>
                <a href="/gold-rates/gold-rate-today-in-solapur">Solapur</a>
                <a href="/gold-rates/gold-rate-today-in-kolhapur">Kolhapur</a>
                <a href="/gold-rates/gold-rate-today-in-amravati">Amravati</a>
                <a href="/gold-rates/gold-rate-today-in-nanded">Nanded</a>
                <a href="/gold-rates/gold-rate-today-in-sangli">Sangli</a>
                <a href="/gold-rates/gold-rate-today-in-jalgaon">Jalgaon</a>
                <a href="/gold-rates/gold-rate-today-in-akola">Akola</a>
                <a href="/gold-rates/gold-rate-today-in-latur">Latur</a>
                <a href="/gold-rates/gold-rate-today-in-ahmednagar">Ahmednagar</a>
                <a href="/gold-rates/gold-rate-today-in-dhule">Dhule</a>
                <a href="/gold-rates/gold-rate-today-in-ichalkaranji">Ichalkaranji</a>
                <a href="/gold-rates/gold-rate-today-in-malegaon">Malegaon</a>
                <a href="/gold-rates/gold-rate-today-in-bhiwandi">Bhiwandi</a>
                <a href="/gold-rates/gold-rate-today-in-panvel">Panvel</a>
                <a href="/gold-rates/gold-rate-today-in-vasai-virar">Vasai-Virar</a>
                <a href="/gold-rates/gold-rate-today-in-chandrapur">Chandrapur</a>
                <a href="/gold-rates/gold-rate-today-in-parbhani">Parbhani</a>
                <a href="/gold-rates/gold-rate-today-in-jalna">Jalna</a>
              </nav>
              <h3>Gold rate in major cities</h3>
              <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in major cities">
                <a href="/gold-rates/gold-rate-today-in-navi-mumbai">Navi Mumbai</a>
                <a href="/gold-rates/gold-rate-today-in-thane">Thane</a>
                <a href="/gold-rates/gold-rate-today-in-pune">Pune</a>
                <a href="/gold-rates/gold-rate-today-in-nashik">Nashik</a>
                <a href="/gold-rates/gold-rate-today-in-nagpur">Nagpur</a>
                <a href="/gold-rates/gold-rate-today-in-ahmedabad">Ahmedabad</a>
                <a href="/gold-rates/gold-rate-today-in-surat">Surat</a>
                <a href="/gold-rates/gold-rate-today-in-new-delhi">New Delhi</a>
                <a href="/gold-rates/gold-rate-today-in-jaipur">Jaipur</a>
                <a href="/gold-rates/gold-rate-today-in-chennai">Chennai</a>
                <a href="/gold-rates/gold-rate-today-in-bengaluru">Bengaluru</a>
                <a href="/gold-rates/gold-rate-today-in-hyderabad">Hyderabad</a>
                <a href="/gold-rates/gold-rate-today-in-kochi">Kochi</a>
                <a href="/gold-rates/gold-rate-today-in-kolkata">Kolkata</a>
              </nav>
              <h3>Gold rate by state</h3>
              <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate by state">
                <a href="/gold-rates/gold-rate-today-in-maharashtra">Maharashtra</a>
                <a href="/gold-rates/gold-rate-today-in-gujarat">Gujarat</a>
                <a href="/gold-rates/gold-rate-today-in-delhi">Delhi</a>
                <a href="/gold-rates/gold-rate-today-in-rajasthan">Rajasthan</a>
                <a href="/gold-rates/gold-rate-today-in-tamil-nadu">Tamil Nadu</a>
                <a href="/gold-rates/gold-rate-today-in-karnataka">Karnataka</a>
                <a href="/gold-rates/gold-rate-today-in-telangana">Telangana</a>
                <a href="/gold-rates/gold-rate-today-in-kerala">Kerala</a>
                <a href="/gold-rates/gold-rate-today-in-west-bengal">West Bengal</a>
                <a href="/gold-rates/gold-rate-today-in-andaman-and-nicobar-islands">Andaman and Nicobar Islands</a>
                <a href="/gold-rates/gold-rate-today-in-andhra-pradesh">Andhra Pradesh</a>
                <a href="/gold-rates/gold-rate-today-in-arunachal-pradesh">Arunachal Pradesh</a>
                <a href="/gold-rates/gold-rate-today-in-assam">Assam</a>
                <a href="/gold-rates/gold-rate-today-in-bihar">Bihar</a>
                <a href="/gold-rates/gold-rate-today-in-chhattisgarh">Chhattisgarh</a>
                <a href="/gold-rates/gold-rate-today-in-dadra-and-nagar-haveli-and-daman-and-diu">Dadra and Nagar Haveli and Daman and Diu</a>
                <a href="/gold-rates/gold-rate-today-in-goa">Goa</a>
                <a href="/gold-rates/gold-rate-today-in-haryana">Haryana</a>
                <a href="/gold-rates/gold-rate-today-in-himachal-pradesh">Himachal Pradesh</a>
                <a href="/gold-rates/gold-rate-today-in-jammu-and-kashmir">Jammu and Kashmir</a>
                <a href="/gold-rates/gold-rate-today-in-jharkhand">Jharkhand</a>
                <a href="/gold-rates/gold-rate-today-in-ladakh">Ladakh</a>
                <a href="/gold-rates/gold-rate-today-in-lakshadweep">Lakshadweep</a>
                <a href="/gold-rates/gold-rate-today-in-madhya-pradesh">Madhya Pradesh</a>
                <a href="/gold-rates/gold-rate-today-in-manipur">Manipur</a>
                <a href="/gold-rates/gold-rate-today-in-meghalaya">Meghalaya</a>
                <a href="/gold-rates/gold-rate-today-in-mizoram">Mizoram</a>
                <a href="/gold-rates/gold-rate-today-in-nagaland">Nagaland</a>
                <a href="/gold-rates/gold-rate-today-in-odisha">Odisha</a>
                <a href="/gold-rates/gold-rate-today-in-puducherry">Puducherry</a>
                <a href="/gold-rates/gold-rate-today-in-punjab">Punjab</a>
                <a href="/gold-rates/gold-rate-today-in-sikkim">Sikkim</a>
                <a href="/gold-rates/gold-rate-today-in-tripura">Tripura</a>
                <a href="/gold-rates/gold-rate-today-in-uttar-pradesh">Uttar Pradesh</a>
                <a href="/gold-rates/gold-rate-today-in-uttarakhand">Uttarakhand</a>
              </nav>
              <details className="ds-accordion">
                <summary>See all 278 cities by state</summary>
                <div className="ds-accordion-body">
                  <h3>Maharashtra</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Maharashtra cities">
                    <a href="/gold-rates/gold-rate-today-in-maharashtra">All Maharashtra cities</a>
                    <a href="/gold-rates/gold-rate-today-in-navi-mumbai">Navi Mumbai</a>
                    <a href="/gold-rates/gold-rate-today-in-thane">Thane</a>
                    <a href="/gold-rates/gold-rate-today-in-pune">Pune</a>
                    <a href="/gold-rates/gold-rate-today-in-nashik">Nashik</a>
                    <a href="/gold-rates/gold-rate-today-in-nagpur">Nagpur</a>
                    <a href="/gold-rates/gold-rate-today-in-aurangabad">Aurangabad</a>
                    <a href="/gold-rates/gold-rate-today-in-solapur">Solapur</a>
                    <a href="/gold-rates/gold-rate-today-in-kolhapur">Kolhapur</a>
                    <a href="/gold-rates/gold-rate-today-in-amravati">Amravati</a>
                    <a href="/gold-rates/gold-rate-today-in-nanded">Nanded</a>
                    <a href="/gold-rates/gold-rate-today-in-sangli">Sangli</a>
                    <a href="/gold-rates/gold-rate-today-in-jalgaon">Jalgaon</a>
                    <a href="/gold-rates/gold-rate-today-in-akola">Akola</a>
                    <a href="/gold-rates/gold-rate-today-in-latur">Latur</a>
                    <a href="/gold-rates/gold-rate-today-in-ahmednagar">Ahmednagar</a>
                    <a href="/gold-rates/gold-rate-today-in-dhule">Dhule</a>
                    <a href="/gold-rates/gold-rate-today-in-ichalkaranji">Ichalkaranji</a>
                    <a href="/gold-rates/gold-rate-today-in-malegaon">Malegaon</a>
                    <a href="/gold-rates/gold-rate-today-in-bhiwandi">Bhiwandi</a>
                    <a href="/gold-rates/gold-rate-today-in-panvel">Panvel</a>
                    <a href="/gold-rates/gold-rate-today-in-vasai-virar">Vasai-Virar</a>
                    <a href="/gold-rates/gold-rate-today-in-chandrapur">Chandrapur</a>
                    <a href="/gold-rates/gold-rate-today-in-parbhani">Parbhani</a>
                    <a href="/gold-rates/gold-rate-today-in-jalna">Jalna</a>
                    <a href="/gold-rates/gold-rate-today-in-bhusawal">Bhusawal</a>
                  </nav>
                  <h3>Gujarat</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Gujarat cities">
                    <a href="/gold-rates/gold-rate-today-in-gujarat">All Gujarat cities</a>
                    <a href="/gold-rates/gold-rate-today-in-ahmedabad">Ahmedabad</a>
                    <a href="/gold-rates/gold-rate-today-in-surat">Surat</a>
                    <a href="/gold-rates/gold-rate-today-in-vadodara">Vadodara</a>
                    <a href="/gold-rates/gold-rate-today-in-rajkot">Rajkot</a>
                    <a href="/gold-rates/gold-rate-today-in-gandhinagar">Gandhinagar</a>
                    <a href="/gold-rates/gold-rate-today-in-bhavnagar">Bhavnagar</a>
                    <a href="/gold-rates/gold-rate-today-in-jamnagar">Jamnagar</a>
                    <a href="/gold-rates/gold-rate-today-in-junagadh">Junagadh</a>
                    <a href="/gold-rates/gold-rate-today-in-anand">Anand</a>
                    <a href="/gold-rates/gold-rate-today-in-bharuch">Bharuch</a>
                    <a href="/gold-rates/gold-rate-today-in-navsari">Navsari</a>
                    <a href="/gold-rates/gold-rate-today-in-vapi">Vapi</a>
                    <a href="/gold-rates/gold-rate-today-in-valsad">Valsad</a>
                    <a href="/gold-rates/gold-rate-today-in-morbi">Morbi</a>
                    <a href="/gold-rates/gold-rate-today-in-nadiad">Nadiad</a>
                    <a href="/gold-rates/gold-rate-today-in-mahesana">Mahesana</a>
                    <a href="/gold-rates/gold-rate-today-in-porbandar">Porbandar</a>
                    <a href="/gold-rates/gold-rate-today-in-bhuj">Bhuj</a>
                    <a href="/gold-rates/gold-rate-today-in-gandhidham">Gandhidham</a>
                    <a href="/gold-rates/gold-rate-today-in-palanpur">Palanpur</a>
                    <a href="/gold-rates/gold-rate-today-in-surendranagar">Surendranagar</a>
                    <a href="/gold-rates/gold-rate-today-in-veraval">Veraval</a>
                    <a href="/gold-rates/gold-rate-today-in-godhra">Godhra</a>
                    <a href="/gold-rates/gold-rate-today-in-dahod">Dahod</a>
                    <a href="/gold-rates/gold-rate-today-in-patan">Patan</a>
                    <a href="/gold-rates/gold-rate-today-in-ankleshwar">Ankleshwar</a>
                  </nav>
                  <h3>Delhi</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Delhi cities">
                    <a href="/gold-rates/gold-rate-today-in-delhi">All Delhi cities</a>
                    <a href="/gold-rates/gold-rate-today-in-new-delhi">New Delhi</a>
                  </nav>
                  <h3>Rajasthan</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Rajasthan cities">
                    <a href="/gold-rates/gold-rate-today-in-rajasthan">All Rajasthan cities</a>
                    <a href="/gold-rates/gold-rate-today-in-jaipur">Jaipur</a>
                    <a href="/gold-rates/gold-rate-today-in-jodhpur">Jodhpur</a>
                    <a href="/gold-rates/gold-rate-today-in-udaipur">Udaipur</a>
                    <a href="/gold-rates/gold-rate-today-in-kota">Kota</a>
                    <a href="/gold-rates/gold-rate-today-in-ajmer">Ajmer</a>
                    <a href="/gold-rates/gold-rate-today-in-bikaner">Bikaner</a>
                    <a href="/gold-rates/gold-rate-today-in-alwar">Alwar</a>
                    <a href="/gold-rates/gold-rate-today-in-bhilwara">Bhilwara</a>
                    <a href="/gold-rates/gold-rate-today-in-bharatpur">Bharatpur</a>
                    <a href="/gold-rates/gold-rate-today-in-sikar">Sikar</a>
                    <a href="/gold-rates/gold-rate-today-in-pali">Pali</a>
                    <a href="/gold-rates/gold-rate-today-in-sri-ganganagar">Sri Ganganagar</a>
                    <a href="/gold-rates/gold-rate-today-in-jhunjhunu">Jhunjhunu</a>
                    <a href="/gold-rates/gold-rate-today-in-nagaur">Nagaur</a>
                    <a href="/gold-rates/gold-rate-today-in-tonk">Tonk</a>
                    <a href="/gold-rates/gold-rate-today-in-beawar">Beawar</a>
                    <a href="/gold-rates/gold-rate-today-in-hanumangarh">Hanumangarh</a>
                    <a href="/gold-rates/gold-rate-today-in-churu">Churu</a>
                    <a href="/gold-rates/gold-rate-today-in-chittorgarh">Chittorgarh</a>
                    <a href="/gold-rates/gold-rate-today-in-baran">Baran</a>
                    <a href="/gold-rates/gold-rate-today-in-dholpur">Dholpur</a>
                    <a href="/gold-rates/gold-rate-today-in-sawai-madhopur">Sawai Madhopur</a>
                    <a href="/gold-rates/gold-rate-today-in-kishangarh">Kishangarh</a>
                    <a href="/gold-rates/gold-rate-today-in-makrana">Makrana</a>
                    <a href="/gold-rates/gold-rate-today-in-gangapur-city">Gangapur City</a>
                  </nav>
                  <h3>Tamil Nadu</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Tamil Nadu cities">
                    <a href="/gold-rates/gold-rate-today-in-tamil-nadu">All Tamil Nadu cities</a>
                    <a href="/gold-rates/gold-rate-today-in-chennai">Chennai</a>
                    <a href="/gold-rates/gold-rate-today-in-coimbatore">Coimbatore</a>
                    <a href="/gold-rates/gold-rate-today-in-madurai">Madurai</a>
                    <a href="/gold-rates/gold-rate-today-in-tiruchirappalli">Tiruchirappalli</a>
                    <a href="/gold-rates/gold-rate-today-in-salem">Salem</a>
                    <a href="/gold-rates/gold-rate-today-in-tirunelveli">Tirunelveli</a>
                    <a href="/gold-rates/gold-rate-today-in-tiruppur">Tiruppur</a>
                    <a href="/gold-rates/gold-rate-today-in-erode">Erode</a>
                    <a href="/gold-rates/gold-rate-today-in-vellore">Vellore</a>
                    <a href="/gold-rates/gold-rate-today-in-thoothukudi">Thoothukudi</a>
                    <a href="/gold-rates/gold-rate-today-in-thanjavur">Thanjavur</a>
                    <a href="/gold-rates/gold-rate-today-in-dindigul">Dindigul</a>
                    <a href="/gold-rates/gold-rate-today-in-hosur">Hosur</a>
                    <a href="/gold-rates/gold-rate-today-in-nagercoil">Nagercoil</a>
                    <a href="/gold-rates/gold-rate-today-in-karur">Karur</a>
                    <a href="/gold-rates/gold-rate-today-in-kanchipuram">Kanchipuram</a>
                    <a href="/gold-rates/gold-rate-today-in-kumbakonam">Kumbakonam</a>
                    <a href="/gold-rates/gold-rate-today-in-cuddalore">Cuddalore</a>
                    <a href="/gold-rates/gold-rate-today-in-namakkal">Namakkal</a>
                    <a href="/gold-rates/gold-rate-today-in-karaikudi">Karaikudi</a>
                    <a href="/gold-rates/gold-rate-today-in-pollachi">Pollachi</a>
                    <a href="/gold-rates/gold-rate-today-in-neyveli">Neyveli</a>
                    <a href="/gold-rates/gold-rate-today-in-sivakasi">Sivakasi</a>
                    <a href="/gold-rates/gold-rate-today-in-ooty">Ooty</a>
                    <a href="/gold-rates/gold-rate-today-in-krishnagiri">Krishnagiri</a>
                    <a href="/gold-rates/gold-rate-today-in-theni">Theni</a>
                    <a href="/gold-rates/gold-rate-today-in-dharmapuri">Dharmapuri</a>
                    <a href="/gold-rates/gold-rate-today-in-villupuram">Villupuram</a>
                    <a href="/gold-rates/gold-rate-today-in-tiruvannamalai">Tiruvannamalai</a>
                    <a href="/gold-rates/gold-rate-today-in-pudukkottai">Pudukkottai</a>
                    <a href="/gold-rates/gold-rate-today-in-nagapattinam">Nagapattinam</a>
                    <a href="/gold-rates/gold-rate-today-in-virudhunagar">Virudhunagar</a>
                    <a href="/gold-rates/gold-rate-today-in-ramanathapuram">Ramanathapuram</a>
                    <a href="/gold-rates/gold-rate-today-in-rameswaram">Rameswaram</a>
                    <a href="/gold-rates/gold-rate-today-in-kanyakumari">Kanyakumari</a>
                    <a href="/gold-rates/gold-rate-today-in-ambur">Ambur</a>
                    <a href="/gold-rates/gold-rate-today-in-arcot">Arcot</a>
                    <a href="/gold-rates/gold-rate-today-in-kallakurichi">Kallakurichi</a>
                    <a href="/gold-rates/gold-rate-today-in-kodaikanal">Kodaikanal</a>
                    <a href="/gold-rates/gold-rate-today-in-kovilpatti">Kovilpatti</a>
                    <a href="/gold-rates/gold-rate-today-in-kumarapalayam">Kumarapalayam</a>
                    <a href="/gold-rates/gold-rate-today-in-palani">Palani</a>
                    <a href="/gold-rates/gold-rate-today-in-paramakudi">Paramakudi</a>
                    <a href="/gold-rates/gold-rate-today-in-perambalur">Perambalur</a>
                    <a href="/gold-rates/gold-rate-today-in-ranippettai">Ranippettai</a>
                    <a href="/gold-rates/gold-rate-today-in-sivaganga">Sivaganga</a>
                    <a href="/gold-rates/gold-rate-today-in-tiruvarur">Tiruvarur</a>
                    <a href="/gold-rates/gold-rate-today-in-ariyalur">Ariyalur</a>
                    <a href="/gold-rates/gold-rate-today-in-jayankondam">Jayankondam</a>
                  </nav>
                  <h3>Karnataka</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Karnataka cities">
                    <a href="/gold-rates/gold-rate-today-in-karnataka">All Karnataka cities</a>
                    <a href="/gold-rates/gold-rate-today-in-bengaluru">Bengaluru</a>
                    <a href="/gold-rates/gold-rate-today-in-mysore">Mysore</a>
                    <a href="/gold-rates/gold-rate-today-in-mangalore">Mangalore</a>
                    <a href="/gold-rates/gold-rate-today-in-hubli-dharwad">Hubli-Dharwad</a>
                    <a href="/gold-rates/gold-rate-today-in-belgaum">Belgaum</a>
                    <a href="/gold-rates/gold-rate-today-in-gulbarga">Gulbarga</a>
                    <a href="/gold-rates/gold-rate-today-in-davanagere">Davanagere</a>
                    <a href="/gold-rates/gold-rate-today-in-bellary">Bellary</a>
                    <a href="/gold-rates/gold-rate-today-in-shimoga">Shimoga</a>
                    <a href="/gold-rates/gold-rate-today-in-tumkur">Tumkur</a>
                    <a href="/gold-rates/gold-rate-today-in-bijapur">Bijapur</a>
                    <a href="/gold-rates/gold-rate-today-in-raichur">Raichur</a>
                    <a href="/gold-rates/gold-rate-today-in-udupi">Udupi</a>
                    <a href="/gold-rates/gold-rate-today-in-hassan">Hassan</a>
                    <a href="/gold-rates/gold-rate-today-in-mandya">Mandya</a>
                    <a href="/gold-rates/gold-rate-today-in-bidar">Bidar</a>
                    <a href="/gold-rates/gold-rate-today-in-chitradurga">Chitradurga</a>
                    <a href="/gold-rates/gold-rate-today-in-hospet">Hospet</a>
                    <a href="/gold-rates/gold-rate-today-in-kolar">Kolar</a>
                    <a href="/gold-rates/gold-rate-today-in-bagalkot">Bagalkot</a>
                    <a href="/gold-rates/gold-rate-today-in-chikmagalur">Chikmagalur</a>
                    <a href="/gold-rates/gold-rate-today-in-gadag-betigeri">Gadag-Betigeri</a>
                    <a href="/gold-rates/gold-rate-today-in-bhadravati">Bhadravati</a>
                    <a href="/gold-rates/gold-rate-today-in-gangawati">Gangawati</a>
                    <a href="/gold-rates/gold-rate-today-in-robertson-pet">Robertson Pet</a>
                  </nav>
                  <h3>Telangana</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Telangana cities">
                    <a href="/gold-rates/gold-rate-today-in-telangana">All Telangana cities</a>
                    <a href="/gold-rates/gold-rate-today-in-hyderabad">Hyderabad</a>
                    <a href="/gold-rates/gold-rate-today-in-warangal">Warangal</a>
                    <a href="/gold-rates/gold-rate-today-in-karimnagar">Karimnagar</a>
                    <a href="/gold-rates/gold-rate-today-in-nizamabad">Nizamabad</a>
                    <a href="/gold-rates/gold-rate-today-in-khammam">Khammam</a>
                    <a href="/gold-rates/gold-rate-today-in-ramagundam">Ramagundam</a>
                    <a href="/gold-rates/gold-rate-today-in-mahbubnagar">Mahbubnagar</a>
                    <a href="/gold-rates/gold-rate-today-in-nalgonda">Nalgonda</a>
                    <a href="/gold-rates/gold-rate-today-in-adilabad">Adilabad</a>
                    <a href="/gold-rates/gold-rate-today-in-suryapet">Suryapet</a>
                    <a href="/gold-rates/gold-rate-today-in-miryalaguda">Miryalaguda</a>
                    <a href="/gold-rates/gold-rate-today-in-jagtial">Jagtial</a>
                    <a href="/gold-rates/gold-rate-today-in-medak">Medak</a>
                    <a href="/gold-rates/gold-rate-today-in-ranga-reddy">Ranga Reddy</a>
                  </nav>
                  <h3>Kerala</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Kerala cities">
                    <a href="/gold-rates/gold-rate-today-in-kerala">All Kerala cities</a>
                    <a href="/gold-rates/gold-rate-today-in-kochi">Kochi</a>
                    <a href="/gold-rates/gold-rate-today-in-thiruvananthapuram">Thiruvananthapuram</a>
                    <a href="/gold-rates/gold-rate-today-in-kozhikode">Kozhikode</a>
                    <a href="/gold-rates/gold-rate-today-in-thrissur">Thrissur</a>
                    <a href="/gold-rates/gold-rate-today-in-kollam">Kollam</a>
                    <a href="/gold-rates/gold-rate-today-in-kannur">Kannur</a>
                    <a href="/gold-rates/gold-rate-today-in-alappuzha">Alappuzha</a>
                    <a href="/gold-rates/gold-rate-today-in-palakkad">Palakkad</a>
                    <a href="/gold-rates/gold-rate-today-in-kottayam">Kottayam</a>
                    <a href="/gold-rates/gold-rate-today-in-malappuram">Malappuram</a>
                    <a href="/gold-rates/gold-rate-today-in-kasaragod">Kasaragod</a>
                    <a href="/gold-rates/gold-rate-today-in-thalassery">Thalassery</a>
                    <a href="/gold-rates/gold-rate-today-in-payyanur">Payyanur</a>
                    <a href="/gold-rates/gold-rate-today-in-kayamkulam">Kayamkulam</a>
                    <a href="/gold-rates/gold-rate-today-in-vadakara">Vadakara</a>
                    <a href="/gold-rates/gold-rate-today-in-manjeri">Manjeri</a>
                    <a href="/gold-rates/gold-rate-today-in-tirur">Tirur</a>
                    <a href="/gold-rates/gold-rate-today-in-ponnani">Ponnani</a>
                    <a href="/gold-rates/gold-rate-today-in-taliparamba">Taliparamba</a>
                    <a href="/gold-rates/gold-rate-today-in-koyilandy">Koyilandy</a>
                    <a href="/gold-rates/gold-rate-today-in-kanhangad">Kanhangad</a>
                    <a href="/gold-rates/gold-rate-today-in-kunnamkulam">Kunnamkulam</a>
                    <a href="/gold-rates/gold-rate-today-in-nileshwaram">Nileshwaram</a>
                    <a href="/gold-rates/gold-rate-today-in-neyyattinkara">Neyyattinkara</a>
                    <a href="/gold-rates/gold-rate-today-in-beypore">Beypore</a>
                  </nav>
                  <h3>West Bengal</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in West Bengal cities">
                    <a href="/gold-rates/gold-rate-today-in-west-bengal">All West Bengal cities</a>
                    <a href="/gold-rates/gold-rate-today-in-kolkata">Kolkata</a>
                    <a href="/gold-rates/gold-rate-today-in-siliguri">Siliguri</a>
                    <a href="/gold-rates/gold-rate-today-in-asansol">Asansol</a>
                    <a href="/gold-rates/gold-rate-today-in-durgapur">Durgapur</a>
                    <a href="/gold-rates/gold-rate-today-in-bardhaman">Bardhaman</a>
                    <a href="/gold-rates/gold-rate-today-in-kharagpur">Kharagpur</a>
                    <a href="/gold-rates/gold-rate-today-in-haldia">Haldia</a>
                    <a href="/gold-rates/gold-rate-today-in-darjeeling">Darjeeling</a>
                    <a href="/gold-rates/gold-rate-today-in-malda">Malda</a>
                    <a href="/gold-rates/gold-rate-today-in-baharampur">Baharampur</a>
                    <a href="/gold-rates/gold-rate-today-in-jalpaiguri">Jalpaiguri</a>
                    <a href="/gold-rates/gold-rate-today-in-shantipur">Shantipur</a>
                    <a href="/gold-rates/gold-rate-today-in-ranaghat">Ranaghat</a>
                    <a href="/gold-rates/gold-rate-today-in-habra">Habra</a>
                    <a href="/gold-rates/gold-rate-today-in-bankura">Bankura</a>
                    <a href="/gold-rates/gold-rate-today-in-purulia">Purulia</a>
                    <a href="/gold-rates/gold-rate-today-in-dankuni">Dankuni</a>
                    <a href="/gold-rates/gold-rate-today-in-hooghly">Hooghly</a>
                    <a href="/gold-rates/gold-rate-today-in-nadia">Nadia</a>
                    <a href="/gold-rates/gold-rate-today-in-murshidabad">Murshidabad</a>
                    <a href="/gold-rates/gold-rate-today-in-north-24-parganas">North 24 Parganas</a>
                    <a href="/gold-rates/gold-rate-today-in-south-24-parganas">South 24 Parganas</a>
                    <a href="/gold-rates/gold-rate-today-in-north-dinajpur">North Dinajpur</a>
                    <a href="/gold-rates/gold-rate-today-in-purba-medinipur">Purba Medinipur</a>
                    <a href="/gold-rates/gold-rate-today-in-west-medinipur">West Medinipur</a>
                    <a href="/gold-rates/gold-rate-today-in-dhulian">Dhulian</a>
                  </nav>
                  <h3>Andhra Pradesh</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Andhra Pradesh cities">
                    <a href="/gold-rates/gold-rate-today-in-andhra-pradesh">All Andhra Pradesh cities</a>
                    <a href="/gold-rates/gold-rate-today-in-visakhapatnam">Visakhapatnam</a>
                    <a href="/gold-rates/gold-rate-today-in-vijayawada">Vijayawada</a>
                    <a href="/gold-rates/gold-rate-today-in-guntur">Guntur</a>
                    <a href="/gold-rates/gold-rate-today-in-nellore">Nellore</a>
                    <a href="/gold-rates/gold-rate-today-in-tirupati">Tirupati</a>
                    <a href="/gold-rates/gold-rate-today-in-kurnool">Kurnool</a>
                    <a href="/gold-rates/gold-rate-today-in-rajahmundry">Rajahmundry</a>
                    <a href="/gold-rates/gold-rate-today-in-kakinada">Kakinada</a>
                    <a href="/gold-rates/gold-rate-today-in-kadapa">Kadapa</a>
                    <a href="/gold-rates/gold-rate-today-in-anantapur">Anantapur</a>
                    <a href="/gold-rates/gold-rate-today-in-amaravati">Amaravati</a>
                    <a href="/gold-rates/gold-rate-today-in-eluru">Eluru</a>
                    <a href="/gold-rates/gold-rate-today-in-ongole">Ongole</a>
                    <a href="/gold-rates/gold-rate-today-in-machilipatnam">Machilipatnam</a>
                    <a href="/gold-rates/gold-rate-today-in-nandyal">Nandyal</a>
                    <a href="/gold-rates/gold-rate-today-in-vizianagaram">Vizianagaram</a>
                    <a href="/gold-rates/gold-rate-today-in-srikakulam">Srikakulam</a>
                    <a href="/gold-rates/gold-rate-today-in-chittoor">Chittoor</a>
                    <a href="/gold-rates/gold-rate-today-in-proddatur">Proddatur</a>
                    <a href="/gold-rates/gold-rate-today-in-hindupur">Hindupur</a>
                    <a href="/gold-rates/gold-rate-today-in-bhimavaram">Bhimavaram</a>
                    <a href="/gold-rates/gold-rate-today-in-adoni">Adoni</a>
                    <a href="/gold-rates/gold-rate-today-in-madanapalle">Madanapalle</a>
                    <a href="/gold-rates/gold-rate-today-in-tenali">Tenali</a>
                    <a href="/gold-rates/gold-rate-today-in-guntakal">Guntakal</a>
                    <a href="/gold-rates/gold-rate-today-in-dharmavaram">Dharmavaram</a>
                    <a href="/gold-rates/gold-rate-today-in-gudivada">Gudivada</a>
                    <a href="/gold-rates/gold-rate-today-in-narasaraopet">Narasaraopet</a>
                    <a href="/gold-rates/gold-rate-today-in-tadipatri">Tadipatri</a>
                    <a href="/gold-rates/gold-rate-today-in-tadepalligudem">Tadepalligudem</a>
                    <a href="/gold-rates/gold-rate-today-in-chilakaluripet">Chilakaluripet</a>
                  </nav>
                  <h3>Assam</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Assam cities">
                    <a href="/gold-rates/gold-rate-today-in-assam">All Assam cities</a>
                    <a href="/gold-rates/gold-rate-today-in-guwahati">Guwahati</a>
                  </nav>
                  <h3>Bihar</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Bihar cities">
                    <a href="/gold-rates/gold-rate-today-in-bihar">All Bihar cities</a>
                    <a href="/gold-rates/gold-rate-today-in-patna">Patna</a>
                  </nav>
                  <h3>Chhattisgarh</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Chhattisgarh cities">
                    <a href="/gold-rates/gold-rate-today-in-chhattisgarh">All Chhattisgarh cities</a>
                    <a href="/gold-rates/gold-rate-today-in-raipur">Raipur</a>
                  </nav>
                  <h3>Haryana</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Haryana cities">
                    <a href="/gold-rates/gold-rate-today-in-haryana">All Haryana cities</a>
                    <a href="/gold-rates/gold-rate-today-in-gurgaon">Gurgaon</a>
                  </nav>
                  <h3>Madhya Pradesh</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Madhya Pradesh cities">
                    <a href="/gold-rates/gold-rate-today-in-madhya-pradesh">All Madhya Pradesh cities</a>
                    <a href="/gold-rates/gold-rate-today-in-indore">Indore</a>
                    <a href="/gold-rates/gold-rate-today-in-bhopal">Bhopal</a>
                  </nav>
                  <h3>Odisha</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Odisha cities">
                    <a href="/gold-rates/gold-rate-today-in-odisha">All Odisha cities</a>
                    <a href="/gold-rates/gold-rate-today-in-bhubaneswar">Bhubaneswar</a>
                    <a href="/gold-rates/gold-rate-today-in-cuttack">Cuttack</a>
                    <a href="/gold-rates/gold-rate-today-in-rourkela">Rourkela</a>
                    <a href="/gold-rates/gold-rate-today-in-berhampur">Berhampur</a>
                    <a href="/gold-rates/gold-rate-today-in-sambalpur">Sambalpur</a>
                  </nav>
                  <h3>Punjab</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Punjab cities">
                    <a href="/gold-rates/gold-rate-today-in-punjab">All Punjab cities</a>
                    <a href="/gold-rates/gold-rate-today-in-ludhiana">Ludhiana</a>
                    <a href="/gold-rates/gold-rate-today-in-amritsar">Amritsar</a>
                    <a href="/gold-rates/gold-rate-today-in-mohali">Mohali</a>
                  </nav>
                  <h3>Uttar Pradesh</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Uttar Pradesh cities">
                    <a href="/gold-rates/gold-rate-today-in-uttar-pradesh">All Uttar Pradesh cities</a>
                    <a href="/gold-rates/gold-rate-today-in-lucknow">Lucknow</a>
                    <a href="/gold-rates/gold-rate-today-in-kanpur">Kanpur</a>
                    <a href="/gold-rates/gold-rate-today-in-agra">Agra</a>
                    <a href="/gold-rates/gold-rate-today-in-varanasi">Varanasi</a>
                    <a href="/gold-rates/gold-rate-today-in-prayagraj">Prayagraj</a>
                    <a href="/gold-rates/gold-rate-today-in-meerut">Meerut</a>
                    <a href="/gold-rates/gold-rate-today-in-ghaziabad">Ghaziabad</a>
                    <a href="/gold-rates/gold-rate-today-in-noida">Noida</a>
                    <a href="/gold-rates/gold-rate-today-in-bareilly">Bareilly</a>
                    <a href="/gold-rates/gold-rate-today-in-aligarh">Aligarh</a>
                    <a href="/gold-rates/gold-rate-today-in-moradabad">Moradabad</a>
                    <a href="/gold-rates/gold-rate-today-in-gorakhpur">Gorakhpur</a>
                    <a href="/gold-rates/gold-rate-today-in-mathura">Mathura</a>
                    <a href="/gold-rates/gold-rate-today-in-jhansi">Jhansi</a>
                    <a href="/gold-rates/gold-rate-today-in-ayodhya">Ayodhya</a>
                    <a href="/gold-rates/gold-rate-today-in-mirzapur">Mirzapur</a>
                  </nav>
                  <h3>Chandigarh</h3>
                  <nav className="ds-link-list ds-link-list--pills" aria-label="Gold rate in Chandigarh cities">
                    <a href="/gold-rates/gold-rate-today-in-chandigarh">Chandigarh</a>
                  </nav>
                </div>
              </details>
            </section>
            <p className="ds-link-list">
              <span>Also see:</span>
              <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai">Overview</a>
              <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai/price-history">Price history</a>
              <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai/invest-in-gold">Invest in gold</a>
              <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai/buying-guide">Buying guide</a>
              <a className="ds-link" href="/commodity-trading">Commodity trading</a>
              <a className="ds-link" href="/etf">ETFs</a>
              <a className="ds-link" href="/open-demat-account">Demat account</a>
            </p>
            <aside className="ds-cta ds-cta--inline ds-cta--no-rail" aria-label="Open a demat account">
              <div>
                <h3>Invest in gold with zero making charges</h3>
                <p>Gold ETFs, gold funds and MCX gold in one account.</p>
              </div>
              <a className="ds-button ds-button--primary" href="https://stocks-onboarding.indiabullssecurities.com" rel="noopener">Open a Demat account</a>
            </aside>
          </main>
          <aside aria-label="Open a demat account">
            <div className="ds-cta">
              <header>
                <span className="ds-cta-icon">
                  <i className="ds-icon ds-icon--apartment" aria-hidden="true"></i>
                </span>
                <div>
                  <h3>Invest in gold with zero making charges</h3>
                  <p>Gold ETFs, gold funds and MCX gold in one account.</p>
                </div>
              </header>
              <ul>
                <li>0% making and wastage charges</li>
                <li>Buy and sell on NSE and BSE</li>
                <li>Start with one ETF unit or a SIP</li>
                <li>Long-term gains after 12 months on ETFs</li>
              </ul>
              <a className="ds-button ds-button--primary ds-button--block" href="https://stocks-onboarding.indiabullssecurities.com" rel="noopener">Open a Demat account</a>
              {' '}
              <a href="#cost-calculator">Compare physical gold and ETF cost</a>
            </div>
            <div className="ds-card ds-card--flush">
              <div className="ds-card-head">
                <h3>Gold ETFs on NSE</h3>
                <p className="ds-asof">NAV returns to 15 Dec 2026. 3Y is a yearly average.</p>
              </div>
              <div className="ds-table ds-table--compact" role="region" aria-label="Gold ETFs on NSE" tabIndex={0}>
                <table>
                  <caption className="ds-sr-only">Gold ETFs on NSE</caption>
                  <thead>
                    <tr>
                      <th scope="col">Fund</th>
                      <th scope="col">1Y</th>
                      <th scope="col">3Y</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">
                        Nippon India ETF Gold BeES
                        <small>GOLDBEES</small>
                      </th>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--down">−6.13%</span>
                      </td>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--up">+24.99%</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        HDFC Gold ETF
                        <small>HDFCGOLD</small>
                      </th>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--down">−5.95%</span>
                      </td>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--up">+25.05%</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        SBI Gold ETF
                        <small>SETFGOLD</small>
                      </th>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--down">−5.97%</span>
                      </td>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--up">+25.12%</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        ICICI Prudential Gold ETF
                        <small>GOLDIETF</small>
                      </th>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--down">−5.82%</span>
                      </td>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--up">+25.33%</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        Kotak Gold ETF
                        <small>GOLD1</small>
                      </th>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--down">−5.89%</span>
                      </td>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--up">+25.22%</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        Axis Gold ETF
                        <small>AXISGOLD</small>
                      </th>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--down">−6.03%</span>
                      </td>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--up">+24.86%</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <a className="ds-card-foot" href="/gold-rates/gold-rate-today-in-mumbai/invest-in-gold#invest-gold">Compare Gold ETFs</a>
            </div>
            <div className="ds-card ds-card--flush">
              <div className="ds-card-head">
                <h3>Gold mutual funds</h3>
                <p className="ds-asof">NAV returns to 15 Dec 2026. 3Y is a yearly average.</p>
              </div>
              <div className="ds-table ds-table--compact" role="region" aria-label="Gold mutual funds" tabIndex={0}>
                <table>
                  <caption className="ds-sr-only">Gold mutual funds</caption>
                  <thead>
                    <tr>
                      <th scope="col">Fund</th>
                      <th scope="col">1Y</th>
                      <th scope="col">3Y</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th scope="row">
                        SBI Gold Fund
                        <small>Direct, growth</small>
                      </th>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--down">−6.83%</span>
                      </td>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--up">+25.08%</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        HDFC Gold ETF Fund of Fund
                        <small>Direct, growth</small>
                      </th>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--down">−6.90%</span>
                      </td>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--up">+24.99%</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        Axis Gold Fund
                        <small>Direct, growth</small>
                      </th>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--down">−6.83%</span>
                      </td>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--up">+24.83%</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        Kotak Gold Fund
                        <small>Direct, growth</small>
                      </th>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--down">−6.89%</span>
                      </td>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--up">+25.07%</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        Nippon India Gold Savings Fund
                        <small>Direct, growth</small>
                      </th>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--down">−6.92%</span>
                      </td>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--up">+24.93%</span>
                      </td>
                    </tr>
                    <tr>
                      <th scope="row">
                        ICICI Prudential Gold ETF FOF
                        <small>Direct, growth</small>
                      </th>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--down">−6.56%</span>
                      </td>
                      <td>
                        <span className="ds-change ds-change--plain ds-change--up">+25.28%</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <a className="ds-card-foot" href="/gold-rates/gold-rate-today-in-mumbai/invest-in-gold#invest-gold">Ways to invest in gold</a>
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
                <a href="/markets">Markets</a>
              </li>
              <li>
                <a href="/gold-rates">Gold Rates</a>
              </li>
              <li>
                <span aria-current="page">Gold Rate Today in Mumbai</span>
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
            <p>
              Market data as of 16 Dec 2026. Gold rates are the IBJA and MCX spot benchmark for Mumbai.
            </p>
          </div>
        </div>
      </footer>
      <div className="ds-bottom-bar">
        <div>
          <small>Gold rate in Mumbai</small>
          <b data-ds-mirror="#price">₹1,27,750.00</b>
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
