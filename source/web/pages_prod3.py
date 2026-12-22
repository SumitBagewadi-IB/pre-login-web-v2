"""Trading tool pages: Power Indiabulls EXE, charts for traders, option chain, option analytics, F&O analytics (and XTS, XTS API).
Copy comes from the live pages (read 17 Dec 2026). Every working demo runs on sample data in the browser and says so (tag + note)."""
import html as _h
from shell import *
from data import *
from pages_prod import crumb_ld, ld, risk, lst, blog_cards, RISK_TRADE, platforms

JS = ('assets/prod3.js',)
DL_EXE = 'https://power.dhanistocks.com/download.html'
IMG = 'https://image.indiabullssecurities.com/prelogin/assets'
SAMPLE_NOTE = ('Sample data generated in your browser to show the layout. These are not market quotes. '
               'The live tool shows real exchange data after you log in.')
RISK_DER = ('Trading in derivatives involves high risk. Losses can exceed the amount you invest in some positions. '
            'Read the risk disclosure document before trading. ' + RISK_TRADE)


def acc(t):
    return f'<span style="color:var(--accent)">{t}</span>'


def hero3(page, h1, sub, points, crumb, primary, secondary=None, lead=None):
    """Same markup as shell.hero, but with custom action buttons next to the lead card."""
    lead = lead or ('Open a free Demat account', 'Join 9 lakh customers. No account opening charges.')
    cr = ('<ol class="ds-crumb" aria-label="Breadcrumb">'
          f'<li><a href="{E(L("/"))}">Home</a></li><li aria-current="page">{crumb}</li></ol>')
    href = lambda u: u if u.startswith('#') else L(u)
    rel = lambda u: ' rel="noopener"' if u.startswith('http') else ''
    sec = f'<a class="ds-btn ds-btn-s" href="{E(href(secondary[1]))}"{rel(secondary[1])}>{secondary[0]}</a>' if secondary else ''
    pri = f'<a class="ds-btn ds-btn-p" href="{E(href(primary[1]))}"{rel(primary[1])} data-cta="hero">{primary[0]}</a>'
    return (f'<header class="ds-hero">{cr}<div class="ds-hero-g" style="margin-top:16px"><div>'
            f'<h1 class="ds-h1">{h1}</h1><p class="ds-p">{sub}</p>{checks(points)}'
            f'<div class="ds-actions">{pri}{sec}</div></div>'
            f'<div>{lead_card(page, lead[0], lead[1])}</div></div></header>')


def itabs(attr, pid, label, items, on=0):
    b = f'<div class="ds-tabs ds-tabs-in" role="tablist" aria-label="{E(label)}" {attr}>'
    for i, (v, t) in enumerate(items):
        b += (f'<button type="button" role="tab" id="{pid}-t{i}" data-v="{v}" aria-controls="{pid}-p-{v}" '
              f'aria-selected="{"true" if i == on else "false"}" tabindex="{0 if i == on else -1}">{t}</button>')
    return b + '</div>'


def sel(id_, label, opts='', cls=''):
    return (f'<div class="ds-fld {cls}"><div class="ds-fh"><label for="{id_}">{label}</label></div>'
            f'<select class="ds-sel" id="{id_}">{opts}</select></div>')


def opts(items, on=None):
    return ''.join(f'<option value="{v}"{" selected" if v == on else ""}>{t}</option>' for v, t in items)


def kvbox(attr, cls=''):
    return f'<div class="ds-kv ds-p3-kv {cls}" {attr}></div>'


def tool_card(title, sub, text, label, points, best=None, tagline=None):
    h = f'<div class="ds-card ds-p3-tool"><h3>{title}</h3>'
    if sub:
        h += f'<p class="ds-p3-sub">{sub}</p>'
    if text:
        h += f'<p>{text}</p>'
    if points:
        h += f'<h4 class="ds-p3-h4">{label}</h4>{lst(points)}'
    if best:
        h += f'<p class="ds-p3-best"><b>Best used for:</b> {best}</p>'
    return h + '</div>'


def related(items):
    return section('Related tools and pages', feat_grid([(i, t, d, h, None) for i, t, d, h in items], 3))


def learn_blogs(title, items, more=('See more articles', '/blog')):
    return section(title, blogs(items, more))


def demo_note(extra=''):
    return f'<p class="ds-note">{tag()} {SAMPLE_NOTE}{(" " + extra) if extra else ""}</p>'


def mk_page(slug, title, desc, body, faqs, name, path, active='/derivative-trading', canon=None):
    j = [crumb_ld(name, path)]
    if faqs:
        j.insert(0, ld(faqs))
    return page(slug, title, desc, body, active, j, scripts=JS, path=canon)


