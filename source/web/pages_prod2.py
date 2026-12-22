"""Product pages, batch 2: Bonds and G-Secs, Stock SIP, Margin Trading Facility, Mobile app, IBT ProTrade.
Copy comes from the live pages (read 17 Dec 2026), rewritten for the design system. Nothing here invents a price, yield or rate:
- Bonds: the live page lists no bonds or yields, so the page says so and offers an illustrative cash-flow calculator.
- Stock SIP: the estimator and the price-averaging example are illustrative and say so.
- MTF: the 14% flat interest and up to 4x leverage are as stated on the live site; the stock list is the real 10 Dec 2026 snapshot (js/tools-ss-data.js).
- Mobile app and IBT ProTrade: drawings are CSS illustrations, labelled as such (no screenshots of real screens)."""
from shell import *
from data import *
from pages_prod import crumb_ld, ld, risk, RISK_TRADE, blog_cards

JS = ('assets/prod2.js',)
JS_SS = ('assets/tools-ss-data.js', 'assets/prod2.js')


def crumbs(name):
    return [('Home', '/'), (name, None)]


def p2_hero(h1, sub, points, crumb, visual, actions):
    cr = ('<ol class="ds-crumb" aria-label="Breadcrumb">'
          f'<li><a href="{E(L("/"))}">Home</a></li><li aria-current="page">{crumb}</li></ol>')
    return (f'<header class="ds-hero">{cr}<div class="ds-hero-g" style="margin-top:16px"><div>'
            f'<h1 class="ds-h1">{h1}</h1><p class="ds-p">{sub}</p>{checks(points)}<div class="ds-actions">{actions}</div></div>'
            f'<div>{visual}</div></div></header>')


def kvo(items, cols=2):
    """result grid: (label, key, big?) ; the page script fills data-out=<key>"""
    return (f'<div class="ds-kv" style="grid-template-columns:repeat({cols},minmax(0,1fr))">' +
            ''.join(f'<div><span>{a}</span><b{" class=ds-big" if big else ""} data-out="{k}">–</b></div>' for a, k, big in items) + '</div>')


def calc_card(root, inner, note):
    return f'<div class="ds-card" data-p2="{root}">{inner}<p class="ds-note">{note}</p></div>'


def split_bar(a, b):
    return (f'<div class="ds-split" role="img" aria-label="Split" data-out="bar"><i style="width:50%"></i><i style="width:50%"></i></div>'
            f'<p class="ds-leg"><span><i></i>{a}</span><span><i class="a"></i>{b}</span></p>')


def flow(items):
    return '<ol class="ds-p2-flow">' + ''.join(f'<li>{i}</li>' for i in items) + '</ol>'


def faq_cat(items, cats):
    """FAQ rows that carry a category, so chips can filter them. items: (q, a, cat)"""
    out = '<div class="ds-faq" data-p2i-list>'
    for q, a, c in items:
        paras = a if isinstance(a, list) else [a]
        out += (f'<details class="ds-acc" data-p2i data-kind="{c}" data-text="{E((q + " " + " ".join(paras)).lower())}"><summary>{q}</summary>'
                f'<div class="ds-body">' + ''.join(f'<p>{p}</p>' for p in paras) + '</div></details>')
    return out + '</div>'


def store_btns(secondary=True):
    s = (f'<a class="ds-btn ds-btn-p ds-p2-store" href="{APP}" rel="noopener" data-store="android">{ico("phone")}Download for Android</a>'
         f'<a class="ds-btn ds-btn-s ds-p2-store" href="{APP}" rel="noopener" data-store="ios">{ico("phone")}Download for iPhone</a>')
    if secondary:
        s += f'<a class="ds-btn ds-btn-s" href="{ONBOARD}" data-cta="hero">Open free account</a>'
    return s


def related(items):
    return section('Explore more', feat_grid(items, 4))


BLOG_BASE = '/blog/'


