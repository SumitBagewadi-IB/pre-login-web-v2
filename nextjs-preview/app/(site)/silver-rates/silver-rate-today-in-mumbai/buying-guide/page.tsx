import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: silver-rates/silver-rate-today-in-mumbai/buying-guide.html  (preview address /silver-rates/silver-rate-today-in-mumbai/buying-guide.html)
export const metadata: Metadata = {
  title: "Silver Buying Guide Mumbai: 999 vs 925 Silver, Hallmark, Tax, Selling",
  description: "Before you buy silver in Mumbai: what 999, 925 and 800 mean, how to check a BIS hallmark, silver weight units, tax and PAN rules, buyback and where to sell.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai/buying-guide",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai/buying-guide",
      "x-default": "https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai/buying-guide",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Silver Buying Guide for Mumbai | Indiabulls Securities",
    description: "Before you buy silver in Mumbai: what 999, 925 and 800 mean, how to check a BIS hallmark, silver weight units, tax and PAN rules, buyback and where to sell.",
    url: "https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai/buying-guide",
  },
  twitter: {
    card: "summary",
    title: "Silver Buying Guide for Mumbai | Indiabulls Securities",
    description: "Before you buy silver in Mumbai: what 999, 925 and 800 mean, how to check a BIS hallmark, silver weight units, tax and PAN rules, buyback and where to sell.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\",\n   \"identifier\": {\n    \"@type\": \"PropertyValue\",\n    \"propertyID\": \"SEBI registration (stock broker)\",\n    \"value\": \"INZ000036136\"\n   }\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai/buying-guide#page\",\n   \"url\": \"https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai/buying-guide\",\n   \"name\": \"Silver Buying Guide Mumbai: 999 vs 925 Silver, Hallmark, Tax, Selling\",\n   \"description\": \"Before you buy silver in Mumbai: what 999, 925 and 800 mean, how to check a BIS hallmark, silver weight units, tax and PAN rules, buyback and where to sell.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-16T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai/buying-guide#crumbs\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai/buying-guide#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Markets\",\n     \"item\": \"https://www.indiabullssecurities.com/markets\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Silver Rates\",\n     \"item\": \"https://www.indiabullssecurities.com/silver-rates\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 4,\n     \"name\": \"Silver Rate in Maharashtra\",\n     \"item\": \"https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-maharashtra\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 5,\n     \"name\": \"Silver Rate Today in Mumbai\",\n     \"item\": \"https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 6,\n     \"name\": \"Buying Guide\",\n     \"item\": \"https://www.indiabullssecurities.com/silver-rates/silver-rate-today-in-mumbai/buying-guide\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is 925 silver and how do I check it?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"925 means 92.5% silver, the standard for sterling jewellery. Look for the BIS mark and the purity grade on the piece, check the HUID in the BIS Care app if it has one, and ask the shop for an itemised bill.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How many grams are in a tola and a troy ounce?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A traditional tola is 11.664 grams, often rounded to 12. One troy ounce is 31.1035 grams, the unit of the international silver price in dollars.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Where can I sell silver in Mumbai?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"You can sell silver jewellery, coins or bars back to a shop, exchange them for new pieces, or sell a Silver ETF on the exchange. Ask for the rate, the purity test result and any deduction in writing, and compare more than one offer on the same day.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <a href="/silver-rates/silver-rate-today-in-mumbai">Silver Rate Today in Mumbai</a>
                </li>
                <li>
                  <span aria-current="page">Buying Guide</span>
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
                    Silver Buying Guide
                    {' '}
                    <span>for Mumbai</span>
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
              <a href="/silver-rates/silver-rate-today-in-mumbai">Overview</a>
              <a href="/silver-rates/silver-rate-today-in-mumbai/price-history">Price history</a>
              <a href="/silver-rates/silver-rate-today-in-mumbai/calculator">Calculator</a>
              <a href="/silver-rates/silver-rate-today-in-mumbai/invest-in-silver">Invest in silver</a>
              <a href="/silver-rates/silver-rate-today-in-mumbai/buying-guide" aria-current="page">Buying guide</a>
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
                    Buying guide
                    <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
                  </button>
                  <div className="ds-secbar-menu" id="secmenu" role="menu" hidden>
                    <a role="menuitem" href="/silver-rates/silver-rate-today-in-mumbai">Overview</a>
                    <a role="menuitem" href="/silver-rates/silver-rate-today-in-mumbai/price-history">Price history</a>
                    <a role="menuitem" href="/silver-rates/silver-rate-today-in-mumbai/calculator">Calculator</a>
                    <a role="menuitem" href="/silver-rates/silver-rate-today-in-mumbai/invest-in-silver">Invest in silver</a>
                    <a role="menuitem" href="/silver-rates/silver-rate-today-in-mumbai/buying-guide" aria-current="page">Buying guide</a>
                  </div>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#units">Units</a>
                  <a href="#purity-guide">999 vs 925</a>
                  <a href="#hallmark">Hallmark</a>
                  <a href="#sell-silver">Selling</a>
                  <a href="#silver-tax">Tax</a>
                  <a href="#local-market">Mumbai</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="units">
              <h2>Silver Weight Units: Gram, Tola, Kilogram and Troy Ounce</h2>
              <p className="ds-prose ds-prose--full">
                Indian silver rates are quoted per gram or per kg. The international price is quoted in dollars per
                {' '}
                <b>troy ounce</b>
                , which is 31.1035 grams, not the 28.35 grams of an everyday ounce. Check which unit a quote uses before you compare.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--compact ds-table--even" role="region" aria-label="Silver weight units in grams, with the 999 value at today's rate" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Silver weight units in grams, with the 999 value at today's rate</caption>
                    <thead>
                      <tr>
                        <th scope="col">Unit</th>
                        <th scope="col">Grams</th>
                        <th scope="col">999 today</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          Gram
                          <small>Indian rates are quoted per gram</small>
                        </th>
                        <td>1 g</td>
                        <td>₹165.00</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          10 grams
                          <small>A common unit for small purchases</small>
                        </th>
                        <td>10 g</td>
                        <td>₹1,650</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Tola
                          <small>Traditional; often rounded to 12 g</small>
                        </th>
                        <td>11.664 g</td>
                        <td>₹1,925</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          100 grams
                          <small>Coins and small bars</small>
                        </th>
                        <td>100 g</td>
                        <td>₹16,500</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Kilogram
                          <small>The unit a day's rate is quoted in</small>
                        </th>
                        <td>1,000 g</td>
                        <td>₹1,65,000</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Troy ounce
                          <small>The international price, in dollars</small>
                        </th>
                        <td>31.1035 g</td>
                        <td>₹5,132</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
            <section className="ds-section" id="purity-guide">
              <h2>999, 925 and 800 Silver: What the Rate Means</h2>
              <p className="ds-prose ds-prose--full">
                <b>The number is the parts of silver in 1,000.</b>
                {' '}
                999 is almost pure. 925 is sterling silver: 925 parts silver and 75 parts other metal, usually copper, which makes it hard enough for jewellery and silverware.
              </p>
              <dl className="ds-stats ds-stats--tiles ds-stats--read ds-stats--phone-1 ds-stats--web-3">
                <div className="ds-stat">
                  <dt>999 Fine silver</dt>
                  <dd>
                    ₹165.00 per gram
                    <small>Bars, coins and investment silver. Soft, so rarely made into ornaments.</small>
                    <span className="ds-stat-compare" role="img" aria-label="Silver 100.0%, Other metals 0.0%">
                      <span>
                        <em>Silver</em>
                        <b>100.0%</b>
                        <span className="ds-bar" style={{"--v": "100.0%"}}>
                          <i></i>
                        </span>
                      </span>
                      <span>
                        <em>Other metals</em>
                        <b>0.0%</b>
                        <span className="ds-bar" style={{"--v": "0.0%"}}>
                          <i></i>
                        </span>
                      </span>
                    </span>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>925 Sterling silver</dt>
                  <dd>
                    ₹152.62 per gram
                    <small>Most silver jewellery and silverware: chains, anklets, bangles, cutlery.</small>
                    <span className="ds-stat-compare" role="img" aria-label="Silver 92.5%, Other metals 7.5%">
                      <span>
                        <em>Silver</em>
                        <b>92.5%</b>
                        <span className="ds-bar" style={{"--v": "92.5%"}}>
                          <i></i>
                        </span>
                      </span>
                      <span>
                        <em>Other metals</em>
                        <b>7.5%</b>
                        <span className="ds-bar" style={{"--v": "7.5%"}}>
                          <i></i>
                        </span>
                      </span>
                    </span>
                  </dd>
                </div>
                <div className="ds-stat">
                  <dt>800 80% silver</dt>
                  <dd>
                    ₹132.00 per gram
                    <small>
                      Some utensils and traditional pieces, where more copper is mixed in for strength.
                    </small>
                    <span className="ds-stat-compare" role="img" aria-label="Silver 80.0%, Other metals 20.0%">
                      <span>
                        <em>Silver</em>
                        <b>80.0%</b>
                        <span className="ds-bar" style={{"--v": "80.0%"}}>
                          <i></i>
                        </span>
                      </span>
                      <span>
                        <em>Other metals</em>
                        <b>20.0%</b>
                        <span className="ds-bar" style={{"--v": "20.0%"}}>
                          <i></i>
                        </span>
                      </span>
                    </span>
                  </dd>
                </div>
              </dl>
            </section>
            <section className="ds-section" id="hallmark">
              <h2>BIS Hallmark: How to Check Silver Purity</h2>
              <p className="ds-prose ds-prose--full">
                BIS hallmarking is available for silver jewellery and artefacts, with grades such as 800, 925 and 999. If a piece carries a hallmark, check these four things.
              </p>
              <div className="ds-card">
                <ol className="ds-steps">
                  <li>
                    <div>
                      <b>BIS mark</b>
                      <p>The triangular Bureau of Indian Standards mark stamped on the piece.</p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Purity grade</b>
                      <p>The fineness stamp, such as 800, 925 or 999.</p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>HUID</b>
                      <p>A unique alphanumeric Hallmark Unique ID, where the piece carries one.</p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Check in the BIS Care app</b>
                      <p>Enter the HUID in the BIS Care app before you pay.</p>
                    </div>
                  </li>
                </ol>
              </div>
              <h3>Before you buy silver in Mumbai</h3>
              <div className="ds-prose ds-prose--full">
                <ul>
                  <li>
                    Compare the shop's rate for the day with the rate on this page, and ask which benchmark it follows.
                  </li>
                  <li>
                    Ask for the making charge and wastage in writing, as a percentage and as an amount.
                  </li>
                  <li>
                    Look for the BIS mark and the purity grade (925 for sterling), and check the HUID in the BIS Care app if there is one.
                  </li>
                  <li>
                    Ask for an itemised bill that shows net silver weight, purity, making charge and GST.
                  </li>
                  <li>Ask about the buyback and exchange terms before you pay.</li>
                </ul>
              </div>
            </section>
            <section className="ds-section" id="sell-silver">
              <h2>Selling or Exchanging Silver in Mumbai</h2>
              <p className="ds-prose ds-prose--full">
                You are paid for the pure silver in the piece, so a good sale starts with a fair purity test and a clear rate.
              </p>
              <ul className="ds-features ds-features--web-2">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--edit"></i>
                  </span>
                  <div>
                    <h3>Ask for the buy rate in writing</h3>
                    <p>
                      A shop pays below the rate of the day and may deduct for melting or polish. Ask for the rate, the purity result and every deduction.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--bookmark"></i>
                  </span>
                  <div>
                    <h3>Bring the bill and the hallmark</h3>
                    <p>The original bill and a clear purity mark make a sale or an exchange simpler.</p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--candlestick-chart"></i>
                  </span>
                  <div>
                    <h3>Silver ETFs sell on the exchange</h3>
                    <p>
                      There is no purity test and no deduction: you sell at the market price during market hours.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="silver-tax">
              <h2>Silver Tax and PAN Rules in India</h2>
              <ul className="ds-features ds-features--web-2">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>Listed Silver ETFs</h3>
                    <p>
                      Long-term gains after more than 12 months. Gains before that are taxed at your slab rate.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--pie-chart"></i>
                  </span>
                  <div>
                    <h3>Physical silver and silver mutual funds</h3>
                    <p>Long-term gains after more than 24 months.</p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--person"></i>
                  </span>
                  <div>
                    <h3>PAN and cash limits</h3>
                    <p>
                      PAN is needed for a purchase above ₹2 lakh, and cash payments of ₹2 lakh or more are restricted.
                    </p>
                  </div>
                </li>
              </ul>
              <p className="ds-asof">
                Tax rates and holding periods change with the Budget. Check the current rules or ask a tax adviser before you buy or sell.
              </p>
            </section>
            <section className="ds-section" id="local-market">
              <h2>Silver in Mumbai: the Benchmark Rate</h2>
              <div className="ds-prose ds-prose--full">
                <p>
                  Mumbai is where India's benchmark bullion rates are published, and its Zaveri Bazar is the old market for gold and silver. Most shops in India price their stock from a benchmark like it, then add their own margin.
                </p>
                <p>
                  That is why a shop in Mumbai, a shop in Navi Mumbai and an online price can differ by a few paise a gram on the same morning, and why a bill can differ by far more once making charges and GST are added. Read the rate and the charges as two separate lines.
                </p>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>Silver Buying: Frequently Asked Questions</h2>
              <p className="ds-prose ds-prose--full">What people ask before they buy or sell silver.</p>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>What is 925 silver and how do I check it?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      925 means 92.5% silver, the standard for sterling jewellery. Look for the BIS mark and the purity grade on the piece, check the HUID in the BIS Care app if it has one, and ask the shop for an itemised bill.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How many grams are in a tola and a troy ounce?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A traditional tola is 11.664 grams, often rounded to 12. One troy ounce is 31.1035 grams, the unit of the international silver price in dollars.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Where can I sell silver in Mumbai?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      You can sell silver jewellery, coins or bars back to a shop, exchange them for new pieces, or sell a Silver ETF on the exchange. Ask for the rate, the purity test result and any deduction in writing, and compare more than one offer on the same day.
                    </p>
                  </div>
                </details>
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
              <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai">Overview</a>
              <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/price-history">Price history</a>
              <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/calculator">Calculator</a>
              <a className="ds-link" href="/silver-rates/silver-rate-today-in-mumbai/invest-in-silver">Invest in silver</a>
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