# =================================================================== OPTION CHAIN
def option_chain():
    faqs = [
        ('What is an option chain?', 'An option chain is a structured table of all available call and put option contracts for an underlying asset, such as a stock or an index. It lists them by strike price and expiry date, with data like price (LTP), volume, open interest (OI) and implied volatility (IV). Calls sit on one side, puts on the other and strike prices in the middle, so it works like a menu for options trading.'),
        ('Does the option chain give trading recommendations?', ['No. The option chain is a market-data and analysis tool only. It does not give trading advice, recommendations or guaranteed outcomes.',
                                                                'It does show market sentiment, key price levels (support and resistance) and trading activity. That lets experienced traders form their own strategies and decide for themselves. It shows where large players are positioned, implied volatility and contract liquidity, which helps you spot opportunities and manage risk.']),
        ('What does high open interest indicate?', 'High open interest (OI) means many traders hold active futures or options contracts. That points to strong participation, high liquidity (easier to trade) and possible trend confirmation, because new money is flowing in. It can be bullish or bearish. Significant positions are open, so these strikes are closely watched for shifts in sentiment.'),
        ('What is the difference between open interest and volume?', ['Open interest (OI) is the total count of active, unsettled derivative contracts. It shows overall market commitment and changes when positions are opened or closed. High OI suggests trend strength.',
                                                                    'Volume is the number of contracts traded in a period, such as a day. It shows daily activity and liquidity, resets every day and counts every transaction. High volume suggests high participation.']),
        ('What is the option price shown in the option chain?', 'The option price, also called the last traded price (LTP), is the most recent price at which an option contract traded.'),
        ('What are option Greeks?', 'Greeks are risk-sensitivity measures. They show how an option’s price reacts to changes in the underlying price, time and volatility.'),
        ('Which Greeks are commonly shown in the option chain?', 'Delta, Gamma, Theta and Vega are the ones usually shown.'),
        ('What are custom filters in the option chain?', 'Custom filters narrow the chain by criteria such as expiry, strike range, Greeks values, OI, volume or price movement.'),
    ]
    gloss = [
        ('Spot price', 'The spot price is the current market price at which an asset can be bought or sold for immediate delivery and payment. It reflects real-time supply and demand, unlike a futures price, which is set for future delivery. It is the “cash price”.'),
        ('Strike price', 'The strike (or exercise) price is the fixed price at which an options contract lets the holder buy (a call) or sell (a put) the underlying, whatever the market price is at exercise. It is set when the contract is created and does not change.'),
        ('ATM, ITM and OTM', 'At the money (ATM) means the strike is close to the spot price. These options have only time value. A call is in the money (ITM) when its strike is below the spot price, and out of the money (OTM) when its strike is above it. Puts are the other way round.'),
        ('Open interest (OI)', 'Open interest is the total number of outstanding option contracts that are still open and not squared off. Rising OI means fresh positions are being created. Falling OI means positions are being closed.'),
        ('Volume', 'Volume is the total number of contracts traded in a period, usually one trading day. High volume means strong participation, better liquidity and usually tighter bid-ask spreads.'),
        ('Implied volatility (IV)', 'IV is the market’s expectation of future price movement. Higher IV raises option premiums and signals expected volatility. Lower IV points to calmer expectations.'),
        ('Put-call ratio (PCR)', 'PCR compares put activity with call activity to gauge market sentiment. A higher PCR suggests a bearish bias and a lower PCR a bullish one. Extreme values can hint at reversals.'),
        ('Max pain', 'Max pain, sometimes called “pin risk”, is the expiry price at which the most options expire worthless. In theory that hurts buyers and eases payouts for sellers. Many traders watch it as a possible expiry-day magnet.'),
    ]
    mode_p = [
        ('Price mode', 'Track how positions are being built or exited, using price and open interest together.', [('trend', 'Trend', 'Shows the direction of activity from price and OI movement. It helps you spot long build-up, short build-up, short covering or long unwinding.')]),
        ('Greeks mode', 'Understand option price behaviour by looking at the key risk parameters.', [
            ('target', 'Delta', 'How much the option price is expected to change for a one-point move in the underlying. It helps assess directional risk and the odds of finishing in the money.'),
            ('clock', 'Theta', 'Time decay: the value an option loses as expiry gets closer. Critical for short-term and premium-selling strategies.'),
            ('bolt', 'Gamma', 'The rate of change of Delta as the underlying moves. It shows how quickly option risk can change in volatile moves.'),
            ('swap', 'Vega', 'How sensitive the option price is to changes in implied volatility. It helps you judge volatility expansion or contraction.'),
            ('chart', 'Implied volatility (IV)', 'The market’s expectation of future price movement. It tells you whether options are relatively expensive or cheap.')]),
        ('Straddle mode', 'Evaluate volatility-based strategies using combined option pricing.', [
            ('layers', 'ATM straddle price', 'The combined premium of the at-the-money call and put. It shows the movement the market expects in the current expiry.'),
            ('swap', 'Breakeven range', 'The upper and lower price levels a straddle needs to reach to become profitable. Useful for neutral strategies and risk-reward planning.'),
            ('chart', 'Strike-wise comparison', 'Compare straddle values across strikes to choose strikes on volatility and cost.')]),
        ('Custom mode', 'Create a fully personal option chain layout for your trading style.', [
            ('layers', 'Custom column selection', 'Choose only the data points you want, such as OI, Greeks or volume. Less clutter, better focus.'),
            ('swap', 'Rearrange columns', 'Move columns to match your analysis flow, so you can read faster in live markets.'),
            ('doc', 'Your view', 'Your preferred layout is kept for future sessions, so every day starts the same way.')]),
        ('OI mode', 'Analyse open interest trends across strikes and expiries to see participation and positioning.', [
            ('chart', 'Open interest distribution', 'Call and put OI across strike prices. It points to the strikes with relatively higher participation.'),
            ('trend', 'Change in open interest', 'The increase or decrease in OI during the session. It shows whether new positions are being added or old ones closed.')]),
    ]
    mp = []
    for t, intro, cards in mode_p:
        mp.append(f'<p class="ds-p ds-p3-lead">{intro}</p>' + feat_grid([(i, h, d, None, None) for i, h, d in cards], 3 if len(cards) != 2 else 2))
    steps_ = steps([('Select the underlying', 'Pick an asset such as Nifty 50.'), ('Choose expiry and strikes', 'Set the expiry and the strike range you care about.'),
                    ('Read OI and volume', 'See where interest and liquidity sit.'), ('Review the Greeks', 'Understand how each option’s risk reacts.'),
                    ('Combine with analytics', 'Add price data and analytics for a fuller picture.')])
    demo = f'''<div class="ds-card ds-p3-demo" data-p3="oc"><div class="ds-p3-ctl">
{sel('oc-und', 'Underlying')}{sel('oc-exp', 'Expiry')}{sel('oc-rng', 'Strike range', opts([('5', '11 strikes'), ('8', '17 strikes'), ('14', '29 strikes')], '5'))}</div>
{kvbox('data-oc-sum', 'ds-p3-kv4')}
{itabs('data-oc-tabs', 'oc', 'Option chain mode', [('price', 'Price'), ('greeks', 'Greeks'), ('straddle', 'Straddle'), ('oi', 'Open interest'), ('custom', 'Custom')])}
<div role="tabpanel" aria-labelledby="oc-t0" id="oc-panel" class="ds-p3-panel">
<p class="ds-p ds-p3-intro" data-oc-intro></p>
<div class="ds-p3-cust" data-oc-custom hidden><ul class="ds-p3-cols" data-oc-cols aria-label="Columns"></ul>
<div class="ds-actions" style="margin-top:12px"><button type="button" class="ds-btn ds-btn-s" data-oc-reset>Reset layout</button></div><p class="ds-msg ds-p3-info" role="status" aria-live="polite" data-oc-msg></p></div>
<div class="ds-toolbar" data-oc-sidebox>{chips('oc-side', [('both', 'Calls and puts'), ('calls', 'Calls'), ('puts', 'Puts')], 'Show calls, puts or both')}<span class="ds-sub" data-oc-count></span></div>
<div data-oc-table class="ds-p3-tbl" aria-live="polite"></div></div>
{demo_note('Shaded cells are in the money. The highlighted row is the at-the-money strike. OI is in contracts. Delta, Gamma, Theta and Vega are per contract unit, with Theta per day and Vega per 1 point of IV.')}</div>'''
    body = hero3('option-chain', 'Advanced <span style="color:var(--accent)">option chain</span>',
                 'View option data across strikes: open interest, prices, Greeks and customisable views that support your market analysis.',
                 ['Price, Greeks, Straddle, OI and Custom modes', 'Open interest, volume, IV and put-call ratio', 'Delta, Gamma, Theta and Vega by strike', 'Your own column layout, saved for next time'],
                 'Option chain', ('Try the option chain', '#chain'), ('Download app', APP))
    body += trust()
    body += section('Try the option chain ' + tag(), demo, lede='Switch modes, change the expiry and rebuild the layout. It all works on sample data.', id='chain')
    body += section('Customisable option chain', tabs('oc-modes', [m[0] for m in mode_p], mp, 'Option chain modes'),
                    lede='An advanced option chain for derivatives traders to read market intent, evaluate risk and plan strategies. Each mode focuses on one part of options trading, so analysis stays simple.', id='modes')
    body += section('How to use the option chain', steps_ + '<p class="ds-note">The option chain provides data and insights. It does not recommend specific trades or guarantee outcomes.</p>')
    body += section('Option chain glossary', faq(gloss), lede='A quick reference for terms you meet while reading an option chain.', id='glossary')
    body += section('Option chains for stocks', feat_grid([
        ('chart', 'Reliance Industries', 'Option chain with calls, puts, OI and change in OI.', '/stock/reliance-industries-ltd-nse-option-chain', None),
        ('chart', 'HDFC Bank', 'Option chain with calls, puts, OI and change in OI.', '/stock/hdfc-bank-ltd-nse-option-chain', None),
        ('chart', 'Infosys', 'Option chain with calls, puts, OI and change in OI.', '/stock/infosys-ltd-nse-option-chain', None)], 3) +
        f'<p style="margin:12px 0 0"><a class="ds-link ds-arrow" href="{E(L("/stock"))}">Find any F&amp;O stock</a></p>', lede='Every F&O stock has its own option chain page. Pick a stock to see it.')
    body += section('Frequently asked questions', faq(faqs))
    body += learn_blogs('Learn to read an option chain', [
        ('Option chain analysis: how to read an option chain step by step', '/blog/option-chain-analysis'), ('What is implied volatility in options?', '/blog/what-is-implied-volatility-in-options'),
        ('What is strike price in options?', '/blog/what-is-strike-price-in-options'), ('What is a straddle options strategy and how to use it?', '/blog/what-is-a-straddle-options-strategy'),
        ('Put option: meaning, how it works and what happens at expiry', '/blog/what-is-put-option'), ('What are index options and how do they work?', '/blog/what-are-index-options')])
    body += related([('trend', 'Option analytics', 'Combined OI, multi-strike OI and max pain.', '/option-analytics'), ('chart', 'F&O analytics', 'OI build-up, historical build-up and FII and DII data.', '/f&o-analytics'),
                     ('calc', 'Greeks calculator', 'Work out Delta, Gamma, Theta and Vega for your own inputs.', '/calculators/greeks-calculator'),
                     ('monitor', 'Charts for traders', 'Place orders straight from the chart.', '/charts-for-traders'), ('layers', 'Futures and options', 'Platforms, tools and leverage.', '/f&o'),
                     ('cpu', 'IB Algo', 'Automate your strategies without code.', '/ib-algo')])
    body += learn(LEARN[1:2])
    body += band('Trade options with ₹11 flat brokerage', 'Open a free account, activate F&O and start reading the chain live.', ('Open free account', ONBOARD), ('Download app', APP))
    body += risk(RISK_DER + ' The option chain is a data and analysis tool. It does not recommend any trade.')
    return mk_page('option-chain', 'Option Chain - Live NSE Option Chain Data | Indiabulls Securities',
                   'Track the live option chain for Nifty, Bank Nifty and stocks with Indiabulls Securities. Analyse strikes, open interest and premiums in real time.',
                   body, faqs, 'Option chain', '/option-chain')