# =================================================================== BONDS
def bonds():
    faqs = [
        ('What’s the minimum amount to invest in a bond?', 'It varies, but most bonds can be bought for as little as ₹1,000 to ₹10,000.'),
        ('Can I sell a bond before maturity?', 'Yes, most bonds are tradable on exchanges or OTC markets.'),
        ('What happens if the bond issuer defaults?', 'You may lose part or all of your investment, which is why credit rating is important.'),
        ('Is bond interest taxable?', 'Yes, unless it is a tax-free bond. Always check the tax status.'),
        ('Can I buy international bonds?', 'Yes, through global investing platforms, but they come with currency risk.'),
        ('How often is interest paid?', 'Usually semi-annually or annually, depending on the bond terms.'),
        ('What is the yield of a bond?', 'It’s the effective return based on purchase price and coupon rate.'),
        ('Do I need a Demat account for bonds?', 'Yes, most bonds in India are held electronically in a Demat account.'),
        ('Are bonds better than FDs?', 'Bonds often offer higher returns than FDs but come with some market or credit risk.'),
        ('What is the difference between a bond and a fixed deposit (FD)?', 'While both offer fixed returns, bonds are tradable securities with potential capital gains, whereas FDs are not market-linked and typically offer lower returns.'),
        ('What is bond maturity?', 'Maturity is the date when the bond\'s principal (face value) is repaid to the investor.'),
        ('What is a bond\'s coupon rate?', 'It’s the fixed annual interest rate paid to the bondholder, expressed as a percentage of the bond’s face value.'),
        ('How are bonds taxed in India?', 'Interest earned is taxable under \'Income from Other Sources.\' Capital gains tax applies if sold before maturity.'),
    ]
    types = [('doc', 'Government bonds', 'gov', 'The Government of India issues bonds to meet its capital and financial needs for development and management. Examples: G-Secs and T-Bills.'),
             ('chart', 'Corporate bonds', 'co', 'Issued by companies to finance business activities. They offer a good fixed rate of return, with a higher risk than government bonds.'),
             ('shield', 'Tax-free bonds', 'gov', 'Government-backed bonds with tax-exempt interest.'),
             ('layers', 'Municipal bonds', 'gov', 'Issued by local government bodies to fund public projects such as schools, hospitals, parks, roads and bridges.'),
             ('swap', 'Convertible bonds', 'co', 'Can be converted into a pre-set number of common stock or equity shares after a certain period.'),
             ('percent', 'Zero-coupon bonds', 'feat', 'They pay no interest. They are sold at a discount and return the full face value on redemption.'),
             ('gold', 'Sovereign Gold Bonds', 'gov', 'Denominated in multiples of grams of gold. A substitute for holding physical gold.')]
    cards = ''.join(f'<div class="ds-card ds-feat" data-p2i data-kind="{k}" data-text="{E((t + " " + d).lower())}">{icobox(i)}<h3>{t}</h3><p>{d}</p></div>' for i, t, k, d in types)
    explorer = (f'<div data-p2="filter"><div class="ds-toolbar">'
                '<div class="ds-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>'
                '<input id="bd-q" type="search" data-p2q placeholder="Search a bond type" aria-label="Search bond types" autocomplete="off"></div>'
                f'{chips("bd-kind", [("all", "All"), ("gov", "Government and public"), ("co", "Companies"), ("feat", "Special structure")], "Filter bond types")}</div>'
                f'<div class="ds-grid ds-grid-3" data-p2i-list>{cards}</div><div class="ds-empty" data-p2e hidden>No bond type matches. Clear the search or choose another group.</div>'
                f'<p class="ds-note"><span data-p2n>{len(types)}</span> of {len(types)} bond types.</p></div>')
    calc = calc_card('bond', f'''<div class="ds-calc"><div>
{fld('bd-face', 'Face value of the bond', 10000, '₹', '', mn=1000, mx=1000000, step=1000, lo='₹1,000', hi='₹10 lakh')}
{fld('bd-cpn', 'Coupon rate, a year', 6, '', '%', mn=0, mx=15, step=0.25, lo='0%', hi='15%')}
{fld('bd-yrs', 'Years to maturity', 10, '', 'yr', mn=1, mx=30, step=1, lo='1', hi='30')}
{fld('bd-px', 'Price you pay, as % of face value', 100, '', '%', mn=50, mx=150, step=0.5, lo='50%', hi='150%')}
<div class="ds-fld"><div class="ds-fh"><span>Interest is paid</span></div>{chips('bd-freq', [('1', 'Once a year'), ('2', 'Twice a year')], 'Interest payment frequency')}</div></div>
<div>{kvo([('You pay', 'pay', True), ('Interest each year', 'cpy', True), ('Interest until maturity', 'tot', False), ('Principal back at maturity', 'face', False), ('Current yield', 'cy', False), ('Yield to maturity (about)', 'ytm', False)])}
<p class="ds-p" style="margin-top:16px" data-out="msg"></p>
<details class="ds-p2-sched"><summary>Show every payment</summary><div class="ds-tw"><table><caption class="ds-sr">Bond cash flow schedule</caption><thead><tr><th scope="col">Payment</th><th scope="col">Interest</th><th scope="col">Principal</th><th scope="col">Total</th></tr></thead><tbody data-out="sched"></tbody></table></div></details></div></div>''',
                     f'{tag("Illustrative")} The first values match the live page example: a 10-year bond of ₹10,000 at a 6% coupon pays ₹600 a year. Before tax, and before brokerage and charges. Yield to maturity is worked out from the price you enter. '
                     'It is not an offer, and it does not use any real bond’s price. A bond bought below face value yields more than its coupon; above face value, less.')
    feats = table('Features of a bond', ['Feature', ('What it means', True)], [
        ['Face value', 'The value of the bond when the issuer first sells it. Once it trades in the secondary market, the price can be at a discount or a premium to the face value.'],
        ['Coupon rate', 'The rate of interest on the bond. It decides how much interest the issuer pays holders each year. A 10-year bond of ₹10,000 at a 6% coupon pays ₹600 a year.'],
        ['Maturity date', 'The date the bond matures and the principal is repaid.'],
        ['Issuer', 'The entity borrowing the funds: a government or a company.'],
        ['Credit rating', 'The risk of default, as rated by agencies from the issuer\'s finances and its ability to meet payments. A higher rating means a safer bond.'],
        ['Liquidity', 'How easily the bond can be bought or sold in the market.']])
    vs = table('Bonds and debentures compared', ['', ('Bonds', True), ('Debentures', True)], [
        ['Backing', 'Backed by collateral, or issued by the government', 'Usually unsecured'],
        ['What you rely on', 'The collateral or the government', 'The creditworthiness of the issuer'],
        ['What you get', 'Interest payments and the principal back at maturity', 'Interest payments and the principal back at maturity']],
        foot='<p class="ds-note" style="padding:0 var(--pad) 14px">Both pay interest and repay the principal at maturity. They differ in risk and in security features.</p>')
    fd = table('Bond and fixed deposit compared', ['', ('Bond', True), ('Fixed deposit', True)], [
        ['Tradable', 'Yes, most can be sold on exchanges or OTC markets', 'No'],
        ['Linked to the market', 'Yes, so the price can move', 'No'],
        ['Typical return', 'Often higher, with some market or credit risk', 'Typically lower'],
        ['Capital gain on sale', 'Possible', 'Not applicable']])
    body = hero('bonds', 'Invest in <span style="color:var(--accent)">bonds and G-Secs</span>',
                'Earn steady returns with fixed income. Add bonds to your portfolio from your trading account, and diversify away from equities.',
                ['Fixed interest (coupon) payments for steady income', 'Built for capital preservation and low-risk investing', 'Predictable returns for retirement and conservative plans', 'Government and company bonds, held in your Demat account'],
                crumbs=crumbs('Bonds'))
    body += trust()
    body += (f'<section class="ds-section"><div class="ds-card"><h2 class="ds-h3" style="margin-top:0">Bond prices and yields {tag("Indicative")}</h2>'
             '<p class="ds-p">This page does not list individual bonds or their yields. Prices, ratings and yields change through the day. See the bonds on offer in the bond section of your account, then check the issuer, credit rating, maturity and yield before you place an order.</p>'
             f'<div class="ds-actions"><a class="ds-btn ds-btn-p" href="{ONBOARD}" data-cta="bd-note">Open free account</a><a class="ds-btn ds-btn-s" href="{LOGIN}" rel="noopener">Log in to see bonds</a></div></div></section>')
    body += section('What is a bond?', '<div class="ds-split2"><div><p class="ds-p">A bond is a debt security issued by corporations, governments or other entities to raise capital. When you buy a bond, you lend money to the issuer. In return you get regular interest payments and the face value back at maturity.</p>'
                    '<p class="ds-p" style="margin-top:12px">The bond agreement sets the interest rate, the terms of payment (debt servicing) and the maturity. The interest rate is called the coupon rate, and the payouts are set in advance. Bonds trade in the secondary market, so you can buy and sell them like other investments.</p></div>'
                    + '<div class="ds-card"><h3 class="ds-h3" style="margin-top:0">Example bond</h3>' + kvo([('Face value', 'x1', False), ('Coupon rate', 'x2', False), ('Term', 'x3', False), ('Interest each year', 'x4', False)], 2).replace('data-out="x1">–', '>₹10,000').replace('data-out="x2">–', '>6%').replace('data-out="x3">–', '>10 years').replace('data-out="x4">–', '>₹600') + '</div></div>'
                    '<p class="ds-note">Example from the live page: a 10-year bond with a face value of ₹10,000 and a 6% coupon pays ₹600 a year.</p>')
    body += section('Why invest in bonds', feat_grid([
        ('wallet', 'Steady returns', 'Regular income through fixed interest.', None, None), ('shield', 'Capital safety', 'Lower volatility compared to equities.', None, None),
        ('layers', 'Diversification', 'Balances high-risk assets in a portfolio.', None, None), ('clock', 'Predictable cash flows', 'Useful for financial planning.', None, None),
        ('percent', 'Tax efficiency', 'Some bonds offer tax-free interest, for example municipal bonds.', None, None),
        ('pie', 'Prefer a fund?', 'Debt mutual funds hold many bonds in one fund.', '/mutual-fund', 'Explore mutual funds')], 3),
        lede='Bonds suit capital preservation, retirement planning and conservative investors. They are not risk-free: credit, interest-rate and liquidity risks apply.')
    body += section('Types of bonds', explorer, lede='Seven kinds of bonds. Search or pick a group to compare them.', id='types')
    body += section('Work out a bond’s cash flows', calc, lede='See what a bond pays each year, what you get back and the yield, before you look at real bonds.', id='calculator')
    body += section('Features of a bond', feats)
    body += section('Bonds and debentures', vs)
    body += section('How does a bond work?', steps([
        ('The issuer raises money', 'Governments and companies need stable funding. Disinvestment and IPOs do not give a steady flow of capital, so they issue bonds.'),
        ('Interest is paid', 'The issuer pays interest, called the coupon, at a fixed rate for the term of the bond.'),
        ('The bond can be traded', 'After issue, you can hold to maturity for every payment, or sell in the secondary market. You may earn a profit if the price is above face value.'),
        ('The principal is repaid', 'At maturity the issuer repays the face value. If you sell, the new holder receives the later interest payments.')]))
    body += section('How to start investing in bonds', '<div class="ds-split2"><div>'
                    f'<div class="ds-card ds-p2-card">{flow(["Open a Demat and trading account.", "Complete KYC verification online and upload your documents.", "Browse the available bonds in the bond section.", "Check the bond details: issuer, credit rating, maturity and yield.", "Place your order through the online portal.", "Hold the bond in your Demat account and receive interest on schedule.", "Track and manage your bonds from your dashboard."])}</div>'
                    f'<div class="ds-actions"><a class="ds-btn ds-btn-p" href="{ONBOARD}" data-cta="bd-steps">Open free account</a><a class="ds-btn ds-btn-s" href="{APP}" rel="noopener">Download app</a></div></div>'
                    '<div>' + feat_grid([('chart', 'Stockbrokers', 'Buy through online trading platforms, as you would a stock.', None, None),
                                         ('doc', 'RBI Retail Direct', 'For government bonds.', None, None),
                                         ('pie', 'Mutual funds and bond ETFs', 'Own many bonds through one fund.', '/etf', 'Explore ETFs'),
                                         ('rocket', 'Private placements and NCD IPOs', 'Offers from companies that raise money through debentures.', '/ipo', 'See IPOs')], 2) + '</div></div>',
                    lede='Seven steps, and four routes to buy a bond.', id='start')
    body += section('What to check before you invest', feat_grid([
        ('shield', 'Credit rating', 'The higher the rating, the lower the risk.', None, None), ('trend', 'Interest rate environment', 'Rising rates can lower bond prices.', None, None),
        ('clock', 'Time to maturity', 'Longer maturity often carries more risk.', None, None), ('swap', 'Liquidity', 'Make sure you can exit easily if you need to.', None, None),
        ('doc', 'Issuer’s financial health', 'Research the company or the government.', None, None), ('percent', 'Taxation', 'Interest is taxable unless the bond is tax-free.', None, None)], 3))
    body += section('Bond or fixed deposit?', fd, lede='Both pay fixed returns, but they behave differently.')
    body += section('Frequently asked questions', faq(faqs))
    body += section('Learn about bonds', blog_cards([
        ('Non Convertible Debentures (NCDs): features, types and benefits', BLOG_BASE + 'non-convertible-debentures-ncds-features-types-example'),
        ('US bond yields impact on Indian stock market: watch the gap, not the level', BLOG_BASE + 'us-bond-yields-impact-on-indian-stock-market-watch-the-gap-not-the-level'),
        ('What is a Sovereign Gold Bond? A complete guide', BLOG_BASE + 'sovereign-gold-bond-complete-guide'),
        ('Understanding bonds vs. stocks: key differences explained', BLOG_BASE + 'bonds-vs-stocks-key-differences'),
        ('What are debt mutual funds and when should you invest in them?', BLOG_BASE + 'what-are-debt-mutual-funds-guide'),
        ('Understanding investment products: stocks, bonds, mutual funds, ETFs and SIPs', BLOG_BASE + 'understanding-investment-products-beginners-guide-to-stocks-bonds-mutual-funds-etfs-and-sips')]))
    body += learn([LEARN[2], LEARN[4]])
    body += related([('pie', 'Mutual funds', 'SIPs from ₹100 a month, including debt funds.', '/mutual-fund', None), ('layers', 'ETFs', 'Diversify in one trade.', '/etf', None),
                     ('repeat', 'Stock SIP', 'Invest a fixed amount in stocks on a schedule.', '/stock-sip', None), ('calc', 'FD calculator', 'Compare a deposit with a bond.', '/calculators/fd-calculator', None)])
    body += band('Add bonds to your portfolio', 'Open a free Demat account in minutes and invest in fixed income from one place.', ('Open free account', ONBOARD), ('Download app', APP))
    body += risk('Bonds carry credit, interest-rate and liquidity risk. You may lose part or all of your investment if an issuer defaults, and a bond sold before maturity can fetch less than you paid. Tax rules depend on the bond and on you. ' + RISK_TRADE)
    return page('bonds', 'Bonds and G-Secs: Invest in Bonds Online in India | Indiabulls Securities',
                'Invest in bonds online with Indiabulls Securities. Add fixed-income securities to your portfolio from your trading account. Explore bonds today.',
                body, '/bonds', [ld(faqs), crumb_ld('Bonds', '/bonds')], scripts=JS)


