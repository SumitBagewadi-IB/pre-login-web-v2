import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: gold-rates/gold-rate-today-in-mumbai/price-history.html  (preview address /gold-rates/gold-rate-today-in-mumbai/price-history.html)
export const metadata: Metadata = {
  title: "Gold Price History in Mumbai: Last 10 Days, Monthly and Yearly",
  description: "Mumbai gold price history: daily 24K, 22K and 18K rates for the last 10 days, monthly highs and lows for 2026, and yearly gold prices in India since 1964.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/price-history",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/price-history",
      "x-default": "https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/price-history",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Gold Price History in Mumbai | Indiabulls Securities",
    description: "Mumbai gold price history: daily 24K, 22K and 18K rates for the last 10 days, monthly highs and lows for 2026, and yearly gold prices in India since 1964.",
    url: "https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/price-history",
  },
  twitter: {
    card: "summary",
    title: "Gold Price History in Mumbai | Indiabulls Securities",
    description: "Mumbai gold price history: daily 24K, 22K and 18K rates for the last 10 days, monthly highs and lows for 2026, and yearly gold prices in India since 1964.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\",\n   \"identifier\": {\n    \"@type\": \"PropertyValue\",\n    \"propertyID\": \"SEBI registration (stock broker)\",\n    \"value\": \"INZ000036136\"\n   }\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/price-history#page\",\n   \"url\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/price-history\",\n   \"name\": \"Gold Price History in Mumbai: Last 10 Days, Monthly and Yearly\",\n   \"description\": \"Mumbai gold price history: daily 24K, 22K and 18K rates for the last 10 days, monthly highs and lows for 2026, and yearly gold prices in India since 1964.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-16T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/price-history#crumbs\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/price-history#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Markets\",\n     \"item\": \"https://www.indiabullssecurities.com/markets\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Gold Rates\",\n     \"item\": \"https://www.indiabullssecurities.com/gold-rates\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 4,\n     \"name\": \"Gold Rate in Maharashtra\",\n     \"item\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-maharashtra\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 5,\n     \"name\": \"Gold Rate Today in Mumbai\",\n     \"item\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 6,\n     \"name\": \"Price History\",\n     \"item\": \"https://www.indiabullssecurities.com/gold-rates/gold-rate-today-in-mumbai/price-history\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"Dataset\",\n   \"name\": \"Daily gold rate in Mumbai (24K, 22K and 18K)\",\n   \"description\": \"Gold rate per gram in Mumbai for 24K, 22K and 18K gold, with the change from the previous day, daily rates for the last 10 days, monthly figures for 2026 and yearly rates since 1964, as the IBJA and MCX spot benchmark before GST and making charges.\",\n   \"temporalCoverage\": \"2018/2026-12-16\",\n   \"spatialCoverage\": {\n    \"@type\": \"Place\",\n    \"name\": \"Mumbai, Maharashtra, India\"\n   },\n   \"dateModified\": \"2026-12-16\",\n   \"creator\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"inLanguage\": \"en-IN\"\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Does the gold rate in Mumbai change every day?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. Bullion follows the international gold price and the dollar-rupee rate through the day, and the IBJA benchmark that Mumbai jewellers go by is published twice a day, a morning and an evening rate. This page shows one dated rate (16 Dec 2026); your jeweller's rate at the time you buy is the one that applies.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is the gold price decided in Mumbai?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The benchmark is set from the international gold price, the dollar-rupee rate and import duty, and published by the India Bullion and Jewellers Association (IBJA), whose market is Mumbai's Zaveri Bazar. Jewellers and dealers add their own margin on top.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What was the gold rate in Mumbai 10 days ago?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"On 07 Dec 2026, 24K gold was ₹13,086 per gram (₹1,30,860 per 10 grams). Today it is ₹12,775 per gram, a change of −2.38% over the period.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What was the highest gold rate in Mumbai in the last 10 days?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"24K gold touched ₹1,31,180 per 10 grams on 10 Dec 2026. The lowest in the same period is today's ₹1,27,750.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much has the gold rate fallen in the last 3 months?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"24K gold was ₹15,120 per gram on 16 September and is ₹12,775 today, a change of −15.51%. The monthly table on this page shows each month's first and last day, high and low.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What factors affect the gold price in Mumbai?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Six things move it: the international gold price in dollars, the dollar-rupee rate, import duty and GST, buying by central banks and Gold ETFs, interest rates and inflation, and festival and wedding demand. The first two move it every day; the others shift it over weeks and months.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Price History</span>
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
                    Gold Price History
                    {' '}
                    <span>in Mumbai</span>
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
              <a href="/gold-rates/gold-rate-today-in-mumbai/price-history" aria-current="page">Price history</a>
              <a href="/gold-rates/gold-rate-today-in-mumbai/calculator">Calculator</a>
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
                    Price history
                    <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
                  </button>
                  <div className="ds-secbar-menu" id="secmenu" role="menu" hidden>
                    <a role="menuitem" href="/gold-rates/gold-rate-today-in-mumbai">Overview</a>
                    <a role="menuitem" href="/gold-rates/gold-rate-today-in-mumbai/price-history" aria-current="page">Price history</a>
                    <a role="menuitem" href="/gold-rates/gold-rate-today-in-mumbai/calculator">Calculator</a>
                    <a role="menuitem" href="/gold-rates/gold-rate-today-in-mumbai/invest-in-gold">Invest in gold</a>
                    <a role="menuitem" href="/gold-rates/gold-rate-today-in-mumbai/buying-guide">Buying guide</a>
                  </div>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#history-10d">10 days</a>
                  <a href="#history-monthly">Monthly</a>
                  <a href="#history-yearly">Since 1964</a>
                  <a href="#why-rates-change">Why it changes</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="history-10d">
              <h2>Gold Rate in Mumbai for the Last 10 Days</h2>
              <dl className="ds-stats ds-stats--tiles ds-stats--phone-3 ds-stats--web-3">
                <div className="ds-stat">
                  <dt>10-day high</dt>
                  <dd>
                    ₹1,31,180
                    <small>24K · 10 Dec</small>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>10-day low</dt>
                  <dd>
                    ₹1,27,750
                    <small>24K · 16 Dec</small>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>Change</dt>
                  <dd>
                    <span className="ds-change ds-change--plain ds-change--down">−2.38%</span>
                    <small>since 07 Dec</small>
                  </dd>
                </div>
              </dl>
              <div className="ds-chips" role="group" aria-label="Show rates" data-ds-chipfilter="#ten-day">
                <button type="button" aria-pressed="true" data-value="g10">Per 10 grams</button>
                <button type="button" aria-pressed="false" data-value="g1">Per gram</button>
              </div>
              <div id="ten-day">
                <div className="ds-card ds-card--flush">
                  <div className="ds-table ds-table--compact ds-table--even" role="region" aria-label="Gold rate in Mumbai, last 10 days" tabIndex={0}>
                    <table>
                      <caption className="ds-sr-only">Gold rate in Mumbai, last 10 days</caption>
                      <thead>
                        <tr>
                          <th scope="col">Date</th>
                          <th scope="col">24K gold</th>
                          <th scope="col">22K gold</th>
                          <th scope="col">18K gold</th>
                          <th scope="col" className="ds-web-only">24K change</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr data-filter="g10">
                          <th scope="row">
                            16 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹1,27,750</td>
                          <td>₹1,17,100</td>
                          <td>₹95,810</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--down">−0.13%</span>
                          </td>
                        </tr>
                        <tr data-filter="g10">
                          <th scope="row">
                            15 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹1,27,910</td>
                          <td>₹1,17,250</td>
                          <td>₹95,930</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--down">−0.43%</span>
                          </td>
                        </tr>
                        <tr data-filter="g10">
                          <th scope="row">
                            14 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹1,28,460</td>
                          <td>₹1,17,760</td>
                          <td>₹96,350</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--down">−0.71%</span>
                          </td>
                        </tr>
                        <tr data-filter="g10">
                          <th scope="row">
                            13 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹1,29,380</td>
                          <td>₹1,18,600</td>
                          <td>₹97,040</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--flat">0.00%</span>
                          </td>
                        </tr>
                        <tr data-filter="g10">
                          <th scope="row">
                            12 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹1,29,380</td>
                          <td>₹1,18,600</td>
                          <td>₹97,040</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--up">+0.68%</span>
                          </td>
                        </tr>
                        <tr data-filter="g10">
                          <th scope="row">
                            11 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹1,28,510</td>
                          <td>₹1,17,800</td>
                          <td>₹96,380</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--down">−2.04%</span>
                          </td>
                        </tr>
                        <tr data-filter="g10">
                          <th scope="row">
                            10 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹1,31,180</td>
                          <td>₹1,20,250</td>
                          <td>₹98,390</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--up">+0.12%</span>
                          </td>
                        </tr>
                        <tr data-filter="g10">
                          <th scope="row">
                            09 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹1,31,020</td>
                          <td>₹1,20,100</td>
                          <td>₹98,270</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--flat">0.00%</span>
                          </td>
                        </tr>
                        <tr data-filter="g10">
                          <th scope="row">
                            08 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹1,31,020</td>
                          <td>₹1,20,100</td>
                          <td>₹98,270</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--up">+0.12%</span>
                          </td>
                        </tr>
                        <tr data-filter="g10">
                          <th scope="row">
                            07 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹1,30,860</td>
                          <td>₹1,19,960</td>
                          <td>₹98,150</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--down">−0.86%</span>
                          </td>
                        </tr>
                        <tr data-filter="g1" hidden>
                          <th scope="row">
                            16 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹12,775</td>
                          <td>₹11,710</td>
                          <td>₹9,581</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--down">−0.13%</span>
                          </td>
                        </tr>
                        <tr data-filter="g1" hidden>
                          <th scope="row">
                            15 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹12,791</td>
                          <td>₹11,725</td>
                          <td>₹9,593</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--down">−0.43%</span>
                          </td>
                        </tr>
                        <tr data-filter="g1" hidden>
                          <th scope="row">
                            14 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹12,846</td>
                          <td>₹11,776</td>
                          <td>₹9,635</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--down">−0.71%</span>
                          </td>
                        </tr>
                        <tr data-filter="g1" hidden>
                          <th scope="row">
                            13 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹12,938</td>
                          <td>₹11,860</td>
                          <td>₹9,704</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--flat">0.00%</span>
                          </td>
                        </tr>
                        <tr data-filter="g1" hidden>
                          <th scope="row">
                            12 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹12,938</td>
                          <td>₹11,860</td>
                          <td>₹9,704</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--up">+0.68%</span>
                          </td>
                        </tr>
                        <tr data-filter="g1" hidden>
                          <th scope="row">
                            11 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹12,851</td>
                          <td>₹11,780</td>
                          <td>₹9,638</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--down">−2.04%</span>
                          </td>
                        </tr>
                        <tr data-filter="g1" hidden>
                          <th scope="row">
                            10 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹13,118</td>
                          <td>₹12,025</td>
                          <td>₹9,839</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--up">+0.12%</span>
                          </td>
                        </tr>
                        <tr data-filter="g1" hidden>
                          <th scope="row">
                            09 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹13,102</td>
                          <td>₹12,010</td>
                          <td>₹9,827</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--flat">0.00%</span>
                          </td>
                        </tr>
                        <tr data-filter="g1" hidden>
                          <th scope="row">
                            08 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹13,102</td>
                          <td>₹12,010</td>
                          <td>₹9,827</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--up">+0.12%</span>
                          </td>
                        </tr>
                        <tr data-filter="g1" hidden>
                          <th scope="row">
                            07 Dec
                            <span className="ds-web-only">
                              {' '}
                              2026
                            </span>
                          </th>
                          <td>₹13,086</td>
                          <td>₹11,996</td>
                          <td>₹9,815</td>
                          <td className="ds-web-only">
                            <span className="ds-change ds-change--plain ds-change--down">−0.86%</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>
            <section className="ds-section" id="history-monthly">
              <h2>Monthly Gold Price Movements in Mumbai, 2026</h2>
              <p className="ds-prose ds-prose--full">
                Open a month for the first and last day, the highest and the lowest rate, and the change. Rates are per gram.
              </p>
              <div>
                <details className="ds-accordion" name="months" open>
                  <summary>
                    <span>
                      December 2026 (to 16 Dec)
                      {' '}
                      <span className="ds-change ds-change--plain ds-change--up">+1.39%</span>
                    </span>
                  </summary>
                  <div className="ds-accordion-body">
                    <div className="ds-card ds-card--flush">
                      <div className="ds-table ds-table--compact ds-table--even" role="region" aria-label="Gold rate in Mumbai, December 2026 (to 16 Dec), per gram" tabIndex={0}>
                        <table>
                          <caption className="ds-sr-only">Gold rate in Mumbai, December 2026 (to 16 Dec), per gram</caption>
                          <thead>
                            <tr>
                              <th scope="col">Per gram</th>
                              <th scope="col">24K</th>
                              <th scope="col">22K</th>
                              <th scope="col">18K</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <th scope="row">First day</th>
                              <td>₹12,600</td>
                              <td>₹11,550</td>
                              <td>₹9,450</td>
                            </tr>
                            <tr>
                              <th scope="row">Last day</th>
                              <td>₹12,775</td>
                              <td>₹11,710</td>
                              <td>₹9,581</td>
                            </tr>
                            <tr>
                              <th scope="row">Highest</th>
                              <td>₹13,200</td>
                              <td>₹12,100</td>
                              <td>₹9,900</td>
                            </tr>
                            <tr>
                              <th scope="row">Lowest</th>
                              <td>₹12,600</td>
                              <td>₹11,550</td>
                              <td>₹9,450</td>
                            </tr>
                            <tr>
                              <th scope="row">Change</th>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--up">+1.39%</span>
                              </td>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--up">+1.39%</span>
                              </td>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--up">+1.39%</span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </details>
                <details className="ds-accordion" name="months">
                  <summary>
                    <span>
                      November 2026
                      {' '}
                      <span className="ds-change ds-change--plain ds-change--down">−8.53%</span>
                    </span>
                  </summary>
                  <div className="ds-accordion-body">
                    <div className="ds-card ds-card--flush">
                      <div className="ds-table ds-table--compact ds-table--even" role="region" aria-label="Gold rate in Mumbai, November 2026, per gram" tabIndex={0}>
                        <table>
                          <caption className="ds-sr-only">Gold rate in Mumbai, November 2026, per gram</caption>
                          <thead>
                            <tr>
                              <th scope="col">Per gram</th>
                              <th scope="col">24K</th>
                              <th scope="col">22K</th>
                              <th scope="col">18K</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <th scope="row">First day</th>
                              <td>₹13,888</td>
                              <td>₹12,731</td>
                              <td>₹10,416</td>
                            </tr>
                            <tr>
                              <th scope="row">Last day</th>
                              <td>₹12,704</td>
                              <td>₹11,645</td>
                              <td>₹9,528</td>
                            </tr>
                            <tr>
                              <th scope="row">Highest</th>
                              <td>₹14,602</td>
                              <td>₹13,385</td>
                              <td>₹10,952</td>
                            </tr>
                            <tr>
                              <th scope="row">Lowest</th>
                              <td>₹12,328</td>
                              <td>₹11,301</td>
                              <td>₹9,246</td>
                            </tr>
                            <tr>
                              <th scope="row">Change</th>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--down">−8.53%</span>
                              </td>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--down">−8.53%</span>
                              </td>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--down">−8.53%</span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </details>
                <details className="ds-accordion" name="months">
                  <summary>
                    <span>
                      October 2026
                      {' '}
                      <span className="ds-change ds-change--plain ds-change--down">−6.94%</span>
                    </span>
                  </summary>
                  <div className="ds-accordion-body">
                    <div className="ds-card ds-card--flush">
                      <div className="ds-table ds-table--compact ds-table--even" role="region" aria-label="Gold rate in Mumbai, October 2026, per gram" tabIndex={0}>
                        <table>
                          <caption className="ds-sr-only">Gold rate in Mumbai, October 2026, per gram</caption>
                          <thead>
                            <tr>
                              <th scope="col">Per gram</th>
                              <th scope="col">24K</th>
                              <th scope="col">22K</th>
                              <th scope="col">18K</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <th scope="row">First day</th>
                              <td>₹14,924</td>
                              <td>₹13,680</td>
                              <td>₹11,193</td>
                            </tr>
                            <tr>
                              <th scope="row">Last day</th>
                              <td>₹13,888</td>
                              <td>₹12,731</td>
                              <td>₹10,416</td>
                            </tr>
                            <tr>
                              <th scope="row">Highest</th>
                              <td>₹15,142</td>
                              <td>₹13,880</td>
                              <td>₹11,356</td>
                            </tr>
                            <tr>
                              <th scope="row">Lowest</th>
                              <td>₹13,888</td>
                              <td>₹12,731</td>
                              <td>₹10,416</td>
                            </tr>
                            <tr>
                              <th scope="row">Change</th>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--down">−6.94%</span>
                              </td>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--down">−6.94%</span>
                              </td>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--down">−6.94%</span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </details>
                <details className="ds-accordion" name="months">
                  <summary>
                    <span>
                      September 2026
                      {' '}
                      <span className="ds-change ds-change--plain ds-change--down">−2.93%</span>
                    </span>
                  </summary>
                  <div className="ds-accordion-body">
                    <div className="ds-card ds-card--flush">
                      <div className="ds-table ds-table--compact ds-table--even" role="region" aria-label="Gold rate in Mumbai, September 2026, per gram" tabIndex={0}>
                        <table>
                          <caption className="ds-sr-only">Gold rate in Mumbai, September 2026, per gram</caption>
                          <thead>
                            <tr>
                              <th scope="col">Per gram</th>
                              <th scope="col">24K</th>
                              <th scope="col">22K</th>
                              <th scope="col">18K</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <th scope="row">Last day</th>
                              <td>₹14,957</td>
                              <td>₹13,711</td>
                              <td>₹11,218</td>
                            </tr>
                            <tr>
                              <th scope="row">Lowest</th>
                              <td>₹14,880</td>
                              <td>₹13,640</td>
                              <td>₹11,160</td>
                            </tr>
                            <tr>
                              <th scope="row">Change</th>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--down">−2.93%</span>
                              </td>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--down">−2.93%</span>
                              </td>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--down">−2.93%</span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <p className="ds-asof">Only the figures available for September are shown.</p>
                  </div>
                </details>
                <details className="ds-accordion" name="months">
                  <summary>
                    <span>
                      August 2026
                      {' '}
                      <span className="ds-change ds-change--plain ds-change--up">+8.70%</span>
                    </span>
                  </summary>
                  <div className="ds-accordion-body">
                    <div className="ds-card ds-card--flush">
                      <div className="ds-table ds-table--compact ds-table--even" role="region" aria-label="Gold rate in Mumbai, August 2026, per gram" tabIndex={0}>
                        <table>
                          <caption className="ds-sr-only">Gold rate in Mumbai, August 2026, per gram</caption>
                          <thead>
                            <tr>
                              <th scope="col">Per gram</th>
                              <th scope="col">24K</th>
                              <th scope="col">22K</th>
                              <th scope="col">18K</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr>
                              <th scope="row">Change</th>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--up">+8.70%</span>
                              </td>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--up">+8.70%</span>
                              </td>
                              <td>
                                <span className="ds-change ds-change--plain ds-change--up">+8.70%</span>
                              </td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>
                    <p className="ds-asof">Only the figures available for August are shown.</p>
                  </div>
                </details>
              </div>
            </section>
            <section className="ds-section" id="history-yearly">
              <h2>Gold Price History in India, Year by Year Since 1964</h2>
              <p className="ds-prose ds-prose--full">
                10 grams of gold cost about ₹63 in 1964. Today it is ₹1,27,750, an average rise of about 13% a year in rupees, with falls along the way, such as 1997 to 1998, 2013 to 2015 and 2022. From 2018 each year shows what moved it.
              </p>
              <dl className="ds-stats ds-stats--tiles ds-stats--phone-3 ds-stats--web-3">
                <div className="ds-stat">
                  <dt>In 1964</dt>
                  <dd>
                    ₹63.25
                    <small>24K, 10 g</small>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>Today</dt>
                  <dd>
                    ₹1,27,750
                    <small>24K, 10 g</small>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>Yearly rise</dt>
                  <dd>
                    ~13%
                    <small>over 62 years</small>
                  </dd>
                </div>
              </dl>
              <div className="ds-card ds-card--flush" data-ds-more="10">
                <div className="ds-table ds-table--compact ds-table--even" role="region" aria-label="Gold price in India by year since 1964, 24K per 10 grams" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Gold price in India by year since 1964, 24K per 10 grams</caption>
                    <thead>
                      <tr>
                        <th scope="col">Year</th>
                        <th scope="col">24K, 10 g</th>
                        <th scope="col">Change</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          Today
                          <small>16 Dec 2026 · Central bank reserves, rate policy and the rupee</small>
                        </th>
                        <td>₹1,27,750</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+61.30%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          2025
                          <small>Safe-haven demand and sovereign reserve buying</small>
                        </th>
                        <td>₹79,200</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+24.10%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          2024
                          <small>A cut in customs duty and a global easing cycle</small>
                        </th>
                        <td>₹63,820</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+19.80%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          2023
                          <small>Global rate volatility and festive demand</small>
                        </th>
                        <td>₹53,270</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+14.91%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          2022
                          <small>A stronger dollar and rising interest rates</small>
                        </th>
                        <td>₹46,360</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--down">−4.84%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          2021
                          <small>Steady after the 2020 high</small>
                        </th>
                        <td>₹48,720</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+0.14%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          2020
                          <small>Global liquidity and low sovereign yields</small>
                        </th>
                        <td>₹48,651</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+38.13%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          2019
                          <small>Rate cuts and trade tensions</small>
                        </th>
                        <td>₹35,220</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+12.03%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          2018
                          <small>Currency swings and shifts in global trade</small>
                        </th>
                        <td>₹31,438</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+5.97%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2017</th>
                        <td>₹29,668</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+3.65%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2016</th>
                        <td>₹28,624</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+8.65%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2015</th>
                        <td>₹26,344</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--down">−5.94%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2014</th>
                        <td>₹28,006</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--down">−5.38%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2013</th>
                        <td>₹29,600</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--down">−4.67%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2012</th>
                        <td>₹31,050</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+17.61%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2011</th>
                        <td>₹26,400</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+42.70%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2010</th>
                        <td>₹18,500</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+27.59%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2009</th>
                        <td>₹14,500</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+16.00%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2008</th>
                        <td>₹12,500</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+15.74%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2007</th>
                        <td>₹10,800</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+28.57%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2006</th>
                        <td>₹8,400</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+20.00%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2005</th>
                        <td>₹7,000</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+19.66%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2004</th>
                        <td>₹5,850</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+4.46%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2003</th>
                        <td>₹5,600</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+12.22%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2002</th>
                        <td>₹4,990</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+16.05%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2001</th>
                        <td>₹4,300</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--down">−2.27%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">2000</th>
                        <td>₹4,400</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+3.92%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1999</th>
                        <td>₹4,234</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+4.67%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1998</th>
                        <td>₹4,045</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--down">−14.39%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1997</th>
                        <td>₹4,725</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--down">−8.43%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1996</th>
                        <td>₹5,160</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+10.26%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1995</th>
                        <td>₹4,680</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+1.78%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1994</th>
                        <td>₹4,598</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+11.06%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1993</th>
                        <td>₹4,140</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--down">−4.48%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1992</th>
                        <td>₹4,334</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+25.04%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1991</th>
                        <td>₹3,466</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+8.31%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1990</th>
                        <td>₹3,200</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+1.91%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1989</th>
                        <td>₹3,140</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+0.32%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1988</th>
                        <td>₹3,130</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+21.79%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1987</th>
                        <td>₹2,570</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+20.09%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1986</th>
                        <td>₹2,140</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+0.47%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1985</th>
                        <td>₹2,130</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+8.12%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1984</th>
                        <td>₹1,970</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+9.44%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1983</th>
                        <td>₹1,800</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+9.42%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1982</th>
                        <td>₹1,645</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--down">−1.50%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1981</th>
                        <td>₹1,670</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+25.56%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1980</th>
                        <td>₹1,330</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+41.94%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1979</th>
                        <td>₹937</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+36.79%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1978</th>
                        <td>₹685</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+40.95%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1977</th>
                        <td>₹486</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+12.50%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1976</th>
                        <td>₹432</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--down">−20.00%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1975</th>
                        <td>₹540</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+6.72%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1974</th>
                        <td>₹506</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+81.69%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1973</th>
                        <td>₹278</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+37.87%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1972</th>
                        <td>₹202</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+4.66%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1971</th>
                        <td>₹193</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+4.89%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1970</th>
                        <td>₹184</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+4.55%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1969</th>
                        <td>₹176</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+8.64%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1968</th>
                        <td>₹162</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+58.05%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1967</th>
                        <td>₹102</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+22.39%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1966</th>
                        <td>₹83.75</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+16.72%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1965</th>
                        <td>₹71.75</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+13.44%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1964</th>
                        <td>₹63.25</td>
                        <td>Start</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <button className="ds-card-foot" type="button" data-ds-more-btn="">See all years</button>
              </div>
              <p className="ds-asof">
                Yearly averages, 24K per 10 grams; today is the latest rate. Past prices do not predict future prices.
              </p>
            </section>
            <section className="ds-section" id="why-rates-change">
              <h2>What Moves the Gold Rate in Mumbai?</h2>
              <p className="ds-prose ds-prose--full">
                Mumbai's Zaveri Bazar is where India's benchmark gold rate is set. The IBJA publishes it twice a day, and jewellers across the city follow it. It moves with six things.
              </p>
              <ul className="ds-features ds-features--web-2">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--monitoring"></i>
                  </span>
                  <div>
                    <h3>The international gold price</h3>
                    <p>
                      Gold is priced in dollars worldwide, so a move in London or New York reaches Mumbai the same day.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--tune"></i>
                  </span>
                  <div>
                    <h3>The dollar-rupee rate</h3>
                    <p>
                      A weaker rupee makes imported gold dearer in rupees even when the dollar price has not moved.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--shield"></i>
                  </span>
                  <div>
                    <h3>Import duty and GST</h3>
                    <p>
                      Customs duty on imported gold and 3% GST on the sale are part of what you pay, so a change in either shows up in the rate or the bill.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--apartment"></i>
                  </span>
                  <div>
                    <h3>Central bank and ETF demand</h3>
                    <p>
                      Large purchases by central banks and money flowing into Gold ETFs lift the price; selling lowers it.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--bar-chart"></i>
                  </span>
                  <div>
                    <h3>Interest rates and inflation</h3>
                    <p>
                      Gold pays no interest. When interest rates fall or prices rise faster, holding gold looks more attractive.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--event"></i>
                  </span>
                  <div>
                    <h3>Festival and wedding demand</h3>
                    <p>
                      Demand rises around Dhanteras, Akshaya Tritiya and the wedding season, which can widen the local premium.
                    </p>
                  </div>
                </li>
              </ul>
              <h3>Why gold rates differ from city to city</h3>
              <ul className="ds-features ds-features--web-2 ds-features--plain">
                <li>
                  <div>
                    <h3>Local taxes and levies</h3>
                    <p>
                      States and cities can add their own charges, so the same gold can cost a little more in one city than another.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Transport and insurance</h3>
                    <p>
                      Moving gold from the refiner to the city has a cost that is built into the dealer rate.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Local demand</h3>
                    <p>
                      A city with heavy festival or wedding buying can carry a higher premium than one with quiet demand.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <h3>Dealer and jeweller margins</h3>
                    <p>
                      The benchmark is the same, but each dealer adds a margin, so two jewellers in one street can quote different rates.
                    </p>
                  </div>
                </li>
              </ul>
              <p className="ds-link-list">
                <span>Learn more:</span>
                <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai#city-directory">Gold rate in other cities</a>
                <a className="ds-link" href="#history-yearly">Gold price history</a>
              </p>
            </section>
            <section className="ds-section" id="faq">
              <h2>Gold Price History: Frequently Asked Questions</h2>
              <p className="ds-prose ds-prose--full">What people ask about how the Mumbai gold rate has moved.</p>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>Does the gold rate in Mumbai change every day?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. Bullion follows the international gold price and the dollar-rupee rate through the day, and the IBJA benchmark that Mumbai jewellers go by is published twice a day, a morning and an evening rate. This page shows one dated rate (16 Dec 2026); your jeweller's rate at the time you buy is the one that applies.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is the gold price decided in Mumbai?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The benchmark is set from the international gold price, the dollar-rupee rate and import duty, and published by the India Bullion and Jewellers Association (IBJA), whose market is Mumbai's Zaveri Bazar. Jewellers and dealers add their own margin on top.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What was the gold rate in Mumbai 10 days ago?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      On 07 Dec 2026, 24K gold was ₹13,086 per gram (₹1,30,860 per 10 grams). Today it is ₹12,775 per gram, a change of −2.38% over the period.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What was the highest gold rate in Mumbai in the last 10 days?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      24K gold touched ₹1,31,180 per 10 grams on 10 Dec 2026. The lowest in the same period is today's ₹1,27,750.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much has the gold rate fallen in the last 3 months?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      24K gold was ₹15,120 per gram on 16 September and is ₹12,775 today, a change of −15.51%. The monthly table on this page shows each month's first and last day, high and low.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What factors affect the gold price in Mumbai?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Six things move it: the international gold price in dollars, the dollar-rupee rate, import duty and GST, buying by central banks and Gold ETFs, interest rates and inflation, and festival and wedding demand. The first two move it every day; the others shift it over weeks and months.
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
              <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai/calculator">Calculator</a>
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
              <a href="/gold-rates/gold-rate-today-in-mumbai/calculator#cost-calculator">Compare physical gold and ETF cost</a>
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