# =================================================================== OPTION ANALYTICS
def option_analytics():
    faqs = [
        ('What is option analytics?', 'Option analytics is a data-based tool that helps you analyse options market participation using open interest (OI), OI change, combined OI, multi-strike OI and max pain.'),
        ('Does option analytics give trading tips or recommendations?', 'No. Option analytics only provides market data and analytical insights. It does not give trading advice, recommendations or guaranteed outcomes.'),
        ('What is the difference between OI and OI change?', 'OI is the total number of open contracts. OI change shows how that number increased or decreased over a selected time period.'),
        ('What is combined open interest?', 'Combined OI adds call and put open interest to show total participation at one strike or across strikes.'),
        ('Does multi-strike OI show support or resistance levels?', 'Multi-strike OI may highlight areas of higher activity that traders often watch as possible reference levels. It does not guarantee how price will behave.'),
        ('What is max pain in options trading?', 'Max pain is a theoretical price level where the total loss for option buyers (calls and puts together) is highest at expiry, based on open interest data.'),
        ('Is max pain a guaranteed expiry price?', 'No. Max pain is indicative and should only be used as a reference point. Actual prices can differ because of market conditions.'),
        ('Does using option analytics reduce trading risk?', 'No. Analytics can help you understand the market, but derivatives trading involves risk and needs proper risk management.'),
    ]
    tools = [
        ('OI overview', 'See positions being added, built or unwound.',
         'The OI overview gives a consolidated view of open interest across indices and stocks, so you can tell at once whether positions are being added, built or unwound. Charts show price only. OI shows whether traders are confident enough to commit capital.',
         'Why it matters to option traders', ['Identify long build-up, short build-up, short covering and long unwinding', 'Confirm whether a price move is supported by real participation', 'Understand market sentiment beyond candles'], 'Intraday bias, trend validation and expiry-day context.'),
        ('Multi-strike OI', 'Follow the smart money across key strike prices.',
         'Markets do not react at a single level. Multi-strike OI lets you watch OI changes across up to 6 strikes over multiple timeframes. It shows where traders are positioning themselves, at, above and below the spot price.',
         'Why it matters to option traders', ['Identify strong support and resistance zones', 'See which strikes are being actively defended or attacked', 'Improve strike selection instead of guessing ATM levels'], 'Spreads, straddles, strangles and expiry-based strategies.'),
        ('Combined OI (call + put)', 'One clean snapshot of the balance of risk.',
         'Tracking calls and puts separately can create noise. Combined OI adds total call and put open interest into a clean directional snapshot. It shows where the balance of risk lies.',
         'Why it matters to option traders', ['Spot bullish or bearish dominance at a glance', 'Detect early shifts in market positioning', 'Make faster decisions in volatile sessions'], 'Intraday directional trades and bias confirmation.'),
        ('Max pain', 'Where option writers are most comfortable.',
         'Max pain is the strike where option sellers face the least loss, based on total open interest. It often acts as a reference zone, especially close to expiry. It is not a signal. It is context.',
         'Why it matters to option traders', ['Helps plan range-bound and non-directional strategies', 'Can act as a price magnet near expiry', 'Adds depth when combined with OI build-up and price action'], 'Expiry strategies, iron condors and short volatility trades.'),
    ]
    cards = '<div class="ds-grid ds-grid-2">' + ''.join(tool_card(t, s, x, lab, pts, b) for t, s, x, lab, pts, b in tools) + '</div>'
    gl1 = [('Confirms trend strength', 'A strong trend shows rising price with rising OI, which means new buyers or sellers are entering with conviction. Rising price with falling OI suggests short covering rather than new buyers, which can signal the end of a rally.'),
           ('Indicates sentiment and participation', 'High OI shows high market interest and conviction. Low OI suggests less interest, and possibly a dormant or choppy market.'),
           ('Reveals money flow', 'Rising OI means new capital is flowing in and confirms the prevailing trend. Falling OI means capital is leaving, with waning interest or position closures.'),
           ('Identifies support and resistance', 'High OI in put options (the strike with the highest put OI) often acts as strong support. High OI in call options (the highest call OI strike) often acts as strong resistance.'),
           ('Enhances strategy and avoids traps', 'It helps tell genuine breakouts from fake-outs (bull and bear traps) and gives better entry and exit timing and a read on market depth.')]
    gl2 = [('Support and resistance levels', 'High OI at specific call strikes suggests strong resistance, because call writers expect price to stay below that level. High OI at put strikes suggests strong support. A cluster of high-OI strikes marks key price zones where the market may pause or reverse.'),
           ('Sentiment and trend confirmation', 'Rising OI across several strikes on one side shows how the market is positioning, which is vital for informed decisions.'),
           ('Liquidity and activity', 'Contracts with high OI generally have better liquidity: narrower bid-ask spreads and easier entry and exit at fair prices. Multi-strike analysis helps you focus on strikes with enough participation.'),
           ('Breakouts and reversals', 'Sudden changes in OI across strikes can come before big price moves. For example, a sharp fall in call OI (unwinding) at key resistance together with a breakout can signal a strong rally, as call sellers are forced to close.'),
           ('Strategy and risk management', 'Use multi-strike OI to choose strikes for strategies such as bull call spreads or iron condors, based on your risk appetite and outlook. Watching these levels also helps with stop-losses and portfolio risk.')]
    glossary = tabs('oa-gl', ['Open interest (OI) analytics', 'Multi-strike OI'], [
        '<p class="ds-p ds-p3-lead">Open interest analytics means studying the total number of outstanding futures and options contracts to gauge sentiment, activity and likely price trends. It shows whether new positions are being created or existing ones closed. It differs from volume because it tracks active positions, not just trades.</p>' + feat_grid([(None, t, d, None, None) for t, d in gl1], 3),
        '<p class="ds-p ds-p3-lead">Multi-strike OI looks at open interest across many strikes at once to see how the market is positioning itself. That is vital for informed decisions.</p>' + feat_grid([(None, t, d, None, None) for t, d in gl2], 3)], 'Glossary')
    demo = f'''<div class="ds-card ds-p3-demo" data-p3="oa">
{itabs('data-oa-tabs', 'oa', 'Option analytics tool', [('overview', 'OI overview'), ('multi', 'Multi-strike OI'), ('comb', 'Combined OI'), ('pain', 'Max pain')])}
<div class="ds-p3-ctl ds-p3-ctl2" data-oa-ctl hidden>{sel('oa-und', 'Underlying')}{sel('oa-exp', 'Expiry')}</div>
<div role="tabpanel" id="oa-p-overview" aria-labelledby="oa-t0" data-oa-panel="overview" class="ds-p3-panel">
<p class="ds-p ds-p3-intro">Open interest across indices and stocks at a glance. Use the trend to see whether positions are being added or unwound.</p>
<div class="ds-toolbar">{chips('oa-tr', [('all', 'All'), ('long', 'Long build-up'), ('short', 'Short build-up'), ('cover', 'Short covering'), ('unwind', 'Long unwinding')], 'Filter by build-up type')}
<select class="ds-sel ds-prod-sort" id="oa-sort" aria-label="Sort by">{opts([('oc:desc', 'OI change, high to low'), ('oc:asc', 'OI change, low to high'), ('pc:desc', 'Price change, high to low'), ('pc:asc', 'Price change, low to high'), ('oi:desc', 'Open interest, high to low')])}</select></div>
<p class="ds-sub"><span data-bu-n>0</span> underlyings shown</p><div data-bu-table aria-live="polite"></div></div>
<div role="tabpanel" id="oa-p-multi" aria-labelledby="oa-t1" data-oa-panel="multi" class="ds-p3-panel" hidden>
<p class="ds-p ds-p3-intro">Pick up to 6 strikes and compare OI change over five timeframes.</p>
<div class="ds-toolbar"><div class="ds-chips ds-p3-strikes" role="group" aria-label="Strikes to compare (up to 6)" data-oa-strikes></div>{chips('oa-side', [('ce', 'Call OI'), ('pe', 'Put OI')], 'Calls or puts')}</div>
<p class="ds-msg ds-p3-info" role="status" aria-live="polite" data-oa-msg></p><div data-oa-multi aria-live="polite"></div></div>
<div role="tabpanel" id="oa-p-comb" aria-labelledby="oa-t2" data-oa-panel="comb" class="ds-p3-panel" hidden>
<p class="ds-p ds-p3-intro">Call and put OI added together, strike by strike. The bar splits each strike between calls and puts.</p>
<div class="ds-toolbar">{chips('oa-comb', [('oi', 'Open interest'), ('coi', 'Change in OI')], 'Measure')}<ul class="ds-leg" aria-hidden="true" style="margin:0;list-style:none;padding:0"><li><i></i>Calls</li><li><i class="a"></i>Puts</li></ul></div>
{kvbox('data-oa-csum', 'ds-p3-kv4')}<div data-oa-comb aria-live="polite" style="margin-top:16px"></div></div>
<div role="tabpanel" id="oa-p-pain" aria-labelledby="oa-t3" data-oa-panel="pain" class="ds-p3-panel" hidden>
<p class="ds-p ds-p3-intro">At each possible expiry price, this adds up what option buyers would be paid, using open interest. Max pain is where that payout is lowest.</p>
{kvbox('data-oa-psum', 'ds-p3-kv4')}<div data-oa-pain aria-live="polite" style="margin-top:16px"></div></div>
{demo_note()}</div>'''
    body = hero3('option-analytics', 'Decode options data with <span style="color:var(--accent)">clarity</span>',
                 'Analyse open interest, price behaviour and market positioning with structured option analytics. Built to support informed decisions.',
                 ['OI overview: build-up, unwinding and covering', 'Multi-strike OI across up to 6 strikes', 'Combined call and put OI', 'Max pain for expiry context'],
                 'Option analytics', ('Try option analytics', '#analytics'), ('Download app', APP), lead=('Open a trading and Demat account', 'Join 9 lakh customers. No account opening charges.'))
    body += trust()
    body += section('Try option analytics ' + tag(), demo, lede='Four tools on one sample dataset. Change the underlying and the expiry to see each one update.', id='analytics')
    body += section('About option analytics', '<p class="ds-p" style="margin:0 0 20px;max-width:80ch">In options trading, knowing where the positions are matters more than knowing where the price is. Price shows movement. Open interest shows commitment. For serious options traders, price alone is never enough. What matters is where money is entering, holding or leaving the market. Open interest analytics uncovers the intent behind every move, so you can trade with data-backed clarity, even before you log in.</p>' + cards,
                    id='tools')
    body += section('How traders use open interest analytics', checks(['Combine price and OI to validate true market strength', 'Avoid false breakouts that come with weak participation', 'Select better strikes with higher probability', 'Read positioning before volatility expands']) +
                    '<p class="ds-p" style="margin-top:20px"><b>Trade with intent, not assumptions.</b> Open interest analytics turns raw derivatives data into insight, so you can see where traders are positioned and why price is reacting. Because the best option trades are taken with insight, not hindsight.</p>')
    body += section('Glossary', glossary, lede='What the main open interest ideas mean and why they matter.', id='glossary')
    body += section('Frequently asked questions', faq(faqs))
    body += learn_blogs('Learn options', [
        ('Option chain analysis: how to read an option chain step by step', '/blog/option-chain-analysis'), ('What is implied volatility in options?', '/blog/what-is-implied-volatility-in-options'),
        ('Put option: meaning, how it works and what happens at expiry', '/blog/what-is-put-option'), ('What is strike price in options?', '/blog/what-is-strike-price-in-options'),
        ('What are index options and how do they work?', '/blog/what-are-index-options'), ('How to choose the right strike price in options trading', '/blog/how-to-choose-strike-price-in-options-trading')])
    body += related([('layers', 'Option chain', 'Greeks, OI and premiums by strike.', '/option-chain'), ('chart', 'F&O analytics', 'OI build-up, historical build-up and FII and DII data.', '/f&o-analytics'),
                     ('calc', 'Margin calculator', 'Check the margin for a futures or options position.', '/calculators/margin-calculator'),
                     ('monitor', 'Charts for traders', 'Place orders straight from the chart.', '/charts-for-traders'), ('layers', 'Futures and options', 'Platforms, tools and leverage.', '/f&o'),
                     ('cpu', 'IB Algo', 'Automate your strategies without code.', '/ib-algo')])
    body += learn(LEARN[1:2])
    body += band('Start with a free trading and Demat account', 'Open an account in minutes and trade F&O at ₹11 flat*.', ('Open free account', ONBOARD), ('Download app', APP))
    body += risk(RISK_DER + ' Option analytics provides market data and insights only. It does not recommend any trade.')
    return mk_page('option-analytics', 'Option Analytics - Analyse Options Online | Indiabulls Securities',
                   'Analyse options with strategy tools and live data from Indiabulls Securities. Make informed F&O decisions and trade at ₹11 flat. Explore option analytics.',
                   body, faqs, 'Option analytics', '/option-analytics')