# =================================================================== STOCK SIP
def stock_sip():
    faqs = [
        ('What is Stock SIP?', 'Stock SIP (Systematic Investment Plan) lets you invest a fixed amount or quantity in selected stocks at regular intervals.'),
        ('Why should I invest through Stock SIP when I can invest in cash segment?', 'Stock SIP promotes disciplined investing, helps average out purchase cost, and removes the need to time the market.'),
        ('What is a Stock SIP Request?', 'It is an instruction placed by an investor to automatically buy a stock in fixed amount or quantity on a set frequency.'),
        ('Do I need to allocate funds for placing a Stock SIP or is it auto-debited from my linked bank account?', 'Funds are generally required in the trading account before execution; they are not auto-debited from your bank.'),
        ('What is meant by "Frequency"? Please explain how it works?', 'Frequency refers to how often the stock purchase happens—options may include daily, weekly, monthly, etc.'),
        ('What is "Amount" based Stock SIP?', 'You invest a fixed amount in a stock at regular intervals; the quantity bought varies based on market price.'),
        ('What is "Quantity" based Stock SIP?', 'You buy a fixed number of shares at each interval regardless of price, so the amount invested may vary.'),
        ('How can I invest through Stock SIP?', 'You choose a stock, decide the SIP type, amount or quantity, set frequency, and authorize the request via your broker.'),
        ('Are there any additional charges incurred for placing Stock SIPs?', 'Usually, there are no extra charges, but normal brokerage, taxes, and fees apply as in regular trades.'),
        ('Can I modify or cancel my Stock SIPs?', 'Yes, Indiabulls Securities Limited allow you to modify or cancel SIPs at any time before the next scheduled date.'),
        ('Is auto renewal function available for Stock SIPs?', 'Yes, Indiabulls Securities Limited offer auto-renewal options for SIPs.'),
        ('Can I check the future value of Stock SIPs?', 'Yes, Indiabulls Securities Limited provide SIP calculators to project future values based on assumed returns.'),
        ('What is Step-up feature in Stock SIP? How can I avail of this feature?', 'The Step-up feature allows you to increase your SIP amount/quantity periodically; you can opt for it while setting up the SIP.'),
    ]
    est = calc_card('sip', f'''<div class="ds-calc"><div>
{fld('ss-amt', 'Amount for each purchase', 5000, '₹', '', mn=500, mx=100000, step=500, lo='₹500', hi='₹1 lakh')}
<div class="ds-fld"><div class="ds-fh"><span>How often</span></div>{chips('ss-freq', [('12', 'Monthly'), ('52', 'Weekly'), ('250', 'Daily')], 'SIP frequency')}</div>
{fld('ss-yrs', 'Years you stay invested', 10, '', 'yr', mn=1, mx=30, step=1, lo='1', hi='30')}
{fld('ss-ret', 'Return you assume, a year', 12, '', '%', mn=1, mx=30, step=0.5, lo='1%', hi='30%')}
{fld('ss-step', 'Raise the amount each year by', 0, '', '%', mn=0, mx=25, step=1, lo='0%', hi='25%')}</div>
<div>{kvo([('You invest', 'inv', True), ('Estimated value', 'val', True), ('Estimated gain', 'gain', False), ('Value as a multiple', 'mult', False), ('Number of purchases', 'cnt', False), ('Amount in the last year', 'last', False)])}
{split_bar('What you invest', 'Estimated gain')}
<p class="ds-p" style="margin-top:16px" data-out="msg"></p></div></div>''',
                    f'{tag("Illustrative")} Assumes one fixed return every year and each purchase made at the start of the period. Daily uses about 250 trading days a year. Real stock prices rise and fall, so your value can be lower than what you invest. '
                    'Brokerage, taxes and fees are not included. Not a forecast or advice.')
    rca = calc_card('rca', f'''<div class="ds-calc"><div>
<div class="ds-fld"><div class="ds-fh"><span>Type of Stock SIP</span></div>{chips('rc-mode', [('amt', 'Amount based'), ('qty', 'Quantity based')], 'Stock SIP type')}</div>
<p class="ds-p" style="margin-top:16px" data-out="rule"></p>
{kvo([('You invest in all', 'inv', True), ('Shares you own', 'sh', True), ('Your average cost a share', 'avg', False), ('Plain average of the prices', 'pavg', False)])}
<p class="ds-p" style="margin-top:16px" data-out="msg"></p></div>
<div class="ds-tw"><table><caption class="ds-sr">Six purchases at six hypothetical prices</caption><thead><tr><th scope="col">Month</th><th scope="col">Price</th><th scope="col">You invest</th><th scope="col">Shares</th></tr></thead><tbody data-out="rows"></tbody></table></div></div>''',
                   f'{tag("Hypothetical")} The six prices are made up to show the idea. They are not a forecast of any stock. In an amount-based SIP a fixed amount buys more shares when the price is low and fewer when it is high, so your average cost can sit below the plain average of the prices.')
    cmp_ = table('Stock SIP, mutual funds and lump sum compared', ['', ('Stock SIP', True), ('Mutual funds', True), ('Lump sum', True)], [
        ['How you invest', 'Direct ownership of stocks', 'Managed by professionals', 'One-time investment'],
        ['Cost and risk', 'Lower expense ratios', 'Higher fees (1 to 2%)', 'Higher exposure to market risk'],
        ['Control and outcome', 'Full control over where you invest', 'Limited customisation', 'Greater potential for quick gains or losses']],
        foot='<p class="ds-note" style="padding:0 var(--pad) 14px">Indiabulls says Stock SIPs can outperform mutual funds by up to 1.5% a year. This is not a guarantee: results depend on the stocks you pick and on the market, and past performance is not a guide to future returns.</p>')
    body = hero('stock-sip', 'Make investing easy with <span style="color:var(--accent)">Stock SIP</span>',
                'Consistency is the new king. Invest a fixed amount in the stocks you choose, on a schedule, and build long-term wealth step by step.',
                ['Systematic investing in individual stocks', 'Daily, weekly or monthly, your choice', 'Simple, automated orders on your schedule', 'You own the shares directly in your Demat account'],
                crumbs=crumbs('Stock SIP'))
    body += trust()
    body += section('What is Stock SIP?', '<div class="ds-split2"><div><p class="ds-p">Stock SIP (Systematic Investment Plan in stocks) is a way to invest in individual stocks regularly, such as monthly, weekly or daily, with a fixed amount. You do not need to buy a large quantity at once.</p>'
                    f'<div class="ds-actions"><a class="ds-btn ds-btn-p" href="{LOGIN}" rel="noopener" data-cta="sip-login">Log in to SIP</a><a class="ds-btn ds-btn-s" href="{ONBOARD}" data-cta="sip-open">Open account</a></div></div>'
                    + feat_grid([('repeat', 'Systematic Investment Plan', 'A fixed amount or quantity at regular intervals.', None, None), ('clock', 'Flexible frequency', 'Choose how often it buys.', None, None),
                                 ('bolt', 'Simple and automated', 'The system places the orders for you.', None, None)], 3).replace('ds-grid ds-grid-3', 'ds-grid ds-grid-3 ds-p2-g3') + '</div>')
    body += section('Benefits of Stock SIP', feat_grid([
        ('target', 'Disciplined investing', 'Invest regularly without worrying about timing the market.', None, None), ('swap', 'Rupee cost averaging', 'Buy stocks at different price levels, balancing highs and lows.', None, None),
        ('trend', 'Wealth creation', 'Build long-term wealth by accumulating quality stocks.', None, None), ('layers', 'Flexibility', 'Start small and increase your investment any time.', None, None),
        ('bolt', 'Convenience', 'Automated investments, so there is no need to track daily.', None, None), ('users', 'Direct ownership', 'You own the shares directly, unlike mutual funds.', None, None)], 3))
    body += section('Estimate what a Stock SIP could build', est, lede='Try your own amount and time. It shows what a steady return would do, not what any stock will do.', id='estimator')
    body += section('See how price averaging works', rca, lede='Same six prices, two ways to invest. Switch the type and watch the average cost.', id='averaging')
    body += section('Stock SIP vs mutual funds vs lump sum', cmp_)
    body += section('What you can set in a Stock SIP', feat_grid([
        ('wallet', 'Amount or quantity', 'Amount based: a fixed amount each time, so the shares bought vary. Quantity based: a fixed number of shares, so the amount varies.', None, None),
        ('clock', 'Frequency', 'How often the purchase happens: daily, weekly, monthly and so on.', None, None),
        ('trend', 'Step-up', 'Raise the amount or quantity from time to time. Choose it while you set up the SIP.', None, None),
        ('repeat', 'Auto-renewal', 'Indiabulls Securities offers auto-renewal for SIPs.', None, None),
        ('lock', 'Modify or cancel', 'Change or cancel a SIP any time before the next scheduled date.', None, None),
        ('doc', 'Funds and charges', 'Keep funds in your trading account before each run. They are not auto-debited from your bank. Normal brokerage, taxes and fees apply, as in regular trades.', '/pricing', 'See pricing')], 3))
    body += section('Ready to start your Stock SIP?', steps([('Log in', 'Log in to the Indiabulls Securities app or web.'), ('Open Stock SIP', 'Go to the Stock SIP section.'), ('Choose your stocks', 'Select the companies you want to invest in.'),
                                                              ('Enter SIP details', 'Set amount or quantity, frequency and step-up.'), ('Confirm', 'Confirm and submit your SIP request.'), ('Orders run by themselves', 'The system places orders on your schedule.')]).replace('--n:6', '--n:3') +
                    f'<div class="ds-actions"><a class="ds-btn ds-btn-p" href="{LOGIN}" rel="noopener" data-cta="sip-steps">Log in to SIP</a><a class="ds-btn ds-btn-s" href="{APP}" rel="noopener">Download app</a><a class="ds-btn ds-btn-s" href="{E(L("/investors/stock-sip-terms-of-use"))}">Stock SIP terms of use</a></div>')
    body += section('Frequently asked questions', faq(faqs))
    body += section('Learn about SIPs', blog_cards([
        ('Stock SIP: meaning, types, benefits and how to start a SIP in stocks', BLOG_BASE + 'stock-sip-meaning-types-benefits'), ('Top myths about SIPs and why they are wrong', BLOG_BASE + 'sip-myths-and-why-they-are-wrong'),
        ('Understanding investment products: stocks, bonds, mutual funds, ETFs and SIPs', BLOG_BASE + 'understanding-investment-products-beginners-guide-to-stocks-bonds-mutual-funds-etfs-and-sips'),
        ('How to stop SIP: online and offline steps, timelines and what happens next', BLOG_BASE + 'how-to-stop-sip'), ('XIRR vs CAGR: why the same SIP shows two different returns', BLOG_BASE + 'xirr-vs-cagr'),
        ('SIP vs lump sum: which mutual fund investment style suits you?', BLOG_BASE + 'sip-vs-lump-sum-investment-which-suits-you')]))
    body += learn([LEARN[2], LEARN[4], LEARN[5]])
    body += related([('calc', 'SIP calculator', 'Plan a mutual fund SIP.', '/calculators/sip-calculator', None), ('pie', 'Mutual funds', 'SIPs from ₹100 a month.', '/mutual-fund', None),
                     ('chart', 'Stocks', 'Browse stocks and charts.', '/stock', None), ('search', 'Stock screener', 'Find stocks to put on a SIP.', '/stock/screener', None)])
    body += band('Start your Stock SIP', 'Open a free Demat account, then set up a SIP in the stocks you choose.', ('Open free account', ONBOARD), ('Log in to SIP', LOGIN))
    body += risk('Stock SIP does not guarantee profit or protect against loss. Stock prices can fall as well as rise, and buying on a schedule does not remove market risk. Brokerage, taxes and fees apply as on regular trades. ' + RISK_TRADE)
    return page('stock-sip', 'Stock SIP: Invest in Stocks Every Month | Indiabulls Securities',
                'Start a Stock SIP with Indiabulls Securities and invest in your chosen shares automatically every month. Build wealth steadily at ₹11 flat brokerage.',
                body, '/stock-sip', [ld(faqs), crumb_ld('Stock SIP', '/stock-sip')], scripts=JS)


