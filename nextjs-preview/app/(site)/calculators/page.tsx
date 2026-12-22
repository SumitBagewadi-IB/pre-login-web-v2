import type { Metadata, Viewport } from 'next';
import { Header } from '@/components/Header';
import { PageScripts } from '@/components/PageScripts';

// Source: calculators/index.html  (preview address /calculators/)
export const metadata: Metadata = {
  title: "Financial Calculators: SIP, Lumpsum, EMI and More | Indiabulls",
  description: "Free financial calculators from Indiabulls Securities: SIP, lumpsum, FD, RD, PPF, EMI, brokerage, margin and more, for banks and fund houses too.",
  robots: {
    index: true,
    follow: true,
    "max-image-preview": "large",
    "max-snippet": -1,
  },
  alternates: {
    canonical: "https://www.indiabullssecurities.com/calculators",
    languages: {
      "en-in": "https://www.indiabullssecurities.com/calculators",
      "x-default": "https://www.indiabullssecurities.com/calculators",
    },
  },
  openGraph: {
    type: "website",
    siteName: "Indiabulls Securities",
    locale: "en_IN",
    title: "Financial Calculators | Indiabulls Securities",
    description: "Free financial calculators from Indiabulls Securities: SIP, lumpsum, FD, RD, PPF, EMI, brokerage, margin and more, for banks and fund houses too.",
    url: "https://www.indiabullssecurities.com/calculators",
  },
  twitter: {
    card: "summary",
    title: "Financial Calculators | Indiabulls Securities",
    description: "Free financial calculators from Indiabulls Securities: SIP, lumpsum, FD, RD, PPF, EMI, brokerage, margin and more, for banks and fund houses too.",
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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: "{\n \"@context\": \"https://schema.org\",\n \"@graph\": [\n  {\n   \"@type\": \"Organization\",\n   \"@id\": \"https://www.indiabullssecurities.com/#org\",\n   \"name\": \"Indiabulls Securities Limited\",\n   \"url\": \"https://www.indiabullssecurities.com/\",\n   \"logo\": \"https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg\"\n  },\n  {\n   \"@type\": \"CollectionPage\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators#page\",\n   \"url\": \"https://www.indiabullssecurities.com/calculators\",\n   \"name\": \"Financial Calculators: SIP, Lumpsum, EMI and More | Indiabulls\",\n   \"description\": \"Free financial calculators from Indiabulls Securities: SIP, lumpsum, FD, RD, PPF, EMI, brokerage, margin and more, for banks and fund houses too.\",\n   \"inLanguage\": \"en-IN\",\n   \"dateModified\": \"2026-12-17T10:00:00+05:30\",\n   \"publisher\": {\n    \"@id\": \"https://www.indiabullssecurities.com/#org\"\n   },\n   \"breadcrumb\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators#crumbs\"\n   },\n   \"mainEntity\": {\n    \"@id\": \"https://www.indiabullssecurities.com/calculators#list\"\n   }\n  },\n  {\n   \"@type\": \"ItemList\",\n   \"name\": \"Calculators\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"SIP Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/sip-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Step-Up SIP Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/step-up-sip-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 3,\n     \"name\": \"Lumpsum Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/lumpsum-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 4,\n     \"name\": \"SWP Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/swp-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 5,\n     \"name\": \"CAGR Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/cagr-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 6,\n     \"name\": \"Goal Planning Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/goal-planning-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 7,\n     \"name\": \"Retirement Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/retirement-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 8,\n     \"name\": \"Inflation Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/inflation-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 9,\n     \"name\": \"FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 10,\n     \"name\": \"RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 11,\n     \"name\": \"PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 12,\n     \"name\": \"Simple Interest Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/simple-interest-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 13,\n     \"name\": \"Compound Interest Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/compound-interest-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 14,\n     \"name\": \"EPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/epf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 15,\n     \"name\": \"NPS Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/nps-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 16,\n     \"name\": \"Sukanya Samriddhi Yojana Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/sukanya-samriddhi-yojana-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 17,\n     \"name\": \"Flat vs Reducing Rate Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/flat-vs-reducing-rate-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 18,\n     \"name\": \"EMI Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/emi-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 19,\n     \"name\": \"Home Loan EMI Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/home-loan-emi-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 20,\n     \"name\": \"Car Loan EMI Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/car-loan-emi-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 21,\n     \"name\": \"Personal Loan EMI Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/personal-loan-emi-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 22,\n     \"name\": \"Brokerage Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/brokerage-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 23,\n     \"name\": \"F&O Margin Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/margin-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 24,\n     \"name\": \"Greeks Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/greeks-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 25,\n     \"name\": \"Stock Average Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/stock-average-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 26,\n     \"name\": \"Gratuity Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/gratuity-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 27,\n     \"name\": \"Income Tax Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/income-tax-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 28,\n     \"name\": \"HRA Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/hra-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 29,\n     \"name\": \"GST Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/gst-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 30,\n     \"name\": \"Mutual Fund Returns Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/mutual-fund-returns-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 31,\n     \"name\": \"XIRR Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/xirr-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 32,\n     \"name\": \"ROI Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/roi-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 33,\n     \"name\": \"IRR Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/irr-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 34,\n     \"name\": \"Future Value Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/future-value-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 35,\n     \"name\": \"FIRE Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/fire-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 36,\n     \"name\": \"NSC Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/nsc-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 37,\n     \"name\": \"SCSS Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/scss-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 38,\n     \"name\": \"Post Office MIS Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/post-office-mis-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 39,\n     \"name\": \"MTF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/mtf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 40,\n     \"name\": \"Option Value Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/option-value-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 41,\n     \"name\": \"Position Size Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/position-size-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 42,\n     \"name\": \"ELSS Tax Saving Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/elss-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 43,\n     \"name\": \"In-Hand Salary Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/in-hand-salary-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 44,\n     \"name\": \"TDS Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/tds-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 45,\n     \"name\": \"SBI Mutual Fund SIP Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/sbi-sip-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 46,\n     \"name\": \"HDFC Mutual Fund SIP Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/hdfc-sip-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 47,\n     \"name\": \"ICICI Prudential SIP Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/icici-sip-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 48,\n     \"name\": \"Axis Mutual Fund SIP Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/axis-sip-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 49,\n     \"name\": \"Kotak Mutual Fund SIP Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/kotak-sip-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 50,\n     \"name\": \"Nippon India SIP Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/nippon-india-sip-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 51,\n     \"name\": \"Tata Mutual Fund SIP Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/tata-sip-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 52,\n     \"name\": \"UTI Mutual Fund SIP Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/uti-sip-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 53,\n     \"name\": \"Mirae Asset SIP Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/mirae-asset-sip-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 54,\n     \"name\": \"Aditya Birla SIP Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/aditya-birla-sip-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 55,\n     \"name\": \"SBI FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/sbi-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 56,\n     \"name\": \"HDFC Bank FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/hdfc-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 57,\n     \"name\": \"ICICI Bank FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/icici-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 58,\n     \"name\": \"Axis Bank FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/axis-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 59,\n     \"name\": \"Kotak Bank FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 60,\n     \"name\": \"Post Office FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/post-office-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 61,\n     \"name\": \"PNB FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/pnb-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 62,\n     \"name\": \"Bank of Baroda FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/bank-of-baroda-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 63,\n     \"name\": \"Canara Bank FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/canara-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 64,\n     \"name\": \"Union Bank of India FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/union-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 65,\n     \"name\": \"Bank of India FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/bank-of-india-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 66,\n     \"name\": \"Indian Bank FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/indian-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 67,\n     \"name\": \"IDBI Bank FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/idbi-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 68,\n     \"name\": \"Yes Bank FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/yes-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 69,\n     \"name\": \"UCO Bank FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/uco-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 70,\n     \"name\": \"IOB FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/iob-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 71,\n     \"name\": \"Central Bank of India FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/central-bank-of-india-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 72,\n     \"name\": \"IDFC First Bank FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/idfc-first-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 73,\n     \"name\": \"IndusInd Bank FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/indusind-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 74,\n     \"name\": \"RBL Bank FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/rbl-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 75,\n     \"name\": \"Equitas Bank FD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/equitas-bank-fd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 76,\n     \"name\": \"SBI RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/sbi-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 77,\n     \"name\": \"HDFC Bank RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/hdfc-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 78,\n     \"name\": \"ICICI Bank RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/icici-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 79,\n     \"name\": \"Axis Bank RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/axis-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 80,\n     \"name\": \"Kotak Bank RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 81,\n     \"name\": \"Post Office RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/post-office-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 82,\n     \"name\": \"PNB RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/pnb-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 83,\n     \"name\": \"Bank of Baroda RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/bank-of-baroda-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 84,\n     \"name\": \"Canara Bank RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/canara-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 85,\n     \"name\": \"Union Bank of India RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/union-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 86,\n     \"name\": \"Bank of India RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/bank-of-india-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 87,\n     \"name\": \"Indian Bank RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/indian-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 88,\n     \"name\": \"IDBI Bank RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/idbi-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 89,\n     \"name\": \"Yes Bank RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/yes-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 90,\n     \"name\": \"UCO Bank RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/uco-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 91,\n     \"name\": \"IOB RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/iob-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 92,\n     \"name\": \"Central Bank of India RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/central-bank-of-india-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 93,\n     \"name\": \"IDFC First Bank RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/idfc-first-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 94,\n     \"name\": \"IndusInd Bank RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/indusind-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 95,\n     \"name\": \"RBL Bank RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/rbl-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 96,\n     \"name\": \"Equitas Bank RD Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/equitas-bank-rd-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 97,\n     \"name\": \"SBI PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/sbi-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 98,\n     \"name\": \"HDFC Bank PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/hdfc-bank-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 99,\n     \"name\": \"ICICI Bank PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/icici-bank-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 100,\n     \"name\": \"Axis Bank PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/axis-bank-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 101,\n     \"name\": \"Kotak Bank PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/kotak-bank-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 102,\n     \"name\": \"Post Office PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/post-office-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 103,\n     \"name\": \"PNB PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/pnb-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 104,\n     \"name\": \"Bank of Baroda PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/bank-of-baroda-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 105,\n     \"name\": \"Canara Bank PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/canara-bank-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 106,\n     \"name\": \"Union Bank of India PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/union-bank-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 107,\n     \"name\": \"Bank of India PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/bank-of-india-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 108,\n     \"name\": \"Indian Bank PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/indian-bank-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 109,\n     \"name\": \"IDBI Bank PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/idbi-bank-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 110,\n     \"name\": \"Yes Bank PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/yes-bank-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 111,\n     \"name\": \"UCO Bank PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/uco-bank-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 112,\n     \"name\": \"IOB PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/iob-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 113,\n     \"name\": \"Central Bank of India PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/central-bank-of-india-ppf-calculator\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 114,\n     \"name\": \"Bank of Maharashtra PPF Calculator\",\n     \"url\": \"https://www.indiabullssecurities.com/calculators/bank-of-maharashtra-ppf-calculator\"\n    }\n   ],\n   \"@id\": \"https://www.indiabullssecurities.com/calculators#list\"\n  },\n  {\n   \"@type\": \"BreadcrumbList\",\n   \"@id\": \"https://www.indiabullssecurities.com/calculators#crumbs\",\n   \"itemListElement\": [\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 1,\n     \"name\": \"Home\",\n     \"item\": \"https://www.indiabullssecurities.com/\"\n    },\n    {\n     \"@type\": \"ListItem\",\n     \"position\": 2,\n     \"name\": \"Calculators\",\n     \"item\": \"https://www.indiabullssecurities.com/calculators\"\n    }\n   ]\n  },\n  {\n   \"@type\": \"FAQPage\",\n   \"mainEntity\": [\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Are these calculators free?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. Every calculator is free, needs no sign-in and runs in your browser, so the numbers you enter stay on your device.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How accurate are the results?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"They are exact for the inputs and the method each page describes, but they are estimates of the future. Returns are assumptions you choose, and taxes, fees and costs are left out unless a page says it includes them.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Which calculator should I start with?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"To invest a fixed amount every month, use the SIP calculator. For a sum you have now, use the lumpsum calculator. To compare loans, use the EMI calculator, and to know the cost of a trade before you place it, use the brokerage calculator.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What return rate should I enter?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"There is no right number and returns are never guaranteed. Try a cautious rate, a middle one and a hopeful one, and plan so the cautious case still meets your goal.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"What is the best investment calculator for a mutual fund?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"For a mutual fund, start with the SIP calculator for a monthly investment, the lumpsum calculator for a one-time amount, the step-up SIP calculator if your investment will rise each year and the SWP calculator for a monthly income. The CAGR calculator measures the return a fund has given.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Which calculators help me compare a deposit, a SIP and a loan?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Use the FD, RD and PPF calculators for fixed-return savings, the SIP and lumpsum calculators for market-linked investing and the EMI calculator for what a loan will cost each month. Putting the same amount and years into each shows how they differ.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"How is a SIP different from a lumpsum?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"A SIP invests a fixed amount every month, so you invest from your income and your average cost evens out. A lumpsum invests the whole amount at once, so all of it starts earning from day one. Each page has a table that compares the two.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Do these calculators include tax and charges?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"No. They show the value before tax, exit loads and fund expenses, so that you can compare plans on the same footing. Your return after tax and charges will be lower.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Is there an FD, RD, PPF or SIP calculator for my bank or fund house?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Yes. There is a page for each of 21 banks and the Post Office (FD, RD and PPF, for the banks listed) and for ten fund houses (SIP). They use the same calculation as the main calculators, so you type in the rate your bank or scheme gives. They do not show any bank’s or fund’s own rates or returns.\"\n     }\n    },\n    {\n     \"@type\": \"Question\",\n     \"name\": \"Can I rely on the results for a decision?\",\n     \"acceptedAnswer\": {\n      \"@type\": \"Answer\",\n      \"text\": \"Use them to compare options and size a plan. For a financial decision, check the terms of the product and, if you need it, speak to a qualified adviser.\"\n     }\n    }\n   ]\n  }\n ]\n}" }} />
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
                  <span aria-current="page">Calculators</span>
                </li>
              </ol>
            </nav>
            <section id="top" aria-label="Calculators">
              <div className="ds-price-block">
                <h1 className="ds-price-block-title">
                  Calculators
                  {' '}
                  <span>to Plan, Invest and Trade</span>
                </h1>
                <p className="ds-price-block-lead">
                  Free tools to estimate returns, plan withdrawals, compare loans and know the cost of a trade. Choose a calculator, change the numbers and read the answer.
                </p>
              </div>
            </section>
            <div className="ds-secbar ds-secbar--plain" data-ds-watch="#calc-list">
              <div className="ds-wrap ds-secbar-in">
                <div className="ds-secbar-id" aria-hidden="true">
                  <b>Calculators</b>
                </div>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="-1" aria-label="Scroll sections left">
                  <i className="ds-icon ds-icon--chevron-left" aria-hidden="true"></i>
                </button>
                <nav className="ds-secbar-list" aria-label="Sections of this page">
                  <a href="#invest">Investing</a>
                  <a href="#save">Savings</a>
                  <a href="#loans">Loans</a>
                  <a href="#trade">Trading</a>
                  <a href="#tax">Tax</a>
                  <a href="#funds">Fund house SIP calculators</a>
                  <a href="#fd">Bank</a>
                  <a href="#rd">Bank</a>
                  <a href="#ppf">Bank</a>
                  <a href="#choose">Which one</a>
                  <a href="#faq">FAQs</a>
                </nav>
                <button className="ds-secbar-arrow" type="button" hidden data-dir="1" aria-label="Scroll sections right">
                  <i className="ds-icon ds-icon--chevron-right" aria-hidden="true"></i>
                </button>
              </div>
            </div>
            <section className="ds-section" id="find">
              <h2 className="ds-sr-only">Find a calculator</h2>
              <div className="ds-chips" data-ds-chipfilter="#calc-list" role="group" aria-label="Filter calculators by type">
                <button type="button" aria-pressed="true" data-value="all">All</button>
                <button type="button" aria-pressed="false" data-value="invest">Investing and planning</button>
                <button type="button" aria-pressed="false" data-value="save">Savings and pensions</button>
                <button type="button" aria-pressed="false" data-value="loans">Loans</button>
                <button type="button" aria-pressed="false" data-value="trade">Trading</button>
                <button type="button" aria-pressed="false" data-value="tax">Tax and salary</button>
                <button type="button" aria-pressed="false" data-value="funds">Fund house SIP calculators</button>
                <button type="button" aria-pressed="false" data-value="fd">Bank and Post Office FD calculators</button>
                <button type="button" aria-pressed="false" data-value="rd">Bank and Post Office RD calculators</button>
                <button type="button" aria-pressed="false" data-value="ppf">Bank and Post Office PPF calculators</button>
              </div>
            </section>
            <div id="calc-list">
              <section className="ds-section" id="invest" data-ds-filter-group="">
                <h2>Investing and planning</h2>
                <p className="ds-prose">Estimate growth, plan withdrawals and size a goal.</p>
                <ul className="ds-calculator-grid">
                  <li data-filter="invest">
                    <a href="/calculators/sip-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--calendar-month"></i>
                      </span>
                      <div>
                        <h3>SIP Calculator</h3>
                        <p>Estimate what a monthly SIP could grow to.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="invest">
                    <a href="/calculators/step-up-sip-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--arrow-upward"></i>
                      </span>
                      <div>
                        <h3>Step-Up SIP Calculator</h3>
                        <p>See what raising your SIP every year adds.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="invest">
                    <a href="/calculators/lumpsum-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--bar-chart"></i>
                      </span>
                      <div>
                        <h3>Lumpsum Calculator</h3>
                        <p>Estimate the value of a one-time investment.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="invest">
                    <a href="/calculators/swp-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--download"></i>
                      </span>
                      <div>
                        <h3>SWP Calculator</h3>
                        <p>Plan monthly withdrawals and see how long the money lasts.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="invest">
                    <a href="/calculators/cagr-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--show-chart"></i>
                      </span>
                      <div>
                        <h3>CAGR Calculator</h3>
                        <p>Find the yearly growth rate between two values.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="invest">
                    <a href="/calculators/goal-planning-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--star"></i>
                      </span>
                      <div>
                        <h3>Goal Planning Calculator</h3>
                        <p>Find the SIP or lumpsum a goal needs, adjusted for inflation.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="invest">
                    <a href="/calculators/retirement-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--schedule"></i>
                      </span>
                      <div>
                        <h3>Retirement Calculator</h3>
                        <p>Estimate the corpus you need and the SIP that builds it.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="invest">
                    <a href="/calculators/inflation-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--monitoring"></i>
                      </span>
                      <div>
                        <h3>Inflation Calculator</h3>
                        <p>See what rising prices do to the value of money.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="invest">
                    <a href="/calculators/mutual-fund-returns-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--pie-chart"></i>
                      </span>
                      <div>
                        <h3>Mutual Fund Returns Calculator</h3>
                        <p>
                          Find the annualised return on a SIP or lumpsum from what you put in and what it is worth.
                        </p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="invest">
                    <a href="/calculators/xirr-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>XIRR Calculator</h3>
                        <p>Find the annualised return when you invest on different dates.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="invest">
                    <a href="/calculators/roi-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--arrow-upward"></i>
                      </span>
                      <div>
                        <h3>ROI Calculator</h3>
                        <p>Work out the return on an investment and its yearly rate.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="invest">
                    <a href="/calculators/irr-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--show-chart"></i>
                      </span>
                      <div>
                        <h3>IRR Calculator</h3>
                        <p>Find the internal rate of return of a series of cash flows.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="invest">
                    <a href="/calculators/future-value-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--schedule"></i>
                      </span>
                      <div>
                        <h3>Future Value Calculator</h3>
                        <p>See what a sum and a monthly addition grow to at a given rate.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="invest">
                    <a href="/calculators/fire-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--monitoring"></i>
                      </span>
                      <div>
                        <h3>FIRE Calculator</h3>
                        <p>Estimate how long until you can live off your savings.</p>
                      </div>
                    </a>
                  </li>
                </ul>
              </section>
              <section className="ds-section" id="save" data-ds-filter-group="">
                <h2>Savings and pensions</h2>
                <p className="ds-prose">Fixed-return schemes, provident funds and pensions.</p>
                <ul className="ds-calculator-grid">
                  <li data-filter="save">
                    <a href="/calculators/fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>FD Calculator</h3>
                        <p>Work out the maturity value of a fixed deposit.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="save">
                    <a href="/calculators/rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>RD Calculator</h3>
                        <p>Work out the maturity value of a recurring deposit.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="save">
                    <a href="/calculators/ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>PPF Calculator</h3>
                        <p>Estimate the maturity value of a Public Provident Fund account.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="save">
                    <a href="/calculators/simple-interest-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--bar-chart"></i>
                      </span>
                      <div>
                        <h3>Simple Interest Calculator</h3>
                        <p>Work out the interest and total amount at a simple rate.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="save">
                    <a href="/calculators/compound-interest-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--show-chart"></i>
                      </span>
                      <div>
                        <h3>Compound Interest Calculator</h3>
                        <p>See how interest on interest grows a sum over the years.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="save">
                    <a href="/calculators/epf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--account-balance-wallet"></i>
                      </span>
                      <div>
                        <h3>EPF Calculator</h3>
                        <p>Estimate your provident fund corpus from salary and contributions.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="save">
                    <a href="/calculators/nps-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--pie-chart"></i>
                      </span>
                      <div>
                        <h3>NPS Calculator</h3>
                        <p>Estimate your NPS corpus, lumpsum and monthly pension.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="save">
                    <a href="/calculators/sukanya-samriddhi-yojana-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--person"></i>
                      </span>
                      <div>
                        <h3>Sukanya Samriddhi Yojana Calculator</h3>
                        <p>Estimate the maturity value of a Sukanya Samriddhi account.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="save">
                    <a href="/calculators/nsc-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>NSC Calculator</h3>
                        <p>Estimate the maturity value of a National Savings Certificate.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="save">
                    <a href="/calculators/scss-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--person"></i>
                      </span>
                      <div>
                        <h3>SCSS Calculator</h3>
                        <p>Work out the quarterly interest on a Senior Citizens Savings Scheme deposit.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="save">
                    <a href="/calculators/post-office-mis-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--calendar-month"></i>
                      </span>
                      <div>
                        <h3>Post Office MIS Calculator</h3>
                        <p>Work out the monthly income from a Post Office Monthly Income Scheme deposit.</p>
                      </div>
                    </a>
                  </li>
                </ul>
              </section>
              <section className="ds-section" id="loans" data-ds-filter-group="">
                <h2>Loans</h2>
                <p className="ds-prose">The monthly instalment and the interest on a loan.</p>
                <ul className="ds-calculator-grid">
                  <li data-filter="loans">
                    <a href="/calculators/flat-vs-reducing-rate-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--tune"></i>
                      </span>
                      <div>
                        <h3>Flat vs Reducing Rate Calculator</h3>
                        <p>Convert a flat interest rate into the reducing balance rate you really pay.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="loans">
                    <a href="/calculators/emi-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--apartment"></i>
                      </span>
                      <div>
                        <h3>EMI Calculator</h3>
                        <p>Find the EMI, total interest and year-wise schedule of a loan.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="loans">
                    <a href="/calculators/home-loan-emi-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--home"></i>
                      </span>
                      <div>
                        <h3>Home Loan EMI Calculator</h3>
                        <p>Work out the EMI and interest on a home loan.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="loans">
                    <a href="/calculators/car-loan-emi-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--tune"></i>
                      </span>
                      <div>
                        <h3>Car Loan EMI Calculator</h3>
                        <p>Work out the EMI and interest on a car loan.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="loans">
                    <a href="/calculators/personal-loan-emi-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--account-balance-wallet"></i>
                      </span>
                      <div>
                        <h3>Personal Loan EMI Calculator</h3>
                        <p>Work out the EMI and interest on a personal loan.</p>
                      </div>
                    </a>
                  </li>
                </ul>
              </section>
              <section className="ds-section" id="trade" data-ds-filter-group="">
                <h2>Trading</h2>
                <p className="ds-prose">Know the charges and margin before you trade.</p>
                <ul className="ds-calculator-grid">
                  <li data-filter="trade">
                    <a href="/calculators/brokerage-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--candlestick-chart"></i>
                      </span>
                      <div>
                        <h3>Brokerage Calculator</h3>
                        <p>See every charge on a trade, from STT to GST, before you place it.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="trade">
                    <a href="/calculators/margin-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--tune"></i>
                      </span>
                      <div>
                        <h3>{"F&O Margin Calculator"}</h3>
                        <p>Estimate the SPAN and exposure margin for futures and options.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="trade">
                    <a href="/calculators/greeks-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--bar-chart"></i>
                      </span>
                      <div>
                        <h3>Greeks Calculator</h3>
                        <p>Compute delta, gamma, theta, vega and rho for an option.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="trade">
                    <a href="/calculators/stock-average-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--show-chart"></i>
                      </span>
                      <div>
                        <h3>Stock Average Calculator</h3>
                        <p>Find your average buy price across several purchases.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="trade">
                    <a href="/calculators/mtf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--tune"></i>
                      </span>
                      <div>
                        <h3>MTF Calculator</h3>
                        <p>
                          See the interest and the profit or loss on a trade funded with the Margin Trading Facility.
                        </p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="trade">
                    <a href="/calculators/option-value-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--monitoring"></i>
                      </span>
                      <div>
                        <h3>Option Value Calculator</h3>
                        <p>
                          Price a call or a put and see its intrinsic value, its time value and its break-even.
                        </p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="trade">
                    <a href="/calculators/position-size-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>Position Size Calculator</h3>
                        <p>Work out how many units to buy or sell for the risk you can afford.</p>
                      </div>
                    </a>
                  </li>
                </ul>
              </section>
              <section className="ds-section" id="tax" data-ds-filter-group="">
                <h2>Tax and salary</h2>
                <p className="ds-prose">Income tax, rent allowance and GST.</p>
                <ul className="ds-calculator-grid">
                  <li data-filter="tax">
                    <a href="/calculators/gratuity-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--person"></i>
                      </span>
                      <div>
                        <h3>Gratuity Calculator</h3>
                        <p>Work out the gratuity you could receive from your salary and years of service.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="tax">
                    <a href="/calculators/income-tax-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--newspaper"></i>
                      </span>
                      <div>
                        <h3>Income Tax Calculator</h3>
                        <p>Compare your tax under the old and new regimes.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="tax">
                    <a href="/calculators/hra-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--home"></i>
                      </span>
                      <div>
                        <h3>HRA Calculator</h3>
                        <p>Find how much of your house rent allowance is tax-exempt.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="tax">
                    <a href="/calculators/gst-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--newspaper"></i>
                      </span>
                      <div>
                        <h3>GST Calculator</h3>
                        <p>Add or remove GST from an amount and see the split.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="tax">
                    <a href="/calculators/elss-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--check-circle"></i>
                      </span>
                      <div>
                        <h3>ELSS Tax Saving Calculator</h3>
                        <p>See the tax an ELSS investment saves and what it could grow to.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="tax">
                    <a href="/calculators/in-hand-salary-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--account-balance-wallet"></i>
                      </span>
                      <div>
                        <h3>In-Hand Salary Calculator</h3>
                        <p>Turn a yearly CTC into the monthly salary you take home.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="tax">
                    <a href="/calculators/tds-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--download"></i>
                      </span>
                      <div>
                        <h3>TDS Calculator</h3>
                        <p>Work out the TDS on a payment and the amount that reaches the person paid.</p>
                      </div>
                    </a>
                  </li>
                </ul>
              </section>
              <section className="ds-section" id="funds" data-ds-filter-group="">
                <h2>Fund house SIP calculators</h2>
                <p className="ds-prose">The SIP calculator for the schemes of each fund house.</p>
                <ul className="ds-calculator-grid">
                  <li data-filter="funds">
                    <a href="/calculators/sbi-sip-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--calendar-month"></i>
                      </span>
                      <div>
                        <h3>SBI Mutual Fund SIP Calculator</h3>
                        <p>Estimate what a monthly SIP in SBI Mutual Fund schemes could grow to.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="funds">
                    <a href="/calculators/hdfc-sip-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--calendar-month"></i>
                      </span>
                      <div>
                        <h3>HDFC Mutual Fund SIP Calculator</h3>
                        <p>Estimate what a monthly SIP in HDFC Mutual Fund schemes could grow to.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="funds">
                    <a href="/calculators/icici-sip-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--calendar-month"></i>
                      </span>
                      <div>
                        <h3>ICICI Prudential SIP Calculator</h3>
                        <p>Estimate what a monthly SIP in ICICI Prudential schemes could grow to.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="funds">
                    <a href="/calculators/axis-sip-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--calendar-month"></i>
                      </span>
                      <div>
                        <h3>Axis Mutual Fund SIP Calculator</h3>
                        <p>Estimate what a monthly SIP in Axis Mutual Fund schemes could grow to.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="funds">
                    <a href="/calculators/kotak-sip-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--calendar-month"></i>
                      </span>
                      <div>
                        <h3>Kotak Mutual Fund SIP Calculator</h3>
                        <p>Estimate what a monthly SIP in Kotak Mutual Fund schemes could grow to.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="funds">
                    <a href="/calculators/nippon-india-sip-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--calendar-month"></i>
                      </span>
                      <div>
                        <h3>Nippon India SIP Calculator</h3>
                        <p>Estimate what a monthly SIP in Nippon India schemes could grow to.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="funds">
                    <a href="/calculators/tata-sip-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--calendar-month"></i>
                      </span>
                      <div>
                        <h3>Tata Mutual Fund SIP Calculator</h3>
                        <p>Estimate what a monthly SIP in Tata Mutual Fund schemes could grow to.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="funds">
                    <a href="/calculators/uti-sip-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--calendar-month"></i>
                      </span>
                      <div>
                        <h3>UTI Mutual Fund SIP Calculator</h3>
                        <p>Estimate what a monthly SIP in UTI Mutual Fund schemes could grow to.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="funds">
                    <a href="/calculators/mirae-asset-sip-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--calendar-month"></i>
                      </span>
                      <div>
                        <h3>Mirae Asset SIP Calculator</h3>
                        <p>Estimate what a monthly SIP in Mirae Asset schemes could grow to.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="funds">
                    <a href="/calculators/aditya-birla-sip-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--calendar-month"></i>
                      </span>
                      <div>
                        <h3>Aditya Birla SIP Calculator</h3>
                        <p>Estimate what a monthly SIP in Aditya Birla schemes could grow to.</p>
                      </div>
                    </a>
                  </li>
                </ul>
              </section>
              <section className="ds-section" id="fd" data-ds-filter-group="">
                <h2>Bank and Post Office FD calculators</h2>
                <p className="ds-prose">Fixed deposit maturity for each bank and the Post Office.</p>
                <ul className="ds-calculator-grid">
                  <li data-filter="fd">
                    <a href="/calculators/sbi-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>SBI FD Calculator</h3>
                        <p>Fixed deposit maturity at SBI.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/hdfc-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>HDFC Bank FD Calculator</h3>
                        <p>Fixed deposit maturity at HDFC Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/icici-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>ICICI Bank FD Calculator</h3>
                        <p>Fixed deposit maturity at ICICI Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/axis-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>Axis Bank FD Calculator</h3>
                        <p>Fixed deposit maturity at Axis Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/kotak-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>Kotak Bank FD Calculator</h3>
                        <p>Fixed deposit maturity at Kotak Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/post-office-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>Post Office FD Calculator</h3>
                        <p>Fixed deposit maturity at Post Office.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/pnb-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>PNB FD Calculator</h3>
                        <p>Fixed deposit maturity at PNB.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/bank-of-baroda-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>Bank of Baroda FD Calculator</h3>
                        <p>Fixed deposit maturity at Bank of Baroda.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/canara-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>Canara Bank FD Calculator</h3>
                        <p>Fixed deposit maturity at Canara Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/union-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>Union Bank of India FD Calculator</h3>
                        <p>Fixed deposit maturity at Union Bank of India.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/bank-of-india-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>Bank of India FD Calculator</h3>
                        <p>Fixed deposit maturity at Bank of India.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/indian-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>Indian Bank FD Calculator</h3>
                        <p>Fixed deposit maturity at Indian Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/idbi-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>IDBI Bank FD Calculator</h3>
                        <p>Fixed deposit maturity at IDBI Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/yes-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>Yes Bank FD Calculator</h3>
                        <p>Fixed deposit maturity at Yes Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/uco-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>UCO Bank FD Calculator</h3>
                        <p>Fixed deposit maturity at UCO Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/iob-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>IOB FD Calculator</h3>
                        <p>Fixed deposit maturity at IOB.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/central-bank-of-india-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>Central Bank of India FD Calculator</h3>
                        <p>Fixed deposit maturity at Central Bank of India.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/idfc-first-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>IDFC First Bank FD Calculator</h3>
                        <p>Fixed deposit maturity at IDFC First Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/indusind-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>IndusInd Bank FD Calculator</h3>
                        <p>Fixed deposit maturity at IndusInd Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/rbl-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>RBL Bank FD Calculator</h3>
                        <p>Fixed deposit maturity at RBL Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="fd">
                    <a href="/calculators/equitas-bank-fd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--lock"></i>
                      </span>
                      <div>
                        <h3>Equitas Bank FD Calculator</h3>
                        <p>Fixed deposit maturity at Equitas Bank.</p>
                      </div>
                    </a>
                  </li>
                </ul>
              </section>
              <section className="ds-section" id="rd" data-ds-filter-group="">
                <h2>Bank and Post Office RD calculators</h2>
                <p className="ds-prose">Recurring deposit maturity for each bank and the Post Office.</p>
                <ul className="ds-calculator-grid">
                  <li data-filter="rd">
                    <a href="/calculators/sbi-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>SBI RD Calculator</h3>
                        <p>Recurring deposit maturity at SBI.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/hdfc-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>HDFC Bank RD Calculator</h3>
                        <p>Recurring deposit maturity at HDFC Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/icici-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>ICICI Bank RD Calculator</h3>
                        <p>Recurring deposit maturity at ICICI Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/axis-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>Axis Bank RD Calculator</h3>
                        <p>Recurring deposit maturity at Axis Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/kotak-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>Kotak Bank RD Calculator</h3>
                        <p>Recurring deposit maturity at Kotak Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/post-office-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>Post Office RD Calculator</h3>
                        <p>Recurring deposit maturity at Post Office.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/pnb-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>PNB RD Calculator</h3>
                        <p>Recurring deposit maturity at PNB.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/bank-of-baroda-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>Bank of Baroda RD Calculator</h3>
                        <p>Recurring deposit maturity at Bank of Baroda.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/canara-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>Canara Bank RD Calculator</h3>
                        <p>Recurring deposit maturity at Canara Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/union-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>Union Bank of India RD Calculator</h3>
                        <p>Recurring deposit maturity at Union Bank of India.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/bank-of-india-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>Bank of India RD Calculator</h3>
                        <p>Recurring deposit maturity at Bank of India.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/indian-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>Indian Bank RD Calculator</h3>
                        <p>Recurring deposit maturity at Indian Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/idbi-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>IDBI Bank RD Calculator</h3>
                        <p>Recurring deposit maturity at IDBI Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/yes-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>Yes Bank RD Calculator</h3>
                        <p>Recurring deposit maturity at Yes Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/uco-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>UCO Bank RD Calculator</h3>
                        <p>Recurring deposit maturity at UCO Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/iob-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>IOB RD Calculator</h3>
                        <p>Recurring deposit maturity at IOB.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/central-bank-of-india-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>Central Bank of India RD Calculator</h3>
                        <p>Recurring deposit maturity at Central Bank of India.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/idfc-first-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>IDFC First Bank RD Calculator</h3>
                        <p>Recurring deposit maturity at IDFC First Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/indusind-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>IndusInd Bank RD Calculator</h3>
                        <p>Recurring deposit maturity at IndusInd Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/rbl-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>RBL Bank RD Calculator</h3>
                        <p>Recurring deposit maturity at RBL Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="rd">
                    <a href="/calculators/equitas-bank-rd-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--event"></i>
                      </span>
                      <div>
                        <h3>Equitas Bank RD Calculator</h3>
                        <p>Recurring deposit maturity at Equitas Bank.</p>
                      </div>
                    </a>
                  </li>
                </ul>
              </section>
              <section className="ds-section" id="ppf" data-ds-filter-group="">
                <h2>Bank and Post Office PPF calculators</h2>
                <p className="ds-prose">Public Provident Fund maturity, where the account is held.</p>
                <ul className="ds-calculator-grid">
                  <li data-filter="ppf">
                    <a href="/calculators/sbi-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>SBI PPF Calculator</h3>
                        <p>PPF maturity at SBI.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/hdfc-bank-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>HDFC Bank PPF Calculator</h3>
                        <p>PPF maturity at HDFC Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/icici-bank-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>ICICI Bank PPF Calculator</h3>
                        <p>PPF maturity at ICICI Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/axis-bank-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>Axis Bank PPF Calculator</h3>
                        <p>PPF maturity at Axis Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/kotak-bank-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>Kotak Bank PPF Calculator</h3>
                        <p>PPF maturity at Kotak Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/post-office-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>Post Office PPF Calculator</h3>
                        <p>PPF maturity at Post Office.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/pnb-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>PNB PPF Calculator</h3>
                        <p>PPF maturity at PNB.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/bank-of-baroda-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>Bank of Baroda PPF Calculator</h3>
                        <p>PPF maturity at Bank of Baroda.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/canara-bank-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>Canara Bank PPF Calculator</h3>
                        <p>PPF maturity at Canara Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/union-bank-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>Union Bank of India PPF Calculator</h3>
                        <p>PPF maturity at Union Bank of India.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/bank-of-india-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>Bank of India PPF Calculator</h3>
                        <p>PPF maturity at Bank of India.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/indian-bank-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>Indian Bank PPF Calculator</h3>
                        <p>PPF maturity at Indian Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/idbi-bank-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>IDBI Bank PPF Calculator</h3>
                        <p>PPF maturity at IDBI Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/yes-bank-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>Yes Bank PPF Calculator</h3>
                        <p>PPF maturity at Yes Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/uco-bank-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>UCO Bank PPF Calculator</h3>
                        <p>PPF maturity at UCO Bank.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/iob-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>IOB PPF Calculator</h3>
                        <p>PPF maturity at IOB.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/central-bank-of-india-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>Central Bank of India PPF Calculator</h3>
                        <p>PPF maturity at Central Bank of India.</p>
                      </div>
                    </a>
                  </li>
                  <li data-filter="ppf">
                    <a href="/calculators/bank-of-maharashtra-ppf-calculator">
                      <span className="ds-features-icon" aria-hidden="true">
                        <i className="ds-icon ds-icon--shield"></i>
                      </span>
                      <div>
                        <h3>Bank of Maharashtra PPF Calculator</h3>
                        <p>PPF maturity at Bank of Maharashtra.</p>
                      </div>
                    </a>
                  </li>
                </ul>
              </section>
            </div>
            <p className="ds-asof" data-ds-empty="" hidden>No calculators match this filter.</p>
            <section className="ds-section" id="choose">
              <h2>Which Calculator Do You Need?</h2>
              <p className="ds-prose">
                Start from what you want to do. Each calculator opens with a sensible example, so you can read an answer straight away.
              </p>
              <div className="ds-card ds-card--flush">
                <div className="ds-table ds-table--text" role="region" aria-label="Which calculator to use for what you want to do" tabIndex={0}>
                  <table>
                    <caption className="ds-sr-only">Which calculator to use for what you want to do</caption>
                    <thead>
                      <tr>
                        <th scope="col">I want to</th>
                        <th scope="col">Use the</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">Invest a fixed amount every month</th>
                        <td>
                          <a className="ds-link" href="/calculators/sip-calculator">SIP Calculator</a>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Raise my SIP as my income grows</th>
                        <td>
                          <a className="ds-link" href="/calculators/step-up-sip-calculator">Step-Up SIP Calculator</a>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Invest a sum I have now</th>
                        <td>
                          <a className="ds-link" href="/calculators/lumpsum-calculator">Lumpsum Calculator</a>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Take a regular income from my investments</th>
                        <td>
                          <a className="ds-link" href="/calculators/swp-calculator">SWP Calculator</a>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Compare returns over different periods</th>
                        <td>
                          <a className="ds-link" href="/calculators/cagr-calculator">CAGR Calculator</a>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Save in a bank deposit</th>
                        <td>
                          <a className="ds-link" href="/calculators/fd-calculator">FD Calculator</a>
                          {' '}
                          ·
                          {' '}
                          <a className="ds-link" href="/calculators/rd-calculator">RD Calculator</a>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Save for the long term in a government scheme</th>
                        <td>
                          <a className="ds-link" href="/calculators/ppf-calculator">PPF Calculator</a>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Know what a loan will cost each month</th>
                        <td>
                          <a className="ds-link" href="/calculators/emi-calculator">EMI Calculator</a>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Know what a trade will cost before I place it</th>
                        <td>
                          <a className="ds-link" href="/calculators/brokerage-calculator">Brokerage Calculator</a>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">Check a deposit or SIP for my own bank or fund house</th>
                        <td>
                          <a className="ds-link" href="#fd">Bank FD</a>
                          {' '}
                          ·
                          {' '}
                          <a className="ds-link" href="#rd">Bank RD</a>
                          {' '}
                          ·
                          {' '}
                          <a className="ds-link" href="#ppf">Bank PPF</a>
                          {' '}
                          ·
                          {' '}
                          <a className="ds-link" href="#funds">Fund house SIP</a>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
            <section className="ds-section" id="faq">
              <h2>Calculator FAQs</h2>
              <div>
                <details className="ds-accordion" name="faq" open>
                  <summary>Are these calculators free?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. Every calculator is free, needs no sign-in and runs in your browser, so the numbers you enter stay on your device.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How accurate are the results?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      They are exact for the inputs and the method each page describes, but they are estimates of the future. Returns are assumptions you choose, and taxes, fees and costs are left out unless a page says it includes them.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Which calculator should I start with?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      To invest a fixed amount every month, use the SIP calculator. For a sum you have now, use the lumpsum calculator. To compare loans, use the EMI calculator, and to know the cost of a trade before you place it, use the brokerage calculator.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What return rate should I enter?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      There is no right number and returns are never guaranteed. Try a cautious rate, a middle one and a hopeful one, and plan so the cautious case still meets your goal.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>What is the best investment calculator for a mutual fund?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      For a mutual fund, start with the SIP calculator for a monthly investment, the lumpsum calculator for a one-time amount, the step-up SIP calculator if your investment will rise each year and the SWP calculator for a monthly income. The CAGR calculator measures the return a fund has given.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Which calculators help me compare a deposit, a SIP and a loan?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Use the FD, RD and PPF calculators for fixed-return savings, the SIP and lumpsum calculators for market-linked investing and the EMI calculator for what a loan will cost each month. Putting the same amount and years into each shows how they differ.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>How is a SIP different from a lumpsum?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      A SIP invests a fixed amount every month, so you invest from your income and your average cost evens out. A lumpsum invests the whole amount at once, so all of it starts earning from day one. Each page has a table that compares the two.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Do these calculators include tax and charges?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      No. They show the value before tax, exit loads and fund expenses, so that you can compare plans on the same footing. Your return after tax and charges will be lower.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Is there an FD, RD, PPF or SIP calculator for my bank or fund house?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Yes. There is a page for each of 21 banks and the Post Office (FD, RD and PPF, for the banks listed) and for ten fund houses (SIP). They use the same calculation as the main calculators, so you type in the rate your bank or scheme gives. They do not show any bank’s or fund’s own rates or returns.
                    </p>
                  </div>
                </details>
                <details className="ds-accordion" name="faq">
                  <summary>Can I rely on the results for a decision?</summary>
                  <div className="ds-accordion-body">
                    <p>
                      Use them to compare options and size a plan. For a financial decision, check the terms of the product and, if you need it, speak to a qualified adviser.
                    </p>
                  </div>
                </details>
              </div>
            </section>
            <aside className="ds-cta ds-cta--inline ds-cta--no-rail" aria-label="Open a demat account">
              <div>
                <h3>Put the numbers to work</h3>
                <p>Open a free Demat account in minutes · flat ₹11 per executed order</p>
              </div>
              <a className="ds-button ds-button--primary" href="https://stocks-onboarding.indiabullssecurities.com" rel="noopener">Open a Demat account</a>
            </aside>
            <p className="ds-asof">
              Calculators give estimates for the inputs you enter, not advice or an offer. Investments in the securities market are subject to market risks.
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
                <span aria-current="page">Calculators</span>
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