# =================================================================== F&O ANALYTICS
def fno_analytics():
    faqs = [
        ('What is F&O analytics?', 'F&O analytics is a futures market analysis tool. It presents data such as OI build-ups, price movement and intraday activity.'),
        ('Does F&O analytics give buy or sell recommendations?', 'No. F&O analytics is an information and analytics tool only. It does not give trading advice or recommendations.'),
        ('What are OI build-ups in futures?', 'OI build-ups classify futures activity by how price and open interest change together. They show whether positions are being created or unwound.'),
        ('Does using F&O analytics reduce trading risk?', 'No. Futures trading involves risk. Analytics help you understand the market but do not remove risk.'),
        ('What is the index contributors screener?', 'It is a tool that shows how individual stocks add to or take away from an index’s movement, based on price change and weightage.'),
        ('Does the screener show real-time data?', 'Data is shown as per available market feeds and exchange updates. Actual index values may vary with market conditions.'),
    ]
    tools = [
        ('Futures screener', 'Focus on liquid, active markets.', 'Scans futures contracts and highlights those with significant activity and meaningful build-up.', None, None),
        ('Intraday long and short build-up', 'Read the position behind a price move.', 'Classifies futures movement into long build-up, short build-up, short covering and long unwinding using price and OI.', 'Trader benefit', ['Confirms trend strength intraday', 'Aligns trades with the dominant market positioning']),
        ('Contract-level metrics', 'Go deeper on one contract.', 'Detailed insight such as OI change, volume, price change and participation strength.', None, None),
        ('Options activity dashboard', 'Spot where options are turning active.', 'Screeners highlight notable changes in option contracts by volume, open interest, price movement and participation.', 'How traders use it', ['Identify contracts with unusual activity', 'Focus on strikes with fresh participation', 'Find volatility and momentum opportunities early']),
        ('OI build-up', 'Know where positions are being created.', 'Tracks changes in open interest to show whether fresh positions are entering the market or existing ones are being unwound.', 'Usage for traders', ['Validate price moves with participation', 'Detect trend continuation or exhaustion', 'Improve entry timing using OI and price']),
        ('Historical build-up', 'Find patterns that repeat.', 'Study past OI and price behaviour across expiries and timeframes.', 'Usage for traders', ['Recognise recurring build-up patterns', 'Understand how markets behaved in similar conditions', 'Strengthen strategy planning with historical context']),
        ('Straddle and strangle charts', 'Watch combined premium.', 'A straddle chart shows the combined price of a call and put at the same strike. A strangle chart shows it for different strikes. Both help you read market-implied volatility and premium behaviour around spot.', None, None),
        ('FII and DII data', 'Track institutional participation.', 'Visibility into institutional buying and selling across derivatives and cash segments.', 'Usage for traders', ['Gauge smart money flow', 'Align trades with institutional bias', 'Avoid trading against strong participation trends']),
        ('Index contributors', 'See what is driving the index move.', 'Breaks down how individual stocks contribute to the index move. You see whether the action is broad-based or driven by heavyweights.', None, None),
    ]
    cards = '<div class="ds-grid ds-grid-3">' + ''.join(tool_card(t, s, x, lab, pts) for t, s, x, lab, pts in tools) + '</div>'
    ptab = lambda v: f'role="tabpanel" id="fa-p-{v}" data-fa-panel="{v}" class="ds-p3-panel"'
    demo = f'''<div class="ds-card ds-p3-demo" data-p3="fa">
{itabs('data-fa-tabs', 'fa', 'F&O analytics tool', [('buildup', 'OI build-up'), ('history', 'Historical build-up'), ('options', 'Options activity'), ('straddle', 'Straddle and strangle'), ('fiidii', 'FII and DII'), ('contrib', 'Index contributors')])}
<div {ptab('buildup')} aria-labelledby="fa-t0"><p class="ds-p ds-p3-intro">Futures contracts with price, OI, volume and participation. The build-up tells you whether positions are being created or unwound.</p>
<div class="ds-toolbar"><div class="ds-p3-chipbox">{chips('fa-seg', [('all', 'All'), ('idx', 'Index futures'), ('stk', 'Stock futures')], 'Contract type')}{chips('fa-tr', [('all', 'All'), ('long', 'Long build-up'), ('short', 'Short build-up'), ('cover', 'Short covering'), ('unwind', 'Long unwinding')], 'Filter by build-up type')}</div>
<select class="ds-sel ds-prod-sort" id="fa-sort" aria-label="Sort by">{opts([('oc:desc', 'OI change, high to low'), ('oc:asc', 'OI change, low to high'), ('pc:desc', 'Price change, high to low'), ('pc:asc', 'Price change, low to high'), ('part:desc', 'Participation, high to low'), ('vol:desc', 'Volume, high to low')])}</select></div>
<p class="ds-sub"><span data-bu-n>0</span> contracts shown</p><div data-bu-table aria-live="polite"></div></div>
<div {ptab('history')} aria-labelledby="fa-t1" hidden><p class="ds-p ds-p3-intro">Study how a contract behaved session by session, and how often each pattern appeared.</p>
<div class="ds-toolbar">{sel('fh-con', 'Contract', cls='ds-p3-inl')}{chips('fh-n', [('10', '10 sessions'), ('20', '20 sessions'), ('30', '30 sessions')], 'Number of sessions', on=1)}</div>
<p class="ds-p" data-fh-note role="status" aria-live="polite"></p><div data-fh-sum></div><h3 class="ds-h3">Session by session</h3><div data-fh-tbl></div></div>
<div {ptab('options')} aria-labelledby="fa-t2" hidden><p class="ds-p ds-p3-intro">Option contracts that stand out today. Choose how to screen them. For informational use only.</p>
<div class="ds-toolbar">{chips('fo-scr', [('act', 'Most active'), ('vsp', 'Volume spike'), ('oij', 'OI jump'), ('prem', 'Premium move')], 'Screen contracts by')}</div><div data-fo-tbl aria-live="polite"></div></div>
<div {ptab('straddle')} aria-labelledby="fa-t3" hidden><p class="ds-p ds-p3-intro">The combined price of a call and a put through the session, with the index on the right axis. Hover or use the arrow keys to read values.</p>
<div class="ds-p3-ctl ds-p3-ctl4">{sel('fs-und', 'Index', opts([('nifty', 'Nifty 50'), ('bank', 'Bank Nifty'), ('fin', 'Fin Nifty')]))}{sel('fs-off', 'Centre strike', opts([('-2', 'ATM -2'), ('-1', 'ATM -1'), ('0', 'ATM'), ('1', 'ATM +1'), ('2', 'ATM +2')], '0'))}<div data-fs-wbox hidden>{sel('fs-w', 'Strike gap each side', opts([('1', '1 strike'), ('2', '2 strikes'), ('3', '3 strikes'), ('4', '4 strikes')], '2'))}</div>
<div class="ds-fld"><div class="ds-fh"><span id="fs-kind-l">Chart</span></div>{chips('fs-kind', [('straddle', 'Straddle'), ('strangle', 'Strangle')], 'Straddle or strangle')}</div></div>
{kvbox('data-fs-sum', 'ds-p3-kv6')}<div class="ds-p3-plot" data-fs-chart></div>
<ul class="ds-leg" aria-hidden="true"><li><i class="a"></i>Combined premium (left axis)</li><li><i></i>Index (right axis, dashed)</li></ul></div>
<div {ptab('fiidii')} aria-labelledby="fa-t4" hidden><p class="ds-p ds-p3-intro">What foreign (FII) and domestic (DII) institutions bought and sold over the last 10 sessions, in ₹ crore.</p>
<div class="ds-toolbar">{chips('fd-seg', [('cash', 'Cash'), ('ifut', 'Index futures'), ('iopt', 'Index options'), ('sfut', 'Stock futures')], 'Segment')}</div>
{kvbox('data-fd-sum', 'ds-p3-kv4')}<p class="ds-p" data-fd-note role="status" aria-live="polite" style="margin:16px 0"></p><div data-fd-tbl></div></div>
<div {ptab('contrib')} aria-labelledby="fa-t5" hidden><p class="ds-p ds-p3-intro">How much each heavyweight added to or took away from the index move today, in points.</p>
<div class="ds-toolbar"><div class="ds-p3-chipbox">{chips('fc-idx', [('nifty', 'Nifty 50'), ('bank', 'Bank Nifty')], 'Index')}{chips('fc-f', [('all', 'All'), ('up', 'Boosting'), ('dn', 'Dragging')], 'Filter by effect')}</div></div>
{kvbox('data-fc-sum', 'ds-p3-kv4')}<div data-fc-tbl aria-live="polite" style="margin-top:16px"></div></div>
{demo_note('Participation is today’s volume compared with its 5-day average.')}</div>'''
    body = hero3('fno-analytics', 'F&amp;O analytics: know what is <span style="color:var(--accent)">building</span> and who is participating',
                 'Open interest behaviour, historical positioning and institutional activity in one pre-login analytics suite. It shows trend strength, sustainability and participation across futures and options.',
                 ['OI build-up and historical build-up', 'Futures screener and options activity dashboard', 'Straddle and strangle charts', 'FII and DII data and index contributors'],
                 'F&amp;O analytics', ('Try F&O analytics', '#analytics'), ('Download app', APP))
    body += trust()
    body += section('Try F&O analytics ' + tag(), demo, lede='Six tools on sample data. Switch between them to see how each one reads the market.', id='analytics')
    body += section('What each tool does', cards, lede='Because successful derivatives trading starts with knowing what is building, what is repeating and who is participating.', id='tools')
    body += section('How traders use F&O analytics', checks(['Combine OI, historical patterns and institutional data', 'Validate trends before committing capital', 'Improve strike, instrument and timing selection', 'Trade with clarity backed by participation data']) +
                    '<p class="ds-p" style="margin-top:20px"><b>Trade with insight, not noise.</b> F&amp;O analytics turns complex derivatives and institutional data into intelligence you can act on. You see who is active, what is building and whether a trend can last. In F&amp;O trading, knowing the data behind the move makes all the difference.</p>')
    body += section('Frequently asked questions', faq(faqs))
    body += learn_blogs('Learn futures and options', [
        ('Futures and options: meaning, examples and types of F&amp;O', '/blog/what-is-futures-and-options'), ('What is equity derivatives: meaning, benefits and types', '/blog/what-is-equity-derivative'),
        ('Stock index futures: meaning, features, types and importance', '/blog/stock-index-futures'), ('What is put-call ratio (PCR)? Definition, interpretation and uses', '/blog/put-call-ratio'),
        ('Futures vs options: what is the difference and which is right for you?', '/blog/futures-vs-options-which-is-right-for-you'), ('What are swap derivatives? Meaning, types and how they work in India', '/blog/what-are-swaps-derivatives')])
    body += related([('trend', 'Option analytics', 'Combined OI, multi-strike OI and max pain.', '/option-analytics'), ('layers', 'Option chain', 'Greeks, OI and premiums by strike.', '/option-chain'),
                     ('calc', 'Margin calculator', 'Check the margin for a futures or options position.', '/calculators/margin-calculator'),
                     ('monitor', 'Charts for traders', 'Place orders straight from the chart.', '/charts-for-traders'), ('layers', 'Futures and options', 'Platforms, tools and leverage.', '/f&o'),
                     ('search', 'Stock screener', 'Find F&O stocks by price, volume and fundamentals.', '/stock/screener')])
    body += learn(LEARN[1:2])
    body += band('Trade F&O at ₹11 flat per executed order*', 'Open a free account, activate F&O and use these tools with live data.', ('Open free account', ONBOARD), ('Download app', APP))
    body += risk(RISK_DER + ' F&O analytics is an information tool. It does not give trading advice or recommendations.')
    return mk_page('fno-analytics', 'F&O Analytics - OI Build-ups, Screeners & Price Action | Indiabulls Securities',
                   'Analyse F&O market data with Indiabulls Securities FnO Analytics. Track OI build-ups, long and short positions, price action and index contributor screeners.',
                   body, faqs, 'F&O analytics', '/f&o-analytics', canon='/f&amp;o-analytics')