# =================================================================== MTF
def mtf():
    faqs = [
        ('What is Margin Trading Facility (MTF)?', 'MTF is a service provided by Indiabulls Securities limited that allows investors to buy stocks by paying only a portion of the total trade value. The remaining is funded by the us. This facility offers leverage, amplifying potential returns and risks.', 'basics'),
        ('Who is eligible for MTF?', 'Any investor with an active Trading and Demat account with Indiabulls Securities limited and who complies with SEBI guidelines is eligible for MTF.', 'basics'),
        ('What is the margin requirement to use MTF?', 'The investor must maintain a minimum margin, which can be in the form of cash and/or approved securities. The margin percentage depends on the specific stock and broker’s internal policies.', 'margin'),
        ('How is interest charged on MTF?', 'Interest is calculated daily on the borrowed amount and is typically charged monthly or as per our billing cycle. The interest rate is set by the broker and is subject to change.', 'cost'),
        ('How long can I hold stocks under MTF?', 'You can hold MTF positions as long as you maintain the required margin and meet all our and NSE conditions. We offer unlimited holding periods, subject to compliance.', 'basics'),
        ('What happens if my margin falls below the required level?', 'A margin call is triggered. If you don’t restore the required margin within the specified time, the broker may square off your position to recover the shortfall.', 'risk'),
        ('Can I sell stocks bought under MTF the next day?', 'Yes, MTF positions can be squared off as early as the next trading day. However, ensure all such transactions comply with SEBI norms and Indiabulls securities Ltd. guidelines.', 'exit'),
        ('Can I convert an MTF position to delivery?', 'Yes, by paying the full purchase value (including interest), you can convert your MTF position into a delivery-based holding in your Demat account.', 'exit'),
        ('Are there fees for pledging/unpledging shares as margin?', 'Yes. Indiabulls Securities limited charges ₹20 + 18% GST per script for both pledging and unpledging, regardless of share quantity. Each script or separate request incurs a new charge.', 'cost'),
        ('Which stocks are eligible under MTF?', 'Only NSE-approved stocks listed by the broker as MTF-eligible can be traded. The eligible list may change based on volatility, liquidity, or broker policies.', 'basics'),
        ('How does interest calculation work for MTF?', 'Interest is charged on the borrowed amount daily and is calculated using our predefined rate. It is added to your account at the end of the billing cycle.', 'cost'),
        ('Is MTF legal and safe?', 'Yes. MTF is regulated by NSE and offered only by SEBI-registered brokers. It is safe when used responsibly, but it involves leverage-related risks.', 'risk'),
        ('Can I use pledged shares as margin in MTF?', 'Absolutely. Investors can pledge approved securities to reduce the cash margin required and increase their buying capacity.', 'margin'),
        ('What is the maximum leverage I can get under MTF?', 'Leverage varies based on the stock and broker. Typically, Indiabulls securities limited offer up to 4x leverage on highly liquid, NSE-approved stocks.', 'margin'),
        ('Will I receive dividends on MTF stocks?', 'Yes. As the stocks are held in your Demat account (even if pledged), you remain the beneficial owner, and all dividends, bonuses, or rights issues are credited to you.', 'basics'),
        ('Can I use funds from selling MTF stocks instantly?', 'No. Proceeds from MTF stock sales are subject to broker settlement rules. In most cases, the sale proceeds are adjusted against outstanding margin obligations first.', 'exit'),
        ('What happens in case of a stock price crash under MTF?', 'If the stock price drops sharply and your margin falls below maintenance levels; your position may be squared off automatically to prevent further losses to you or the broker.', 'risk'),
        ('How can I check my current margin position?', 'You can monitor your margin balance, exposure, and risk in real time via the Indiabulls securities limited web platform or mobile app dashboard.', 'margin'),
        ('Is there a separate agreement for MTF?', 'Yes. As per NSE rules, users must sign a separate MTF Agreement (digitally) acknowledging the risks and terms before availing the facility.', 'basics'),
        ('Can I transfer pledged shares between brokers?', 'No. Pledged shares under MTF are locked with the broker. You must unpledge them first, transfer to another Demat account, and then re-pledge with the new broker.', 'margin'),
        ('Are there any tax implications of MTF?', 'Yes. Gains from MTF trades are treated like any other capital market transaction. However, interest paid is not considered a trading expense for capital gains calculation. Always consult a tax advisor.', 'cost'),
        ('How do I exit from MTF completely?', 'To exit, close all open MTF positions, settle any dues, unpledged all securities, and inform your broker if you no longer wish to use the facility.', 'exit'),
    ]
    faq_plain = [(q, a) for q, a, _ in faqs]
    est = calc_card('mtf', f'''<div class="ds-calc"><div>
{fld('mt-val', 'Value of the shares you buy', 100000, '₹', '', mn=10000, mx=10000000, step=10000, lo='₹10,000', hi='₹1 crore')}
{fld('mt-mar', 'Your margin, as a share of the trade', 25, '', '%', mn=25, mx=100, step=5, lo='25% (4x)', hi='100% (no loan)')}
{fld('mt-days', 'Days you hold the position', 30, '', 'days', mn=1, mx=365, step=1, lo='1', hi='365')}
{fld('mt-mv', 'Price move by the day you sell', 5, '', '%', mn=1, mx=30, step=1, lo='1%', hi='30%')}
<div class="ds-fld"><div class="ds-fh"><span>If the price</span></div>{chips('mt-dir', [('up', 'Rises'), ('down', 'Falls')], 'Price direction')}</div></div>
<div>{kvo([('You pay', 'pay', True), ('Indiabulls funds', 'fund', True), ('Leverage', 'lev', False), ('Interest a day', 'ipd', False), ('Interest for your days', 'int', False), ('Move needed to break even', 'be', False)])}
{split_bar('You pay', 'Indiabulls funds')}
<h3 class="ds-h3" data-out="scen">If the price moves</h3>
{kvo([('Gain or loss on the shares', 'pl', False), ('After interest', 'net', True), ('Return on the money you put in', 'ror', False), ('If you had paid in full', 'full', False)])}
<p class="ds-p" style="margin-top:16px" data-out="msg"></p></div></div>''',
                    f'{tag("Illustrative")} Interest is the flat 14% stated for MTF, worked out each day on the funded amount and treated as a yearly rate (14% divided by 365 a day). The order ticket shows your exact rupee interest a day before you confirm. '
                    'The margin on each stock is set by the exchange (VaR and ELM), so many stocks fund at less than 4x. Brokerage, taxes, pledge charges and GST are not included.')
    elig = (f'<div data-p2="elig"><div class="ds-toolbar"><div class="ds-search"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>'
            '<input id="el-q" type="search" data-p2q placeholder="Search a company or symbol" aria-label="Search stocks for MTF eligibility" autocomplete="off"></div>'
            f'{chips("el-st", [("all", "All"), ("yes", "MTF eligible"), ("no", "Not eligible")], "MTF status")}'
            f'{chips("el-cap", [("all", "Any size"), ("0", "Large cap"), ("1", "Mid cap"), ("2", "Small cap")], "Market-cap class")}</div>'
            '<div class="ds-card ds-flush"><ul class="ds-p2-res" data-p2-list aria-live="polite"></ul>'
            '<div class="ds-empty" data-p2e hidden>No stock matches. Clear the search or change the filters.</div>'
            '<button type="button" class="ds-foot" data-p2-more hidden>Show more</button></div>'
            f'<p class="ds-note"><span data-p2n>–</span> stocks match. <span data-out="elcount"></span> {tag("Snapshot")} Last session of <span data-out="asof">10 Dec 2026</span>. The list changes with volatility, liquidity and broker policy, so the order ticket always has the final say.</p></div>')
    terms = table('MTF key terms', ['Term', ('What to know', True)], [
        ['Maximum leverage', 'Up to 4x on highly liquid, NSE-approved stocks. It varies by stock.'], ['Interest', 'Flat 14%, charged daily on the borrowed amount and added to your account at the end of the billing cycle.'],
        ['Holding period', 'No fixed limit while you keep the required margin and meet Indiabulls and NSE conditions.'], ['Margin', 'Cash and approved pledged securities. The percentage depends on the stock.'],
        ['Pledge and unpledge', '₹20 + 18% GST per script, each time, whatever the quantity.'], ['Eligible stocks', 'Only NSE-approved stocks on the MTF list.'], ['Agreement', 'A separate MTF agreement, signed digitally, before you start.']])
    body = hero('margin-trading-facility', 'Buy up to 4X more. <span style="color:var(--accent)">Pay only while you hold.</span>',
                'Pay part of the trade and Indiabulls funds the rest, at a flat 14% interest. The order ticket shows exactly what it costs before you confirm.',
                ['Switch one field on the order ticket you already use', 'See your margin, the funded amount and the interest a day first', 'Pledge shares you own instead of selling them', 'Interest only on the amount you borrow'],
                crumbs=crumbs('Margin trading (MTF)'))
    body += trust()
    body += section('What 4X actually means', '<div class="ds-p2-eq"><div><span>You pay</span><b>₹25,000</b><small>25% margin, from cash or pledged shares</small></div><i aria-hidden="true">+</i>'
                    '<div><span>Indiabulls funds</span><b>₹75,000</b><small>The rest of the trade</small></div><i aria-hidden="true">=</i><div><span>You buy</span><b>₹1,00,000</b><small>You own the full position</small></div></div>'
                    '<p class="ds-note">Leverage shown is the maximum. The margin on each stock is set by exchange VaR and ELM, so many stocks fund at less than 4x. Your exact margin appears on the order ticket.</p>', id='what')
    body += section('Placing an MTF order', steps([('Find an eligible stock', 'Eligible scrips carry an MTF tag in search and on the quote page. Tap Buy as usual.'),
                                                   ('Switch the product to MTF', 'Same order window you use every day. One field changes.'),
                                                   ('Check the numbers, then confirm', 'Your margin, the funded amount and the rupee interest a day, all before you confirm.')]) +
                    f'<div class="ds-actions"><a class="ds-btn ds-btn-p" href="{APP}" rel="noopener" data-cta="mtf-order">Place an MTF order</a><a class="ds-btn ds-btn-s" href="#eligible">See eligible stocks</a></div>', id='order')
    body += section('Estimate the cost and the outcome', est, lede='Set the trade, the days you hold and a price move. See what you pay, what you borrow and what interest takes.', id='estimator')
    body += section('Which stocks are on the MTF list?', elig, lede='Search a company to see if it is MTF eligible. 4X applies only to the most liquid names.', id='eligible')
    body += section('Why traders use it', feat_grid([
        ('doc', 'See the cost before you buy', 'The order ticket shows how much you pay, how much Indiabulls funds and the interest a day, before you confirm.', None, None),
        ('lock', 'Pledge shares instead of selling', 'Use shares you already own as margin. You keep the shares and still get the extra buying power.', None, None),
        ('clock', 'No 3:20 square-off', 'An intraday position closes the same day. An MTF position does not. You can hold it as long as you keep the required margin.', None, None),
        ('percent', 'Interest only on what you borrow', 'You never pay interest on your own money. Pay more upfront and you borrow less, so the daily cost goes down.', None, None)], 4))
    body += section('MTF key terms', terms, lede='The main terms in one table.')
    body += section('Know the risks', feat_grid([
        ('bell', 'Margin calls', 'If your margin falls below the required level, you get a margin call. If you do not restore it in time, the position may be squared off.', None, None),
        ('trend', 'Losses are on the full position', 'Leverage magnifies gains and losses. You can lose more than the margin you put in.', None, None),
        ('wallet', 'Interest runs every day', 'Interest is charged daily on the funded amount, even if the stock falls.', None, None),
        ('lock', 'Pledged shares are locked', 'Unpledge before you transfer shares to another broker. Pledge and unpledge charges apply.', None, None)], 4),
        lede='MTF is regulated by NSE and offered only by SEBI-registered brokers. It is safe when used responsibly, but it carries leverage risk.')
    body += section('Frequently asked questions', f'<div data-p2="filter"><div class="ds-toolbar">{chips("fq-cat", [("all", "All"), ("basics", "Basics"), ("cost", "Cost"), ("margin", "Margin and pledge"), ("risk", "Risk"), ("exit", "Exit")], "FAQ topics")}</div>' +
                    faq_cat(faqs, None) + '<div class="ds-empty" data-p2e hidden>No question in this group.</div></div>', id='faq')
    body += section('Learn about margin trading', blog_cards([('Margin trading explained: risks, rewards and what you need to know', BLOG_BASE + 'margin-trading-guide'),
                                                              ('Margin Trading Facility: a comprehensive guide', BLOG_BASE + 'margin-trading-facility-mtf-a-comprehensive-guide'),
                                                              ('What is high frequency trading (HFT)? Meaning, how it works, pros and cons', BLOG_BASE + 'what-is-high-frequency-trading-hft')]))
    body += learn([LEARN[0], LEARN[3]])
    body += related([('percent', 'Pricing', 'Brokerage, charges and the flat 14% MTF interest.', '/pricing', None), ('calc', 'Brokerage calculator', 'Work out charges before you trade.', '/calculators/brokerage-calculator', None),
                     ('search', 'Stock screener', 'Filter stocks by MTF eligibility.', '/stock/screener', None), ('doc', 'Risk disclosures', 'Read the risk document.', '/investors/risk-disclosures', None)])
    body += band('Trade with leverage, with the cost in plain sight', 'Open a free account, sign the MTF agreement and switch an order to MTF.', ('Open free account', ONBOARD), ('Download app', APP))
    body += risk('Margin trading magnifies both gains and losses, and you can lose more than the margin you put in. Positions can be squared off if margin falls short. Read the MTF agreement and all related documents carefully. ' + RISK_TRADE)
    return page('margin-trading-facility', 'Margin Trading Facility (MTF): Trade with Leverage at 14% | Indiabulls Securities',
                'Use the Margin Trading Facility (MTF) from Indiabulls Securities to trade with leverage at a flat 14% interest. Buy more, pay later. Activate MTF today.',
                body, '/margin-trading-facility', [ld(faq_plain), crumb_ld('Margin trading facility', '/margin-trading-facility')], scripts=JS_SS)


