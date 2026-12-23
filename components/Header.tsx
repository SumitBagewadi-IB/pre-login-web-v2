import type { ReactNode } from 'react';

// Shared site header (from the preview header).
// `results` replaces the default search suggestions (the stock and index pages list their own first).
function DefaultResults() {
  return (
    <>
    <li role="option" aria-selected="false">
      <a href="/stock/reliance-industries-ltd">
        <span className="ds-avatar ds-avatar--sm" aria-hidden="true">R</span>
        <span>
          <b>Reliance Industries</b>
          <small>RELIANCE · NSE</small>
        </span>
      </a>
    </li>
    <li role="option" aria-selected="false">
      <a href="/indices/nifty-50">
        <span className="ds-avatar ds-avatar--sm" aria-hidden="true">N</span>
        <span>
          <b>Nifty 50</b>
          <small>NIFTY · NSE · INDEX</small>
        </span>
      </a>
    </li>
    <li data-ds-empty="" hidden>No stocks found. Check the spelling or try the symbol.</li>
    </>
  );
}

export function Header({ results }: { results?: ReactNode }) {
  return (
    <header className="ds-header">
      <div className="ds-wrap">
        <a className="ds-header-logo" href="/" aria-label="Indiabulls Securities home">
          <img src="https://image.indiabullssecurities.com/prelogin/assets/images/ib_logo_lightbg.svg" data-ds-logo="" alt="" width="150" height="30" />
        </a>
        <nav className="ds-header-nav" aria-label="Main">
          <button type="button" className="ds-header-link" aria-expanded="false" aria-controls="mm-0">
            Products
            <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
          </button>
          <div className="ds-header-panel" id="mm-0" hidden>
            <div className="ds-wrap ds-header-cols">
              <div>
                <p className="ds-header-head">Invest</p>
                <a className="ds-header-mi" href="/stock">
                  <b>Stocks</b>
                  <small>Invest with real-time insights</small>
                </a>
                <a className="ds-header-mi" href="/mutual-fund">
                  <b>Mutual funds</b>
                  <small>SIPs from ₹100 a month</small>
                </a>
                <a className="ds-header-mi" href="/ipo">
                  <b>IPO</b>
                  <small>Open and upcoming issues</small>
                </a>
                <a className="ds-header-mi" href="/etf">
                  <b>ETFs</b>
                  <small>Index and sector exposure</small>
                </a>
                <a className="ds-header-mi" href="/mf-nfo">
                  <b>NFOs</b>
                  <small>New fund offers</small>
                </a>
                <a className="ds-header-mi" href="https://www.indiabullssecurities.com/bonds">
                  <b>Bonds and G-Secs</b>
                  <small>Fixed-income instruments</small>
                </a>
                <a className="ds-header-mi" href="https://www.indiabullssecurities.com/stock-sip">
                  <b>Stock SIP</b>
                  <small>Invest monthly in stocks</small>
                </a>
              </div>
              <div>
                <p className="ds-header-head">Trade</p>
                <a className="ds-header-mi" href="/equity-trading">
                  <b>Equity trading</b>
                  <small>Delivery and intraday</small>
                </a>
                <a className="ds-header-mi" href="/derivative-trading">
                  <b>Futures and options</b>
                  <small>Option chain, OI and payoff</small>
                </a>
                <a className="ds-header-mi" href="/currency-trading">
                  <b>Currency</b>
                  <small>Currency futures and options</small>
                </a>
                <a className="ds-header-mi" href="/commodity-trading">
                  <b>Commodity</b>
                  <small>MCX futures and options</small>
                </a>
                <a className="ds-header-mi" href="https://www.indiabullssecurities.com/margin-trading-facility">
                  <b>Margin trading (MTF)</b>
                  <small>Flat 14% interest</small>
                </a>
                <a className="ds-header-mi" href="/ib-algo">
                  <b>IB Algo</b>
                  <small>No-code strategies</small>
                </a>
              </div>
              <div>
                <p className="ds-header-head">Platforms and tools</p>
                <a className="ds-header-mi" href="https://www.indiabullssecurities.com/mobile-app">
                  <b>Mobile app</b>
                  <small>Trade on the go</small>
                </a>
                <a className="ds-header-mi" href="https://www.indiabullssecurities.com/ibt-protrade">
                  <b>IBT ProTrade</b>
                  <small>Web terminal</small>
                </a>
                <a className="ds-header-mi" href="https://www.indiabullssecurities.com/power-indiabulls-exe">
                  <b>PIB EXE</b>
                  <small>Desktop platform</small>
                </a>
                <a className="ds-header-mi" href="https://www.indiabullssecurities.com/charts-for-traders">
                  <b>Charts for traders</b>
                  <small>Advanced technical charts</small>
                </a>
                <a className="ds-header-mi" href="https://www.indiabullssecurities.com/option-chain">
                  <b>Option chain</b>
                  <small>Greeks, OI and premiums</small>
                </a>
                <a className="ds-header-mi" href="https://www.indiabullssecurities.com/option-analytics">
                  <b>Option analytics</b>
                  <small>Combined and multi-strike OI</small>
                </a>
                <a className="ds-header-mi" href={"https://www.indiabullssecurities.com/f&o-analytics"}>
                  <b>{"F&O analytics"}</b>
                  <small>OI build-up, FII/DII data</small>
                </a>
              </div>
              <div className="ds-header-promo">
                <b>Open a free Demat account</b>
                <p>₹11 flat per executed order, ₹0 account opening.</p>
                <a className="ds-button ds-button--sm ds-button--primary" href="https://stocks-onboarding.indiabullssecurities.com" rel="noopener">Open account</a>
              </div>
            </div>
          </div>
          <button type="button" className="ds-header-link" aria-expanded="false" aria-controls="mm-1">
            Markets
            <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
          </button>
          <div className="ds-header-panel" id="mm-1" hidden>
            <div className="ds-wrap ds-header-cols">
              <div>
                <p className="ds-header-head">Live markets</p>
                <a className="ds-header-mi" href="/market-movers">
                  <b>Market movers</b>
                  <small>Top gainers and losers</small>
                </a>
                <a className="ds-header-mi" href="/indices">
                  <b>Indices</b>
                  <small>Nifty 50, sectoral and thematic</small>
                </a>
                <a className="ds-header-mi" href="/stock-screener">
                  <b>Stock screener</b>
                  <small>Filter by price, volume, fundamentals</small>
                </a>
                <a className="ds-header-mi" href="/stock-corporate-actions">
                  <b>Corporate actions</b>
                  <small>Dividends, splits, bonus</small>
                </a>
                <a className="ds-header-mi" href="/news-and-events">
                  <b>News and events</b>
                  <small>Market news and results calendar</small>
                </a>
              </div>
              <div>
                <p className="ds-header-head">Funds and lists</p>
                <a className="ds-header-mi" href="/mf-screener">
                  <b>Mutual fund screener</b>
                  <small>Shortlist schemes</small>
                </a>
                <a className="ds-header-mi" href="/mf-scheme-comparison">
                  <b>Scheme comparison</b>
                  <small>Compare funds side by side</small>
                </a>
                <a className="ds-header-mi" href="/stock">
                  <b>Stocks A to Z</b>
                  <small>Every listed stock</small>
                </a>
                <a className="ds-header-mi" href="/etf-list-a">
                  <b>ETFs A to Z</b>
                  <small>Every ETF</small>
                </a>
                <a className="ds-header-mi" href="/benchmark-rates">
                  <b>Benchmark rates</b>
                  <small>Interest rate benchmarks</small>
                </a>
              </div>
              <div>
                <p className="ds-header-head">Research</p>
                <a className="ds-header-mi" href="/research">
                  <b>Research reports</b>
                  <small>Views from our research team</small>
                </a>
                <a className="ds-header-mi" href="/blog">
                  <b>Blog</b>
                  <small>Guides and market explainers</small>
                </a>
              </div>
              <div className="ds-header-promo">
                <b>IPOs open now</b>
                <p>See open and upcoming issues with dates and price bands.</p>
                <a className="ds-button ds-button--sm ds-button--secondary" href="/ipo">View IPO list</a>
              </div>
            </div>
          </div>
          <button type="button" className="ds-header-link" aria-expanded="false" aria-controls="mm-2">
            Calculators
            <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
          </button>
          <div className="ds-header-panel" id="mm-2" hidden>
            <div className="ds-wrap ds-header-cols">
              <div>
                <p className="ds-header-head">Invest and save</p>
                <a className="ds-header-mi" href="/calculators/sip-calculator">
                  <b>SIP calculator</b>
                </a>
                <a className="ds-header-mi" href="/calculators/step-up-sip-calculator">
                  <b>Step-up SIP calculator</b>
                </a>
                <a className="ds-header-mi" href="/calculators/lumpsum-calculator">
                  <b>Lumpsum calculator</b>
                </a>
                <a className="ds-header-mi" href="/calculators/swp-calculator">
                  <b>SWP calculator</b>
                </a>
                <a className="ds-header-mi" href="/calculators/fd-calculator">
                  <b>FD calculator</b>
                </a>
                <a className="ds-header-mi" href="/calculators/ppf-calculator">
                  <b>PPF calculator</b>
                </a>
                <a className="ds-header-mi" href="/calculators/nps-calculator">
                  <b>NPS calculator</b>
                </a>
              </div>
              <div>
                <p className="ds-header-head">Trade</p>
                <a className="ds-header-mi" href="/calculators/brokerage-calculator">
                  <b>Brokerage calculator</b>
                </a>
                <a className="ds-header-mi" href="/calculators/margin-calculator">
                  <b>{"F&O margin calculator"}</b>
                </a>
                <a className="ds-header-mi" href="/calculators/greeks-calculator">
                  <b>Greeks calculator</b>
                </a>
                <a className="ds-header-mi" href="/calculators/stock-average-calculator">
                  <b>Stock average calculator</b>
                </a>
              </div>
              <div>
                <p className="ds-header-head">Plan, loans and tax</p>
                <a className="ds-header-mi" href="/calculators/retirement-calculator">
                  <b>Retirement calculator</b>
                </a>
                <a className="ds-header-mi" href="/calculators/goal-planning-calculator">
                  <b>Goal planning calculator</b>
                </a>
                <a className="ds-header-mi" href="/calculators/cagr-calculator">
                  <b>CAGR calculator</b>
                </a>
                <a className="ds-header-mi" href="/calculators/emi-calculator">
                  <b>EMI calculator</b>
                </a>
                <a className="ds-header-mi" href="/calculators/income-tax-calculator">
                  <b>Income tax calculator</b>
                </a>
                <a className="ds-header-mi" href="/calculators/hra-calculator">
                  <b>HRA calculator</b>
                </a>
              </div>
              <div className="ds-header-promo">
                <b>All calculators</b>
                <p>Investing, saving, trading, loans and tax in one place.</p>
                <a className="ds-button ds-button--sm ds-button--secondary" href="/calculators">See all calculators</a>
              </div>
            </div>
          </div>
          <a className="ds-header-link" href="/pricing">Pricing</a>
          <button type="button" className="ds-header-link" aria-expanded="false" aria-controls="mm-4">
            Learn
            <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
          </button>
          <div className="ds-header-panel" id="mm-4" hidden>
            <div className="ds-wrap ds-header-cols">
              <div>
                <p className="ds-header-head">Learn</p>
                <a className="ds-header-mi" href="/blog">
                  <b>Blog</b>
                  <small>Guides, strategies and explainers</small>
                </a>
                <a className="ds-header-mi" href="/research">
                  <b>Research reports</b>
                  <small>Market and stock research</small>
                </a>
                <a className="ds-header-mi" href="/frequently-asked-questions">
                  <b>Frequently asked questions</b>
                  <small>Accounts, trading, funds</small>
                </a>
              </div>
              <div>
                <p className="ds-header-head">By topic</p>
                <a className="ds-header-mi" href="/blog">
                  <b>Stock market basics</b>
                </a>
                <a className="ds-header-mi" href="/blog">
                  <b>Trading strategies</b>
                </a>
                <a className="ds-header-mi" href="/blog">
                  <b>Investment options</b>
                </a>
                <a className="ds-header-mi" href="/blog">
                  <b>Market insights</b>
                </a>
                <a className="ds-header-mi" href="/blog">
                  <b>Financial planning</b>
                </a>
              </div>
              <div className="ds-header-promo">
                <b>Talk to a Relationship Manager</b>
                <p>Guidance on accounts, products and plans.</p>
                <a className="ds-button ds-button--sm ds-button--secondary" href="/support">Get support</a>
              </div>
            </div>
          </div>
          <button type="button" className="ds-header-link" aria-expanded="false" aria-controls="mm-5">
            More
            <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
          </button>
          <div className="ds-header-panel" id="mm-5" hidden>
            <div className="ds-wrap ds-header-cols">
              <div>
                <p className="ds-header-head">Company</p>
                <a className="ds-header-mi" href="/about-overview">
                  <b>About us</b>
                </a>
                <a className="ds-header-mi" href="/about-management-team">
                  <b>Management team</b>
                </a>
                <a className="ds-header-mi" href="/about-board-of-directors">
                  <b>Board of directors</b>
                </a>
                <a className="ds-header-mi" href="/partner">
                  <b>Partner with us</b>
                </a>
              </div>
              <div>
                <p className="ds-header-head">Investors</p>
                <a className="ds-header-mi" href="/investors-investor-charter-stock-broker">
                  <b>Investor charter (stock broker)</b>
                </a>
                <a className="ds-header-mi" href="/investors-risk-disclosures">
                  <b>Risk disclosures</b>
                </a>
                <a className="ds-header-mi" href="/investors-policies-and-codes">
                  <b>Policies and codes</b>
                </a>
                <a className="ds-header-mi" href="/investors-annual-reports">
                  <b>Annual reports</b>
                </a>
                <a className="ds-header-mi" href="/investors-announcements">
                  <b>Announcements</b>
                </a>
                <a className="ds-header-mi" href="/investors-investor-complaint-data-stock-broker">
                  <b>Investor complaint data</b>
                </a>
              </div>
              <div>
                <p className="ds-header-head">Help</p>
                <a className="ds-header-mi" href="/support">
                  <b>Support</b>
                </a>
                <a className="ds-header-mi" href="/download-forms">
                  <b>Download forms</b>
                </a>
                <a className="ds-header-mi" href="/account-closure">
                  <b>Account closure</b>
                </a>
                <a className="ds-header-mi" href="/grievance-redressal">
                  <b>Grievance redressal</b>
                </a>
                <a className="ds-header-mi" href="/complaint">
                  <b>Lodge a complaint</b>
                </a>
                <a className="ds-header-mi" href="/filing-complaints-on-scores">
                  <b>Filing complaints on SCORES</b>
                </a>
              </div>
            </div>
          </div>
        </nav>
        <button type="button" className="ds-icon-button ds-icon-button--outline ds-header-searchbtn" aria-label="Search stocks" aria-controls="sr-hdr">
          <i className="ds-icon ds-icon--search" aria-hidden="true"></i>
        </button>
        <div className="ds-search" role="search">
          <i className="ds-icon ds-icon--search" aria-hidden="true"></i>
          <input type="search" placeholder="Search stocks" aria-label="Search stocks" aria-controls="sr-hdr" autoComplete="off" />
          <kbd aria-hidden="true">/</kbd>
          <button type="button" className="ds-icon-button" aria-label="Clear search">
            <i className="ds-icon ds-icon--close" aria-hidden="true"></i>
          </button>
          <ul className="ds-search-results" id="sr-hdr" role="listbox" aria-label="Matching stocks" data-ds-filter="" hidden>
            {results ?? <DefaultResults />}
          </ul>
        </div>
        <button type="button" className="ds-header-cancel">Cancel</button>
        <div className="ds-header-actions">
          <button className="ds-icon-button ds-icon-button--outline" data-ds-theme-toggle="" aria-pressed="false" aria-label="Switch to dark theme">
            <i className="ds-icon ds-icon--dark-mode" aria-hidden="true"></i>
            <i className="ds-icon ds-icon--light-mode" aria-hidden="true"></i>
          </button>
          {' '}
          <a className="ds-button ds-button--secondary ds-button--sm" href="https://login.indiabullssecurities.com" rel="noopener">Login</a>
          {' '}
          <a className="ds-button ds-button--primary ds-button--sm" href="https://stocks-onboarding.indiabullssecurities.com" rel="noopener">Open account</a>
        </div>
        <button type="button" className="ds-icon-button ds-icon-button--outline ds-header-menubtn" aria-expanded="false" aria-controls="mm-menu" aria-label="Open menu">
          <i className="ds-icon ds-icon--menu" aria-hidden="true"></i>
          <i className="ds-icon ds-icon--close" aria-hidden="true"></i>
        </button>
      </div>
      <nav className="ds-header-menu" id="mm-menu" aria-label="Menu" hidden>
        <div className="ds-header-menu-body">
          <details className="ds-header-acc" name="ds-menu">
            <summary>
              Products
              <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
            </summary>
            <div>
              <p className="ds-header-head">Invest</p>
              <a href="/stock">Stocks</a>
              <a href="/mutual-fund">Mutual funds</a>
              <a href="/ipo">IPO</a>
              <a href="/etf">ETFs</a>
              <a href="/mf-nfo">NFOs</a>
              <a href="https://www.indiabullssecurities.com/bonds">Bonds and G-Secs</a>
              <a href="https://www.indiabullssecurities.com/stock-sip">Stock SIP</a>
              <p className="ds-header-head">Trade</p>
              <a href="/equity-trading">Equity trading</a>
              <a href="/derivative-trading">Futures and options</a>
              <a href="/currency-trading">Currency</a>
              <a href="/commodity-trading">Commodity</a>
              <a href="https://www.indiabullssecurities.com/margin-trading-facility">Margin trading (MTF)</a>
              <a href="/ib-algo">IB Algo</a>
              <p className="ds-header-head">Platforms and tools</p>
              <a href="https://www.indiabullssecurities.com/mobile-app">Mobile app</a>
              <a href="https://www.indiabullssecurities.com/ibt-protrade">IBT ProTrade</a>
              <a href="https://www.indiabullssecurities.com/power-indiabulls-exe">PIB EXE</a>
              <a href="https://www.indiabullssecurities.com/charts-for-traders">Charts for traders</a>
              <a href="https://www.indiabullssecurities.com/option-chain">Option chain</a>
              <a href="https://www.indiabullssecurities.com/option-analytics">Option analytics</a>
              <a href={"https://www.indiabullssecurities.com/f&o-analytics"}>{"F&O analytics"}</a>
            </div>
          </details>
          <details className="ds-header-acc" name="ds-menu">
            <summary>
              Markets
              <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
            </summary>
            <div>
              <p className="ds-header-head">Live markets</p>
              <a href="/market-movers">Market movers</a>
              <a href="/indices">Indices</a>
              <a href="/stock-screener">Stock screener</a>
              <a href="/stock-corporate-actions">Corporate actions</a>
              <a href="/news-and-events">News and events</a>
              <p className="ds-header-head">Funds and lists</p>
              <a href="/mf-screener">Mutual fund screener</a>
              <a href="/mf-scheme-comparison">Scheme comparison</a>
              <a href="/stock">Stocks A to Z</a>
              <a href="/etf-list-a">ETFs A to Z</a>
              <a href="/benchmark-rates">Benchmark rates</a>
              <p className="ds-header-head">Research</p>
              <a href="/research">Research reports</a>
              <a href="/blog">Blog</a>
            </div>
          </details>
          <details className="ds-header-acc" name="ds-menu">
            <summary>
              Calculators
              <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
            </summary>
            <div>
              <p className="ds-header-head">Invest and save</p>
              <a href="/calculators/sip-calculator">SIP calculator</a>
              <a href="/calculators/step-up-sip-calculator">Step-up SIP calculator</a>
              <a href="/calculators/lumpsum-calculator">Lumpsum calculator</a>
              <a href="/calculators/swp-calculator">SWP calculator</a>
              <a href="/calculators/fd-calculator">FD calculator</a>
              <a href="/calculators/ppf-calculator">PPF calculator</a>
              <a href="/calculators/nps-calculator">NPS calculator</a>
              <p className="ds-header-head">Trade</p>
              <a href="/calculators/brokerage-calculator">Brokerage calculator</a>
              <a href="/calculators/margin-calculator">{"F&O margin calculator"}</a>
              <a href="/calculators/greeks-calculator">Greeks calculator</a>
              <a href="/calculators/stock-average-calculator">Stock average calculator</a>
              <p className="ds-header-head">Plan, loans and tax</p>
              <a href="/calculators/retirement-calculator">Retirement calculator</a>
              <a href="/calculators/goal-planning-calculator">Goal planning calculator</a>
              <a href="/calculators/cagr-calculator">CAGR calculator</a>
              <a href="/calculators/emi-calculator">EMI calculator</a>
              <a href="/calculators/income-tax-calculator">Income tax calculator</a>
              <a href="/calculators/hra-calculator">HRA calculator</a>
            </div>
          </details>
          <a className="ds-header-row" href="/pricing">Pricing</a>
          <details className="ds-header-acc" name="ds-menu">
            <summary>
              Learn
              <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
            </summary>
            <div>
              <p className="ds-header-head">Learn</p>
              <a href="/blog">Blog</a>
              <a href="/research">Research reports</a>
              <a href="/frequently-asked-questions">Frequently asked questions</a>
              <p className="ds-header-head">By topic</p>
              <a href="/blog">Stock market basics</a>
              <a href="/blog">Trading strategies</a>
              <a href="/blog">Investment options</a>
              <a href="/blog">Market insights</a>
              <a href="/blog">Financial planning</a>
            </div>
          </details>
          <details className="ds-header-acc" name="ds-menu">
            <summary>
              More
              <i className="ds-icon ds-icon--expand-more" aria-hidden="true"></i>
            </summary>
            <div>
              <p className="ds-header-head">Company</p>
              <a href="/about-overview">About us</a>
              <a href="/about-management-team">Management team</a>
              <a href="/about-board-of-directors">Board of directors</a>
              <a href="/partner">Partner with us</a>
              <p className="ds-header-head">Investors</p>
              <a href="/investors-investor-charter-stock-broker">Investor charter (stock broker)</a>
              <a href="/investors-risk-disclosures">Risk disclosures</a>
              <a href="/investors-policies-and-codes">Policies and codes</a>
              <a href="/investors-annual-reports">Annual reports</a>
              <a href="/investors-announcements">Announcements</a>
              <a href="/investors-investor-complaint-data-stock-broker">Investor complaint data</a>
              <p className="ds-header-head">Help</p>
              <a href="/support">Support</a>
              <a href="/download-forms">Download forms</a>
              <a href="/account-closure">Account closure</a>
              <a href="/grievance-redressal">Grievance redressal</a>
              <a href="/complaint">Lodge a complaint</a>
              <a href="/filing-complaints-on-scores">Filing complaints on SCORES</a>
            </div>
          </details>
        </div>
        <div className="ds-header-menu-foot">
          <a className="ds-button ds-button--secondary" href="https://login.indiabullssecurities.com" rel="noopener">Login</a>
          <a className="ds-button ds-button--primary" href="https://stocks-onboarding.indiabullssecurities.com" rel="noopener">Open account</a>
        </div>
      </nav>
    </header>
  );
}