# =================================================================== CHARTS FOR TRADERS
def charts():
    faqs = [
        ('What is chart trading?', 'Chart trading lets you read price action visually and place buy or sell orders directly from the chart. It cuts manual steps and makes execution more efficient. <i>(Drafted guidance.)</i>'),
        ('Which platforms have chart trading?', 'Chart trading features are available on the web trading platform and the desktop trading terminal (A3 EXE). The mobile trading app has them too, but availability can vary by feature.'),
        ('Can I set a stop-loss and target on the chart?', 'Yes. You can attach stop-loss and target levels while placing an order, use predefined order types as available, and see a clear confirmation before the order is submitted.'),
        ('Do charts guarantee trading outcomes?', 'No. Charting tools support analysis and execution. They do not guarantee outcomes. You are responsible for your trading decisions and risk management.'),
        ('Who owns the charting tools?', 'Indiabulls Securities does not claim ownership of third-party charting platforms. Chart-based trading is offered inside the Indiabulls Securities trading ecosystem, and the tools and indicators available can vary by platform.'),
    ]
    demo = f'''<div class="ds-p3-ch-g" data-p3="ch"><div class="ds-card ds-p3-demo ds-p3-chcard">
<div class="ds-toolbar ds-p3-chtool">{sel('ch-sym', 'Instrument', cls='ds-p3-inl')}{chips('ch-tf', [('5m', '5 min'), ('15m', '15 min'), ('1h', '1 hour'), ('1D', '1 day')], 'Timeframe', on=1)}{chips('ch-kind', [('candle', 'Candles'), ('line', 'Line'), ('area', 'Area')], 'Chart type')}</div>
<div class="ds-toolbar ds-p3-chtool"><div class="ds-chips ds-p3-tg" role="group" aria-label="Indicators"><button type="button" data-ind="sma" aria-pressed="true" class="on">SMA 20</button><button type="button" data-ind="ema" aria-pressed="false">EMA 50</button><button type="button" data-ind="bb" aria-pressed="false">Bollinger</button><button type="button" data-ind="vol" aria-pressed="true" class="on">Volume</button></div>
<div class="ds-p3-acts"><button type="button" class="ds-btn ds-btn-s ds-btn-sm" data-ch-draw aria-pressed="false">Draw level</button><button type="button" class="ds-btn ds-btn-s ds-btn-sm" data-ch-clear>Clear levels</button></div></div>
{kvbox('data-ch-ohlc', 'ds-p3-kv4')}
<div class="ds-p3-plot ds-p3-chart" data-ch-plot aria-label="Sample price chart"></div>
<p class="ds-msg ds-p3-info ds-p3-chmsg" role="status" aria-live="polite" data-ch-msg></p></div>
<div class="ds-p3-side"><div class="ds-card ds-p3-ticket"><h3 class="ds-h3" style="margin-top:0">Order ticket</h3>
<div class="ds-fld"><div class="ds-fh"><span>Side</span>{chips('ch-side', [('buy', 'Buy'), ('sell', 'Sell')], 'Buy or sell')}</div></div>
<div class="ds-fld"><div class="ds-fh"><span>Order type</span>{chips('ch-type', [('limit', 'Limit'), ('market', 'Market')], 'Order type')}</div></div>
<div class="ds-fld"><div class="ds-fh"><label for="ch-px" data-ch-pxl>Limit price</label><div class="ds-in"><span>₹</span><input id="ch-px" type="text" inputmode="decimal" autocomplete="off"></div></div></div>
<div class="ds-fld"><div class="ds-fh"><label for="ch-qty">Quantity</label><div class="ds-in"><input id="ch-qty" type="text" inputmode="numeric" value="50" autocomplete="off"></div></div></div>
<div class="ds-fld"><div class="ds-fh"><label for="ch-sl">Stop-loss (optional)</label><div class="ds-in"><span>₹</span><input id="ch-sl" type="text" inputmode="decimal" autocomplete="off"></div></div></div>
<div class="ds-fld"><div class="ds-fh"><label for="ch-tg">Target (optional)</label><div class="ds-in"><span>₹</span><input id="ch-tg" type="text" inputmode="decimal" autocomplete="off"></div></div></div>
<p class="ds-fine">Tip: click the chart to pick a price, or focus the chart and use the arrow keys and Enter.</p>
<button type="button" class="ds-btn ds-btn-p ds-btn-block" data-ch-go style="margin-top:16px">Review buy order</button>
<div class="ds-p3-confirm" data-ch-confirm hidden role="group" aria-label="Confirm order"><p class="ds-p" data-ch-sum2></p><div class="ds-actions" style="margin-top:12px"><button type="button" class="ds-btn ds-btn-p" data-ch-ok>Confirm order</button><button type="button" class="ds-btn ds-btn-s" data-ch-edit>Edit</button></div></div></div>
<div class="ds-card"><h3 class="ds-h3" style="margin-top:0">Sample price control</h3><p class="ds-p" style="margin:0">Move the price to see pending orders fill, and stop-loss, target and P&amp;L react on the chart.</p>
<div class="ds-actions" style="margin-top:12px"><button type="button" class="ds-btn ds-btn-s" data-ch-dn>Price down</button><button type="button" class="ds-btn ds-btn-s" data-ch-up>Price up</button></div></div></div>
<div class="ds-card ds-p3-pfcard"><h3 class="ds-h3" style="margin-top:0">Orders and positions</h3>{kvbox('data-ch-pf', 'ds-p3-kv4')}<div data-ch-book style="margin-top:16px"></div></div>
</div>{demo_note('Orders here are not sent to any exchange. Place an order, then use the price buttons to see fills, stop-loss, target and P&amp;L on the chart.')}'''
    cap = [('layers', 'See orders live on charts', 'Watch exactly where your buy and sell levels sit in real time, without digging through tabs.'),
           ('doc', 'Track every trade at a glance', 'Past fills are plotted on the chart, so you always know your history.'),
           ('trend', 'Watch positions move with price', 'Floating tags show current profit or loss right where the price moves.'),
           ('wallet', 'Stay on top of your portfolio', 'Keep tabs on multiple stocks and assets at the same time.')]
    body = hero3('charts-for-traders', 'Trade directly from <span style="color:var(--accent)">charts</span>',
                 'Analyse price movement and place trades from the chart, using the Indiabulls Securities chart-driven trading interface, powered by TradingView charting.',
                 ['Candlestick, line and area charts', 'Indicators, trend lines and drawing tools', 'Place, modify and cancel orders on the chart', 'See orders, fills and P&amp;L on the chart'],
                 'Charts for traders', ('Try chart trading', '#chart'), ('Open account', ONBOARD))
    body += trust()
    body += section('Try chart trading ' + tag(), demo, lede='Pick a price on the chart, set a stop-loss and a target, and watch the order, the fill and your P&L on the chart.', id='chart')
    body += section('Smart trading, made simple', f'''<div class="ds-split2"><div><p class="ds-p">Chart trading lets you analyse price action visually and place buy or sell orders directly from the chart. It reduces manual steps and improves execution efficiency.</p><p class="ds-p" style="margin-top:12px">With Indiabulls Securities, chart trading is designed to support:</p>{checks(['Faster decision-making', 'Reduced execution errors', 'Better alignment between analysis and trade placement'])}</div>
<figure class="ds-p3-fig"><img src="{IMG}/charts/Chart.webp" alt="Indiabulls Securities chart trading on a laptop, with straddle and strangle charts beside it" width="1501" height="810" loading="lazy"></figure></div>''',
                    lede='Powerful tools with colourful clarity to lift your trading.')
    body += section('Visualise the order landscape', feat_grid([(i, t, d, None, None) for i, t, d in cap], 4),
                    lede='Chart-integrated order overlays give you clear positioning context and remove the gap between your orders and the chart.')
    body += section('Charts and orders', '<div class="ds-grid ds-grid-2">' +
                    f'<div class="ds-card"><h3 class="ds-h3" style="margin-top:0">Interactive charts</h3>{checks(["Multiple chart types (candlestick, line, area and more)", "Adjustable timeframes from intraday to long-term", "Zoom, scroll and drawing tools", "Clean and responsive interface"])}</div>'
                    f'<div class="ds-card"><h3 class="ds-h3" style="margin-top:0">Chart-based order placement</h3>{checks(["Place buy and sell orders directly from the chart", "Visual price level selection for entry", "Quick modification or cancellation of orders", "Clear visibility of executed and pending orders"])}</div></div>')
    body += section('Technical indicators and tools', feat_grid([('chart', 'Commonly used technical indicators', 'Moving averages, bands and more to read trend and momentum.', None, None), ('trend', 'Trend lines, support and resistance tools', 'Draw the levels that matter to you.', None, None),
                                                                  ('layers', 'Pattern and price action analysis', 'Study candles and price structure.', None, None), ('doc', 'Customisable chart layouts', 'Arrange the chart to fit the way you trade.', None, None)], 4))
    body += section('Order and position visibility', feat_grid([('doc', 'Executed trades marked visually', 'Fills show on the chart at the price and time they happened.', None, None), ('target', 'Position levels aligned with price movement', 'Your entry, stop-loss and target move with the chart.', None, None),
                                                               ('bell', 'Better trade tracking and monitoring', 'Pending and executed orders stay in view while you analyse.', None, None)], 3))
    body += section('Order controls', feat_grid([('shield', 'Attach stop-loss and target levels', 'Set both while placing the order.', None, None), ('layers', 'Predefined order types', 'Use the order types available on your platform.', None, None), ('clock', 'Clear confirmation', 'Review your order before it is submitted.', None, None)], 3))
    body += section('Designed for different trading styles', feat_grid([('bolt', 'Active intraday traders', 'Fast reads and fast orders.', None, None), ('clock', 'Swing and positional traders', 'Longer timeframes and key levels.', None, None),
                                                                      ('chart', 'Technical analysis-based strategies', 'Rules built on indicators and price action.', None, None), ('users', 'Discretionary and semi-systematic trading', 'Your judgement, supported by tools.', None, None)], 4),
                    lede='Chart trading on Indiabulls Securities supports:')
    body += section('Technology and execution', feat_grid([('lock', 'Secure order routing infrastructure', 'Orders travel through a secure routing set-up.', None, None), ('bolt', 'Optimised execution workflows', 'Fewer steps between decision and order.', None, None),
                                                          ('shield', 'Built for exchange and regulatory frameworks', 'Designed to work within exchange and regulatory rules.', None, None)], 3))
    body += section('Platform availability', feat_grid([('monitor', 'Web trading platform', 'Chart trading on IBT ProTrade, the web terminal.', '/ibt-protrade', None), ('cpu', 'Desktop trading terminal (A3 EXE)', 'Chart trading in the desktop terminal.', '/xts', None),
                                                       ('phone', 'Mobile trading app', 'Feature availability may vary on mobile.', '/mobile-app', None)], 3), lede='Chart trading features are available across:')
    body += section('Important clarifications', checks(['Charting tools are provided as analysis and execution support features.', 'Indiabulls Securities does not claim ownership of third-party charting platforms.',
                                                       'Chart-based trading is offered within the Indiabulls Securities trading ecosystem.', 'Availability of tools and indicators may vary by platform.']))
    body += section('Why use chart trading with Indiabulls Securities', feat_grid([('target', 'Visual and intuitive execution', 'Trade from the picture you are already reading.', None, None), ('shield', 'Fewer manual errors', 'Less re-typing between analysis and order.', None, None),
                                                                                  ('bolt', 'Faster action', 'Quicker alignment between analysis and action.', None, None), ('lock', 'Secure and compliant', 'A secure and compliant trading environment.', None, None)], 4))
    body += section('Frequently asked questions', faq(faqs))
    body += learn_blogs('Learn to read charts', [
        ('Different types of charts used in technical analysis: line, bar and candlestick', '/blog/technical-analysis-chart-types'), ('Open interest (OI) explained: how to read OI charts for support and resistance', '/blog/open-interest-analysis'),
        ('Mastering stock market charts: patterns and candlesticks', '/blog/mastering-stock-market-charts-unveiling-patterns-and-candlesticks-for-successful-trading'), ('Doji candlestick pattern: meaning, types and how to read one', '/blog/doji-candlestick-pattern'),
        ('How can I develop a trading strategy based on technical analysis?', '/blog/how-to-develop-a-trading-strategy-with-technical-analysis'), ('Hanging man candlestick pattern: meaning, how to spot and trade it', '/blog/hanging-man-candlestick-pattern')])
    body += related([('layers', 'Option chain', 'Greeks, OI and premiums by strike.', '/option-chain'), ('trend', 'Option analytics', 'Combined OI, multi-strike OI and max pain.', '/option-analytics'),
                     ('chart', 'F&O analytics', 'OI build-up, historical build-up and FII and DII data.', '/f&o-analytics'), ('cpu', 'Power Indiabulls EXE', 'The desktop trading terminal.', '/power-indiabulls-exe'),
                     ('monitor', 'IBT ProTrade', 'The web trading terminal.', '/ibt-protrade'), ('cpu', 'IB Algo', 'Automate your strategies without code.', '/ib-algo')])
    body += learn(LEARN[0:1] + LEARN[1:2])
    body += band('Trade from the chart', 'Open a free account and place your first order from the chart.', ('Open free account', ONBOARD), ('Download app', APP))
    body += section('Risk disclosure', checks(['Trading based on charts and technical indicators involves market risk.', 'Charting tools assist analysis but do not guarantee outcomes.', 'Clients are responsible for their trading decisions and risk management.', 'All orders are executed as per exchange and regulatory guidelines.']) + risk(RISK_TRADE))
    return mk_page('charts-for-traders', 'Advanced Trading Charts & Technical Indicators | Indiabulls Securities',
                   'Trade with advanced interactive charts, technical indicators and chart-based order placement on the powerful trading platforms of Indiabulls Securities.',
                   body, faqs, 'Charts for traders', '/charts-for-traders')