# =================================================================== MOBILE APP
def phone(kind, label):
    """CSS device frame with a wireframe inside. kind: simple | portfolio | oi"""
    bars = {'simple': '<i class="w3"></i><i class="blk"></i><i class="w2"></i><i class="row"></i><i class="row"></i><i class="row"></i>',
            'portfolio': '<i class="w2"></i><i class="blk sm"></i><i class="w3"></i><i class="row"></i><i class="row"></i><i class="row"></i><i class="row"></i>',
            'oi': '<i class="w2"></i><div class="oib"><b style="height:35%"></b><b style="height:60%"></b><b style="height:85%"></b><b style="height:50%"></b><b style="height:70%"></b><b style="height:40%"></b></div><i class="w3"></i><i class="row"></i><i class="row"></i><i class="row"></i>'}[kind]
    return (f'<figure class="ds-p2-fig"><div class="ds-p2-phone" role="img" aria-label="{E(label)}"><span class="ds-p2-notch"></span><div class="ds-p2-scr">{bars}'
            '<span class="ds-p2-nav"><i></i><i></i><i></i><i></i></span></div></div><figcaption class="ds-note">Illustration, not a screenshot.</figcaption></figure>')


def mobile_app():
    faqs = [
        ('Is the app free to download?', 'Yes, the app is available for download at no cost. Charges may apply for trading and services as per applicable tariff.'),
        ('Can I trade in multiple segments using one app?', 'Yes, subject to activation and eligibility.'),
        ('Does the app provide investment advice?', 'No. The app is a transaction and information platform only.'),
        ('Is my data secure on the app?', 'Appropriate security and regulatory safeguards are in place.'),
        ('Where can I download the app from?', 'The app is available on official app stores for Android and iOS devices.'),
        ('Do I need a trading and Demat account to use the app?', 'Yes. A Demat and Trading account with Indiabulls Securities Limited is required for trading and investing.'),
        ('Can I open an account through the app?', 'Yes. Eligible users can initiate digital account opening through the app, subject to verification and regulatory approval.'),
        ('What if I forget my login credentials?', 'You can reset your password or retrieve your User ID using registered contact details.'),
        ('Can I track my portfolio on the app?', 'Yes. You can view holdings, open positions, and portfolio summaries across supported segments.'),
        ('Is biometric login supported?', 'Biometric login may be available on supported devices for added convenience.'),
        ('How can I get help if I face issues on the app?', 'Support can be accessed through customer care provided by Indiabulls Securities Limited.'),
    ]
    personas = tabs('app-persona', ['Beginners', 'Investors', 'Active traders'], [
        '<div class="ds-p2-split"><div><h3 class="ds-h3" style="margin-top:0">Start simple. Learn fast. Invest confidently.</h3>' + checks(['Easy onboarding with guided steps', 'Simple dashboards with clean market views', 'Educational insights built into the app', 'Risk-aware tools to help avoid common mistakes']) + '</div>' + phone('simple', 'Wireframe of a simple dashboard') + '</div>',
        '<div class="ds-p2-split"><div><h3 class="ds-h3" style="margin-top:0">Keep every investment in view.</h3>' + checks(['Holdings, open positions and portfolio summaries across supported segments', 'Stocks, IPOs and mutual funds from one account', 'Stock SIP to build positions on a schedule']) +
        f'<p style="margin:12px 0 0"><a class="ds-link ds-arrow" href="{E(L("/stock-sip"))}">See Stock SIP</a></p></div>' + phone('portfolio', 'Wireframe of a portfolio view') + '</div>',
        '<div class="ds-p2-split"><div><h3 class="ds-h3" style="margin-top:0">Read the market before price reacts.</h3>' + checks(['Open interest and F&amp;O analytics', 'Futures long and short positioning, and options activity', 'Equity, F&amp;O, currency and commodities in one app, subject to activation']) +
        f'<p style="margin:12px 0 0"><a class="ds-link ds-arrow" href="{E(L("/ibt-protrade"))}">Compare with the web terminal</a></p></div>' + phone('oi', 'Wireframe of an open interest chart') + '</div>'],
        'Who the app is for')
    app_vs = table('Mobile app and IBT ProTrade web terminal compared', ['', ('Indiabulls app', True), ('IBT ProTrade web', True)], [
        ['Runs on', 'iOS and Android', 'Any modern browser'], ['Best for', 'Trading on the move', 'Serious traders at a desk'], ['Layouts', 'One fixed layout', 'Save and switch widget layouts'],
        ['Option chain with Greeks', 'Yes', 'Yes, in four modes'], ['Multi-leg strategy builder', 'Yes', 'Yes, with Strategy Charts'], ['TradingView charts', 'Yes', 'Yes'],
        ['Installation', 'App store or Play Store', 'None'], ['Cost', 'Free to download', 'Free']],
        foot=f'<a class="ds-foot" href="{E(L("/ibt-protrade"))}">See IBT ProTrade</a>')
    body = p2_hero('One app to <span style="color:var(--accent)">trade, invest and grow</span>',
                   'From your first investment to advanced F&amp;O strategies. Trade equity, F&amp;O, currency and commodities on the move at ₹11 flat per executed order*.',
                   ['Investing, trading, analytics and automation in one app', 'A clean design that grows from beginner to professional', 'Open interest and F&amp;O analytics built in', 'Free to download; trading charges as per tariff'],
                   'Mobile app', phone('simple', 'Wireframe of the app home screen'), store_btns(False))
    body += trust()
    body += section('Designed for every stage of your market journey', personas, lede='Pick the way you invest to see what the app gives you.', id='journey')
    body += section('Market intelligence', '<div class="ds-split2"><div><h3 class="ds-h3" style="margin-top:0">Open interest and F&amp;O analytics</h3><p class="ds-p">See where positions are building before price reacts.</p>' +
                    checks(['OI built-up and historical built-up', 'Futures long and short positioning', 'Options activity']) + '</div>' + feat_grid([
                        ('bolt', 'Designed for speed', 'Thumb-friendly navigation. Smart defaults, with advanced options hidden until you need them. Simple first, advanced when you want it.', None, None),
                        ('layers', 'One app for everything', 'Investing, trading, analytics and automation together.', None, None)], 2) + '</div>')
    body += section('Why users choose the Indiabulls Securities app', feat_grid([
        ('layers', 'One app for it all', 'Investing, trading, analytics and automation.', None, None), ('trend', 'Scales with you', 'A clean UI that grows from beginner to professional.', None, None),
        ('chart', 'Institutional-grade data', 'Simplified for retail traders.', None, None), ('users', 'Designed to grow with you', 'It will not overwhelm you.', None, None)], 4))
    body += section('What you can do in the app', feat_grid([
        ('layers', 'Trade many segments', 'Equity, F&amp;O, currency and commodities from one login, subject to activation and eligibility.', None, None),
        ('pie', 'Track your portfolio', 'Holdings, open positions and portfolio summaries across supported segments.', None, None),
        ('doc', 'Open an account', 'Eligible users can start digital account opening in the app, subject to verification and regulatory approval.', None, None),
        ('lock', 'Sign in your way', 'Reset your password or retrieve your User ID with your registered contact details. Biometric login may be available on supported devices.', None, None),
        ('shield', 'Secure by design', 'Appropriate security and regulatory safeguards are in place.', None, None),
        ('headset', 'Help when you need it', 'Reach customer care from the app, or call 022-61446300.', '/support', 'Get support')], 3))
    body += section('Get the app in three steps', steps([('Download the app', 'It is free on the official app stores for Android and iOS.'), ('Log in or open an account', 'Use your Indiabulls login, or start digital account opening if you are new.'),
                                                         ('Add funds and trade', 'Fund your account and place your first order once your account is active.')]) +
                    f'<div class="ds-actions">{store_btns()}</div>', id='get')
    body += section('App, web or terminal?', app_vs, lede='One account works on every platform and your positions are common between them.')
    body += section('Our other trading platforms', feat_grid([
        ('monitor', 'IBT ProTrade terminal', 'A widget-based web terminal with Strategy Charts, a four-mode option chain and trading from the chart.', '/ibt-protrade', None),
        ('cpu', 'PIB EXE', 'A desktop platform with internet trading features for a rich trading experience.', '/power-indiabulls-exe', None)], 2))
    body += section('Frequently asked questions', faq(faqs))
    body += section('Learn about trading platforms', blog_cards([
        ('Web vs mobile vs terminal trading platforms: which to choose?', BLOG_BASE + 'web-vs-mobile-vs-terminal-trading'),
        ('Avoid these common mistakes in online trading: a guide for new investors', BLOG_BASE + 'avoid-common-mistakes-in-online-trading-guide-for-new-investors'),
        ('A guide to technical and fundamental analysis in online trading', BLOG_BASE + 'comprehensive-guide-to-technical-and-fundamental-analysis-in-online-trading')]))
    body += learn([LEARN[0], LEARN[1]])
    body += band('Trade and invest from your phone', 'Download the app and open a free trading and Demat account in minutes.', ('Open free account', ONBOARD), ('Download app', APP))
    body += risk('The app is a transaction and information platform only. It does not give investment advice. ' + RISK_TRADE + ' *Applicable in all segments of NSE (CM, FO, CD), BSE (CM, FO) and MCX. Illustrations on this page are drawings, not screenshots.')
    return page('mobile-app', 'Indiabulls Securities App: Stock Trading App for Android and iPhone',
                'Trade in equity, F&O, currency and commodities on the move with the Indiabulls Securities app. Download and start trading at ₹11 flat.',
                body, '/mobile-app', [ld(faqs), crumb_ld('Mobile app', '/mobile-app')], scripts=JS)


