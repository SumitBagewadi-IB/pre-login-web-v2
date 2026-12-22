import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: open-demat-account/index.html  (preview address /open-demat-account/)
export const metadata: Metadata = {
  title: "Open Demat Account Online: Free, Paperless KYC | Indiabulls",
  description: "Open a free demat and trading account online with Indiabulls Securities. Paperless KYC with PAN and Aadhaar, flat ₹11 per executed order. See all charges.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/open-demat-account",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/open-demat-account",
      "x-default": "https://www.indiabullssecurities.com/open-demat-account",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Open Your Free Demat Account Online | Indiabulls Securities",
    description: "Open a free demat and trading account online with Indiabulls Securities. Paperless KYC with PAN and Aadhaar, flat ₹11 per executed order. See all charges.",
    url: "https://www.indiabullssecurities.com/open-demat-account",
  },
  twitter: {
    card: "summary",
    title: "Open Your Free Demat Account Online | Indiabulls Securities",
    description: "Open a free demat and trading account online with Indiabulls Securities. Paperless KYC with PAN and Aadhaar, flat ₹11 per executed order. See all charges.",
  },
  other: {
    "og:updated_time": "2026-12-14T10:00:00+05:30",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\",\n   \"identifier\": {\n    \"@type\": \"PropertyValue\",\n    \"propertyID\": \"SEBI registration (stock broker)\",\n    \"value\": \"INZ000036136\"\n   }\n  },\n  {\n   \"@type\": \"WebPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/open-demat-account#page\",\n   \"url\": \"https://www.indiabullssecurities.com/open-demat-account\",\n   \"name\": \"Open Demat Account Online: Free, Paperless KYC | Indiabulls\",\n   \"description\": \"Open a free demat and trading account online with Indiabulls Securities. Paperless KYC with PAN and Aadhaar, flat ₹11 per executed order. See all charges.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-14T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/open-demat-account#crumbs\"\n   }\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/open-demat-account#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Open Demat Account\",\n     \"item\": \"https://www.indiabullssecurities.com/open-demat-account\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"HowTo\",\n   \"name\": \"How to open a Demat account online with Indiabulls Securities\",\n   \"totalTime\": \"PT10M\",\n   \"step\": [\n    {\n     \"@type\": \"HowToStep\",\n     \"position\": 1,\n     \"name\": \"Verify your mobile number\",\n     \"text\": \"Enter your number and the one-time password sent by SMS. Under a minute.\",\n     \"url\": \"https://www.indiabullssecurities.com/open-demat-account#how-to-open\"\n    },\n    {\n     \"@type\": \"HowToStep\",\n     \"position\": 2,\n     \"name\": \"Complete e-KYC\",\n     \"text\": \"Add your PAN, date of birth, email and bank details. Aadhaar OTP or DigiLocker confirms who you are, so nothing is couriered.\",\n     \"url\": \"https://www.indiabullssecurities.com/open-demat-account#how-to-open\"\n    },\n    {\n     \"@type\": \"HowToStep\",\n     \"position\": 3,\n     \"name\": \"Upload and e-sign\",\n     \"text\": \"Add a photo of your signature (and an income proof for F&O), choose your segments and e-sign with Aadhaar.\",\n     \"url\": \"https://www.indiabullssecurities.com/open-demat-account#how-to-open\"\n    },\n    {\n     \"@type\": \"HowToStep\",\n     \"position\": 4,\n     \"name\": \"Start investing\",\n     \"text\": \"After the depository checks, your client ID and Demat (BO) ID arrive by email and you can place your first order.\",\n     \"url\": \"https://www.indiabullssecurities.com/open-demat-account#how-to-open\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is it free to open a Demat account with Indiabulls Securities?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. There is no account opening fee. The account carries an AMC of ₹25 + GST a month and a DP charge of ₹20 + GST per transaction when shares are sold, as listed on the pricing page.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the annual maintenance charge (AMC)?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A fee for keeping your Demat account: ₹25 + GST a month, or ₹300 + GST a year. The full tariff is on the pricing page; a Basic Services Demat Account has a lower charge.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How long does it take for the account to become active?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"The form takes about 10 minutes. The account is usually active within a working day after your KYC is verified.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What if my Aadhaar is not linked to my mobile number?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"You can still apply, but identity is then checked from your documents and the form may need a physical signature, so it takes longer. Linking your mobile to Aadhaar makes it quicker.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I open a Demat account without a bank account?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. A bank account in your name pays for what you buy and receives sale proceeds and dividends.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can an NRI open a Demat account, and which bank account is linked?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. A repatriable account is linked to an NRE bank account and a non-repatriable one to an NRO account. Buying shares on a repatriable basis also needs a PIS permission from your bank.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I open a Demat account for my child?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. A parent or guardian opens and runs it until the child turns 18, then the account is converted with the child's own KYC. Minors cannot trade F&O.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can a Demat account be held jointly?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes, by up to three holders. The first holder is the main account holder for tax and the trading account.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is a nominee mandatory?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"You must either add a nominee or opt out with a signed declaration. You can change the nominee later in the app.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What are the types of Demat account?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A regular Demat account for resident Indians; a Basic Services Demat Account (BSDA) for small holdings; and, for NRIs, a repatriable account linked to an NRE bank account or a non-repatriable one linked to an NRO account.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is a Basic Services Demat Account (BSDA)?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A low-cost Demat account for individuals with only one Demat account and holdings up to ₹10 lakh. SEBI caps its yearly charge: nil up to ₹4 lakh and ₹100 a year from ₹4 lakh to ₹10 lakh.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Do I need a Demat account for an IPO or a mutual fund SIP?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"For an IPO, yes: allotted shares are credited to your Demat account. For a mutual fund SIP it is optional; units can also be held in statement form.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I have more than one Demat account?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes, with different depository participants. All of them are linked to your PAN.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I move shares from another broker?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Use CDSL Easiest or NSDL Speed-e to transfer online, or give a delivery instruction slip to your old broker with your new BO ID.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Where do I find my BO ID and DP ID?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Both are in your welcome email and app profile. On CDSL the first 8 digits of the 16-digit BO ID are the DP ID; on NSDL the DP ID starts with \\\"IN\\\".\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Do I have to sign a DDPI to sell shares?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No, it is optional. Without a DDPI you approve each sale with your TPIN and an OTP (e-DIS).\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How do I check my application status?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Log in to the onboarding page with your mobile number, or call customer service on 022-61446300.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Open Demat Account</span>
                </li>
              </ol>
            </nav>
            <section className="ds-hero ds-dots-host ds-dots-host--page" id="top" aria-labelledby="h1">
              <canvas className="ds-dots" data-ds-dots="" aria-hidden="true"></canvas>
              <div className="ds-hero-copy">
                <h1 className="ds-hero-title" id="h1">
                  Open Your Free Demat Account
                  {' '}
                  <span>Online</span>
                </h1>
                <p className="ds-hero-lead">
                  {"Stocks, IPOs, mutual funds, ETFs, F&O and bonds in one account. Paperless KYC with PAN and Aadhaar, in about 10 minutes."}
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
              <div className="ds-hero-art" data-ds-slides="" role="group" aria-roledescription="carousel" aria-label="Screens of the Indiabulls app">
                <div className="ds-hero-stage">
                  <p className="ds-hero-kicker">Indiabulls Securities app</p>
                  <div className="ds-hero-caps" aria-live="off">
                    <p className="ds-hero-cap" data-on="">Follow any stock with live prices and charts</p>
                    <p className="ds-hero-cap">Study candlestick charts before you trade</p>
                    <p className="ds-hero-cap">Place delivery, intraday and MTF orders from one screen</p>
                    <p className="ds-hero-cap">See your holdings, value and profit in one place</p>
                    <p className="ds-hero-cap">Apply for IPOs and track each application</p>
                    <p className="ds-hero-cap">{"Trade F&O from a live option chain"}</p>
                  </div>
                  <div className="ds-hero-dots">
                    <button type="button" aria-label="Show: Follow any stock with live prices and charts" aria-current="true"></button>
                    <button type="button" aria-label="Show: Study candlestick charts before you trade"></button>
                    <button type="button" aria-label="Show: Place delivery, intraday and MTF orders from one screen"></button>
                    <button type="button" aria-label="Show: See your holdings, value and profit in one place"></button>
                    <button type="button" aria-label="Show: Apply for IPOs and track each application"></button>
                    <button type="button" aria-label={"Show: Trade F&O from a live option chain"}></button>
                  </div>
                  <div className="ds-hero-phones">
                    <img className="ds-hero-shot" data-on="" src="/open-demat-account/img/app-stock.png" alt="" width="440" height="794" loading="eager" />
                    <img className="ds-hero-shot" src="/open-demat-account/img/app-chart.png" alt="" width="440" height="794" loading="lazy" />
                    <img className="ds-hero-shot" src="/open-demat-account/img/app-order.png" alt="" width="440" height="794" loading="lazy" />
                    <img className="ds-hero-shot" src="/open-demat-account/img/app-portfolio.png" alt="" width="440" height="794" loading="lazy" />
                    <img className="ds-hero-shot" src="/open-demat-account/img/app-ipo.png" alt="" width="440" height="794" loading="lazy" />
                    <img className="ds-hero-shot" src="/open-demat-account/img/app-fno.png" alt="" width="440" height="794" loading="lazy" />
                  </div>
                </div>
                <p className="ds-hero-get">
                  <img className="ds-hero-appicon" src="/open-demat-account/img/app-icon.png" alt="" width="40" height="40" loading="lazy" />
                  <span>
                    Get the app on
                    {' '}
                    <a className="ds-link" href="https://play.google.com/store/apps/details?id=com.indiabulls.securities" rel="noopener">Android</a>
                    {' '}
                    or
                    {' '}
                    <a className="ds-link" href="https://apps.apple.com/in/app/indiabulls-securities/id6774553361" rel="noopener">iOS</a>
                  </span>
                </p>
              </div>
              <dl className="ds-hero-facts">
                <div>
                  <dt>Account opening fee</dt>
                  <dd>₹0</dd>
                </div>
                <div>
                  <dt>Brokerage per order</dt>
                  <dd>₹11</dd>
                </div>
                <div>
                  <dt>Aadhaar e-KYC</dt>
                  <dd>Paperless</dd>
                </div>
                <div>
                  <dt>Registered broker</dt>
                  <dd>SEBI</dd>
                </div>
              </dl>
            </section>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#why-indiabulls">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Open Demat Account</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#why-indiabulls">Why us</a>
                  <a href="#how-to-open">Steps</a>
                  <a href="#documents">Documents</a>
                  <a href="#eligibility">Who can open</a>
                  <a href="#charges">Charges</a>
                  <a href="#what-is-demat">What is Demat</a>
                  <a href="#demat-vs-trading">Demat vs trading</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="why-indiabulls">
              <h2>Why Open a Demat Account with Indiabulls Securities</h2>
              <ul className="ds-features ds-features--web-4 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <div>
                    <h3>Flat ₹11 per executed order</h3>
                    <p>
                      {"The same brokerage on NSE and BSE equity and F&O, currency and MCX, or 2.5% of the trade value if that is lower. Statutory charges are extra."}
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--smartphone"></i>
                  </span>
                  <div>
                    <h3>One login on every device</h3>
                    <p>
                      Android and iOS apps, the web platform and a desktop terminal, with charts, an option chain and alerts built in.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--call"></i>
                  </span>
                  <div>
                    <h3>Relationship manager on request</h3>
                    <p>
                      On the assisted plan a dedicated relationship manager helps with research, orders and questions.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--lock"></i>
                  </span>
                  <div>
                    <h3>Margin trading at 14% a year</h3>
                    <p>
                      Buy more with the Margin Trading Facility at a flat 14% a year. Read the terms and the risks before you use it.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="how-to-open">
              <h2>How to Open a Demat Account Online in 4 Steps</h2>
              <p className="ds-prose">
                Everything happens online: nothing to print, no branch visit. Keep your PAN, Aadhaar-linked mobile and bank details handy.
              </p>
              <ol className="ds-steps">
                <li>
                  <div>
                    <svg className="ds-illo ds-illo--spot" viewBox="-78 -94 239 153" aria-hidden="true" focusable="false">
                      <path d="M-25.1 -87.5L30.3 -55.5L30.3 56.5L-25.1 24.5Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M38.1 -60L30.3 -55.5L30.3 56.5L38.1 52Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M-17.3 -92L38.1 -60L30.3 -55.5L-25.1 -87.5Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <g transform="matrix(0.8660 .5 0 1 -25.1 -87.5)">
                        <rect x="5" y="7" width="54" height="98" rx="6" className="ds-illo-face" />
                        <rect x="23" y="12" width="18" height="3" rx="1.5" className="ds-illo-bar" />
                        <rect x="9" y="44" width="10" height="14" rx="2.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                        <rect x="21" y="44" width="10" height="14" rx="2.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                        <rect x="33" y="44" width="10" height="14" rx="2.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                        <rect x="45" y="44" width="10" height="14" rx="2.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                        <rect x="9" y="82" width="46" height="12" rx="6" className="ds-illo-face" />
                      </g>
                      <path d="M44.1 -68h50a9 9 0 0 1 9 9v16a9 9 0 0 1-9 9h-36l-9 8v-8h-5a9 9 0 0 1-9-9v-16a9 9 0 0 1 9-9z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <circle cx="55.1" cy="-51" r="2.6" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <circle cx="66.1" cy="-51" r="2.6" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <circle cx="77.1" cy="-51" r="2.6" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <circle cx="88.1" cy="-51" r="2.6" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <circle cx="100.1" cy="-67" r="9" className="ds-illo-green" />
                      <path d="M96.1 -67l2.7 2.7 5.4 -5.4" className="ds-illo-tick" strokeWidth="2" />
                    </svg>
                    <b>Verify your mobile number</b>
                    <p>Enter your number and the one-time password sent by SMS. Under a minute.</p>
                  </div>
                </li>
                <li>
                  <div>
                    <svg className="ds-illo ds-illo--spot" viewBox="-67 3 152 97" aria-hidden="true" focusable="false">
                      <path d="M-64.1 42L22.5 92L22.5 97L-64.1 47Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M83.1 57L22.5 92L22.5 97L83.1 62Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M-3.5 7L83.1 57L22.5 92L-64.1 42Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <g transform="matrix(0.8660 .5 -0.8660 .5 -3.5 7)">
                        <rect x="8" y="14" width="28" height="36" rx="4" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                        <circle cx="22" cy="28" r="6" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                        <rect x="44" y="18" width="46" height="5" rx="2.5" className="ds-illo-bar" />
                        <rect x="44" y="30" width="46" height="5" rx="2.5" className="ds-illo-bar" />
                        <rect x="44" y="42" width="30" height="5" rx="2.5" className="ds-illo-bar" />
                      </g>
                      <path d="M32.4 73L32.4 77A19.6 11.3 0 0 0 71.6 77L71.6 73Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <ellipse cx="52" cy="73" rx="19.6" ry="11.3" className="ds-illo-green ds-illo-ln" strokeWidth="1.3" />
                      <path d="M46 73l4 4 9 -9" className="ds-illo-tick" strokeWidth="2.4" transform="matrix(1 0 0 .58 0 30.7)" />
                    </svg>
                    <b>Complete e-KYC</b>
                    <p>
                      Add your PAN, date of birth, email and bank details. Aadhaar OTP or DigiLocker confirms who you are, so nothing is couriered.
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <svg className="ds-illo ds-illo--spot" viewBox="-89 -7 167 107" aria-hidden="true" focusable="false">
                      <path d="M-86.6 49L-13.9 91L-13.9 96L-86.6 54Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M76.2 39L-13.9 91L-13.9 96L76.2 44Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M3.5 -3L76.2 39L-13.9 91L-86.6 49Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <g transform="matrix(0.8660 .5 -0.8660 .5 3.5 -3)">
                        <rect x="10" y="12" width="36" height="6" rx="3" className="ds-illo-bar" />
                        <rect x="10" y="26" width="64" height="5" rx="2.5" className="ds-illo-bar" />
                        <rect x="10" y="38" width="50" height="5" rx="2.5" className="ds-illo-bar" />
                        <path d="M14 78c6-12 9-12 10-4s4 6 7-1 5-6 6 0 3 4 7-2 6 2 8 3" className="ds-illo-sign" strokeWidth="2.2" />
                        <path d="M10 90h64" className="ds-illo-flow" strokeWidth="1" />
                      </g>
                      <path d="M-13.9 57L38.1 87L38.1 93L-13.9 63Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M43.3 84L38.1 87L38.1 93L43.3 90Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M-8.7 54L43.3 84L38.1 87L-13.9 57Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M-8.7 54L-13.9 57L-13.9 63L-21.7 53.5Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    </svg>
                    <b>Upload and e-sign</b>
                    <p>
                      {"Add a photo of your signature (and an income proof for F&O), choose your segments and e-sign with Aadhaar."}
                    </p>
                  </div>
                </li>
                <li>
                  <div>
                    <svg className="ds-illo ds-illo--spot" viewBox="-78 -29 179 114" aria-hidden="true" focusable="false">
                      <path d="M-60.6 29L22.5 77L22.5 83L-60.6 35Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M83.1 42L22.5 77L22.5 83L83.1 48Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M0 -6L83.1 42L22.5 77L-60.6 29Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M-20.8 -4L-5.2 5L-5.2 27L-20.8 18Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M10.4 -4L-5.2 5L-5.2 27L10.4 18Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M-5.2 -13L10.4 -4L-5.2 5L-20.8 -4Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M1.7 -9L17.3 0L17.3 40L1.7 31Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M32.9 -9L17.3 0L17.3 40L32.9 31Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M17.3 -18L32.9 -9L17.3 0L1.7 -9Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                      <path d="M24.2 -18L39.8 -9L39.8 53L24.2 44Z" className="ds-illo-green ds-illo-ln" strokeWidth="1.3" />
                      <path d="M55.4 -18L39.8 -9L39.8 53L55.4 44Z" className="ds-illo-green ds-illo-ln" strokeWidth="1.3" />
                      <path d="M39.8 -27L55.4 -18L39.8 -9L24.2 -18Z" className="ds-illo-green ds-illo-ln" strokeWidth="1.3" />
                    </svg>
                    <b>Start investing</b>
                    <p>
                      After the depository checks, your client ID and Demat (BO) ID arrive by email and you can place your first order.
                    </p>
                  </div>
                </li>
              </ol>
            </section>
            <section className="ds-section" id="documents">
              <h2>Documents Required to Open a Demat Account</h2>
              <p className="ds-prose">Keep these ready before you start. Photos from your phone are fine.</p>
              <ul className="ds-features ds-features--web-3 ds-features--plain">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--person"></i>
                  </span>
                  <div>
                    <h3>PAN card</h3>
                    <p>
                      Mandatory for every investor in India. Your name and date of birth must match your bank and Aadhaar records.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--home"></i>
                  </span>
                  <div>
                    <h3>Aadhaar or other address proof</h3>
                    <p>
                      Aadhaar is used for e-KYC. A passport, driving licence or voter ID also works as address proof.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--account-balance-wallet"></i>
                  </span>
                  <div>
                    <h3>Bank proof</h3>
                    <p>
                      A cancelled cheque, or a statement or passbook page with your name, account number and IFSC.
                    </p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--edit"></i>
                  </span>
                  <div>
                    <h3>Signature</h3>
                    <p>A clear photo of your signature on white paper, matching the one on your PAN.</p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--visibility"></i>
                  </span>
                  <div>
                    <h3>Photograph</h3>
                    <p>A clear, recent photo of yourself, taken as you sign up.</p>
                  </div>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--upload-file"></i>
                  </span>
                  <div>
                    <h3>{"Income proof (for F&O only)"}</h3>
                    <p>A 6-month bank statement, a recent salary slip or an ITR acknowledgement.</p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section ds-section--band" id="eligibility">
              <h2>Who Can Open a Demat Account</h2>
              <ul className="ds-features ds-features--web-4">
                <li>
                  <svg className="ds-illo ds-illo--icon" viewBox="-45 -46 99 99" aria-hidden="true" focusable="false">
                    <path d="M-36.4 -9L8.7 17L8.7 51L-36.4 25Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <path d="M45 -4L8.7 17L8.7 51L45 30Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <path d="M0 -30L45 -4L8.7 17L-36.4 -9Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <path d="M-36.4 -9L8.7 17L26.8 -17.5L-18.2 -43.5Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <path d="M45 -4L8.7 17L26.8 -17.5Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <g transform="matrix(0.8660 .5 0 1 -36.4 -9)">
                      <rect x="8" y="12" width="12" height="22" rx="2" className="ds-illo-green" />
                      <rect x="28" y="10" width="14" height="14" rx="2" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                    </g>
                  </svg>
                  <div>
                    <h3>Resident individuals</h3>
                    <p>
                      Any Indian resident aged 18 or over with a PAN, an Aadhaar-linked mobile number and a bank account.
                    </p>
                  </div>
                </li>
                <li>
                  <svg className="ds-illo ds-illo--icon" viewBox="-49 -53 100 100" aria-hidden="true" focusable="false">
                    <path d="M-46.8 1L-24.2 14L-24.2 40L-46.8 27Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <path d="M-1.7 1L-24.2 14L-24.2 40L-1.7 27Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <path d="M-24.2 -12L-1.7 1L-24.2 14L-46.8 1Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <g transform="matrix(0.8660 .5 0 1 -46.8 1)">
                      <text x="13" y="19" textAnchor="middle" className="ds-illo-ink" fontSize="16" fontWeight="700">A</text>
                    </g>
                    <path d="M3.5 2L26 15L26 41L3.5 28Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <path d="M48.5 2L26 15L26 41L48.5 28Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <path d="M26 -11L48.5 2L26 15L3.5 2Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <g transform="matrix(0.8660 .5 0 1 3.5 2)">
                      <text x="13" y="19" textAnchor="middle" className="ds-illo-ink" fontSize="16" fontWeight="700">B</text>
                    </g>
                    <path d="M-20.8 -34L1.7 -21L1.7 5L-20.8 -8Z" className="ds-illo-green ds-illo-ln" strokeWidth="1.3" />
                    <path d="M24.2 -34L1.7 -21L1.7 5L24.2 -8Z" className="ds-illo-green ds-illo-ln" strokeWidth="1.3" />
                    <path d="M1.7 -47L24.2 -34L1.7 -21L-20.8 -34Z" className="ds-illo-green ds-illo-ln" strokeWidth="1.3" />
                    <g transform="matrix(0.8660 .5 0 1 -20.8 -34)">
                      <text x="13" y="19" textAnchor="middle" className="ds-illo-ink" fontSize="16" fontWeight="700">C</text>
                    </g>
                  </svg>
                  <div>
                    <h3>Minors</h3>
                    <p>
                      {"Through a parent or guardian, who runs the account until the minor turns 18. Minors cannot trade F&O."}
                    </p>
                  </div>
                </li>
                <li>
                  <svg className="ds-illo ds-illo--icon" viewBox="-50 -64 99 99" aria-hidden="true" focusable="false">
                    <path d="M-22 14L-22 20A22 12.7 0 0 0 22 20L22 14Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <ellipse cx="0" cy="14" rx="22" ry="12.7" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <path d="M0 2v12" className="ds-illo-stroke" strokeWidth="3" />
                    <circle cx="0" cy="-26" r="32" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <ellipse cx="0" cy="-26" rx="32" ry="12.2" className="ds-illo-stroke ds-illo-faint" strokeWidth="1.3" />
                    <ellipse cx="0" cy="-26" rx="13.4" ry="32" className="ds-illo-stroke ds-illo-faint" strokeWidth="1.3" />
                    <path transform="translate(-11 -18) scale(1.25)" d="M0 0C0 0 -8 -7 -8 -12C-8 -17 -4 -20 0 -20C4 -20 8 -17 8 -12C8 -7 0 0 0 0Z" className="ds-illo-green ds-illo-ln" strokeWidth="1.3" />
                    <circle cx="-11" cy="-33" r="3" className="ds-illo-face" />
                  </svg>
                  <div>
                    <h3>NRIs</h3>
                    <p>
                      A repatriable account linked to an NRE bank account, or a non-repatriable one linked to an NRO account.
                    </p>
                  </div>
                </li>
                <li>
                  <svg className="ds-illo ds-illo--icon" viewBox="-64 -81 137 137" aria-hidden="true" focusable="false">
                    <path d="M-41.6 6L10.4 36L10.4 54L-41.6 24Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <path d="M52 12L10.4 36L10.4 54L52 30Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <path d="M0 -18L52 12L10.4 36L-41.6 6Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <g transform="matrix(0.8660 .5 0 1 -41.6 6)">
                      <rect x="24" y="4" width="13" height="14" rx="2" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                    </g>
                    <path d="M-24.2 -55L5.2 -38L5.2 26L-24.2 9Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <path d="M34.6 -55L5.2 -38L5.2 26L34.6 9Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <path d="M5.2 -72L34.6 -55L5.2 -38L-24.2 -55Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <g transform="matrix(0.8660 .5 0 1 -24.2 -55)">
                      <rect x="6" y="8" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="6" y="22" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="6" y="36" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="6" y="50" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="19" y="8" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="19" y="22" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="19" y="36" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="19" y="50" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                    </g>
                    <g transform="matrix(0.8660 -.5 0 1 5.2 -38)">
                      <rect x="6" y="8" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="6" y="22" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="6" y="36" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="6" y="50" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="19" y="8" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="19" y="22" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="19" y="36" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                      <rect x="19" y="50" width="9" height="9" rx="1.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                    </g>
                    <path d="M5.2 -55v-22" className="ds-illo-green" fill="none" strokeWidth="1.6" />
                    <path d="M5.2 -77l14 5 -14 5z" className="ds-illo-green" strokeWidth="1.3" />
                  </svg>
                  <div>
                    <h3>HUFs, companies and trusts</h3>
                    <p>
                      An HUF opens through its Karta; companies, firms and trusts with their registration documents.
                    </p>
                  </div>
                </li>
              </ul>
            </section>
            <section className="ds-section" id="charges">
              <h2>Demat Account Charges and AMC</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text" role="region" aria-label="Demat account charges at Indiabulls Securities" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Demat account charges at Indiabulls Securities</caption>
                    <thead>
                      <tr>
                        <th scope="col">Charge</th>
                        <th scope="col" className="ds-web-only">What it is</th>
                        <th scope="col">At Indiabulls Securities</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          Account opening
                          <small className="ds-phone-only">One-time fee to open the account</small>
                        </th>
                        <td className="ds-web-only">One-time fee to open the account</td>
                        <td>
                          <b>₹0</b>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Annual maintenance (AMC)
                          <small className="ds-phone-only">Fee to keep the Demat account</small>
                        </th>
                        <td className="ds-web-only">Fee to keep the Demat account</td>
                        <td>
                          <b>₹25</b>
                          {' '}
                          + GST a month (₹300 + GST a year)
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Brokerage
                          <small className="ds-phone-only">What the broker charges for each executed order</small>
                        </th>
                        <td className="ds-web-only">What the broker charges for each executed order</td>
                        <td>
                          <b>₹11</b>
                          {' '}
                          per executed order, or 2.5% if lower
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          DP transaction charge
                          <small className="ds-phone-only">Charged each time shares leave your Demat account on a sale</small>
                        </th>
                        <td className="ds-web-only">Charged each time shares leave your Demat account on a sale</td>
                        <td>
                          <b>₹20</b>
                          {' '}
                          + GST per transaction
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Statutory charges
                          <small className="ds-phone-only">STT, exchange and SEBI fees, GST and stamp duty</small>
                        </th>
                        <td className="ds-web-only">STT, exchange and SEBI fees, GST and stamp duty</td>
                        <td>Set by the government and the exchanges; the same at every broker</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                See the full tariff on the pricing page, or work out the cost of a trade with the
                {' '}
                <a className="ds-link" href="/calculators/brokerage-calculator">brokerage calculator</a>
                .
              </p>
            </section>
            <section className="ds-section ds-section--band ds-split" id="what-is-demat">
              <div className="ds-split-intro">
                <h2>What Is a Demat Account and How Does It Work?</h2>
                <p className="ds-prose">
                  A Demat (dematerialised) account holds your shares and other securities in electronic form, the way a bank account holds money. Shares you buy are credited to it; shares you sell are debited from it.
                </p>
                <p className="ds-prose">
                  India has two depositories, NSDL and CDSL. They keep Demat accounts through SEBI-registered depository participants such as Indiabulls Securities, which opens your Demat and trading accounts together.
                </p>
              </div>
              <div>
                <svg className="ds-illo ds-illo--wide" viewBox="-197 -155 424 283" aria-hidden="true" focusable="false">
                  <path d="M-83.1 -64L12.1 -9L12.1 103L-83.1 48Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                  <path d="M95.3 -57L12.1 -9L12.1 103L95.3 55Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                  <path d="M0 -112L95.3 -57L12.1 -9L-83.1 -64Z" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                  <g transform="matrix(0.8660 .5 0 1 -83.1 -64)">
                    <rect x="10" y="10" width="90" height="92" rx="8" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                    <circle cx="50" cy="56" r="21" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <circle cx="50" cy="56" r="8" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                    <rect x="82" y="42" width="7" height="28" rx="3.5" className="ds-illo-face ds-illo-ln" strokeWidth="1" />
                  </g>
                  <rect x="-188.3" y="-68.5" width="86.4" height="32" rx="16" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                  <text x="-145.1" y="-47.5" textAnchor="middle" className="ds-illo-ink" fontSize="14" fontWeight="600">Shares</text>
                  <rect x="114.1" y="-68.5" width="69.6" height="32" rx="16" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                  <text x="148.9" y="-47.5" textAnchor="middle" className="ds-illo-ink" fontSize="14" fontWeight="600">ETFs</text>
                  <rect x="-179.9" y="15.5" width="78" height="32" rx="16" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                  <text x="-140.9" y="36.5" textAnchor="middle" className="ds-illo-ink" fontSize="14" fontWeight="600">Bonds</text>
                  <rect x="114.1" y="15.5" width="103.2" height="32" rx="16" className="ds-illo-face ds-illo-ln" strokeWidth="1.3" />
                  <text x="165.7" y="36.5" textAnchor="middle" className="ds-illo-ink" fontSize="14" fontWeight="600">MF units</text>
                  <path transform="translate(6.1 -110.5) scale(1.1)" d="M0 -17L14 -11V0C14 9 7 15 0 19C-7 15 -14 9 -14 0V-11Z" className="ds-illo-green ds-illo-ln" strokeWidth="1.1" />
                  <path d="M-0.5 -110.5l4.4 5 8.8 -9.9" className="ds-illo-tick" strokeWidth="2.9" />
                </svg>
                <h3>From order to holding</h3>
                <ol className="ds-steps ds-steps--stack">
                  <li>
                    <div>
                      <b>You place an order</b>
                      <p>On the app or web, through your trading account.</p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>The exchange matches it</b>
                      <p>NSE or BSE pairs it with a seller or buyer and confirms the trade.</p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>The depository settles it</b>
                      <p>
                        On the next working day (T+1) NSDL or CDSL moves the shares to the buyer's Demat account.
                      </p>
                    </div>
                  </li>
                  <li>
                    <div>
                      <b>Your holdings update</b>
                      <p>The shares show in your holdings, ready to hold, pledge or sell.</p>
                    </div>
                  </li>
                </ol>
              </div>
            </section>
            <section className="ds-section" id="demat-vs-trading">
              <h2>Demat Account vs Trading Account vs Bank Account</h2>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text" role="region" aria-label="Demat, trading and bank accounts compared" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Demat, trading and bank accounts compared</caption>
                    <thead>
                      <tr>
                        <th scope="col">Account</th>
                        <th scope="col" className="ds-web-only">What it does</th>
                        <th scope="col">What it holds</th>
                        <th scope="col">Who keeps it</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          Demat account
                          <small className="ds-phone-only">Holds your securities</small>
                        </th>
                        <td className="ds-web-only">Holds your securities</td>
                        <td>Shares, ETFs, bonds, mutual fund units</td>
                        <td>NSDL or CDSL, through a depository participant</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Trading account
                          <small className="ds-phone-only">Places buy and sell orders</small>
                        </th>
                        <td className="ds-web-only">Places buy and sell orders</td>
                        <td>Nothing; it links you to the exchange</td>
                        <td>Your stock broker</td>
                      </tr>
                      <tr>
                        <th scope="row">
                          Bank account
                          <small className="ds-phone-only">Holds your money</small>
                        </th>
                        <td className="ds-web-only">Holds your money</td>
                        <td>Cash</td>
                        <td>Your bank</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="ds-asof">
                To invest in shares you use all three: the bank account pays, the trading account places the order and the Demat account holds the shares.
              </p>
            </section>
            <section className="ds-section ds-section--band" id="invest">
              <h2>What You Can Invest in with One Demat Account</h2>
              <p className="ds-prose">Stocks, funds, IPOs and more from one account and one login.</p>
              <ul className="ds-features ds-features--compact">
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--show-chart"></i>
                  </span>
                  <span>Stocks</span>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--candlestick-chart"></i>
                  </span>
                  <span>Futures and options</span>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--pie-chart"></i>
                  </span>
                  <span>Mutual funds</span>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--bar-chart"></i>
                  </span>
                  <span>ETFs</span>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--event"></i>
                  </span>
                  <span>IPOs</span>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--shield"></i>
                  </span>
                  <span>Government bonds</span>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--monitoring"></i>
                  </span>
                  <span>Commodities</span>
                </li>
                <li>
                  <span className="ds-features-icon" aria-hidden="true">
                    <i className="ds-icon ds-icon--add-circle"></i>
                  </span>
                  <span>NFOs</span>
                </li>
              </ul>
            </section>
            <section className="ds-section ds-split" id="faq">
              <div className="ds-split-intro">
                <h2>Demat Account FAQs</h2>
                <p className="ds-prose">
                  Quick answers to what people ask before they open an account. Still unsure? Call us on 022-61446300 or visit
                  {' '}
                  <a className="ds-link" href="/support">Help and Support</a>
                  .
                </p>
              </div>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>Is it free to open a Demat account with Indiabulls Securities?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. There is no account opening fee. The account carries an AMC of ₹25 + GST a month and a DP charge of ₹20 + GST per transaction when shares are sold, as listed on the pricing page.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the annual maintenance charge (AMC)?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A fee for keeping your Demat account: ₹25 + GST a month, or ₹300 + GST a year. The full tariff is on the pricing page; a Basic Services Demat Account has a lower charge.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How long does it take for the account to become active?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      The form takes about 10 minutes. The account is usually active within a working day after your KYC is verified.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What if my Aadhaar is not linked to my mobile number?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      You can still apply, but identity is then checked from your documents and the form may need a physical signature, so it takes longer. Linking your mobile to Aadhaar makes it quicker.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I open a Demat account without a bank account?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. A bank account in your name pays for what you buy and receives sale proceeds and dividends.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can an NRI open a Demat account, and which bank account is linked?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. A repatriable account is linked to an NRE bank account and a non-repatriable one to an NRO account. Buying shares on a repatriable basis also needs a PIS permission from your bank.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I open a Demat account for my child?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      {"Yes. A parent or guardian opens and runs it until the child turns 18, then the account is converted with the child's own KYC. Minors cannot trade F&O."}
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can a Demat account be held jointly?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes, by up to three holders. The first holder is the main account holder for tax and the trading account.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is a nominee mandatory?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      You must either add a nominee or opt out with a signed declaration. You can change the nominee later in the app.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What are the types of Demat account?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A regular Demat account for resident Indians; a Basic Services Demat Account (BSDA) for small holdings; and, for NRIs, a repatriable account linked to an NRE bank account or a non-repatriable one linked to an NRO account.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is a Basic Services Demat Account (BSDA)?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A low-cost Demat account for individuals with only one Demat account and holdings up to ₹10 lakh. SEBI caps its yearly charge: nil up to ₹4 lakh and ₹100 a year from ₹4 lakh to ₹10 lakh.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Do I need a Demat account for an IPO or a mutual fund SIP?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      For an IPO, yes: allotted shares are credited to your Demat account. For a mutual fund SIP it is optional; units can also be held in statement form.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I have more than one Demat account?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes, with different depository participants. All of them are linked to your PAN.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I move shares from another broker?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Use CDSL Easiest or NSDL Speed-e to transfer online, or give a delivery instruction slip to your old broker with your new BO ID.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Where do I find my BO ID and DP ID?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Both are in your welcome email and app profile. On CDSL the first 8 digits of the 16-digit BO ID are the DP ID; on NSDL the DP ID starts with "IN".
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Do I have to sign a DDPI to sell shares?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No, it is optional. Without a DDPI you approve each sale with your TPIN and an OTP (e-DIS).
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How do I check my application status?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Log in to the onboarding page with your mobile number, or call customer service on 022-61446300.
                    </p>
                  </div>
                </details>
              </div>
            </section>
            <aside className="ds-cta ds-cta--inline ds-cta--band" aria-label="Open a demat account">
              <div>
                <h2>Open your free Demat account today</h2>
                <p>
                  Paperless KYC in about 10 minutes, no opening fee and a flat ₹11 per executed order.
                </p>
              </div>
              <a className="ds-button ds-button--primary" href="https://stocks-onboarding.indiabullssecurities.com" rel="noopener">Open free Demat account</a>
            </aside>
            <p className="ds-link-list">
              <span>Also see:</span>
              <a className="ds-link" href="/pricing">Pricing and charges</a>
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
                <span aria-current="page">Open Demat Account</span>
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
          <small>Free Demat account</small>
          <b>₹0 opening fee</b>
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
