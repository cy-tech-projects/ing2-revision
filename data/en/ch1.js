/* Chapter 1: course notes and definitions (English) */
CHAPTERS.push({
  id: "ch1", num: 1,
  title: "Introduction to financial markets",
  en: "Equity markets & trading strategies",
  blurb: "Random walk, fundamental vs technical analysis, instruments, asset classes, dealers / brokers / exchanges, experimental bubbles and the 24-hour trading cycle.",
  sections: [
    { id: "rw", t: "Random walk vs non-random walk", html: `
<p>Starting question: <b>can trading reasonably be expected to make money?</b> The answer depends on which view of how markets work you adopt.</p>
<h4>The random walk theory</h4>
<ul>
<li>A <b>random walk</b> is a statistical phenomenon in which a variable follows <b>no discernible trend</b> and moves seemingly at random.</li>
<li>Set out by <b>Burton Malkiel</b> (Princeton): security prices move randomly, so any attempt to predict them, through <b>fundamental or technical analysis</b>, is <b>futile</b>.</li>
<li>Implication: it is impossible to beat the market average <b>other than by sheer chance</b>.</li>
<li>Recommendation: a <b>buy and hold</b> strategy on a basket representative of the whole market (index fund, <b>ETF / tracker</b>).</li>
</ul>
<div class="two">
<div class="note"><b>Assumption 1</b> — the price of each stock follows a random walk.</div>
<div class="note"><b>Assumption 2</b> — the price movement of one security is <b>independent</b> of the movement of other securities.</div>
</div>
<h4>Critiques of the random walk</h4>
<ul>
<li><b>Critique 1</b>: the market has a large number of investors who stay in the market for different lengths of time → <b>short-term trends</b> can emerge; a savvy investor can buy low and sell high over a short span.</li>
<li><b>Critique 2</b>: the very basis of the theory is flawed; prices follow patterns <b>even over the long run</b>. Prices depend on so many factors that the pattern may not be found, but <b>“not finding a pattern does not mean that a pattern does not exist”</b>.</li>
</ul>
<h4>The non-random walk</h4>
<ul>
<li>The view of <b>technical analysts</b>: future prices can be predicted from <b>trends, patterns and historical price action</b>.</li>
<li>Implication: a trader with superior analysis and trading skills can <b>significantly outperform</b> the market.</li>
<li>Perhaps decisive argument against the random walk: some traders outperform <b>consistently for decades</b> (e.g. <b>Paul Tudor Jones</b>). Being “lucky” year after year is very unlikely.</li>
</ul>` },
    { id: "fa", t: "Fundamental and technical analysis", html: `
<div class="two">
<div class="note"><b>Fundamental analysis</b>: identify the <b>real, intrinsic value</b> of a security, since that true value will ultimately determine the price.</div>
<div class="note"><b>Technical analysis</b>: ignores those factors and focuses <b>only on price action</b> to identify current and probable future trends.</div>
</div>
<h4>Fundamental analysis</h4>
<p>Factors studied: economic conditions, industry trends, management, income statement, financial metrics (health and prospects of the company).</p>
<div class="formulas">
<div class="formula"><span>P/E</span> = Share price / Earnings per share (EPS)<small>How much investors pay for $1 of earnings. High P/E = strong expected growth; low P/E = weak expected growth or undervaluation.</small></div>
<div class="formula"><span>P/B</span> = Market value per share / Book value per share<small>P/B &gt; 1: the market values the firm above its accounting value (intangible assets, growth potential).</small></div>
<div class="formula"><span>D/E</span> = Total debt / Total equity<small>Financial leverage: a high ratio = more debt, more risk, but potentially magnified returns.</small></div>
<div class="formula"><span>ROI</span> = Net profit / Investment cost × 100%<small>Profitability of an investment relative to its cost.</small></div>
<div class="formula"><span>ROA</span> = Net income / Total assets × 100%<small>How efficiently the company uses its assets to generate profits.</small></div>
</div>
<ul>
<li>Sources: quarterly and annual earnings reports (<b>EPS</b>), the <b>income statement</b> and the <b>balance sheet</b>.</li>
<li>In <b>forex</b>: GDP, manufacturing output, imports/exports, <b>CPI</b> → health of the economy; a strong economy ⇒ a relatively strong currency.</li>
<li><b>+</b> based on solid financial data, hence reliable. <b>−</b> time-consuming research; financial modelling and valuation are not accessible to many investors.</li>
</ul>
<h4>Technical analysis</h4>
<ul>
<li>Basic belief: <b>all relevant supply and demand factors are reflected in the price movement</b>. If the share price rises steadily, demand for the company’s products is increasing.</li>
<li>Basic tool: the <b>price chart</b> (trend lines, volume, moving averages, support and resistance).</li>
<li>Strength <b>and</b> weakness: a virtually <b>endless list of indicators</b> → many tools, but conflicting signals. Which to watch? The course’s answer: <i>“you don’t”</i> (you can’t know).</li>
</ul>
<h4>Which one to use?</h4>
<ul>
<li>The one you are most comfortable with, have most confidence in, and the one used by the firm you work for.</li>
<li>50–100 years ago FA was the rule; <b>computers</b> made TA easier and more widespread (investment banks → algorithms).</li>
<li>An estimated <b>70–80% of trading volume</b> is generated through technical analysis.</li>
<li>Many combine them: <b>FA to choose companies</b>, <b>TA to choose entry and exit points</b>.</li>
</ul>` },
    { id: "charts", t: "Reading a stock chart", html: `
<ul>
<li>Charts are freely available (Google Finance, Yahoo Finance, brokers).</li>
<li>Constructions: <b>bar charts</b>, <b>candlestick charts</b>, <b>line charts</b>, <b>point and figure</b>. Indicators can be overlaid and the time frame changed (intraday, daily — the most used —, weekly, monthly, YTD, 5 years, 10 years, full history).</li>
<li>The right style / time frame is found through practice; choose the one that makes the chart easiest to read.</li>
</ul>
<h4>Example: Apple (AAPL) daily chart</h4>
${FIG("c1-p025", "Apple (AAPL) daily chart, July 2017")}
<ul>
<li>Candles: <b>white = up days</b>, <b>red = down days</b>.</li>
<li><b>50-period moving average</b> (blue line) and <b>200-period</b> (red line).</li>
<li><b>RSI</b> (Relative Strength Index) in a window <b>above</b>: current and historical strength/weakness based on recent closes.</li>
<li><b>MACD</b> (Moving Average Convergence Divergence) <b>below</b>: changes in the strength, direction, momentum and duration of a trend.</li>
<li><b>Volume</b> at the bottom of the main window.</li>
<li>Notable moves: volume spike on <b>February 1st</b> (gap up, then a strong uptrend until early June); heavy selling volume around <b>June 12th</b> during the drop.</li>
</ul>
<div class="note"><b>Why volume matters</b>: most activity comes from <b>institutional investors</b> (banks, funds, ETFs). Their large trades create volume spikes that often drive significant price moves.</div>` },
    { id: "legal", t: "Legal aspects and the role of equities", html: `
<p>The course stresses economics rather than law, but a trader must understand the <b>economic implications of the laws</b> governing securities, contracts, traders and exchanges: some trades are illegal, many trigger taxes, and trading relationships create legal liabilities.</p>
<h4>Role of equities in the financial system</h4>
<p>A share represents <b>ownership</b> in a company. Functions:</p>
<ol>
<li>Provide companies with <b>long-term capital</b> (investment, growth).</li>
<li>Offer investors <b>returns</b>: dividends + capital gains.</li>
<li>Facilitate <b>risk-sharing</b> between firms (which raise funds) and investors (who bear the risk).</li>
<li>Contribute to <b>price discovery</b> (aggregating information about prospects).</li>
<li>Support <b>corporate governance</b>: shareholders vote.</li>
</ol>
<h4>Primary vs secondary market</h4>
<table><tr><th>Primary</th><th>Secondary</th></tr>
<tr><td>Securities issued <b>for the first time</b>; the company raises funds (IPOs, seasoned equity offerings). Investment banks often <i>underwrite</i> the issue.</td><td>Previously issued securities traded between investors. Provides <b>liquidity</b>; prices reflect the market consensus on value. Exchanges or <b>OTC</b>.</td></tr></table>
<h4>Main equity instruments</h4>
<table><tr><th>Instrument</th><th>Features</th></tr>
<tr><td><b>Common stock</b></td><td>Ownership + <b>residual claim</b> on profits; <b>voting rights</b>; dividends not guaranteed; highest return and risk; paid <b>last</b> in liquidation (after creditors and preferred shareholders). E.g. Apple, Tesla.</td></tr>
<tr><td><b>Preferred stock</b></td><td><b>Hybrid</b> security (equity + debt); <b>priority</b> over common stock (dividends, liquidation); dividends usually <b>fixed</b>; generally <b>no voting rights</b>; less volatile, limited upside. A “middle ground” between bonds and common shares.</td></tr>
<tr><td><b>ETF</b></td><td>Fund holding a <b>basket of securities</b>, traded like a stock; low-cost diversification; <b>trades continuously</b> (unlike mutual funds, once a day); tracks indices, sectors, themes. E.g. <b>SPDR S&amp;P 500 (SPY)</b>.</td></tr></table>` },
    { id: "micro", t: "Microstructure and instruments", html: `
<ul>
<li><b>Market microstructure</b> studies how organised trading takes place for various instruments: common and preferred stocks, bonds, convertible bonds, warrants, options, futures, forwards, foreign exchange, swaps, reinsurance, commodities, pollution credits, water rights, even some forms of betting…</li>
<li>The law distinguishes instruments that represent <b>ownership of assets</b> (stocks, bonds = <b>securities</b>) from those whose value is <b>derived</b> from other assets (<b>derivative contracts</b>).</li>
<li>A <b>market</b> is the venue where traders meet: a <b>physical trading floor</b> (NYSE, Chicago Mercantile Exchange, Euronext Amsterdam Options Exchange) or an <b>electronic system</b> (Nasdaq, Euronext, Hong Kong Futures Exchange, interbank FX market).</li>
</ul>
<div class="note"><b>Trading is a search problem</b>: buyers must find sellers and vice versa; everyone wants a good price (sellers → high, buyers → low) and must find a counterparty for the <b>quantity</b> they want. Large orders require finding many counterparties.</div>` },
    { id: "assets", t: "Asset classes and diversification", html: `
<p>An asset class groups assets with a <b>similar financial structure</b>, traded in the same markets and subject to the same rules. A common classification has <b>5 categories</b>:</p>
<table><tr><th>#</th><th>Class</th><th>Key idea</th></tr>
<tr><td>1</td><td><b>Stocks</b> (equities)</td><td>Shares of ownership in listed companies (NYSE, Nasdaq). Profit through price rises or dividends. <i>The market studied in this course.</i></td></tr>
<tr><td>2</td><td><b>Bonds / fixed income</b> (bonds, CDs)</td><td>Fixed return in the form of interest; generally <b>less risky</b> than equities.</td></tr>
<tr><td>3</td><td><b>Cash and equivalents</b> (money market funds)</td><td>Main advantage: <b>liquidity</b>.</td></tr>
<tr><td>4</td><td><b>Real estate / tangible assets</b></td><td><b>Protection against inflation</b>; a “real” asset.</td></tr>
<tr><td>5</td><td><b>Futures and derivatives</b></td><td>Futures, forex, options, an expanding array of derivatives.</td></tr></table>
<ul>
<li>Hard cases: <b>gold / silver</b> (tangible but mostly traded via futures/options); <b>REITs</b> (real estate or listed equity?); <b>ETFs</b> (traded like shares but made of any class, e.g. a gold ETF = bullion + mining shares).</li>
<li>Other classes: art, collectibles, <b>P2P lending</b>, hedge funds, venture capital, Bitcoin… The more “<b>alternative</b>” an investment, the more <b>illiquid and risky</b> it tends to be.</li>
</ul>
<h4>Why it matters for diversification</h4>
<ul>
<li>There is usually <b>little correlation</b> between asset classes: in an equity bear market, real estate or bonds may outperform.</li>
<li>Reducing risk by spreading investments across classes = <b>asset allocation</b>.</li>
<li>Knowing the class also tells you what risk you are taking (e.g. forex/derivatives = far riskier than bonds or equities).</li>
<li>Individual choice depending on <b>goals and risk tolerance</b>: very risk-averse → fixed income; diversification within a class (large/mid/small caps, sectors); high tolerance → focus on the class with the highest potential.</li>
</ul>` },
    { id: "dbe", t: "Dealers, brokers and exchanges", html: `
<p>Three main types of markets: <b>1. Dealers</b> (= OTC market), <b>2. Brokers</b>, <b>3. Exchanges</b> (of many kinds).</p>
<h4>Dealers</h4>
<ul>
<li>Trade <b>directly with their clients</b>, when the clients want to trade, at their own <b>bid</b> (buy) and <b>ask</b> (sell) prices; then try to trade out at a profit.</li>
<li>Clients pay dealers to <b>take care of their trading problems</b>. Profit = buy low, sell high → the <b>bid-ask spread</b> pays for bearing counterparty risk.</li>
<li>Dealer market = <b>OTC</b>. Less common for stocks, more common for <b>bonds and currencies</b> (forex via banks); also suited to futures/options and standardised contracts.</li>
<li>The dealer market is usually <b>the most liquid</b>: there is always a counterparty.</li>
<li>Merchants: <b>dealers</b> (buy from and sell directly to clients) vs <b>distributors</b> (buy from suppliers, resell). In finance, traders play both roles (market making / helping with new issues and block sales).</li>
<li>Tasks: <b>set competitive prices, attract clients, manage inventories, protect themselves from better-informed counterparties</b>.</li>
<li>They supply <b>immediacy</b> to impatient traders. Inventory risk: if prices fall before they resell → loss. Losses often come from <b>informed traders</b>.</li>
<li><b>Passive traders</b>: they trade when others want to, not on their own schedule → must set quotes, manage inventory, respond to informed traders, <b>infer value</b> from the order flow.</li>
<li>Individuals posting <b>limit orders</b> also supply immediacy: they act as dealers without realising it (and underestimate their risk).</li>
<li>Names: <b>scalpers, day traders, locals, market makers</b> (futures); <b>specialists, market makers</b> (stocks, options).</li>
<li><b>Speculating</b> dealers: in highly competitive markets, the spread is not enough. <b>Position traders</b> (speculation) vs <b>spread traders</b> (buy at the bid, sell at the ask).</li>
</ul>
<h4>DMMs and related categories</h4>
<ul>
<li><b>Designated Market Maker (DMM)</b> at the NYSE: assigned to specific stocks, obliged to maintain a <b>fair and orderly market</b>, can trade for its own account, special access to the order flow, some discretion in volatile markets.</li>
<li>Nasdaq: <b>Market Makers</b>. Euronext, LSE: <b>Market Maker / Liquidity Provider</b> (no centralised assignment, continuous two-sided quotes). CBOE, IEX: <b>Lead Market Maker (LMM)</b> or <b>Designated Primary Market Maker (DPM)</b> (options, ETFs).</li>
<li>A DMM is a <b>firm</b>, not a person (e.g. <b>GTS Securities, Virtu Financial, Citadel Securities</b> historically); one firm may handle hundreds of stocks. Analogy: “a law firm”.</li>
</ul>
<h4>Brokers</h4>
<ul>
<li>Find a <b>counterparty</b> for their clients; the search delay makes the market <b>less liquid</b> than a dealer market.</li>
<li>Traditionally, stock markets were brokered (the Wall Street image of people shouting on the floor).</li>
<li>Used mainly for <b>initial issues</b> (IPOs through an investment bank, new bonds) and <b>tailored</b> products.</li>
<li><b>Agents</b> paid by <b>commissions</b>; often also advisers. You need to know what they can do <i>for</i> you… and <i>to</i> you.</li>
<li>Functions: search for counterparties, represent clients on exchanges, arrange for dealers to fill orders, introduce clients to electronic systems, match buy and sell orders directly.</li>
<li>Markets: <b>order flow markets</b> (matching against displayed orders), <b>block markets</b> (large orders, undisclosed counterparties), <b>offering markets</b> (distribution of new issues), <b>M&amp;A</b>.</li>
</ul>
<table><tr><th>Role</th><th>Trades on own account?</th><th>Trades for others?</th><th>Profit source</th></tr>
<tr><td>Dealer</td><td>Yes</td><td>No</td><td>Spread / market making</td></tr>
<tr><td>Broker / portfolio manager</td><td>No</td><td>Yes</td><td>Fees, commissions</td></tr></table>
<h4>Exchanges</h4>
<ul>
<li>The <b>most automated</b> type. If buyers and sellers cannot agree on a price, no trade takes place (rare, mostly in crises). In practice almost as liquid as a dealer market.</li>
<li>The stock market is no longer truly brokered: trades are executed through <b>order books</b>.</li>
<li>Advantage: a <b>central location</b>. Ideal for <b>standardised</b> securities (stocks, bonds, futures, options).</li>
<li>Characteristics set by the exchange: <b>contract / lot size</b>, <b>execution months</b>, <b>tick size</b>, <b>delivery terms</b>, <b>quality</b>. For stocks: mostly lot and tick (e.g. lots of 100; US tick = <b>1 cent</b>). Delivery and quality mainly concern commodities (gold, diamonds).</li>
</ul>` },
    { id: "bubbles", t: "Experimental markets and bubbles", html: `
<h4>A simple asset pricing model</h4>
<ul>
<li>A <b>safe</b> asset paying a rate <b>r</b> per period; a <b>risky</b> asset paying a dividend <b>H</b> or <b>L</b>, each with probability ½.</li>
</ul>
<div class="formulas"><div class="formula"><span>D</span> = (H + L) / 2 &nbsp;&nbsp;·&nbsp;&nbsp; <span>Value</span> = D / r<small>With H = $1.00, L = $0.40 → D = $0.70; r = 10% → value = 0.70 / 0.1 = <b>$7.00</b>.</small></div></div>
<ul>
<li>Experimental trick: finite horizon but <b>final redemption value = D/r</b> ($7) → the infinite future is built into the redemption, so the fundamental value stays <b>constant</b> (flat) over time.</li>
<li><b>Sell order</b>: maximum quantity + <b>minimum price</b> accepted. <b>Buy order</b>: maximum quantity + <b>maximum price</b> paid.</li>
<li>Bids ranked from high to low (<b>pseudo-demand</b>), asks from low to high (<b>pseudo-supply</b>). Ties: random priority number.</li>
</ul>
<h4>Call market results (constant fundamental value = $7)</h4>
<ul>
<li>12 traders, endowment $50 + 6 shares, 20 periods, r = 10%, dividends $0.40 or $1.00, final redemption $7.</li>
<li>Session 1: equilibrium price <b>$10</b> in round 1 (above $7).</li>
<li>Session 2: starts at $12 and rises to <b>$28</b> (4× the value). Buying above value can pay if you can sell higher. After round 18, volume falls.</li>
<li>40 rounds: dramatic rise after period 25, peak of <b>$257 in round 31</b> (&gt; 30× the value); slow then accelerating crash ($200 → $100 in round 34).</li>
<li><b>Declining</b> fundamental value (redemption $0, expected dividend $0.16, 15 rounds: from $2.40 to $0.16): prices first <b>below</b> value, then above, then crash = typical bubble.</li>
</ul>
<div class="shots">${FIG("c1-p082", "20-round call market: prices (blue) and the $7 fundamental value (red)", "sm")}${FIG("c1-p086", "Declining fundamental value (blue) and prices (red): the typical bubble", "sm")}</div>
<h4>Ball &amp; Holt (1998): constant value through random destruction</h4>
<ul>
<li>Each share has a <b>1/6</b> chance of being destroyed each period (a die is rolled per share), dividend <b>$1</b>, final redemption <b>$6</b>.</li>
<li>Start of the last round: 1 + (5/6)×6 = 1 + 5 = <b>$6</b>. By backward induction, the same calculation every round → fundamental value = <b>$6 in all rounds</b> (risk neutrality).</li>
<li>Bubbles in some sequences only (e.g. from ~$6 to almost $9 in round 5, then a fall).</li>
</ul>
<div class="note"><b>Definition of a bubble (FT Lexicon)</b>: prices rise so sharply and for so long that they exceed valuations justified by fundamentals, making a sudden collapse likely — the bubble bursts. In other words: a price that deviates strongly from <b>intrinsic value</b>, based on implausible views about the future.</div>
<h4>What the experiments show (a challenge to the EMH)</h4>
<ul>
<li>Bubbles arise <b>without specific mechanisms</b> to create them.</li>
<li><b>A larger cash supply</b> among investors → a bigger bubble.</li>
<li><b>A lower initial price</b> → a larger bubble.</li>
<li>There are <b>types of investors</b>.</li>
<li><b>Information does not diffuse well</b>.</li>
</ul>
<ul>
<li>Most asset markets (electronic) are <b>call markets</b>: limit orders → a <b>single</b> market-clearing price; those whose limit is ≥ the price buy, those whose limit is ≤ the price sell.</li>
<li><b>Tulipmania</b> (Holland, 17th century): everyone speculated, foreign money poured in; but tulips can be <b>produced</b> (not scarce like diamonds); the rich bought only to resell; once people realised someone would lose, prices collapsed in panic.</li>
<li>Standard theory: price = <b>discounted value of future returns</b>; people trade because they disagree about risk or expectations. <b>Keynes (1936)</b>: professionals care about what <b>the market</b> will value an asset at “three months or a year hence”, under the influence of mass psychology.</li>
<li>Simulations with <b>trend-based</b> and <b>fundamentals-based</b> traders: bubbles after positive shocks; <b>negative bubbles</b> after negative shocks (<b>Steiglitz &amp; Shapiro, 1998</b>) when fundamental traders lack resources.</li>
<li>Why do bubbles happen? <b>No dominant explanation</b>; they appear even without uncertainty, speculation or bounded rationality (price coordination, social norms). Often identified only <b>in retrospect</b>.</li>
</ul>` },
    { id: "cycle", t: "The 24-hour trading cycle", html: `
<p>4 markets followed: individual stocks, stock indices, currencies, commodities. Markets are not linear (“two steps forward, one step back”); “nothing new under the sun”. Times in <b>GMT (London)</b>.</p>
<div class="tablewrap"><table class="timeline"><tr><th>Time</th><th>Event</th></tr>
<tr><td>Sun. 22:00</td><td><b>Forex</b> opens (New Zealand / Australia are already on Monday morning). ~23:00: <b>stock index futures</b> open (almost 24 hours a day).</td></tr>
<tr><td>06:00</td><td>European traders (Frankfurt, Paris, Geneva) at their desks (7am local time) → forex volatility rises.</td></tr>
<tr><td>07:00</td><td><b>DAX futures</b> open on <b>EUREX</b>: the DAX is Europe’s biggest index and gives a clue about the day ahead.</td></tr>
<tr><td>08:00</td><td><b>European stock markets open</b>; the next 2–3 hours are the busiest of the morning.</td></tr>
<tr><td>09:30–10:00</td><td>News releases (<b>Forex Factory</b> calendar, set your time zone; “red-flagged” news matters most). By 10:00 volatility often fades.</td></tr>
<tr><td>11:00</td><td>Europeans wind down (lunch); consolidation or continuation of the morning trend. US East Coast: 06:00, Americans arrive and look at Europe → <b>3 attitudes</b>: go against the trend, indifferent, or extend it.</td></tr>
<tr><td>12:00–14:30</td><td>Waiting game: big Dow / S&amp;P 500 stocks already trade elsewhere (Frankfurt) → traders anticipate the open.</td></tr>
<tr><td>13:30</td><td><b>Official US statistics</b> (e.g. <b>Non-Farm Payrolls</b>, monthly GDP).</td></tr>
<tr><td>14:30</td><td><b>Wall Street opens</b> (the “bell”); the first minutes are choppy.</td></tr>
<tr><td>15:00</td><td>Less important news (business surveys, e.g. <b>ISM</b>).</td></tr>
<tr><td>16:30</td><td><b>FTSE 100, DAX</b> and European indices close; forex loses liquidity.</td></tr>
<tr><td>19:00</td><td><b>FOMC</b> (Fed) statement on meeting days.</td></tr>
<tr><td>21:00</td><td><b>US markets close</b> (futures: +15 min, reopen 21:30–22:00 then 23:00 → 21:15 the next day).</td></tr>
<tr><td>22:00</td><td>US desks hand their book over to <b>Asia</b> (forex quiet until midnight).</td></tr></table></div>
<ul>
<li><b>Relationships between markets (Tom Hougaard)</b>: you generally don’t need to follow forex to trade stocks; links often only become clear after the fact. Focus on <b>what is happening</b>, not on what you think should happen. E.g. strong DAX and weak Dow: don’t short the DAX because you think it will follow the Dow (or vice versa).</li>
<li><b>Check Asia</b> in the morning: if Wall Street closed lower but Asia is positive, look rather for buying opportunities; <b>Australian miners</b> influence the commodity-heavy FTSE 100. Source: CNBC.</li>
<li><b>Earnings season</b> (January, April, July, October): sharp swings in futures. The <b>Dow Jones (30 stocks) is price-weighted</b>: Boeing + Goldman Sachs ≈ 15% of the index → can move the Dow by hundreds of points.</li>
<li>Commodities follow this cycle (oil more active during US hours).</li>
</ul>
${FIG("c1-p114", "Asian markets on CNBC", "sm")}` }
  ],
  defs: [
    { t: "Random walk", d: "Statistical phenomenon in which a variable follows no discernible trend and moves seemingly at random. Applied to markets (Burton Malkiel): prices cannot be predicted; you beat the market only by chance.", s: "rw" },
    { t: "Non-random walk", d: "The belief of technical analysts: future price movements can be predicted from trends, patterns and historical prices; a superior trader can beat the market.", s: "rw" },
    { t: "Buy and hold", d: "Strategy recommended by random walk supporters: buy and keep a basket representative of the market (index fund, ETF/tracker).", s: "rw" },
    { t: "Fundamental analysis", d: "Approach that seeks the real, intrinsic value of a security (economy, sector, management, financial statements, ratios), on the belief that true value ultimately determines price.", s: "fa" },
    { t: "Technical analysis", d: "Approach that ignores fundamentals and analyses only price action (charts, volume, moving averages, support/resistance) to identify current and probable trends.", s: "fa" },
    { t: "Intrinsic value", d: "The “real” value of a security based on its fundamentals, which fundamental analysis tries to estimate.", s: "fa" },
    { t: "P/E (Price-to-Earnings)", d: "Share price / earnings per share (EPS). How much investors pay for $1 of earnings; high = strong expected growth.", s: "fa" },
    { t: "P/B (Price-to-Book)", d: "Market value per share / book value per share. P/B > 1: the market values the firm above its book value (intangibles, growth).", s: "fa" },
    { t: "D/E (Debt-to-Equity)", d: "Total debt / shareholders’ equity. Measures financial leverage: the higher it is, the higher the risk (and potential return).", s: "fa" },
    { t: "ROI (Return on Investment)", d: "Net profit / investment cost × 100%. Percentage return on the money invested.", s: "fa" },
    { t: "ROA (Return on Assets)", d: "Net income / total assets × 100%. Measures how efficiently the company uses its assets to generate profits.", s: "fa" },
    { t: "EPS (Earnings per Share)", d: "Company profit spread over all shares outstanding; published in quarterly and annual reports.", s: "fa" },
    { t: "RSI (Relative Strength Index)", d: "Indicator measuring the current and historical strength or weakness of a stock based on closing prices over a recent period.", s: "charts" },
    { t: "MACD", d: "Moving Average Convergence Divergence: indicator revealing changes in the strength, direction, momentum and duration of a trend.", s: "charts" },
    { t: "Moving average (50 / 200)", d: "Average price over the last N periods, plotted on the chart to smooth the price and spot the trend (e.g. MA50 and MA200 on the Apple chart).", s: "charts" },
    { t: "Volume", d: "Number of shares traded over a period; one of the most widely used indicators. Volume spikes (often institutional) accompany big price moves.", s: "charts" },
    { t: "Primary market", d: "Market where securities are issued for the first time (IPOs, seasoned equity offerings); the company raises capital, often with an underwriting investment bank.", s: "legal" },
    { t: "Secondary market", d: "Market where previously issued securities trade between investors (exchange or OTC); it provides liquidity and prices reflect the consensus.", s: "legal" },
    { t: "Common stock", d: "Ownership security with a residual claim on profits, voting rights, non-guaranteed dividends; highest risk/return; paid last in liquidation.", s: "legal" },
    { t: "Preferred stock", d: "Hybrid equity/debt security: priority for dividends and in liquidation, usually fixed dividend, generally no voting rights, limited upside.", s: "legal" },
    { t: "ETF (Exchange-Traded Fund)", d: "Fund holding a basket of securities that trades continuously on an exchange like a stock; low-cost diversification (e.g. SPY on the S&P 500).", s: "legal" },
    { t: "Security vs derivative", d: "Security: instrument representing ownership of assets (stocks, bonds). Derivative contract: instrument whose value is derived from other assets (commodities, securities).", s: "micro" },
    { t: "Market", d: "Venue where traders meet to trade: physical floor (NYSE, CME) or electronic system (Nasdaq, interbank FX market).", s: "micro" },
    { t: "Search problem", d: "Trading is a search problem: finding a counterparty willing to trade at the right price and in the desired quantity.", s: "micro" },
    { t: "Asset class", d: "Group of assets with a similar financial structure, traded in the same markets and subject to the same rules. 5 classes: equities, bonds, cash, real estate/tangibles, futures/derivatives.", s: "assets" },
    { t: "REIT", d: "Real Estate Investment Trust: listed real estate investment vehicle, hard to classify (real estate or equity?).", s: "assets" },
    { t: "Asset allocation", d: "Reducing portfolio risk by spreading investments across different, weakly correlated asset classes.", s: "assets" },
    { t: "Dealer", d: "Intermediary trading on its own account, directly with clients, at its bid/ask prices; profits from the spread; supplies liquidity and immediacy. Dealer market = OTC.", s: "dbe" },
    { t: "Bid / Ask / Spread", d: "Bid: price at which the dealer buys. Ask: price at which it sells. Spread = ask − bid, the dealer’s reward for liquidity and counterparty risk.", s: "dbe" },
    { t: "OTC (Over-the-counter)", d: "Market run by dealers who act as counterparty to buyers and sellers (common for bonds and currencies).", s: "dbe" },
    { t: "Immediacy", d: "The ability to trade when you want; the service dealers sell to impatient traders.", s: "dbe" },
    { t: "Passive trader", d: "Dealers are passive: they trade when others want to, not on their own schedule.", s: "dbe" },
    { t: "Position trader vs spread trader", d: "Position trader: dealer who earns mostly by speculating. Spread trader: dealer who earns only by buying at the bid and selling at the ask.", s: "dbe" },
    { t: "DMM (Designated Market Maker)", d: "At the NYSE, a firm (not a person) assigned to specific stocks, obliged to maintain a fair and orderly market; may trade for its own account. E.g. GTS, Virtu.", s: "dbe" },
    { t: "LMM / DPM", d: "Lead Market Maker / Designated Primary Market Maker: DMM equivalents on electronic markets (CBOE, IEX), mainly for options and ETFs.", s: "dbe" },
    { t: "Broker", d: "Agent who arranges trades on behalf of clients by finding counterparties; paid by commissions; does not take positions for itself.", s: "dbe" },
    { t: "Block market", d: "Market where brokers handle large orders by seeking counterparties that have not openly expressed an interest.", s: "dbe" },
    { t: "Exchange", d: "The most automated type of market: a central venue where an order book matches buyers and sellers; suited to standardised securities.", s: "dbe" },
    { t: "Tick size", d: "Smallest allowed price change; on US stock exchanges, 1 cent.", s: "dbe" },
    { t: "Limit order", d: "Buy order with a maximum price (or sell order with a minimum price) and a maximum quantity.", s: "bubbles" },
    { t: "Call market", d: "Market where limit orders are collected and executed at a single market-clearing price when the market is “called”.", s: "bubbles" },
    { t: "Fundamental value (simple model)", d: "Present value of future dividends: D/r with D = (H+L)/2. E.g. 0.70 / 0.10 = $7.", s: "bubbles" },
    { t: "Financial bubble", d: "Prices rise so sharply and for so long that they exceed valuations justified by fundamentals, making a sudden collapse likely (FT Lexicon).", s: "bubbles" },
    { t: "Negative bubble", d: "Excessive fall after a negative shock: trend traders sell expecting further declines, while fundamental traders lack the resources to correct it (Steiglitz & Shapiro, 1998).", s: "bubbles" },
    { t: "Tulipmania", d: "17th-century Dutch bubble in tulip bulbs; since tulips could be produced, the correction came with panic.", s: "bubbles" },
    { t: "Non-Farm Payrolls", d: "Monthly US employment report, released at 13:30 GMT; one of the most important statistics.", s: "cycle" },
    { t: "FOMC", d: "The Fed’s monetary policy committee; its rate statement is released around 19:00 GMT on meeting days.", s: "cycle" },
    { t: "Price-weighted index", d: "Index (like the 30-stock Dow Jones) in which the highest-priced shares weigh the most; e.g. Boeing + Goldman Sachs ≈ 15% of the Dow.", s: "cycle" },
    { t: "Earnings season", d: "Period when quarterly results are published (January, April, July, October in the US), marked by high volatility.", s: "cycle" }
  ],
  exos: ["ratio", "dr", "ballholt", "dealerspread"]
});