# =================================================================== IBT PROTRADE
def browser(label):
    return (f'<figure class="ds-p2-fig"><div class="ds-p2-browser" role="img" aria-label="{E(label)}"><div class="ds-p2-bar"><i></i><i></i><i></i><span></span></div>'
            '<div class="ds-p2-lay ds-p2-lay-hero"><span class="a">Watchlist</span><span class="b">Chart</span><span class="c">Option chain</span><span class="d">Order ticket</span></div></div>'
            '<figcaption class="ds-note">Illustration of a widget layout, not a screenshot.</figcaption></figure>')


LAYOUTS = [('Start from scratch', 'An empty grid. Add the widgets you want and lay them out yourself.', ['Empty grid']),
           ('Indiabulls originals', 'A ready-made workspace designed by Indiabulls to start trading right away.', ['Watchlist', 'Chart', 'Order ticket', 'Positions']),
           ('Watchlist driven', 'A workspace built around your watchlists.', ['Watchlist', 'Watchlist', 'Quote', 'Order ticket']),
           ('Indiabulls charts', 'A workspace built around charts.', ['Chart', 'Chart', 'Watchlist', 'Order ticket']),
           ('Option analyser', 'A workspace built around the option chain and option analytics.', ['Option chain', 'Strategy chart', 'Greeks', 'Order ticket']),
           ('Future analyser', 'A workspace built around futures screeners and buildup.', ['Future screener', 'Buildup', 'Chart', 'Order ticket'])]