# =================================================================== POWER INDIABULLS EXE
def pib():
    faqs = [
        ('Is Power Indiabulls EXE free?', 'Yes. It is free for all active Indiabulls Securities Limited trading account holders.'),
        ('What are the system requirements?', 'Minimum 4 GB RAM, an i3 processor, Windows 8 or later, and a stable internet connection (2 Mbps or more).'),
        ('Can I trade currency and F&O here?', 'Yes. EXE supports the equity, derivatives and currency segments.'),
        ('Does Power Indiabulls EXE work on macOS?', 'The EXE terminal is optimised for Windows. Mac users can use a Windows emulator or the web and mobile trading platforms.'),
        ('Can I trade using margin or bracket orders?', 'Yes. The terminal supports several order types, including market, limit, stop-loss, cover and bracket orders.'),
        ('Does the terminal update itself?', 'Yes. It checks for updates when you log in and tells you when a new version is available.'),
    ]
    feats = [
        ('Command centre', 'Your command centre for global markets', f'{IMG}/power/PIB_EXE-1.webp', 'Power Indiabulls EXE command centre with login alerts and the world market summary',
         ['Start your day with one view of your trading world. See login alerts, manage password security and read the World Market Summary for America, Asia Pacific and Europe.', 'Track global indices such as DOW, NASDAQ, HANGSENG and FTSE in real time to gauge sentiment before you trade.']),
        ('Market statistics', 'Spot opportunities with real-time market scanners', f'{IMG}/power/PIB_EX-2.webp', 'Power Indiabulls EXE market statistics screen',
         ['Do not just watch the market. Analyse it. Market Statistics gives instant snapshots of Top Gainers and Losers, Only Buyers and Only Sellers, and Volume Toppers and Most Volatile stocks.', 'Switch between NIFTY and NSE views for the market perspective you want.']),
        ('Market watch', 'High-speed multi-asset monitoring', f'{IMG}/power/PIB_EXE-3.webp', 'Power Indiabulls EXE multi-window market watch',
         ['Track equity, F&amp;O and indices together in a multi-window Market Watch. Build custom watchlists such as “My FNO Market Watch” or “S&amp;P CNX Nifty”, with tick-by-tick LTP, % change and volume.', 'Price moves are colour-coded green and red, so you can decide in a split second.']),
        ('Alerts', 'Never miss a move with alert triggers', f'{IMG}/power/PIB-_EXE-4.webp', 'Power Indiabulls EXE alert triggers and messages',
         ['Set precise price triggers and get an Alert Trigger Message the moment your target is hit.', 'Alert logs sit inside your workspace, so you stay informed without switching screens. Dedicated “Admin Messages” and “Alerts” tabs keep a clean record of your trading day.']),
        ('Reports', 'Complete transparency with real-time reporting', f'{IMG}/power/PIB_EXE-5.webp', 'Power Indiabulls EXE portfolio and reports',
         ['Manage risk with a 360-degree view of your positions: Net Portfolio, Intra-Settlement Position, Previous Obligations and F&amp;O Outstanding Orders.', 'Stay on top of pay-in and pay-out dates and net payable amounts across NSE and BSE.']),
        ('News room', 'Stay ahead with the integrated news room', f'{IMG}/power/PIB_EXE-6.webp', 'Power Indiabulls EXE integrated news room',
         ['Get market-moving news inside the terminal. From BSE announcements to corporate disclosures (SEBI Reg 7(3), postal ballots, press releases), the live feed lets you react as news breaks.', 'No need for outside news sites. Trade on information as it arrives.']),
    ]
    panels = [f'<div class="ds-split2"><div><h3 class="ds-h3" style="margin-top:0">{h}</h3>' + ''.join(f'<p class="ds-p" style="margin-top:12px">{p}</p>' for p in ps) +
              f'</div><figure class="ds-p3-fig"><img src="{im}" alt="{alt}" width="2100" height="1249" loading="lazy"></figure></div>' for t, h, im, alt, ps in feats]
    facts = (
        '<div class="ds-kv" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div><span>Platform</span><b>Windows desktop</b></div><div><span>Segments</span><b>Equity, F&amp;O, Currency</b></div>'
        '<div><span>Price</span><b>Free for active account holders</b></div><div><span>Updates</span><b>Automatic at login</b></div>'
        '<div><span>Memory</span><b>4 GB RAM or more</b></div><div><span>Internet</span><b>2 Mbps or more</b></div></div>')
    check = f'''<div class="ds-card ds-p3-demo" data-p3="pib"><div class="ds-calc"><div><p class="ds-p">Power Indiabulls EXE needs Windows 8 or later, 4 GB RAM, an i3 processor and an internet connection of 2 Mbps or more. Run a quick check of this device.</p>
<div class="ds-actions"><button type="button" class="ds-btn ds-btn-p" data-pib-run>Check this device</button></div><p class="ds-note" data-pib-msg role="status" aria-live="polite" hidden></p></div>
<div data-pib-out hidden aria-live="polite"></div></div>
<p class="ds-note">The check reads only what your browser shares. Nothing leaves your device. Processor and exact memory cannot always be read.</p></div>'''
    body = hero3('power-indiabulls-exe', 'Supercharge your trading with <span style="color:var(--accent)">Power Indiabulls EXE</span>',
                 'Engineered for speed and stability. Advanced charts, hotkey trading and fast execution for full-time and high-frequency traders.',
                 ['Real-time tick-by-tick data', 'Equity, F&amp;O and currency in one terminal', 'Advanced charting tools', 'Instant order execution with hotkeys', 'Market depth and the full order book'],
                 'Power Indiabulls EXE', ('Download EXE terminal', DL_EXE), ('Open account', ONBOARD), lead=('Not a client yet? Open an account', 'The terminal is free for active account holders.'))
    body += trust()
    body += section('What is Power Indiabulls EXE?', f'<div class="ds-split2"><div><p class="ds-p">Power Indiabulls EXE is our flagship desktop trading software. It is designed for professional and high-volume traders who need speed, control and detailed market insight.</p>'
                    f'<p class="ds-p" style="margin-top:12px">Platforms like Power Indiabulls EXE are not just about convenience. They give traders the edge they need in volatile conditions, where every second counts.</p>{checks(["Real-time tick-by-tick data", "Multi-asset trading (equity, F&O, currency)", "Advanced charting tools", "Instant order execution with hotkeys", "Market depth and the full order book"])}</div>'
                    f'<div class="ds-card"><h3 class="ds-h3" style="margin-top:0">Key facts</h3>{facts}</div></div>')
    body += section('Key features', tabs('pib-feat', [f[0] for f in feats], panels, 'Key features'), lede='Seamless trading with real-time insights and easy navigation.', id='features')
    body += section('Check your device', check, lede='See if your computer meets the requirements before you download.', id='check')
    body += section('Get started', steps([('Download the terminal', 'Get the EXE installer from the download page.'), ('Install on Windows', 'Run the installer on a Windows 8 or later PC.'),
                                         ('Log in', 'Use your Indiabulls Securities trading account details.'), ('Stay up to date', 'The terminal checks for updates every time you log in.')]) +
                    f'<div class="ds-actions"><a class="ds-btn ds-btn-p" href="{DL_EXE}" rel="noopener" data-cta="pib-steps">Download EXE terminal</a><a class="ds-btn ds-btn-s" href="{ONBOARD}">Open account</a></div>')
    body += platforms()
    body += section('Frequently asked questions', faq(faqs))
    body += learn_blogs('Learn about trading platforms', [
        ('Web vs mobile vs terminal trading platforms: which to choose?', '/blog/web-vs-mobile-vs-terminal-trading'), ('What is a GTT order? Meaning, types and how it works', '/blog/what-is-gtt-order'),
        ('Doji candlestick pattern: meaning, types and how to read one', '/blog/doji-candlestick-pattern')])
    body += related([('monitor', 'IBT ProTrade', 'The web trading terminal.', '/ibt-protrade'), ('phone', 'Mobile app', 'Trade on the go.', '/mobile-app'), ('chart', 'Charts for traders', 'Place orders straight from the chart.', '/charts-for-traders'),
                     ('cpu', 'XTS trading platform', 'A3 desktop terminal, web trader and APIs.', '/xts'), ('layers', 'Futures and options', 'Platforms, tools and leverage.', '/f&o'), ('percent', 'Pricing', '₹11 flat per executed order*.', '/pricing')])
    body += learn(LEARN[0:1] + LEARN[1:2])
    body += band('Trade faster with Power Indiabulls EXE', 'Download the terminal, or open an account to get started.', ('Download EXE terminal', DL_EXE), ('Open account', ONBOARD))
    body += risk(RISK_TRADE + ' The terminal runs on Windows. System requirements: 4 GB RAM, i3 processor, Windows 8 or later and 2 Mbps internet.')
    return mk_page('power-indiabulls-exe', 'Power Indiabulls (PIB) - Desktop Trading Terminal | Indiabulls Securities',
                   'Power Indiabulls (PIB) is the desktop trading terminal from Indiabulls Securities. Trade equity, F&O, currency and commodities at ₹11 flat brokerage.',
                   body, faqs, 'Power Indiabulls EXE', '/power-indiabulls-exe', active='/stock')


