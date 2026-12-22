import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: silver-rates/silver-rate-today-in-mumbai/index.html  (preview address /silver-rates/silver-rate-today-in-mumbai/)
export const metadata: Metadata = {
  title: "Silver Rate Today in Mumbai: 999 & 925 Price per Gram, kg | Indiabulls",
  description: "Silver rate in Mumbai today (16 Dec 2026): 999 ₹165.00 per gram (₹1,65,000 per kg), 925 ₹152.62 and 800 ₹132.00. Change from yesterday, 10-day history and calculator.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai",
      "x-default": "https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Silver Rate Today in Mumbai: 999, 925 and 800 | Indiabulls Securities",
    description: "Silver rate in Mumbai today (16 Dec 2026): 999 ₹165.00 per gram (₹1,65,000 per kg), 925 ₹152.62 and 800 ₹132.00. Change from yesterday, 10-day history and calculator.",
    url: "https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai",
  },
  twitter: {
    card: "summary",
    title: "Silver Rate Today in Mumbai: 999, 925 and 800 | Indiabulls Securities",
    description: "Silver rate in Mumbai today (16 Dec 2026): 999 ₹165.00 per gram (₹1,65,000 per kg), 925 ₹152.62 and 800 ₹132.00. Change from yesterday, 10-day history and calculator.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\",\n   \"identifier\": {\n    \"@type\": \"PropertyValue\",\n    \"propertyID\": \"SEBI registration (stock broker)\",\n    \"value\": \"INZ000036136\"\n   }\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai#page\",\n   \"url\": \"https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai\",\n   \"name\": \"Silver Rate Today in Mumbai: 999 & 925 Price per Gram, kg | Indiabulls\",\n   \"description\": \"Silver rate in Mumbai today (16 Dec 2026): 999 ₹165.00 per gram (₹1,65,000 per kg), 925 ₹152.62 and 800 ₹132.00. Change from yesterday, 10-day history and calculator.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-16T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai#crumbs\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Markets\",\n     \"item\": \"https://www.indiabullssecurities.com/markets\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Silver Rates\",\n     \"item\": \"https://www.indiabullssecurities.com/silver-rates\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 4,\n     \"name\": \"Silver Rate in Maharashtra\",\n     \"item\": \"https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-maharashtra\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 5,\n     \"name\": \"Silver Rate Today in Mumbai\",\n     \"item\": \"https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"Dataset\",\n   \"name\": \"Daily silver rate in Mumbai (999, 925 and 800)\",\n   \"description\": \"Silver rate per gram in Mumbai for 999, 925 and 800 silver, with the change from the previous day, daily rates for the last 10 days and month-end rates for 2026, before GST and making charges.\",\n   \"temporalCoverage\": \"2026-01/2026-12-16\",\n   \"spatialCoverage\": {\n    \"@type\": \"Place\",\n    \"name\": \"Mumbai, Maharashtra, India\"\n   },\n   \"dateModified\": \"2026-12-16\",\n   \"creator\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"inLanguage\": \"en-IN\"\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is today's silver rate in Mumbai?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"On 16 Dec 2026, 999 silver is ₹165.00 per gram (₹1,65,000 per kg), 925 sterling silver is ₹152.62 per gram and 800 silver is ₹132.00 per gram. These rates are before 3% GST and making charges.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How much did the silver rate change today compared with yesterday?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"999 silver rose ₹0.61 per gram (₹610 per kg, 0.37%) from yesterday's ₹164.39, to ₹165.00. 925 sterling rose ₹0.56 per gram, to ₹152.62.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the silver rate in Mumbai per kg?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"1 kg of 999 silver is ₹1,65,000 in Mumbai today, 1 kg of 925 sterling is ₹1,52,620 and 1 kg of 800 silver is ₹1,32,000. Per 10 grams, 999 silver is ₹1,650.00.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Why is the silver rate different in different cities?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Local taxes and levies, transport, local demand and dealers' margins differ a little from city to city. Silver rates stay close: across the 15 cities on this page the gap between the cheapest and the dearest is ₹0.45 per gram for 999 silver.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the difference between 999, 925 and 800 silver?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"999 is fine silver, 99.9% pure, soft and sold as coins and bars. 925 is sterling silver, 92.5% silver mixed with other metals so jewellery and silverware hold their shape. 800 is 80% silver. The rate falls with purity.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is silver cheaper in Navi Mumbai than in Mumbai today?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"On 16 Dec 2026, 999 silver is ₹165.00 per gram in Mumbai and ₹165.00 in Navi Mumbai, so the two cities have the same rate. Making charges and the 3% GST decide the final bill more than a gap of a few paise on the rate.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What will the silver rate be tomorrow in Mumbai?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No one can say for certain. Tomorrow's rate is set by the international silver price, the dollar-rupee rate and local demand overnight. This page shows each day's rate, with the last 10 days and the monthly trend.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <a href="/silver-rates">Silver Rates</a>
                </li>
                <li>
                  <a href="/silver-rates/silver-rate-today-in-maharashtra">Silver Rate in Maharashtra</a>
                </li>
                <li>
                  <span aria-current="page">Silver Rate Today in Mumbai</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Silver rate in Mumbai" data-ds-quote="">
              <script type="application/json" data-ds-rates="" dangerouslySetInnerHTML={{ __html: "{\"rates\":{\"999\":165.0,\"925\":152.62,\"800\":132.0},\"prev\":{\"999\":164.39,\"925\":152.06,\"800\":131.51},\"per\":{\"1\":\"per gram\",\"10\":\"per 10 grams\",\"100\":\"per 100 grams\",\"500\":\"per 500 grams\",\"1000\":\"per kg\"},\"names\":{\"999\":\"999 · fine silver\",\"925\":\"925 · sterling silver\",\"800\":\"800 · 80% silver\"},\"gst\":0.03,\"hallmark\":0,\"etf_fee\":0.001,\"unit\":\"\",\"ref\":\"999\"}" }} />
              <div className="ds-calc">
                <div className="ds-price-block">
                  <div className="ds-price-block-top">
                    <span className="ds-avatar ds-avatar--lg ds-avatar--logo">
                      <img src="/dist/images/silver.png" alt="Silver" width="44" height="44" fetchPriority="high" />
                    </span>
                    <div className="ds-price-block-actions">
                      <label className="ds-sr-only" htmlFor="city">City</label>
                      <div className="ds-field-control ds-field-control--select">
                        <select id="city" data-ds-go="" defaultValue="/silver-rates/silver-rate-today-in-mumbai">
                          <option value="/silver-rates/silver-rate-today-in-mumbai">Mumbai</option>
                          <option value="/silver-rates/silver-rate-today-in-navi-mumbai">Navi Mumbai</option>
                          <option value="/silver-rates/silver-rate-today-in-thane">Thane</option>
                          <option value="/silver-rates/silver-rate-today-in-pune">Pune</option>
                          <option value="/silver-rates/silver-rate-today-in-nashik">Nashik</option>
                          <option value="/silver-rates/silver-rate-today-in-nagpur">Nagpur</option>
                          <option value="/silver-rates/silver-rate-today-in-ahmedabad">Ahmedabad</option>
                          <option value="/silver-rates/silver-rate-today-in-surat">Surat</option>
                          <option value="/silver-rates/silver-rate-today-in-new-delhi">New Delhi</option>
                          <option value="/silver-rates/silver-rate-today-in-jaipur">Jaipur</option>
                          <option value="/silver-rates/silver-rate-today-in-chennai">Chennai</option>
                          <option value="/silver-rates/silver-rate-today-in-bengaluru">Bengaluru</option>
                          <option value="/silver-rates/silver-rate-today-in-hyderabad">Hyderabad</option>
                          <option value="/silver-rates/silver-rate-today-in-kochi">Kochi</option>
                          <option value="/silver-rates/silver-rate-today-in-kolkata">Kolkata</option>
                        </select>
                      </div>
                    </div>
                  </div>
                  <h1 className="ds-price-block-title">
                    Silver Rate Today
                    {' '}
                    <span>in Mumbai (16 Dec 2026)</span>
                  </h1>
                  <div className="ds-price-block-price">
                    <b className="ds-price-block-ltp" id="price" data-q="price" data-ds-announce="Silver price">₹1,65,000.00</b>
                    {' '}
                    <span className="ds-change ds-change--up ds-change--plain" id="chg" data-q="change">+610.00 (0.37%)</span>
                  </div>
                  <div className="ds-price-block-meta">
                    <span className="ds-asof">Last updated: 16 Dec 2026</span>
                    <span className="ds-price-block-per" data-q="per">999 · per kg</span>
                  </div>
                  <p className="ds-price-block-lead">
                    Today's silver price in Mumbai is
                    {' '}
                    <b>₹165.00</b>
                    {' '}
                    per gram for 999 fine silver,
                    {' '}
                    <b>₹152.62</b>
                    {' '}
                    for 925 sterling and
                    {' '}
                    <b>₹132.00</b>
                    {' '}
                    for 800 silver. 1 kg of 999 silver costs
                    {' '}
                    <b>₹1,65,000</b>
                    .
                  </p>
                </div>
                <dl className="ds-stats ds-stats--tiles ds-stats--phone-3 ds-stats--web-3">
                  <div className="ds-stat">
                    <dt>999 per gram</dt>
                    <dd>
                      ₹165.00
                      <small>
                        <span className="ds-change ds-change--plain ds-change--up">+0.37%</span>
                        {' '}
                        · fine silver
                      </small>
                    </dd>
                  </div>
                  <div className="ds-stat">
                    <dt>925 per gram</dt>
                    <dd>
                      ₹152.62
                      <small>
                        <span className="ds-change ds-change--plain ds-change--up">+0.37%</span>
                        {' '}
                        · sterling
                      </small>
                    </dd>
                  </div>
                  <div className="ds-stat">
                    <dt>800 per gram</dt>
                    <dd>
                      ₹132.00
                      <small>
                        <span className="ds-change ds-change--plain ds-change--up">+0.37%</span>
                        {' '}
                        · 80% silver
                      </small>
                    </dd>
                  </div>
                </dl>
                <div className="ds-calc-in ds-calc-in--2">
                  <div className="ds-field">
                    <span className="ds-field-label" id="lbl-karat">Purity</span>
                    <div className="ds-chips ds-chips--fill" role="group" aria-labelledby="lbl-karat" data-ds-quote-pick="karat">
                      <button type="button" aria-pressed="true" data-value="999">999</button>
                      <button type="button" aria-pressed="false" data-value="925">925</button>
                      <button type="button" aria-pressed="false" data-value="800">800</button>
                    </div>
                  </div>
                  <div className="ds-field">
                    <span className="ds-field-label" id="lbl-grams">Weight</span>
                    <div className="ds-chips ds-web-only ds-chips--fill" role="group" aria-labelledby="lbl-grams" data-ds-quote-pick="grams">
                      <button type="button" aria-pressed="false" data-value="1">1 g</button>
                      <button type="button" aria-pressed="false" data-value="10">10 g</button>
                      <button type="button" aria-pressed="false" data-value="100">100 g</button>
                      <button type="button" aria-pressed="true" data-value="1000">1 kg</button>
                    </div>
                    <div className="ds-field-control ds-field-control--select ds-field-control--chip ds-phone-only">
                      <select aria-labelledby="lbl-grams" data-ds-quote-pick="grams" defaultValue="1000">
                        <option value="1">1 g</option>
                        <option value="10">10 g</option>
                        <option value="100">100 g</option>
                        <option value="1000">1 kg</option>
                      </select>
                    </div>
                  </div>
                </div>
                <figure className="ds-price-chart ds-price-chart--bare" data-ds-chart="" data-reveal="" data-range="10D" data-ds-price="#price" data-ds-change="#chg">
                  <div className="ds-price-chart-read">
                    <b data-r="price">₹1,65,000.00</b>
                    <span className="ds-change ds-change--up" data-r="change">+6,520.00 (+4.11%)</span>
                    <span data-r="time">10D</span>
                  </div>
                  <div className="ds-price-chart-plot" role="img" aria-label="Price, 10D, line: first 1,58,480.00, high 1,65,000.00, low 1,57,980.00, last 1,65,000.00" tabIndex={0}>
                    <div className="ds-price-chart-dots" style={{"--area": "polygon(0.00% 100%,0.00% 82.59%,11.11% 84.86%,22.22% 81.61%,33.33% 69.05%,44.44% 88.00%,55.56% 56.06%,66.67% 34.19%,77.78% 26.62%,88.89% 18.60%,100.00% 12.00%,100.00% 100%)"}}></div>
                    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <line className="ds-price-chart-grid" x1="0" x2="100" y1="66.13" y2="66.13" />
                      <polyline className="ds-price-chart-line" points="0.00,82.59 11.11,84.86 22.22,81.61 33.33,69.05 44.44,88.00 55.56,56.06 66.67,34.19 77.78,26.62 88.89,18.60 100.00,12.00" />
                    </svg>
                    <span className="ds-price-chart-tag ds-price-chart-tag--high" style={{"--x": "100.0%", "--y": "12.0%"}}>
                      High
                      {' '}
                      <b>₹1,65,000.00</b>
                    </span>
                    <span className="ds-price-chart-tag ds-price-chart-tag--low" style={{"--x": "44.4%", "--y": "88.0%"}}>
                      Low
                      {' '}
                      <b>₹1,57,980.00</b>
                    </span>
                    <span className="ds-price-chart-tick" style={{"--y": "66.1%"}}>1,60,000</span>
                    <span className="ds-price-chart-mark" style={{"--x": "100.00%", "--y": "12.00%"}}></span>
                    <span className="ds-price-chart-mark" style={{"--x": "44.44%", "--y": "88.00%"}}></span>
                    <span className="ds-price-chart-mark ds-price-chart-mark--end" style={{"--x": "100.00%", "--y": "12.00%"}}></span>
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
                  <script type="application/json" dangerouslySetInnerHTML={{ __html: "{\"prev\":null,\"ranges\":{\"10D\":[[\"2026-12-07\",158480.0,158480.0,158480.0,158480.0],[\"2026-12-08\",158270.0,158270.0,158270.0,158270.0],[\"2026-12-09\",158570.0,158570.0,158570.0,158570.0],[\"2026-12-10\",159730.0,159730.0,159730.0,159730.0],[\"2026-12-11\",157980.0,157980.0,157980.0,157980.0],[\"2026-12-12\",160930.0,160930.0,160930.0,160930.0],[\"2026-12-13\",162950.0,162950.0,162950.0,162950.0],[\"2026-12-14\",163650.0,163650.0,163650.0,163650.0],[\"2026-12-15\",164390.0,164390.0,164390.0,164390.0],[\"2026-12-16\",165000.0,165000.0,165000.0,165000.0]],\"1M\":[[\"2026-11-16\",165950.0,165950.0,165950.0,165950.0],[\"2026-11-25\",153310.0,153310.0,153310.0,153310.0],[\"2026-11-30\",164140.0,164140.0,164140.0,164140.0],[\"2026-12-06\",160930.0,160930.0,160930.0,160930.0],[\"2026-12-11\",157980.0,157980.0,157980.0,157980.0],[\"2026-12-16\",165000.0,165000.0,165000.0,165000.0]],\"3M\":[[\"2026-09-16\",183980.0,183980.0,183980.0,183980.0],[\"2026-10-11\",194870.0,194870.0,194870.0,194870.0],[\"2026-10-31\",173150.0,173150.0,173150.0,173150.0],[\"2026-11-25\",153310.0,153310.0,153310.0,153310.0],[\"2026-12-06\",160930.0,160930.0,160930.0,160930.0],[\"2026-12-16\",165000.0,165000.0,165000.0,165000.0]],\"6M\":[[\"2026-06-30\",181940.0,181940.0,181940.0,181940.0],[\"2026-07-31\",183930.0,183930.0,183930.0,183930.0],[\"2026-08-31\",192490.0,192490.0,192490.0,192490.0],[\"2026-09-30\",181200.0,181200.0,181200.0,181200.0],[\"2026-10-31\",173150.0,173150.0,173150.0,173150.0],[\"2026-11-30\",164140.0,164140.0,164140.0,164140.0],[\"2026-12-16\",165000.0,165000.0,165000.0,165000.0]],\"1Y\":[[\"2026-01-31\",150100.0,150100.0,150100.0,150100.0],[\"2026-02-28\",156340.0,156340.0,156340.0,156340.0],[\"2026-03-31\",153090.0,153090.0,153090.0,153090.0],[\"2026-04-30\",157150.0,157150.0,157150.0,157150.0],[\"2026-05-31\",170410.0,170410.0,170410.0,170410.0],[\"2026-06-30\",181940.0,181940.0,181940.0,181940.0],[\"2026-07-31\",183930.0,183930.0,183930.0,183930.0],[\"2026-08-31\",192490.0,192490.0,192490.0,192490.0],[\"2026-09-30\",181200.0,181200.0,181200.0,181200.0],[\"2026-10-31\",173150.0,173150.0,173150.0,173150.0],[\"2026-11-30\",164140.0,164140.0,164140.0,164140.0],[\"2026-12-16\",165000.0,165000.0,165000.0,165000.0]],\"3Y\":[[\"2023-12-31\",65710.0,65710.0,65710.0,65710.0],[\"2024-01-31\",68350.0,68350.0,68350.0,68350.0],[\"2024-02-29\",70140.0,70140.0,70140.0,70140.0],[\"2024-03-31\",69420.0,69420.0,69420.0,69420.0],[\"2024-04-30\",68190.0,68190.0,68190.0,68190.0],[\"2024-05-31\",71490.0,71490.0,71490.0,71490.0],[\"2024-06-30\",76530.0,76530.0,76530.0,76530.0],[\"2024-07-31\",75550.0,75550.0,75550.0,75550.0],[\"2024-08-31\",73440.0,73440.0,73440.0,73440.0],[\"2024-09-30\",74730.0,74730.0,74730.0,74730.0],[\"2024-10-31\",77510.0,77510.0,77510.0,77510.0],[\"2024-11-30\",80310.0,80310.0,80310.0,80310.0],[\"2024-12-31\",81490.0,81490.0,81490.0,81490.0],[\"2025-01-31\",81050.0,81050.0,81050.0,81050.0],[\"2025-02-28\",80680.0,80680.0,80680.0,80680.0],[\"2025-03-31\",85720.0,85720.0,85720.0,85720.0],[\"2025-04-30\",89890.0,89890.0,89890.0,89890.0],[\"2025-05-31\",87410.0,87410.0,87410.0,87410.0],[\"2025-06-30\",85610.0,85610.0,85610.0,85610.0],[\"2025-07-31\",90090.0,90090.0,90090.0,90090.0],[\"2025-08-31\",94250.0,94250.0,94250.0,94250.0],[\"2025-09-30\",96000.0,96000.0,96000.0,96000.0],[\"2025-10-31\",96490.0,96490.0,96490.0,96490.0],[\"2025-11-30\",94990.0,94990.0,94990.0,94990.0],[\"2025-12-31\",96880.0,96880.0,96880.0,96880.0],[\"2026-01-31\",150100.0,150100.0,150100.0,150100.0],[\"2026-02-28\",156340.0,156340.0,156340.0,156340.0],[\"2026-03-31\",153090.0,153090.0,153090.0,153090.0],[\"2026-04-30\",157150.0,157150.0,157150.0,157150.0],[\"2026-05-31\",170410.0,170410.0,170410.0,170410.0],[\"2026-06-30\",181940.0,181940.0,181940.0,181940.0],[\"2026-07-31\",183930.0,183930.0,183930.0,183930.0],[\"2026-08-31\",192490.0,192490.0,192490.0,192490.0],[\"2026-09-30\",181200.0,181200.0,181200.0,181200.0],[\"2026-10-31\",173150.0,173150.0,173150.0,173150.0],[\"2026-11-30\",164140.0,164140.0,164140.0,164140.0],[\"2026-12-16\",165000.0,165000.0,165000.0,165000.0]],\"5Y\":[[\"2021-12-31\",59960.0,59960.0,59960.0,59960.0],[\"2022-01-31\",62030.0,62030.0,62030.0,62030.0],[\"2022-02-28\",60210.0,60210.0,60210.0,60210.0],[\"2022-03-31\",58950.0,58950.0,58950.0,58950.0],[\"2022-04-30\",58860.0,58860.0,58860.0,58860.0],[\"2022-05-31\",59450.0,59450.0,59450.0,59450.0],[\"2022-06-30\",61320.0,61320.0,61320.0,61320.0],[\"2022-07-31\",60520.0,60520.0,60520.0,60520.0],[\"2022-08-31\",57230.0,57230.0,57230.0,57230.0],[\"2022-09-30\",56620.0,56620.0,56620.0,56620.0],[\"2022-10-31\",59350.0,59350.0,59350.0,59350.0],[\"2022-11-30\",60240.0,60240.0,60240.0,60240.0],[\"2022-12-31\",58690.0,58690.0,58690.0,58690.0],[\"2023-01-31\",57760.0,57760.0,57760.0,57760.0],[\"2023-02-28\",59280.0,59280.0,59280.0,59280.0],[\"2023-03-31\",60920.0,60920.0,60920.0,60920.0],[\"2023-04-30\",62310.0,62310.0,62310.0,62310.0],[\"2023-05-31\",61640.0,61640.0,61640.0,61640.0],[\"2023-06-30\",59770.0,59770.0,59770.0,59770.0],[\"2023-07-31\",61860.0,61860.0,61860.0,61860.0],[\"2023-08-31\",65970.0,65970.0,65970.0,65970.0],[\"2023-09-30\",66050.0,66050.0,66050.0,66050.0],[\"2023-10-31\",63920.0,63920.0,63920.0,63920.0],[\"2023-11-30\",64160.0,64160.0,64160.0,64160.0],[\"2023-12-31\",65710.0,65710.0,65710.0,65710.0],[\"2024-01-31\",68350.0,68350.0,68350.0,68350.0],[\"2024-02-29\",70140.0,70140.0,70140.0,70140.0],[\"2024-03-31\",69420.0,69420.0,69420.0,69420.0],[\"2024-04-30\",68190.0,68190.0,68190.0,68190.0],[\"2024-05-31\",71490.0,71490.0,71490.0,71490.0],[\"2024-06-30\",76530.0,76530.0,76530.0,76530.0],[\"2024-07-31\",75550.0,75550.0,75550.0,75550.0],[\"2024-08-31\",73440.0,73440.0,73440.0,73440.0],[\"2024-09-30\",74730.0,74730.0,74730.0,74730.0],[\"2024-10-31\",77510.0,77510.0,77510.0,77510.0],[\"2024-11-30\",80310.0,80310.0,80310.0,80310.0],[\"2024-12-31\",81490.0,81490.0,81490.0,81490.0],[\"2025-01-31\",81050.0,81050.0,81050.0,81050.0],[\"2025-02-28\",80680.0,80680.0,80680.0,80680.0],[\"2025-03-31\",85720.0,85720.0,85720.0,85720.0],[\"2025-04-30\",89890.0,89890.0,89890.0,89890.0],[\"2025-05-31\",87410.0,87410.0,87410.0,87410.0],[\"2025-06-30\",85610.0,85610.0,85610.0,85610.0],[\"2025-07-31\",90090.0,90090.0,90090.0,90090.0],[\"2025-08-31\",94250.0,94250.0,94250.0,94250.0],[\"2025-09-30\",96000.0,96000.0,96000.0,96000.0],[\"2025-10-31\",96490.0,96490.0,96490.0,96490.0],[\"2025-11-30\",94990.0,94990.0,94990.0,94990.0],[\"2025-12-31\",96880.0,96880.0,96880.0,96880.0],[\"2026-01-31\",150100.0,150100.0,150100.0,150100.0],[\"2026-02-28\",156340.0,156340.0,156340.0,156340.0],[\"2026-03-31\",153090.0,153090.0,153090.0,153090.0],[\"2026-04-30\",157150.0,157150.0,157150.0,157150.0],[\"2026-05-31\",170410.0,170410.0,170410.0,170410.0],[\"2026-06-30\",181940.0,181940.0,181940.0,181940.0],[\"2026-07-31\",183930.0,183930.0,183930.0,183930.0],[\"2026-08-31\",192490.0,192490.0,192490.0,192490.0],[\"2026-09-30\",181200.0,181200.0,181200.0,181200.0],[\"2026-10-31\",173150.0,173150.0,173150.0,173150.0],[\"2026-11-30\",164140.0,164140.0,164140.0,164140.0],[\"2026-12-16\",165000.0,165000.0,165000.0,165000.0]]}}" }} />
                </figure>
                <noscript>
                  <p className="ds-prose ds-prose--full">
                    999 silver in Mumbai: ₹165.00 per gram on 16 Dec 2026. Turn on JavaScript for the interactive chart and weight picker.
                  </p>
                </noscript>
              </div>
            </section>
            <nav className="ds-tabs" id="pagetabs" aria-label="Silver rate pages">
              <a href="/silver-rates/silver-rate-today-in-mumbai" aria-current="page">Overview</a>
              <a href="/silver-rates/silver-rate-today-in-mumbai/price-history">Price history</a>
              <a href="/silver-rates/silver-rate-today-in-mumbai/calculator">Calculator</a>
              <a href="/silver-rates/silver-rate-today-in-mumbai/invest-in-silver">Invest in silver</a>
              <a href="/silver-rates/silver-rate-today-in-mumbai/buying-guide">Buying guide</a>
            </nav>
            <div className="ds-secbar" data-ds-watch="#pagetabs">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Silver · Mumbai</b>
                  <span data-ds-mirror="#price">₹1,65,000.00</span>
                  <span className="ds-change ds-change--up ds-change--plain" data-ds-mirror-change="#chg">+610.00 (0.37%)</span>
                </div>
                <div className="ds-secbar-pgw">
                  <button className="ds-secbar-pg" type="button" aria-haspopup="menu" aria-expanded="false" aria-controls="secmenu">
                    Overview
                    <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
                  </button>
                  <div className="ds-secbar-menu" id="secmenu" role="menu" hidden>
                    <a role="menuitem" href="/silver-rates/silver-rate-today-in-mumbai" aria-current="page">Overview</a>
                    <a role="menuitem" href="/silver-rates/silver-rate-today-in-mumbai/price-history">Price history</a>
                    <a role="menuitem" href="/silver-rates/silver-rate-today-in-mumbai/calculator">Calculator</a>
                    <a role="menuitem" href="/silver-rates/silver-rate-today-in-mumbai/invest-in-silver">Invest in silver</a>
                    <a role="menuitem" href="/silver-rates/silver-rate-today-in-mumbai/buying-guide">Buying guide</a>
                  </div>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#overview">At a glance</a>
                  <a href="#today-vs-yesterday">Vs yesterday</a>
                  <a href="#this-week">This week</a>
                  <a href="#weight-matrix">By weight</a>
                  <a href="#city-directory">Cities</a>
                  <a href="#gold-rate">Gold</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="overview">
              <h2>
                Today's Silver Rate in Mumbai at a Glance
                {' '}
                <span className="ds-info">
                  <button type="button" aria-label="About the rate range" aria-expanded="false" aria-describedby="tip1">
                    <i className="ds-icon ds-icon--info" aria-hidden="true"></i>
                  </button>
                  <span className="ds-info-tip" role="tooltip" id="tip1">
                    Where today's 999 rate sits between the lowest and highest rate over the period, per kg
                  </span>
                </span>
              </h2>
              <div className="ds-prose ds-prose--full">
                <p>
                  The
                  {' '}
                  <b>999 silver rate in Mumbai today is ₹165.00 per gram</b>
                  {' '}
                  (₹1,65,000 per kg).
                  {' '}
                  <b>925 sterling silver is ₹152.62 per gram</b>
                  {' '}
                  (₹1,52,620 per kg) and
                  {' '}
                  <b>800 silver is ₹132.00 per gram</b>
                  {' '}
                  (₹1,32,000 per kg). All three rose 0.37% from yesterday.
                </p>
                <ul>
                  <li>
                    999 silver rose ₹0.61 per gram since yesterday; 925 rose ₹0.56 and 800 rose ₹0.49.
                  </li>
                  <li>
                    Over the last 10 days, 999 silver is up 4.11%, between ₹157.98 and ₹165.00 per gram.
                  </li>
                  <li>
                    A jeweller's bill adds 3% GST and making charges to these rates:
                    {' '}
                    <a href="/silver-rates/silver-rate-today-in-mumbai/calculator#cost-calculator">work out the total</a>
                    .
                  </li>
                </ul>
              </div>
              <h3>
                Where today's 999 rate sits
                {' '}
                <small className="ds-asof">per kg</small>
              </h3>
              <div className="ds-scale" style={{"--p": "100.0%"}}>
                <div className="ds-scale-ends">
                  <div>
                    <span>10-day low</span>
                    <b>1,57,980</b>
                  </div>
                  <div>
                    <span>10-day high</span>
                    <b>1,65,000</b>
                  </div>
                </div>
                <div className="ds-scale-track" aria-hidden="true">
                  <i></i>
                  <span className="ds-scale-value">₹1,65,000</span>
                </div>
              </div>
              <div className="ds-scale" style={{"--p": "28.1%"}}>
                <div className="ds-scale-ends">
                  <div>
                    <span>3-month low</span>
                    <b>1,53,310</b>
                  </div>
                  <div>
                    <span>3-month high</span>
                    <b>1,94,870</b>
                  </div>
                </div>
                <div className="ds-scale-track" aria-hidden="true">
                  <i></i>
                  <span className="ds-scale-value">₹1,65,000</span>
                </div>
              </div>
              <p className="ds-prose ds-prose--full">
                at the 10‑day high ·
                {' '}
                <b className="ds-change--plain ds-change--up">4.4% above</b>
                {' '}
                the 10‑day low
                <br />
                <b className="ds-change--plain ds-change--down">15.3% below</b>
                {' '}
                the 3‑month high ·
                {' '}
                <b className="ds-change--plain ds-change--up">7.6% above</b>
                {' '}
                the 3‑month low
              </p>
              <h3>
                Returns
                {' '}
                <small className="ds-asof">999, to today's rate</small>
              </h3>
              <dl className="ds-stats ds-stats--tiles ds-stats--phone-3 ds-stats--web-7">
                <div className="ds-stat">
                  <dt>1W</dt>
                  <dd>
                    <span className="ds-change ds-change--plain ds-change--up">+0.2%</span>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>1M</dt>
                  <dd>
                    <span className="ds-change ds-change--plain ds-change--down">−2.0%</span>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>3M</dt>
                  <dd>
                    <span className="ds-change ds-change--plain ds-change--down">−11.5%</span>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>6M</dt>
                  <dd>
                    <span className="ds-change ds-change--plain ds-change--down">−6.5%</span>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>1Y</dt>
                  <dd>
                    <span className="ds-change ds-change--plain ds-change--up">+71.9%</span>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>3Y</dt>
                  <dd>
                    <span className="ds-change ds-change--plain ds-change--up">+154.0%</span>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>5Y</dt>
                  <dd>
                    <span className="ds-change ds-change--plain ds-change--up">+175.2%</span>
                  </dd>
                </div>
              </dl>
              <p className="ds-asof">
                Returns show the change in the 999 rate over each period up to today's rate. Updated 16 Dec 2026.
              </p>
              <p className="ds-link-list">
                <span>Learn more:</span>
                <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/calculator#cost-calculator">Silver price calculator</a>
                <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/invest-in-silver#invest-silver">Ways to invest in silver</a>
                <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/buying-guide#purity-guide">999 vs 925 silver</a>
              </p>
            </section>
            <section className="ds-section" id="today-vs-yesterday">
              <h2>999, 925 and 800 Silver Rate in Mumbai: Today vs Yesterday</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact ds-table--even" role="region" aria-label="Silver rate in Mumbai today and yesterday, per gram" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Silver rate in Mumbai today and yesterday, per gram</caption>
                    <thead>
                      <tr>
                        <th scope="col">Per gram</th>
                        <th scope="col">Today</th>
                        <th scope="col" className="ds-web-only">Yesterday</th>
                        <th scope="col">Change</th>
                        <th scope="col" className="ds-web-only">Today, per kg</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">999 fine silver</th>
                        <td>₹165.00</td>
                        <td className="ds-web-only">₹164.39</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+0.61 (+0.37%)</span>
                        </td>
                        <td className="ds-web-only">₹1,65,000</td>
                      </tr>
                      <tr>
                        <th scope="row">925 sterling</th>
                        <td>₹152.62</td>
                        <td className="ds-web-only">₹152.06</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+0.56 (+0.37%)</span>
                        </td>
                        <td className="ds-web-only">₹1,52,620</td>
                      </tr>
                      <tr>
                        <th scope="row">800 80% silver</th>
                        <td>₹132.00</td>
                        <td className="ds-web-only">₹131.51</td>
                        <td>
                          <span className="ds-change ds-change--plain ds-change--up">+0.49 (+0.37%)</span>
                        </td>
                        <td className="ds-web-only">₹1,32,000</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
            <section className="ds-section" id="this-week">
              <h2>Silver Rate in Mumbai This Week</h2>
              <p className="ds-prose ds-prose--full">999, 925 and 800 silver per gram for the last five days.</p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact ds-table--even" role="region" aria-label="Silver rate in Mumbai this week, per gram" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Silver rate in Mumbai this week, per gram</caption>
                    <thead>
                      <tr>
                        <th scope="col">Date</th>
                        <th scope="col">999</th>
                        <th scope="col">925</th>
                        <th scope="col">800</th>
                        <th scope="col" className="ds-web-only">999 change</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          16 Dec
                          <span className="ds-web-only">
                            {' '}
                            2026
                          </span>
                        </th>
                        <td>₹165.00</td>
                        <td>₹152.62</td>
                        <td>₹132.00</td>
                        <td className="ds-web-only">
                          <span className="ds-change ds-change--plain ds-change--up">+0.37%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          15 Dec
                          <span className="ds-web-only">
                            {' '}
                            2026
                          </span>
                        </th>
                        <td>₹164.39</td>
                        <td>₹152.06</td>
                        <td>₹131.51</td>
                        <td className="ds-web-only">
                          <span className="ds-change ds-change--plain ds-change--up">+0.45%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          14 Dec
                          <span className="ds-web-only">
                            {' '}
                            2026
                          </span>
                        </th>
                        <td>₹163.65</td>
                        <td>₹151.38</td>
                        <td>₹130.92</td>
                        <td className="ds-web-only">
                          <span className="ds-change ds-change--plain ds-change--up">+0.43%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          13 Dec
                          <span className="ds-web-only">
                            {' '}
                            2026
                          </span>
                        </th>
                        <td>₹162.95</td>
                        <td>₹150.73</td>
                        <td>₹130.36</td>
                        <td className="ds-web-only">
                          <span className="ds-change ds-change--plain ds-change--up">+1.26%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          12 Dec
                          <span className="ds-web-only">
                            {' '}
                            2026
                          </span>
                        </th>
                        <td>₹160.93</td>
                        <td>₹148.86</td>
                        <td>₹128.74</td>
                        <td className="ds-web-only">
                          <span className="ds-change ds-change--plain ds-change--up">+1.87%</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-link-list">
                <span>More history:</span>
                <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/price-history#history-10d">Last 10 days</a>
                <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/price-history#history-monthly">Month by month</a>
              </p>
            </section>
            <section className="ds-section" id="weight-matrix">
              <h2>Silver Price per Gram, 10 g, 100 g and 1 kg in Mumbai</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact ds-table--even" role="region" aria-label="Silver price in Mumbai by weight and purity" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Silver price in Mumbai by weight and purity</caption>
                    <thead>
                      <tr>
                        <th scope="col">Weight</th>
                        <th scope="col">999</th>
                        <th scope="col">925</th>
                        <th scope="col">800</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">1 gram</th>
                        <td>
                          ₹165.00
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+0.61</span>
                          </small>
                        </td>
                        <td>
                          ₹152.62
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+0.56</span>
                          </small>
                        </td>
                        <td>
                          ₹132.00
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+0.49</span>
                          </small>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">10 grams</th>
                        <td>
                          ₹1,650
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+6</span>
                          </small>
                        </td>
                        <td>
                          ₹1,526
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+6</span>
                          </small>
                        </td>
                        <td>
                          ₹1,320
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+5</span>
                          </small>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">100 grams</th>
                        <td>
                          ₹16,500
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+61</span>
                          </small>
                        </td>
                        <td>
                          ₹15,262
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+56</span>
                          </small>
                        </td>
                        <td>
                          ₹13,200
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+49</span>
                          </small>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">500 grams</th>
                        <td>
                          ₹82,500
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+305</span>
                          </small>
                        </td>
                        <td>
                          ₹76,310
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+280</span>
                          </small>
                        </td>
                        <td>
                          ₹66,000
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+245</span>
                          </small>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">1 kg</th>
                        <td>
                          ₹1,65,000
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+610</span>
                          </small>
                        </td>
                        <td>
                          ₹1,52,620
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+560</span>
                          </small>
                        </td>
                        <td>
                          ₹1,32,000
                          <small>
                            <span className="ds-change ds-change--plain ds-change--up">+490</span>
                          </small>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                Silver rates are quoted per gram and per kg. A tola is 11.664 grams; the buying guide has the units.
              </p>
            </section>
            <section className="ds-section" id="city-directory">
              <h2>Silver Rate Today in Mumbai and Other Major Cities</h2>
              <p className="ds-prose ds-prose--full">
                999, 925 and 800 silver per gram in 15 cities. Silver rates stay close from city to city: the gap between the cheapest and the dearest is ₹0.45 per gram. Pick a region, or a city to open its page.
              </p>
              <div className="ds-chips" role="group" aria-label="Region" data-ds-chipfilter="#city-rows">
                <button type="button" aria-pressed="true" data-value="all">All</button>
                <button type="button" aria-pressed="false" data-value="west">West</button>
                <button type="button" aria-pressed="false" data-value="north">North</button>
                <button type="button" aria-pressed="false" data-value="south">South</button>
                <button type="button" aria-pressed="false" data-value="east">East</button>
              </div>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact ds-table--even" role="region" aria-label="Silver rate per gram in Indian cities" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Silver rate per gram in Indian cities</caption>
                    <thead>
                      <tr>
                        <th scope="col">City</th>
                        <th scope="col">999</th>
                        <th scope="col">925</th>
                        <th scope="col">800</th>
                        <th scope="col" className="ds-web-only">999 vs Mumbai</th>
                      </tr>
                    </thead>
                    <tbody id="city-rows">
                      <tr data-filter="west">
                        <th scope="row">
                          Mumbai
                          <small>Maharashtra</small>
                        </th>
                        <td>₹165.00</td>
                        <td>₹152.62</td>
                        <td>₹132.00</td>
                        <td className="ds-web-only">Base</td>
                      </tr>
                      <tr data-filter="west">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-navi-mumbai">Navi Mumbai</a>
                          <small>Maharashtra</small>
                        </th>
                        <td>₹165.00</td>
                        <td>₹152.62</td>
                        <td>₹132.00</td>
                        <td className="ds-web-only">Same</td>
                      </tr>
                      <tr data-filter="west">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-thane">Thane</a>
                          <small>Maharashtra</small>
                        </th>
                        <td>₹165.00</td>
                        <td>₹152.62</td>
                        <td>₹132.00</td>
                        <td className="ds-web-only">Same</td>
                      </tr>
                      <tr data-filter="west">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-pune">Pune</a>
                          <small>Maharashtra</small>
                        </th>
                        <td>₹165.00</td>
                        <td>₹152.62</td>
                        <td>₹132.00</td>
                        <td className="ds-web-only">Same</td>
                      </tr>
                      <tr data-filter="west">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-nashik">Nashik</a>
                          <small>Maharashtra</small>
                        </th>
                        <td>₹165.02</td>
                        <td>₹152.64</td>
                        <td>₹132.02</td>
                        <td className="ds-web-only">+₹0.02</td>
                      </tr>
                      <tr data-filter="west">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-surat">Surat</a>
                          <small>Gujarat</small>
                        </th>
                        <td>₹165.03</td>
                        <td>₹152.65</td>
                        <td>₹132.03</td>
                        <td className="ds-web-only">+₹0.03</td>
                      </tr>
                      <tr data-filter="west">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-nagpur">Nagpur</a>
                          <small>Maharashtra</small>
                        </th>
                        <td>₹165.00</td>
                        <td>₹152.62</td>
                        <td>₹132.00</td>
                        <td className="ds-web-only">Same</td>
                      </tr>
                      <tr data-filter="west">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-ahmedabad">Ahmedabad</a>
                          <small>Gujarat</small>
                        </th>
                        <td>₹165.03</td>
                        <td>₹152.65</td>
                        <td>₹132.03</td>
                        <td className="ds-web-only">+₹0.03</td>
                      </tr>
                      <tr data-filter="north">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-new-delhi">New Delhi</a>
                          <small>Delhi NCR</small>
                        </th>
                        <td>₹165.10</td>
                        <td>₹152.71</td>
                        <td>₹132.08</td>
                        <td className="ds-web-only">+₹0.10</td>
                      </tr>
                      <tr data-filter="north">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-jaipur">Jaipur</a>
                          <small>Rajasthan</small>
                        </th>
                        <td>₹165.10</td>
                        <td>₹152.71</td>
                        <td>₹132.08</td>
                        <td className="ds-web-only">+₹0.10</td>
                      </tr>
                      <tr data-filter="south">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-chennai">Chennai</a>
                          <small>Tamil Nadu</small>
                        </th>
                        <td>₹165.45</td>
                        <td>₹153.04</td>
                        <td>₹132.36</td>
                        <td className="ds-web-only">+₹0.45</td>
                      </tr>
                      <tr data-filter="south">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-bengaluru">Bengaluru</a>
                          <small>Karnataka</small>
                        </th>
                        <td>₹165.00</td>
                        <td>₹152.62</td>
                        <td>₹132.00</td>
                        <td className="ds-web-only">Same</td>
                      </tr>
                      <tr data-filter="south">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-hyderabad">Hyderabad</a>
                          <small>Telangana</small>
                        </th>
                        <td>₹165.00</td>
                        <td>₹152.62</td>
                        <td>₹132.00</td>
                        <td className="ds-web-only">Same</td>
                      </tr>
                      <tr data-filter="south">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-kochi">Kochi</a>
                          <small>Kerala</small>
                        </th>
                        <td>₹165.00</td>
                        <td>₹152.62</td>
                        <td>₹132.00</td>
                        <td className="ds-web-only">Same</td>
                      </tr>
                      <tr data-filter="east">
                        <th scope="row">
                          <a className="ds-link" href="/silver-rates/silver-rate-today-in-kolkata">Kolkata</a>
                          <small>West Bengal</small>
                        </th>
                        <td>₹165.00</td>
                        <td>₹152.62</td>
                        <td>₹132.00</td>
                        <td className="ds-web-only">Same</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
            <section className="ds-section" id="gold-rate">
              <h2>Gold Rate and Silver Rate in Mumbai</h2>
              <dl className="ds-stats ds-stats--tiles ds-stats--phone-3 ds-stats--web-3">
                <div className="ds-stat">
                  <dt>Gold 24K per gram</dt>
                  <dd>₹12,775</dd>
                </div>
                <div className="ds-stat">
                  <dt>Silver 999 per gram</dt>
                  <dd>₹165.00</dd>
                </div>
                <div className="ds-stat">
                  <dt>Gold : silver</dt>
                  <dd>~77.4×</dd>
                </div>
              </dl>
              <p className="ds-asof">About 77 grams of silver buy 1 gram of 24K gold at today's rates.</p>
              <p className="ds-link-list">
                <span>See also:</span>
                <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai">Gold rate in Mumbai</a>
              </p>
            </section>
            <section className="ds-section" id="faq">
              <h2>Silver Rate in Mumbai: Frequently Asked Questions</h2>
              <p className="ds-prose ds-prose--full">What people ask about today's rate, using the figures on this page.</p>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is today's silver rate in Mumbai?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      On 16 Dec 2026, 999 silver is ₹165.00 per gram (₹1,65,000 per kg), 925 sterling silver is ₹152.62 per gram and 800 silver is ₹132.00 per gram. These rates are before 3% GST and making charges.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How much did the silver rate change today compared with yesterday?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      999 silver rose ₹0.61 per gram (₹610 per kg, 0.37%) from yesterday's ₹164.39, to ₹165.00. 925 sterling rose ₹0.56 per gram, to ₹152.62.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the silver rate in Mumbai per kg?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      1 kg of 999 silver is ₹1,65,000 in Mumbai today, 1 kg of 925 sterling is ₹1,52,620 and 1 kg of 800 silver is ₹1,32,000. Per 10 grams, 999 silver is ₹1,650.00.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Why is the silver rate different in different cities?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Local taxes and levies, transport, local demand and dealers' margins differ a little from city to city. Silver rates stay close: across the 15 cities on this page the gap between the cheapest and the dearest is ₹0.45 per gram for 999 silver.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the difference between 999, 925 and 800 silver?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      999 is fine silver, 99.9% pure, soft and sold as coins and bars. 925 is sterling silver, 92.5% silver mixed with other metals so jewellery and silverware hold their shape. 800 is 80% silver. The rate falls with purity.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is silver cheaper in Navi Mumbai than in Mumbai today?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      On 16 Dec 2026, 999 silver is ₹165.00 per gram in Mumbai and ₹165.00 in Navi Mumbai, so the two cities have the same rate. Making charges and the 3% GST decide the final bill more than a gap of a few paise on the rate.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What will the silver rate be tomorrow in Mumbai?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No one can say for certain. Tomorrow's rate is set by the international silver price, the dollar-rupee rate and local demand overnight. This page shows each day's rate, with the last 10 days and the monthly trend.
                    </p>
                  </div>
                </details>
              </div>
            </section>
            <section className="ds-section" id="source">
              <h2>Where These Silver Rates Come From</h2>
              <div className="ds-prose ds-prose--full">
                <p>
                  The rates are the spot benchmark for Mumbai, shown for 16 Dec 2026. They are before 3% GST and making charges, which a shop adds to the bill. Silver is quoted per gram and per kg.
                </p>
                <p>
                  Rates are indicative: the rate at your shop on the day applies. Indiabulls Securities is a stock broker, not a jeweller, and does not sell physical silver. Investment in the securities market is subject to market risks.
                </p>
              </div>
            </section>
            <section className="ds-section" id="other-cities">
              <h2>Silver Rate Today in Other Cities and States</h2>
              <p className="ds-prose ds-prose--full">
                Today's 999, 925 and 800 silver rate in 14 other major cities and in 35 states and union territories. Rates differ a little from city to city with local transport costs and demand.
              </p>
              <h3>Silver rate near Mumbai</h3>
              <nav className="ds-link-list ds-link-list--pills" aria-label="Silver rate near Mumbai">
                <a href="/silver-rates/silver-rate-today-in-navi-mumbai">Navi Mumbai</a>
                <a href="/silver-rates/silver-rate-today-in-thane">Thane</a>
                <a href="/silver-rates/silver-rate-today-in-pune">Pune</a>
                <a href="/silver-rates/silver-rate-today-in-nashik">Nashik</a>
                <a href="/silver-rates/silver-rate-today-in-surat">Surat</a>
              </nav>
              <h3>Silver rate in Maharashtra</h3>
              <nav className="ds-link-list ds-link-list--pills" aria-label="Silver rate in Maharashtra">
                <a href="/silver-rates/silver-rate-today-in-maharashtra">All Maharashtra cities</a>
                <a href="/silver-rates/silver-rate-today-in-navi-mumbai">Navi Mumbai</a>
                <a href="/silver-rates/silver-rate-today-in-thane">Thane</a>
                <a href="/silver-rates/silver-rate-today-in-pune">Pune</a>
                <a href="/silver-rates/silver-rate-today-in-nashik">Nashik</a>
                <a href="/silver-rates/silver-rate-today-in-nagpur">Nagpur</a>
              </nav>
              <h3>Silver rate in major cities</h3>
              <nav className="ds-link-list ds-link-list--pills" aria-label="Silver rate in major cities">
                <a href="/silver-rates/silver-rate-today-in-navi-mumbai">Navi Mumbai</a>
                <a href="/silver-rates/silver-rate-today-in-thane">Thane</a>
                <a href="/silver-rates/silver-rate-today-in-pune">Pune</a>
                <a href="/silver-rates/silver-rate-today-in-nashik">Nashik</a>
                <a href="/silver-rates/silver-rate-today-in-nagpur">Nagpur</a>
                <a href="/silver-rates/silver-rate-today-in-ahmedabad">Ahmedabad</a>
                <a href="/silver-rates/silver-rate-today-in-surat">Surat</a>
                <a href="/silver-rates/silver-rate-today-in-new-delhi">New Delhi</a>
                <a href="/silver-rates/silver-rate-today-in-jaipur">Jaipur</a>
                <a href="/silver-rates/silver-rate-today-in-chennai">Chennai</a>
                <a href="/silver-rates/silver-rate-today-in-bengaluru">Bengaluru</a>
                <a href="/silver-rates/silver-rate-today-in-hyderabad">Hyderabad</a>
                <a href="/silver-rates/silver-rate-today-in-kochi">Kochi</a>
                <a href="/silver-rates/silver-rate-today-in-kolkata">Kolkata</a>
              </nav>
              <h3>Silver rate by state</h3>
              <nav className="ds-link-list ds-link-list--pills" aria-label="Silver rate by state">
                <a href="/silver-rates/silver-rate-today-in-maharashtra">Maharashtra</a>
                <a href="/silver-rates/silver-rate-today-in-gujarat">Gujarat</a>
                <a href="/silver-rates/silver-rate-today-in-delhi">Delhi</a>
                <a href="/silver-rates/silver-rate-today-in-rajasthan">Rajasthan</a>
                <a href="/silver-rates/silver-rate-today-in-tamil-nadu">Tamil Nadu</a>
                <a href="/silver-rates/silver-rate-today-in-karnataka">Karnataka</a>
                <a href="/silver-rates/silver-rate-today-in-telangana">Telangana</a>
                <a href="/silver-rates/silver-rate-today-in-kerala">Kerala</a>
                <a href="/silver-rates/silver-rate-today-in-west-bengal">West Bengal</a>
                <a href="/silver-rates/silver-rate-today-in-andaman-and-nicobar-islands">Andaman and Nicobar Islands</a>
                <a href="/silver-rates/silver-rate-today-in-andhra-pradesh">Andhra Pradesh</a>
                <a href="/silver-rates/silver-rate-today-in-arunachal-pradesh">Arunachal Pradesh</a>
                <a href="/silver-rates/silver-rate-today-in-assam">Assam</a>
                <a href="/silver-rates/silver-rate-today-in-bihar">Bihar</a>
                <a href="/silver-rates/silver-rate-today-in-chhattisgarh">Chhattisgarh</a>
                <a href="/silver-rates/silver-rate-today-in-dadra-and-nagar-haveli-and-daman-and-diu">Dadra and Nagar Haveli and Daman and Diu</a>
                <a href="/silver-rates/silver-rate-today-in-goa">Goa</a>
                <a href="/silver-rates/silver-rate-today-in-haryana">Haryana</a>
                <a href="/silver-rates/silver-rate-today-in-himachal-pradesh">Himachal Pradesh</a>
                <a href="/silver-rates/silver-rate-today-in-jammu-and-kashmir">Jammu and Kashmir</a>
                <a href="/silver-rates/silver-rate-today-in-jharkhand">Jharkhand</a>
                <a href="/silver-rates/silver-rate-today-in-ladakh">Ladakh</a>
                <a href="/silver-rates/silver-rate-today-in-lakshadweep">Lakshadweep</a>
                <a href="/silver-rates/silver-rate-today-in-madhya-pradesh">Madhya Pradesh</a>
                <a href="/silver-rates/silver-rate-today-in-manipur">Manipur</a>
                <a href="/silver-rates/silver-rate-today-in-meghalaya">Meghalaya</a>
                <a href="/silver-rates/silver-rate-today-in-mizoram">Mizoram</a>
                <a href="/silver-rates/silver-rate-today-in-nagaland">Nagaland</a>
                <a href="/silver-rates/silver-rate-today-in-odisha">Odisha</a>
                <a href="/silver-rates/silver-rate-today-in-puducherry">Puducherry</a>
                <a href="/silver-rates/silver-rate-today-in-punjab">Punjab</a>
                <a href="/silver-rates/silver-rate-today-in-sikkim">Sikkim</a>
                <a href="/silver-rates/silver-rate-today-in-tripura">Tripura</a>
                <a href="/silver-rates/silver-rate-today-in-uttar-pradesh">Uttar Pradesh</a>
                <a href="/silver-rates/silver-rate-today-in-uttarakhand">Uttarakhand</a>
              </nav>
            </section>
            <p className="ds-link-list">
              <span>Also see:</span>
              <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/price-history">Price history</a>
              <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/calculator">Calculator</a>
              <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/invest-in-silver">Invest in silver</a>
              <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/buying-guide">Buying guide</a>
              <a className="ds-link" href="/gold-rates/gold-rate-today-in-mumbai">Gold rate in Mumbai</a>
              <a className="ds-link" href="/commodity-trading">Commodity trading</a>
              <a className="ds-link" href="/etf">ETFs</a>
              <a className="ds-link" href="/open-demat-account">Demat account</a>
            </p>
            <aside className="ds-cta ds-cta--inline ds-cta--no-rail" aria-label="Open a demat account">
              <div>
                <h3>Invest in silver with zero making charges</h3>
                <p>Silver ETFs, silver funds and MCX silver in one account.</p>
              </div>
              <a className="ds-button ds-button--primary" href="https://stocks-onboarding.indiabullssecurities.com" rel="noopener">Open a Demat account</a>
            </aside>
          </main>
          <aside aria-label="Open a demat account">
            <div className="ds-cta ds-cta--sticky">
              <header>
                <span className="ds-cta-icon">
                  <i className="ds-icon ds-icon--apartment" aria-hidden="true"></i>
                </span>
                <div>
                  <h3>Invest in silver with zero making charges</h3>
                  <p>Silver ETFs, silver funds and MCX silver in one account.</p>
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
              <a href="/silver-rates/silver-rate-today-in-mumbai/calculator#cost-calculator">Compare physical silver and ETF cost</a>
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
                <a href="/silver-rates">Silver Rates</a>
              </li>
              <li>
                <span aria-current="page">Silver Rate Today in Mumbai</span>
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
            <p>Market data as of 16 Dec 2026. Silver rates are the spot benchmark for Mumbai.</p>
          </div>
        </div>
      </footer>
      <div className="ds-bottom-bar">
        <div>
          <small>Silver rate in Mumbai</small>
          <b data-ds-mirror="#price">₹1,65,000.00</b>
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