def ibt_protrade():
    faqs = [
        ('What is IBT ProTrade?', 'IBT ProTrade is a powerful web-based trading terminal that lets you manage your portfolio, analyze charts, trade options, and execute orders all from one place with minimal clicks.'),
        ('Is IBT ProTrade free?', 'Yes. IBT ProTrade is included with every Indiabulls Securities trading account. There is no platform fee, no monthly subscription and no data charge. You pay brokerage on the orders you place, plus statutory charges as levied.'),
        ('Do I need to install anything?', 'No. IBT ProTrade runs in any modern browser: Chrome, Edge, Firefox or Safari. Your layouts are saved to your account, so any machine you log in from looks the same.'),
        ('Can I customize my workspace layout?', 'Yes. You can choose from six ready-made layouts or create your own by dragging and resizing panels. Every workspace you design is saved for instant access on your next login.'),
        ('Can I save multiple watchlists and manage them easily?', 'Yes. Create unlimited watchlists for different trading strategies and asset classes. Switch between them instantly, and each watchlist remembers your column preferences, sorting, and layout settings automatically.'),
        ('Can I trade directly from the chart?', 'Yes. Flip the Trade on Charts toolbar switch and the chart becomes your order surface. Buy and sell tags pin to the price axis, and the ticket stages your limit, take profit, and stop loss beside them.'),
        ('Is IBT ProTrade available on mobile?', 'IBT ProTrade is a web platform optimized for desktop and tablet. For mobile trading, download our Mobile Trading App from the App Store or Google Play.'),
        ('What instruments can I trade?', 'Equities, F&O (futures and options), commodities, currencies, and more. IBT ProTrade supports all instruments available on the Indiabulls Securities platform.'),
        ('Can I place multi-leg option strategies?', 'Yes. Build the position in Strategy Charts, check the payoff and the margin it needs, then send every leg from a single ticket instead of one order at a time.'),
        ('Are the charts real TradingView charts?', 'Yes. The TradingView charting engine is built into the terminal, with its indicators and drawing tools. No separate TradingView subscription is needed.'),
        ('Can I use IBT ProTrade alongside Power Indiabulls?', 'Yes. One account works across all our platforms and your positions are common between them, so you can start an order on one and manage it on another.'),
        ('What if I get stuck?', 'Support is reachable from inside the terminal, or on 022-61446300 during market hours. The FAQ and help centre cover the common setup questions.'),
    ]
    lay_panels = []
    for i, (name, desc, panes) in enumerate(LAYOUTS):
        wf = ''.join(f'<span class="p{k}">{p}</span>' for k, p in enumerate(panes))
        lay_panels.append(f'<div class="ds-p2-split"><div><h3 class="ds-h3" style="margin-top:0">{name}</h3><p class="ds-p">{desc} Panels move, resize and swap once you are inside.</p></div>'
                          f'<figure class="ds-p2-fig"><div class="ds-p2-lay ds-p2-lay-{i}" role="img" aria-label="Schematic of the {E(name)} layout">{wf}</div><figcaption class="ds-note">Schematic only, not the real screen.</figcaption></figure></div>')
    lay = tabs('ibt-lay', [n for n, _, _ in LAYOUTS], lay_panels, 'Starting layouts')
    pinned = '<p class="ds-tags" style="margin:0 0 16px"><span class="ds-tag on">Pinned above every mode</span><span class="ds-tag">Expiry</span><span class="ds-tag">Strike range</span><span class="ds-tag">Days to expiry</span><span class="ds-tag">PCR</span></p>'
    chain = pinned + tabs('ibt-chain', ['Price', 'Greeks', 'Straddle', 'OI'], [
        '<div class="ds-p2-split"><div><p class="ds-p">Six columns a side: volume, volume PCR, OI, OI change and LTP, plus a trend read on every strike.</p>'
        '<p class="ds-tags"><span class="ds-tag">LU long unwinding</span><span class="ds-tag">SB short buildup</span><span class="ds-tag">SC short covering</span></p></div>' + checks(['Calls and puts side by side around each strike', 'A trend tag on every strike', 'One live tick behind all four modes']) + '</div>',
        '<p class="ds-p">Live Greeks for the strikes you are watching, in the same chain.</p>' + checks(['Same expiry, strike range, days to expiry and PCR as the other modes']),
        '<p class="ds-p">The straddle at each strike, in the same chain.</p>' + checks(['Same expiry, strike range, days to expiry and PCR as the other modes']),
        '<p class="ds-p">Open interest across the strikes, in the same chain.</p>' + checks(['Same expiry, strike range, days to expiry and PCR as the other modes'])], 'Option chain modes')
    inside = tabs('ibt-in', ['Strategy Chart', 'Futures screeners', 'Max pain'], [
        '<h3 class="ds-h3" style="margin-top:0">The straddle and the index on one timeline</h3><p class="ds-p">Pick an index and a strike. Strategy Chart plots the combined straddle premium against spot from the open.</p>' +
        checks(['Straddle chart for NIFTY, BANKNIFTY, FINNIFTY and MIDCAPNIFTY', 'A strike selector, so you can walk the chart up and down the chain', 'Premium and spot on their own axes against the same clock']),
        '<h3 class="ds-h3" style="margin-top:0">Futures screeners that name the move, not just the number</h3><p class="ds-p">Future Screener reads price and open interest together and labels every contract as short covering or long build-up. Future ranks the price and OI gainers and losers for the expiry, and Future Buildup logs the index minute by minute with VWAP beside it.</p>' +
        checks(['Price and OI gainers and losers, ranked for the expiry you pick', 'A trend tag on every contract: short covering, long build-up, long unwinding', 'Minute-by-minute index buildup with VWAP, as a table or a chart', 'A heatmap dashboard when you want the whole board in one glance']),
        '<h3 class="ds-h3" style="margin-top:0">Max pain, and the contracts actually trading</h3><p class="ds-p">Max Pain plots call and put pain across the strike range and names the max-pain strike.</p>' +
        checks(['Call and put pain across every strike, with the max-pain strike marked', 'Most active contracts by count and by traded value, calls or puts', 'Filter by expiry, by index or stocks, and jump a strike into the chain'])], 'Terminal analytics')
    cmp_ = table('IBT ProTrade web and the Indiabulls Securities app compared', ['Feature', ('IBT ProTrade web', True), ('Indiabulls Securities app', True)], [
        ['Runs on', 'Any modern browser', 'iOS, Android'], ['Best for', 'Serious traders at a desk', 'Trading on the move'], ['Customisable widget layouts', 'Save and switch', 'One fixed layout'],
        ['Option chain with Greeks', 'Four modes', 'Yes'], ['Multi-leg strategy builder', 'Strategy Charts', 'Yes'], ['TradingView charts', 'Yes', 'Yes'], ['Basket and advanced orders', 'Yes', 'Yes'],
        ['Installation required', 'No', 'App store and Play Store'], ['Cost', 'Free', 'Free']])
    why = [('headset', 'Instant customer service', 'Connects you to our experts whenever required.'), ('bolt', 'Super-fast execution', 'Trade faster and smarter.'), ('book', 'Strong research and recommendation', 'Get updates and ideas from our experienced research team.'),
           ('search', 'In-depth insights', 'Exclusive market insights through real-time commentary.'), ('clock', 'Comfort and convenience', 'Buy and sell stocks at your own comfort and convenience.'), ('pie', 'Investment monitoring', 'Monitor your investment performance with a simple and elegant design.'),
           ('cpu', 'Advanced technology', 'Advanced and refined trading technology.'), ('layers', 'Ergonomic design', 'Designed so your effort for trading is minimised.')]
    body = p2_hero('IBT ProTrade: <span style="color:var(--accent)">your terminal, your layout</span>',
                   'A widget-based web terminal with Strategy Charts, a four-mode option chain, colour-based linking and trade-from-chart execution. No subscription fee.',
                   ['Six ready-made layouts, or an empty grid to build your own', 'Option chain with live Greeks, straddle and OI modes', 'TradingView charts built in', 'Runs in any modern browser, nothing to install'],
                   'IBT ProTrade', browser('Wireframe of a widget-based trading terminal'),
                   f'<a class="ds-btn ds-btn-p" href="{LOGIN}" rel="noopener" data-cta="hero">Launch IBT ProTrade</a><a class="ds-btn ds-btn-s" href="{ONBOARD}">Open a trading account</a>')
    body += trust()
    body += section('Built for the way you trade', feat_grid([
        ('bolt', 'Intraday traders', 'One-click order entry, live five-level market depth, and a layout you set once and never touch again.', '/ibt-protrade#layouts', 'See the layout gallery'),
        ('swap', 'Options traders', 'A four-mode option chain with live Greeks, and strategies you build on the chart and send from one ticket.', '/ibt-protrade#chain', 'See the option chain'),
        ('pie', 'Long-term investors', 'Holdings, P&amp;L and research recommendations in one view, so a portfolio review takes minutes, not an evening.', '/ibt-protrade#inside', 'See what is inside')], 3),
        lede='One terminal, three very different desks. Start from the one that sounds like you.')
    body += section('Start building your layout', lay, lede='Six workspaces are ready the moment you open the terminal, or take the empty grid and lay it out yourself.', id='layouts')
    body += section('Read the whole options book, then trade it from the chart', chain, lede='The option chain runs in four modes over one live tick.', id='chain')
    body += section('Analytics you cannot run on a phone', inside, lede='The screeners, buildup and max-pain views that make the terminal worth a desk.', id='inside')
    body += section('Trade from the chart', '<div class="ds-split2"><div><p class="ds-p">Flip the Trade on Charts switch in the toolbar and the chart becomes your order surface. Buy and sell tags pin to the price axis, and the ticket stages your limit, take profit and stop loss beside them.</p>'
                    '<p class="ds-p" style="margin-top:12px">For options, build a multi-leg position in Strategy Charts, check the payoff and the margin it needs, then send every leg from a single ticket.</p></div>' + feat_grid([
                        ('chart', 'TradingView charts', 'The charting engine is built in, with its indicators and drawing tools. No separate subscription.', None, None),
                        ('layers', 'Colour-based linking', 'Widgets are linked by colour, one of the terminal\'s key features.', None, None)], 2) + '</div>', id='chart')
    body += section('Which Indiabulls platform is right for you?', cmp_, lede='One account, both platforms, common positions between them. Use whichever fits the moment.')
    body += section('Trading in three steps', steps([('Open a free account', 'A 2-in-1 trading and Demat account, opened digitally with PAN and Aadhaar.'), ('Log in to IBT ProTrade', 'Use your regular credentials. Nothing to download, nothing to configure first.'),
                                                     ('Set up your layout', 'Pick one of the six starting layouts or build your own from the widgets. Save it once and it is there every session.')]) +
                    f'<div class="ds-actions"><a class="ds-btn ds-btn-p" href="{ONBOARD}" data-cta="ibt-steps">Open a trading account</a><a class="ds-btn ds-btn-s" href="{LOGIN}" rel="noopener">Launch IBT ProTrade</a></div>')
    body += section('Why IBT ProTrade?', feat_grid([(i, t, d, None, None) for i, t, d in why], 4), lede='One terminal for the whole trade: pick a layout, read the chain, and send the order without leaving the chart.')
    body += section('Frequently asked questions', faq(faqs))
    body += section('Learn to use the terminal', blog_cards([
        ('Web vs mobile vs terminal trading platforms: which to choose?', BLOG_BASE + 'web-vs-mobile-vs-terminal-trading'), ('Option chain analysis: how to read an option chain step by step', BLOG_BASE + 'option-chain-analysis'),
        ('Open interest (OI) explained: how to read OI charts for support and resistance', BLOG_BASE + 'open-interest-analysis'), ('Different types of charts used in technical analysis: line, bar and candlestick', BLOG_BASE + 'technical-analysis-chart-types'),
        ('Options screener: how to scan every active contract by OI, price and volume', BLOG_BASE + 'options-screener-explained'), ('Mastering stock market charts: patterns and candlesticks for successful trading', BLOG_BASE + 'mastering-stock-market-charts-unveiling-patterns-and-candlesticks-for-successful-trading')]))
    body += learn([LEARN[1], LEARN[0]])
    body += related([('phone', 'Mobile app', 'Trade on the move.', '/mobile-app', None), ('cpu', 'PIB EXE', 'The desktop platform.', '/power-indiabulls-exe', None),
                     ('swap', 'Futures and options', 'Option chain, OI analytics and algos.', '/f&o', None), ('cpu', 'IB Algo', 'No-code algo trading.', '/ib-algo', None)])
    body += band('Your terminal is already in your account', 'If you trade with Indiabulls Securities, IBT ProTrade is one login away. If you do not yet, opening an account takes a few minutes.', ('Launch IBT ProTrade', LOGIN), ('Open a free account', ONBOARD))
    body += risk('Investments in the securities market are subject to market risks; read all the related documents carefully before investing. Derivatives trading involves a high degree of risk and is not suitable for all investors. Past performance is not indicative of future results. Indiabulls Securities Limited, SEBI Registration No. INZ000036136. Illustrations on this page are drawings, not screenshots.')
    return page('ibt-protrade', 'IBT ProTrade Web: Online Trading Terminal | Indiabulls Securities',
                'IBT ProTrade Web from Indiabulls Securities: a widget-based platform with Strategy Charts, a 4-mode option chain and TradingView charts. No subscription fee.',
                body, '/ibt-protrade', [ld(faqs), crumb_ld('IBT ProTrade', '/ibt-protrade')], scripts=JS)


reg('/bonds', 'bonds.html', bonds, label='Bonds and G-Secs', desc='Fixed income, government and corporate bonds', group='Pages', k='bond g-sec gsec fixed income ncd debenture coupon yield sovereign gold bond tbill')
reg('/stock-sip', 'stock-sip.html', stock_sip, label='Stock SIP', desc='Invest in stocks on a schedule', group='Pages', k='sip stock sip systematic investment rupee cost averaging step up')
reg('/margin-trading-facility', 'margin-trading-facility.html', mtf, label='Margin trading facility (MTF)', desc='Buy up to 4x, flat 14% interest', group='Pages', k='mtf margin leverage pledge interest 14% funding')
reg('/mobile-app', 'mobile-app.html', mobile_app, label='Mobile app', desc='Trade and invest on Android and iPhone', group='Pages', k='app android ios download trading app oi analytics')
reg('/ibt-protrade', 'ibt-protrade.html', ibt_protrade, label='IBT ProTrade', desc='Widget-based web trading terminal', group='Tools', k='terminal web platform option chain strategy chart tradingview layout protrade')