# =================================================================== XTS
def xts():
    plat = [('monitor', 'A3 Smart Trading Terminal (desktop EXE)', 'A high-performance desktop trading workstation for active and professional traders.',
             ['Manual and algorithmic trading through the same terminal', 'Multi-market watch and market depth', 'Advanced charting and analytics', 'Basket orders and bulk execution', 'Optimised for high-volume, low-latency trading']),
            ('cpu', 'Trading and market data APIs', 'Programmatic trading and data access for developers, algo traders and system integrators.',
             ['Order placement and order management APIs', 'Live market data and historical data access', 'Positions, holdings and margin APIs', 'WebSocket streaming and postback URLs', 'Secure, scalable, exchange-compliant architecture']),
            ('layers', 'Web trader', 'A browser-based trading platform that is flexible and easy to reach.',
             ['No installation required', 'Real-time market watch and charts', 'Chart-based order execution', 'Equity, F&amp;O, currency and commodity trading', 'Orders, positions and portfolio tracking']),
            ('phone', 'Mobile trading app (Android and iOS)', 'Trade on the go with a secure and intuitive mobile experience.',
             ['Real-time market data', 'Fast and secure order placement', 'Position, holding and margin tracking', 'Advanced order types', 'Secure login and authentication'])]
    pc = '<div class="ds-grid ds-grid-2">' + ''.join(f'<div class="ds-card ds-p3-tool"><div class="ds-ico">{ico(i)}</div><h3>{t}</h3><p>{d}</p>{lst(p)}</div>' for i, t, d, p in plat) + '</div>'
    body = hero3('xts', 'XTS (Xchange Trading System): fast, secure, <span style="color:var(--accent)">scalable</span>',
                 'Trade across markets with technology built for active traders, professionals and institutions, powered by Indiabulls Securities Limited.',
                 ['Multi-exchange access', 'Low-latency infrastructure', 'Manual and algorithmic trading', 'Fully exchange-compliant'], 'XTS', ('Open account', ONBOARD), ('See XTS API', '/xts-api'))
    body += trust()
    body += section('Next-generation trading with Indiabulls Securities', '<p class="ds-p ds-p3-lead">Trade on the mobile app, web trader, A3 desktop terminal and trading APIs. All are built for speed, control and reliability, for traders who need real-time data, fast execution and detailed market views to make informed decisions.</p>' +
                    feat_grid([('layers', 'Multi-exchange access', 'Reach several exchanges from one platform.', None, None), ('bolt', 'Low-latency infrastructure', 'Built for fast execution.', None, None),
                               ('cpu', 'Manual and algorithmic trading', 'Trade by hand or by rule.', None, None), ('shield', 'Fully exchange-compliant', 'Designed within exchange rules.', None, None)], 4))
    body += section('Our trading platforms', pc, id='platforms')
    body += section('Automate your trading strategies', '<p class="ds-p">Run algorithmic strategies on the Indiabulls Securities server-side algo trading framework.</p>' + checks(['Low-latency execution environment', 'Pre-packaged and custom strategy support', 'Less manual intervention', 'Exchange-compliant execution workflows', 'Scalable infrastructure for growing volumes']))
    body += section('Advanced trading capabilities', '<div class="ds-grid ds-grid-2"><div class="ds-card"><h3 class="ds-h3" style="margin-top:0">Order and execution features</h3>' +
                    lst(['Equity, F&amp;O, currency and commodity segments', 'CNC, MIS, Bracket Order, Cover Order and MTF', 'GTT orders', 'Basket and bulk order execution', 'Price ladder and Time &amp; Sales']) +
                    '</div><div class="ds-card"><h3 class="ds-h3" style="margin-top:0">Smart strategy and execution tools</h3>' + lst(['Order slicer', 'Scalping execution', 'Trend-based trading workflows', 'Candle breakout strategies', 'Option multi-leg execution', 'Chart-driven execution', 'Call-based execution systems']) +
                    '</div></div><p class="ds-note">Features are subject to exchange approvals, client eligibility and regulatory guidelines.</p>')
    body += section('Why Indiabulls Securities', feat_grid([('shield', 'Trusted and established', 'A trusted, established financial services institution.', None, None), ('lock', 'Secure and compliant', 'Secure and compliant trading infrastructure.', None, None),
                                                           ('users', 'Retail and professional', 'Platforms for both retail and professional traders.', None, None), ('bolt', 'Reliable execution', 'Advanced technology with reliable execution.', None, None),
                                                           ('headset', 'Onboarding and support', 'Dedicated onboarding and customer support.', None, None)], 3))
    body += learn_blogs('Learn about platforms and algo trading', [
        ('Scaling trading strategies with API automation', '/blog/scaling-trading-strategies-with-api-automation'), ('Web vs mobile vs terminal trading platforms: which to choose?', '/blog/web-vs-mobile-vs-terminal-trading'),
        ('Revolutionizing trading with API automation', '/blog/revolutionizing-trading-with-api-automation'), ('What is algo trading? Meaning, benefits and strategies explained', '/blog/what-is-algo-trading'),
        ('Protecting trading capital with API-enhanced cybersecurity', '/blog/protecting-trading-capital-with-api-enhanced-cybersecurity'), ('The growing relevance of FnO in algorithmic trading', '/blog/the-growing-relevance-of-fno-in-algorithmic-trading')])
    body += related([('cpu', 'XTS API', 'Order, data and algo APIs for developers.', '/xts-api'), ('cpu', 'Power Indiabulls EXE', 'The desktop trading terminal.', '/power-indiabulls-exe'), ('chart', 'Charts for traders', 'Place orders straight from the chart.', '/charts-for-traders'),
                     ('bolt', 'IB Algo', 'No-code algo strategies.', '/ib-algo'), ('layers', 'Futures and options', 'Platforms, tools and leverage.', '/f&o'), ('percent', 'Pricing', '₹11 flat per executed order*.', '/pricing')])
    body += band('Open an account and start trading', 'Open a free account to use Indiabulls trading platforms.', ('Open account', ONBOARD), ('Download app', APP))
    body += risk('Investments in securities markets are subject to market risks. Read all related documents carefully before investing. Advanced and algorithmic trading tools are execution support systems. Past performance is not indicative of future results.')
    return mk_page('xts', 'XTS Trading Platform – Advanced Trading Terminal | Indiabulls Securities',
                   'Trade faster with XTS from Indiabulls Securities. A next-generation, automation-ready trading terminal for advanced and professional traders.', body, None, 'XTS', '/xts', active='/stock')


def xts_api():
    faqs = []
    feat = [('Smart order management', 'cpu', ['Market orders', 'Limit orders', 'Stop-loss orders', 'Bracket orders']), ('Execution intelligence', 'bolt', ['Real-time order tracking', 'Smart execution algorithms', 'Dynamic price adjustment', 'Latency optimisation']),
            ('Multi-language SDKs', 'layers', ['Python, JavaScript and C++ SDKs', 'Cross-platform integration', 'Comprehensive documentation', 'Quick API setup']), ('Exchange compliant and secure', 'shield', ['SEBI-registered compliance', 'End-to-end encryption', 'Two-factor authentication', 'Secure data handling'])]
    fc = '<div class="ds-grid ds-grid-4">' + ''.join(f'<div class="ds-card ds-p3-tool"><div class="ds-ico">{ico(i)}</div><h3>{t}</h3>{lst(p)}</div>' for t, i, p in feat) + '</div>'
    ben = table('Benefits of XTS API', ['Feature', ('Benefit', True)], [
        ['Multi-asset trading', 'One API for equities, derivatives, commodities and currency'], ['Ultra-low latency', 'Ideal for high-frequency and real-time strategy execution'],
        ['Full customisation', 'Build from scratch or plug into existing systems'], ['Enterprise-grade security', 'Robust encryption and compliance-ready'], ['Developer-friendly', 'Access to SDKs, sandbox testing and a live environment']])
    body = hero3('xts-api', 'XTS API: trade faster, <span style="color:var(--accent)">integrate smarter</span>',
                 'A developer-first, low-latency trading API built for institutional-grade execution and flexible algo strategies.',
                 ['Smart order management', 'Execution intelligence', 'Multi-language SDKs', 'Exchange compliant and secure'], 'XTS API', ('Open Demat account', ONBOARD), ('See XTS platform', '/xts'))
    body += trust()
    body += section('What XTS API offers', fc, lede='Order types: market, limit, stop-loss and bracket orders.')
    body += section('Who is it for?', '<p class="ds-p ds-p3-lead">XTS API is designed for developers, algo traders and system integrators. If you are an intermediary or partner, these points matter to you too.</p>' +
                    feat_grid([('shield', 'Trusted brand', 'Backed by the Indiabulls Securities Limited Group legacy.', None, None), ('wallet', 'Attractive revenue sharing', 'Earn more with every client you onboard.', None, None),
                               ('clock', 'Digital onboarding', 'A quick, hassle-free registration process.', None, None), ('cpu', 'Robust technology', 'Real-time dashboards, client tracking and reporting.', None, None),
                               ('headset', 'Dedicated support', 'Training, advisory and partner assistance.', None, None)], 3))
    body += section('How to get started with XTS API', steps([('Open an account', 'Open a trading and Demat account with Indiabulls Securities Limited.'), ('Request API access', 'Request XTS API access from your dashboard.'),
                                                            ('Choose your set-up', 'Select self-setup or assisted integration.'), ('Explore the developer portal', 'Get SDKs, API keys and sample code on the XTS developer portal.')]))
    body += section('Benefits of XTS API', ben)
    body += section('Developer toolkit', '<p class="ds-p">Get started fast with a suite of developer tools.</p>' + checks(['Sample code libraries (Python, Java, REST)', 'Full API documentation', 'Sandbox for testing', 'Dedicated developer support']))
    body += learn_blogs('Learn about API trading', [
        ('Scaling trading strategies with API automation', '/blog/scaling-trading-strategies-with-api-automation'), ('Revolutionizing trading with API automation', '/blog/revolutionizing-trading-with-api-automation'),
        ('Gaining an edge with alternative data and APIs', '/blog/gaining-an-edge-with-alternative-data-and-apis'), ('The role of Nest Trader in backtesting and evaluating trading strategies', '/blog/the-role-of-nest-trader-in-backtesting-and-evaluating-trading-strategies'),
        ('The role of Nest Trader in automating FnO trading strategies', '/blog/the-role-of-nest-trader-in-automating-fno-trading-strategies'), ('What is algo trading? Meaning, benefits and strategies explained', '/blog/what-is-algo-trading')])
    body += related([('cpu', 'XTS trading platform', 'A3 desktop terminal, web trader and APIs.', '/xts'), ('bolt', 'IB Algo', 'No-code algo strategies.', '/ib-algo'), ('users', 'Partner with us', 'Earn revenue share on every client.', '/partner')])
    body += band('Ready to build the future of trading?', 'Indiabulls XTS API is your gateway to algorithmic excellence. Get started in a few steps and take full control of your trading system.', ('Open Demat account', ONBOARD), ('See XTS platform', '/xts'))
    body += risk('Investments in securities markets are subject to market risks. Read all related documents carefully before investing. Algorithmic trading carries risk of loss. Past performance is not indicative of future results.')
    return mk_page('xts-api', 'XTS API – Automated Trading API for Developers | Indiabulls Securities',
                   'Integrate with the XTS API from Indiabulls Securities: order management, real-time market data and a complete developer toolkit for automated trading.', body, None, 'XTS API', '/xts-api', active='/stock')


reg('/power-indiabulls-exe', 'power-indiabulls-exe.html', pib, label='Power Indiabulls EXE', desc='Desktop trading terminal for Windows', group='Tools', k='pib exe desktop terminal download windows hotkey market watch')
reg('/charts-for-traders', 'charts-for-traders.html', charts, label='Charts for traders', desc='Trade directly from charts', group='Tools', k='charts tradingview technical indicators chart trading candlestick')
reg('/option-chain', 'option-chain.html', option_chain, label='Option chain', desc='Greeks, OI and premiums by strike', group='Tools', k='option chain greeks oi open interest pcr max pain straddle nifty bank nifty')
reg('/option-analytics', 'option-analytics.html', option_analytics, label='Option analytics', desc='Combined OI, multi-strike OI, max pain', group='Tools', k='option analytics oi combined multi strike max pain')
reg('/f&o-analytics', 'fno-analytics.html', fno_analytics, label='F&O analytics', desc='OI build-up, historical build-up, FII and DII data', group='Tools', k='fno analytics oi buildup build-up fii dii index contributors straddle strangle')
reg('/xts', 'xts.html', xts, label='XTS trading platform', desc='A3 terminal, web trader and APIs', group='Tools', k='xts a3 terminal api algo')
reg('/xts-api', 'xts-api.html', xts_api, label='XTS API', desc='Trading and market data API for developers', group='Tools', k='xts api developer sdk algo')
