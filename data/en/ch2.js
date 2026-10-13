/* Chapter 2: course notes and definitions (English) */
CHAPTERS.push({
  id: "ch2", num: 2,
  title: "Equity markets and equity valuation",
  en: "Equity markets & trading strategies",
  blurb: "Debt vs equity, hybrids, investment styles, market efficiency, Markowitz, IPOs, rights issues, major exchanges, ADRs, stock lending and portfolio trading.",
  sections: [
    { id: "debt", t: "Debt vs equity", html: `
<p>Most companies are funded by a mix of <b>debt</b> (bank loans, commercial paper, bonds, trade credit) and <b>equity capital</b> (common stockholders — <i>ordinary shareholders</i> in the UK). Preferred stock is sometimes classed as equity but it is a <b>hybrid</b>.</p>
<h4>Standard or “straight” corporate debt</h4>
<ul>
<li>Lenders demand <b>lower returns</b> than shareholders: there is a legal obligation to pay interest and principal, and debt is sometimes <b>secured</b> on assets.</li>
<li>A lot of debt = <b>leverage</b> (US) / <b>gearing</b> (UK): a <b>double-edged sword</b>. Used well, the profits accrue to shareholders; if the company performs badly, it still has to pay interest → risk of <b>financial distress</b> (creditor action, bankruptcy).</li>
<li><b>Interest is tax-deductible</b> (lower effective cost of debt); dividends are not.</li>
</ul>
<h4>Common stock (ordinary shares)</h4>
<ul>
<li>Part-owners, (usually) with <b>voting rights</b>. <b>Risk capital</b>: lowest rank in the capital structure, <b>residual claim</b>, paid <b>last</b> in liquidation.</li>
<li>No obligation to pay a dividend (whereas interest must be paid, except with exceptional creditor agreement).</li>
<li>Gains: rising share price and/or growing dividends. More <b>expensive</b> than debt for the company (higher required return + non-deductible dividends), but the <b>dividend can be cut</b> in difficult times.</li>
<li><b>Start-ups</b> are funded mainly by equity (shareholders wait, often until a public offering).</li>
<li><b>Non-voting shares / dual-class</b>: control stays with the voting shares (which often trade at a <b>premium</b>); strategic stability, takeover protection; criticised (“second-class shareholders”).</li>
</ul>
<div class="note"><b>Limited liability</b>: the company is a separate <b>legal person</b> (it contracts and litigates in its own right). If it fails, shareholders lose <b>at most their stake</b>; they owe nothing more to creditors (directors may be sued for wrongdoing).</div>` },
    { id: "features", t: "Features of common stock and dividends", html: `
<ul>
<li><b>Par (nominal) value</b> at issue; unrelated to market value.</li>
</ul>
<div class="formulas"><div class="formula"><span>Market capitalisation</span> = Shares outstanding × Current share price<small>Often calculated on a <b>fully diluted</b> basis: add the shares that would be created by exercising stock options and converting convertible bonds.</small></div></div>
<ul>
<li><b>Partly paid</b>: part of the price paid at issue, the rest called at set dates (e.g. UK privatisations paid in instalments).</li>
<li><b>Authorised share capital</b>: the maximum number of shares that may be issued, set in the <i>memorandum of association</i> (UK) or <i>articles of incorporation</i> (US); can be increased with shareholder approval.</li>
</ul>
<h4>Dividends</h4>
<ul>
<li>Paid annually, semi-annually or quarterly; usually in <b>cash</b>, sometimes in <b>shares</b> (<i>stock dividend</i>).</li>
<li><b>Cum-dividend</b>: the buyer is entitled to the next dividend.</li>
<li><b>Ex-dividend (xd)</b>: the buyer is <b>not</b> entitled to it (it goes to the seller). A share goes xd about a week before payment (time to update the share register).</li>
<li>On the xd date, the price <b>drops by roughly the amount of the dividend</b>.</li>
</ul>
<h4>Hybrid securities</h4>
<table><tr><th>Security</th><th>Features</th></tr>
<tr><td><b>Preferred stock</b> (preference shares UK)</td><td>Dividend (normally fixed) paid <b>before</b> common dividends; <b>no maturity</b>; higher rank in liquidation; <b>no voting rights</b>.</td></tr>
<tr><td><b>Cumulative preferred</b></td><td>A dividend not paid one year must be paid later; <b>arrears</b> are paid before any dividend on common stock.</td></tr>
<tr><td><b>Convertible preferred</b></td><td>Convertible into common stock; before conversion, less risky (higher rank, fixed dividend).</td></tr>
<tr><td><b>Convertible bond (CB)</b></td><td>Bond convertible into a (normally) fixed number of shares, <b>at the holder’s option</b>, before a given date.</td></tr></table>
<p>Technically, preferred stock is a residual claim (paid after debt, before common stock), but for <b>valuation</b> it is treated as a <b>fixed-income security</b>.</p>` },
    { id: "styles", t: "Investment styles and asset allocation", html: `
<ul>
<li>Buyers of shares: individuals, companies, governments, institutions (pension funds, insurers, mutual funds = collective vehicles run by professionals for a fee).</li>
<li>Fund managers = <b>buy side</b>; trading and broking = <b>sell side</b>. Traditional managers = <b>long-only</b> funds.</li>
</ul>
<div class="two">
<div class="note"><b>Passive management</b>: <b>track</b> a benchmark index (index tracker). Buying the whole index is expensive → <b>sampling</b> (a subset), hence a risk of <b>tracking error</b>.</div>
<div class="note"><b>Active management</b>: <b>beat</b> a benchmark index (S&amp;P 500, MSCI World). Outperforming, adjusted for risk = <b>generating positive alpha</b>.</div>
</div>
<div class="two">
<div class="note"><b>Growth</b>: high-growth companies (e.g. <b>TMT</b>: technology, media, telecoms) or whose growth is underestimated; gains mainly through <b>capital gains</b>.</div>
<div class="note"><b>Value</b>: companies considered <b>undervalued</b> (business downturn, unfashionable sector); gains through capital gains and/or <b>high dividends</b>.</div>
</div>
<h4>Asset allocation</h4>
<ul>
<li>Split between <b>asset classes</b> (bonds, shares, cash), <b>regions</b> (US, Europe, Far East) and <b>sectors</b> (pharma, manufacturing, retail); then security selection.</li>
<li><b>Tactical asset allocation</b>: weightings adjusted periodically in line with economic and market forecasts.</li>
<li>Example: US weight in the global index = <b>40%</b>; the committee decides to go <b>overweight</b> and raises it to <b>50%</b> for the quarter; the US team picks the stocks.</li>
<li><b>Top-down</b> (allocation first, then securities) vs <b>bottom-up</b> (starting from stock selection). The essence of allocation is <b>timing</b>; often a <b>contrarian</b> approach: buy after a decline (undervalued), sell at a peak (overvalued).</li>
<li><b>Alternative assets</b>: commodities, property, hedge funds, <b>private equity</b> (stakes in unlisted companies, sold within <b>3 to 5 years</b> via IPO, sale to another investor or trade sale).</li>
<li><b>Chinese Wall</b>: separation between asset management and the rest of the bank (broking, trading, new issues) so that managers act in their clients’ interest.</li>
</ul>` },
    { id: "emh", t: "Market efficiency", html: `
<ul>
<li>It is very hard to beat the index <b>consistently</b> → the rise of passive management. A few years of outperformance may be <b>random</b>; winning funds then tend to underperform (<b>reversion to the mean</b>, or a style that stops working).</li>
<li><b>Efficient market</b>: information is already <b>fully reflected</b> in prices.</li>
</ul>
<table><tr><th>Form (Fama)</th><th>Information reflected in prices</th><th>Consequence</th></tr>
<tr><td><b>Weak</b></td><td>The history of past prices</td><td>Technical analysis (chartism) is useless</td></tr>
<tr><td><b>Semi-strong</b></td><td>All <b>publicly available</b> information</td><td>Fundamental analysis cannot find mispriced stocks on a non-random basis</td></tr>
<tr><td><b>Strong</b></td><td>All information, including <b>non-public</b></td><td>Even insiders could not profit from their information</td></tr></table>
<ul>
<li>If prices reflect all information, only <b>new information</b> (unknowable, good or bad) moves them → <b>random walk</b>.</li>
<li>In practice, analysts and active managers believe they can find prices that do not reflect fundamentals (panic selling, over-exuberant buying).</li>
<li>Almost no one believes in the <b>strong</b> form. Efficiency differs across markets: <b>blue chips</b> efficient, <b>small caps</b> less so → <b>low-cost trackers for blue chips</b>, <b>active management for small caps</b>.</li>
</ul>
<h4>Bubbles</h4>
<ul>
<li>Extravagant prices not justified by fundamentals, e.g. the <b>dot-com</b> bubble (burst in 2000).</li>
<li><b>Bigger fool</b>: buying not because the stock is worth the price, but to sell it on at a higher price to a “bigger fool” before the inevitable collapse. Very risky: it assumes a talent for market timing. The collapse can be triggered by a random piece of bad news followed by panic selling.</li>
</ul>` },
    { id: "mpt", t: "Modern portfolio theory (Markowitz)", html: `
<ul>
<li><b>Harry Markowitz</b>, <i>Journal of Finance</i>, <b>1952</b>: risk can be reduced through diversification, and it can be quantified.</li>
<li>A rational investor will only take on more risk if <b>compensated by more return</b>.</li>
<li>Risk of an asset = <b>standard deviation (σ)</b> of expected returns; variance = σ². An asset is analysed by its <b>contribution to the portfolio’s risk and return</b>, not in isolation.</li>
</ul>
<table><tr><th></th><th>Stock A</th><th>Stock B</th></tr>
<tr><td>Expected return</td><td>20%</td><td>25%</td></tr>
<tr><td>Risk σ</td><td>30%</td><td>35%</td></tr>
<tr><td>Variance σ²</td><td>900</td><td>1225</td></tr></table>
<p>Portfolio 70% A / 30% B:</p>
<div class="formulas">
<div class="formula"><span>Return</span> = 0.7×20 + 0.3×25 = <b>21.5%</b></div>
<div class="formula"><span>Weighted average risk</span> = 0.7×30 + 0.3×35 = 31.5%<small>Ignores the diversification effect.</small></div>
<div class="formula"><span>σp²</span> = (w₁σ₁)² + (w₂σ₂)² + 2·w₁·w₂·σ₁·σ₂·ρ₁₂<small>With ρ = 0.4: 21² + 10.5² + 2×0.7×0.3×30×35×0.4 = 441 + 110.25 + 176.4 = <b>727.65</b> → σp = √727.65 ≈ <b>26.97%</b></small></div>
</div>
<div class="note">The portfolio’s risk (≈ 26.97%) is <b>lower than that of each asset</b> (30% and 35%): this is the <b>diversification effect</b> of combining imperfectly correlated assets. The lower the correlation, the more risk falls.</div>
<ul>
<li>Risk-return curve: adding B to a 100% A portfolio can at first <b>raise the return while lowering the risk</b>; beyond a certain point, more return requires more risk.</li>
</ul>
<div class="shots">${FIG("c2-p040", "Risk-return for different proportions of A and B (ρ = +0.4)", "sm")}${FIG("c2-p042", "Risk of the 70/30 portfolio by correlation", "sm")}</div>
<h4>CAPM and limits</h4>
<ul>
<li>The <b>CAPM</b> adds assumptions: everyone shares the <b>same expectations</b> on returns and risks; <b>standard deviation</b> is an adequate measure of risk (although it neglects extreme situations: panics, liquidity crises).</li>
<li>Diversification does not always work: in a <b>crash</b>, correlations tend towards <b>1</b> (everything falls together).</li>
<li>Existence of a <b>risk-free asset</b> (σ = 0): debate over which to choose (short T-bills or long government bonds).</li>
</ul>` },
    { id: "ipo", t: "Primary market: IPOs", html: `
<ul>
<li><b>IPO</b> (initial public offering): the first offer of shares to the public; founders’ existing shares (profit-taking) and/or <b>new shares</b> (raising capital), often both.</li>
<li>Advised by an investment bank, <b>ECM</b> (Equity Capital Markets) department.</li>
</ul>
<h4>Issuance methods</h4>
<ul>
<li><b>Fixed price</b>: risk of a price too high (insufficient demand) or too low (the company raises less).</li>
<li><b>Auction</b> (<i>tender issue</i> in the UK): risk of bids coming in too low or investors (especially retail) staying away.</li>
<li>Today: a <b>price range</b>, with the final price set late in the process after gauging demand (valuation is hard when assets are <b>intangible</b>).</li>
</ul>
<h4>Elements of an IPO</h4>
<table><tr><th>Element</th><th>Content</th></tr>
<tr><td><b>Lead manager / bookrunner</b></td><td>The bank responsible for the whole process (auditors, lawyers, registrars, regulators, exchange).</td></tr>
<tr><td><b>Syndication</b></td><td>A syndicate of institutions that distributes and usually <b>underwrites</b> the issue: the issuer is sure to raise the funds; the underwriters risk being left with the shares. Fee = <b>the difference between the issue price and the price paid to the company</b>. If too risky: <b>best endeavours</b> only.</td></tr>
<tr><td><b>Valuation</b></td><td>Assets, sales, profits, comparables, future cash flows → a <b>price range</b>.</td></tr>
<tr><td><b>Initial prospectus</b></td><td>In the US: <b>red herring</b> (red warning: not yet approved by the <b>SEC</b>); no offer price; no sales before approval.</td></tr>
<tr><td><b>Bookbuilding</b></td><td><b>Roadshows</b>; demand measured at different prices; fixed price and allocation (institutions / retail); <b>final prospectus</b>.</td></tr>
<tr><td><b>Greenshoe</b></td><td><b>Over-allotment</b> option: buy up to <b>15%</b> more shares if demand is strong (name: Green Shoe Manufacturing Company).</td></tr>
<tr><td><b>Aftermarket</b></td><td>The underwriters support the stock by acting as <b>market makers</b>.</td></tr></table>
<h4>Examples</h4>
<ul>
<li><b>Facebook</b>: SEC filing on 1 February 2012 (net income $1bn in 2011, +65%). IPO on <b>18 May 2012</b>: 421,233,615 shares at <b>$38</b>, <b>$16bn</b> raised (a record). Rapid fall: under half the price by August 2012; <b>57% of shares sold by insiders</b>; GM pulled $10m of advertising; criticism of <b>Morgan Stanley</b> (price too high). Back to the IPO price in August 2013.</li>
<li><b>Google</b>: 6 years private; IPO on <b>19 August 2004</b> via a <b>Dutch auction</b>. Range of $108–135 cut to $85–95, priced at <b>$85</b>; first-day close $100.34 (+18%). Post dot-com context.</li>
<li><b>Amazon</b> (1997): “the leading online retailer of books”, 80,000 daily users, 256 employees, founded in 1994. Revenue from $511,000 to $15.75m. Range $12–14, priced at <b>$18</b>; <b>$54m</b> raised, value lifted to $438m. Moving fast so as not to miss its growth window.</li>
</ul>
<h4>Alternatives and going private</h4>
<ul>
<li><b>Private placement</b>: placing shares directly with major institutions; cheaper, for smaller issues.</li>
<li><b>Direct auction</b> without underwriters (Google): unlikely to replace the traditional IPO except in unusual cases.</li>
<li><b>Going private</b>: a <b>private equity</b> firm buys a listed company and takes it off the exchange (shares seen as undervalued by a short-termist market; strong incentives for management, who take a stake); a later return to the market via IPO is possible.</li>
</ul>` },
    { id: "rights", t: "Subsequent issues: rights issues", html: `
<ul>
<li>A listed company can issue new shares. In Europe: the <b>rights issue</b> (<i>pre-emption rights</i>): new shares offered to <b>existing shareholders</b> in proportion to their holdings, usually <b>at a discount</b>. They can take up or <b>sell their rights</b>.</li>
<li>In the US rights issues are rare: a <b>general cash offer</b> to existing and new shareholders via underwriters.</li>
<li>The discount has a <b>dilution</b> effect on the value of the shares.</li>
</ul>
<h4>Example: Company Z</h4>
<ul>
<li>1,000,000 shares at $5 → value $5m. Needs $1m: <b>1 new share for every 4</b> held at <b>$4</b> (a 20% discount).</li>
<li>Shares after the issue: 1,000,000 + 250,000 = <b>1.25m</b>. Value: $5m + $1m = $6m.</li>
</ul>
<div class="formulas">
<div class="formula"><span>Theoretical ex-rights price (TERP)</span> = $6m / 1.25m = <b>$4.80</b></div>
<div class="formula"><span>Value of a right (nil paid)</span> = 4.80 − 4.00 = <b>$0.80</b> per new share<small>Not $1 (= 5 − 4), because <b>dilution</b> must be taken into account.</small></div>
</div>
<p><b>Nil paid</b>: whoever buys the right still has to pay $4 per share to exercise it.</p>
<h4>The shareholder’s choices (100 shares + $100 cash = $600)</h4>
<ul>
<li><b>Takes up the rights</b>: pays 25 × 4 = $100 → 125 shares × 4.80 = <b>$600</b>.</li>
<li><b>Sells the rights</b>: 100 × 4.80 + 25 × 0.80 + 100 = 480 + 20 + 100 = <b>$600</b>.</li>
<li>In theory, wealth is unchanged. In practice, value depends on <b>how the funds are used</b> and on prospects; a rights issue can be a <b>negative signal</b> (e.g. UK banks in mid-2008 after credit losses).</li>
</ul>` },
    { id: "secondary", t: "Secondary markets and major exchanges", html: `
<div class="two">
<div class="note"><b>Order-driven</b> (order-matching): buy and sell orders are <b>matched directly</b> (floor and/or computers).</div>
<div class="note"><b>Quote-driven</b>: <b>market makers</b> post bid/offer prices as principals, from their own inventory; others deal with them.</div>
</div>
<p>The NYSE and the LSE <b>combine</b> both.</p>
<h4>NYSE</h4>
<ul>
<li>Born in <b>1792</b>: 24 brokers under a <b>buttonwood tree</b> on Wall Street. 28 October 1997: over one billion shares traded.</li>
<li>Combines open outcry on the floor and electronic systems. Two players: <b>floor brokers</b> (agents, commission, best price for clients) and <b>specialists</b> (auctioneers: one stock = one specialist, at a <b>trading post</b>; orderly market; “emergency” market maker buying/selling from inventory in case of imbalance).</li>
</ul>
<h4>Nasdaq</h4>
<ul><li>The largest US electronic market, <b>no trading floor</b>, entirely <b>quote-driven</b>; several market makers per stock (you can shop around); obliged to post firm two-way prices.</li></ul>
<h4>Euronext</h4>
<ul>
<li>Pan-European operator headquartered in <b>Amsterdam</b>: Amsterdam, Brussels, Dublin, Lisbon, Milan, Oslo, Paris + clearing/settlement. Listed (ticker <b>ENX</b>), widely held (Euroclear, BNP Paribas, Société Générale, Crédit Agricole, BlackRock, Vanguard…), no majority shareholder.</li>
<li>History: <b>2000</b> merger of Amsterdam, Brussels and Paris; <b>2002</b> acquisition of LIFFE; <b>2007</b> merger with the NYSE (NYSE Euronext); <b>2013</b> bought by ICE; <b>2014</b> IPO, independent again.</li>
</ul>
<h4>Tokyo (TSE)</h4>
<ul>
<li>Re-established in 1949; floor closed in <b>1999</b>; electronic order book. A <b>pure order-driven</b> market, with no specialists or market makers.</li>
<li><b>Zaraba</b>: continuous matching during the session. <b>Itayose</b>: sets a <b>single price</b> for the opening and closing of the morning and afternoon sessions (orders accumulated before the open).</li>
<li>Anti-volatility: immediate execution only if the price is close to the last price; <b>daily price limits</b>.</li>
</ul>
<h4>China and India</h4>
<ul>
<li><b>HKEx</b>: dates back to the 19th century; merged with the Hong Kong Futures Exchange in 2000; order-driven.</li>
<li><b>Shanghai (SSE)</b>: founded in 1990, the largest in mainland China; a non-profit institution under the <b>CSRC</b>; electronic matching, paperless (book-entry).</li>
<li><b>Bombay (BSE)</b>: 1875; moved from open outcry to electronic order-driven trading in 1995; the largest number of listed companies in the world (<b>4,700+</b> vs 2,200–2,400 on the NYSE); partnerships with Deutsche Börse and Singapore Exchange.</li>
</ul>` },
    { id: "other", t: "ADRs, stock lending, portfolio trading", html: `
<h4>Depository receipts (DRs)</h4>
<ul>
<li>Negotiable certificates issued by a bank <b>in local currency</b> against a deposit of shares in a <b>foreign</b> company. For the issuer: access to international capital, more liquidity. For the investor: a simple way to invest abroad (local currency and settlement).</li>
<li><b>ADRs</b> (American DRs), created in <b>1927</b> to get around a ban on UK companies registering their shares abroad. Quoted and paying dividends <b>in dollars</b>, traded like US shares.</li>
</ul>
<h4>Stock lending</h4>
<ul>
<li>Holders (fund managers, traders) lend their shares for a <b>fee</b> (sometimes via an intermediary).</li>
<li>Borrowers: a trader who sold shares but cannot buy them in time; a <b>short seller</b> (sells what they do not own to buy back cheaper); an options trader hedging with short positions.</li>
<li>The fee depends on the type and quantity, supply and demand, and the term (fixed or rolled over daily).</li>
</ul>
<h4>Portfolio (basket) trading</h4>
<p>Helps institutions (pension funds, asset managers, hedge funds) buy or sell <b>large baskets</b> of shares while minimising costs and risks.</p>
<table><tr><th>Principal / risk basis</th><th>Agency basis</th></tr>
<tr><td>The broker-dealer is the <b>counterparty</b>: it quotes a price for the whole portfolio (premium or discount to market value), then unwinds it in the market. <b>It bears the risk</b>.</td><td>The broker acts as an <b>agent</b> for a <b>commission</b>, executing at the best market price. <b>No risk</b> for it.</td></tr></table>` }
  ],
  defs: [
    { t: "Leverage / gearing", d: "A large proportion of debt in the funding mix (leverage in the US, gearing in the UK). A double-edged sword: it magnifies shareholders’ profits but increases the risk of financial distress.", s: "debt" },
    { t: "Financial distress", d: "Situation in which a company struggles to service its debt: creditor action to recover their money, or even bankruptcy.", s: "debt" },
    { t: "Tax deductibility of interest", d: "In most countries interest reduces tax (lower effective cost of debt), unlike dividends.", s: "debt" },
    { t: "Residual claim", d: "Common shareholders are paid after all other investors, especially in liquidation.", s: "debt" },
    { t: "Dual-class share structure", d: "Structure with voting and non-voting shares: control stays with the voting shares (trading at a premium); stability and takeover protection, but it creates “second-class shareholders”.", s: "debt" },
    { t: "Limited liability", d: "The company is a separate legal person; if it fails, a shareholder can lose only their stake.", s: "debt" },
    { t: "Par value", d: "Nominal value given to a share at issue; usually unrelated to market value.", s: "features" },
    { t: "Market capitalisation", d: "Shares outstanding × current share price; often calculated on a fully diluted basis.", s: "features" },
    { t: "Fully diluted basis", d: "Calculation including shares already issued and those that would be created by exercising stock options and converting convertible bonds.", s: "features" },
    { t: "Partly paid share", d: "Share of which only part of the price was paid at issue; the company may call the rest at set dates.", s: "features" },
    { t: "Authorised share capital", d: "Maximum number of shares a company may issue, set in the memorandum of association (UK) or articles of incorporation (US).", s: "features" },
    { t: "Cum-dividend", d: "A share bought cum-dividend carries the right to the next dividend.", s: "features" },
    { t: "Ex-dividend (xd)", d: "The buyer is not entitled to the next dividend (it goes to the seller); on the xd date the price drops by roughly the dividend.", s: "features" },
    { t: "Stock dividend", d: "Dividend paid in the form of additional shares instead of cash.", s: "features" },
    { t: "Cumulative preferred stock", d: "Preferred stock whose unpaid dividends accumulate (arrears) and must be paid before any dividend on common stock.", s: "features" },
    { t: "Convertible preferred stock", d: "Preferred stock convertible into common stock; less risky before conversion (higher rank, fixed dividend).", s: "features" },
    { t: "Convertible bond (CB)", d: "Bond convertible, at the holder’s option, into a (normally) fixed number of common shares before a given date.", s: "features" },
    { t: "Buy side / sell side", d: "Buy side: fund managers who invest. Sell side: banks’ trading and broking activities.", s: "styles" },
    { t: "Long-only fund", d: "Traditional fund (e.g. a pension fund) holding only long positions.", s: "styles" },
    { t: "Passive management", d: "The manager aims to replicate a benchmark index (index tracker), sometimes by sampling.", s: "styles" },
    { t: "Tracking error", d: "Performance gap between an index fund and its index, especially when the manager buys only a sample of the stocks.", s: "styles" },
    { t: "Active management", d: "The manager aims to beat a benchmark index (S&P 500, MSCI World).", s: "styles" },
    { t: "Positive alpha", d: "Outperformance of a benchmark index, adjusted for risk.", s: "styles" },
    { t: "Growth investing", d: "Buying high-growth companies (e.g. TMT) or companies whose growth is underestimated; gains mainly through capital gains.", s: "styles" },
    { t: "Value investing", d: "Buying companies considered undervalued (business downturn, unfashionable sector); gains through capital gains and/or high dividends.", s: "styles" },
    { t: "TMT", d: "Technology, media and telecommunications: typical sectors for growth investing.", s: "styles" },
    { t: "Tactical asset allocation", d: "Allocation whose weightings (classes, regions, sectors) are adjusted periodically in line with economic and market forecasts.", s: "styles" },
    { t: "Overweight", d: "An asset or sector weighing more than normal in a portfolio relative to the index (e.g. US at 50% vs 40% in the index).", s: "styles" },
    { t: "Top-down / bottom-up", d: "Top-down: asset allocation first, stock selection second. Bottom-up: starting from individual stock selection.", s: "styles" },
    { t: "Contrarian approach", d: "Buying after a decline (market undervalued) and selling when the market seems to have peaked (overvalued).", s: "styles" },
    { t: "Private equity", d: "Funds that buy stakes in unlisted companies seeking strong capital growth, and sell them within 3 to 5 years (IPO, sale, trade sale).", s: "styles" },
    { t: "Chinese Wall", d: "Arrangements separating asset management from the rest of the bank (broking, trading, new issues) to avoid conflicts of interest.", s: "styles" },
    { t: "Efficient market", d: "Market in which information is already fully reflected in share prices.", s: "emh" },
    { t: "Weak-form efficiency", d: "The history of prices is fully reflected in current prices → technical analysis is useless.", s: "emh" },
    { t: "Semi-strong efficiency", d: "All public information is reflected in prices → fundamental analysis cannot beat the market on a non-random basis.", s: "emh" },
    { t: "Strong-form efficiency", d: "All information, even non-public, is reflected in prices → even insiders could not profit. Almost no one believes it.", s: "emh" },
    { t: "Bigger fool", d: "Investment made not for fundamentals but in the hope of selling higher to a “bigger fool” before the collapse.", s: "emh" },
    { t: "MPT (Modern Portfolio Theory)", d: "Markowitz’s theory (1952): risk is reduced by diversification; an asset is judged by its contribution to portfolio risk and return.", s: "mpt" },
    { t: "Standard deviation (σ) / variance", d: "Measure of an asset’s risk: dispersion of returns. Variance is the square of the standard deviation (σ²).", s: "mpt" },
    { t: "Correlation coefficient (ρ)", d: "Measure (from −1 to +1) of how two assets move together; the lower it is, the more diversification reduces risk.", s: "mpt" },
    { t: "Diversification effect", d: "Combining imperfectly correlated assets gives a portfolio risk below the weighted average of the risks.", s: "mpt" },
    { t: "CAPM", d: "Capital Asset Pricing Model: extends MPT with assumptions (same expectations for all, σ as the risk measure, a risk-free asset).", s: "mpt" },
    { t: "Risk-free asset", d: "Asset with zero standard deviation assumed by MPT; in practice short T-bills or long government bonds (debated).", s: "mpt" },
    { t: "IPO", d: "Initial public offering: a company’s first offer of shares to the public (existing and/or new shares).", s: "ipo" },
    { t: "ECM", d: "Equity Capital Markets: investment bank department handling IPOs and other share issues.", s: "ipo" },
    { t: "Tender issue", d: "UK name for a share issue by auction, used when the price is uncertain.", s: "ipo" },
    { t: "Lead manager / bookrunner", d: "Bank responsible for the whole IPO process, liaising with advisers, regulators and the exchange.", s: "ipo" },
    { t: "Underwriting", d: "The syndicate guarantees the issuer will raise the funds and risks being left with the shares; fee = difference between the issue price and the price paid to the company.", s: "ipo" },
    { t: "Best endeavours", d: "A commitment to do one’s best to place the securities, without a guarantee, when the issue is judged too risky.", s: "ipo" },
    { t: "Red herring", d: "Preliminary US prospectus with a red warning: not yet approved by the SEC; no offer price.", s: "ipo" },
    { t: "Bookbuilding", d: "Process (roadshows) in which underwriters gauge demand at different prices before setting the price and allocation.", s: "ipo" },
    { t: "Roadshow", d: "Investor presentations promoting the issue during bookbuilding.", s: "ipo" },
    { t: "Greenshoe", d: "Over-allotment option allowing underwriters to buy up to 15% more shares if demand is strong.", s: "ipo" },
    { t: "Aftermarket", d: "Period after the issue when underwriters support the stock by acting as market makers.", s: "ipo" },
    { t: "Dutch auction", d: "Non-traditional method used by Google in 2004 to sell its shares directly to investors.", s: "ipo" },
    { t: "Private placement", d: "Placing shares directly with major institutions, cheaper than an IPO, for smaller issues.", s: "ipo" },
    { t: "Going private", d: "Purchase of a listed company by a private equity firm that takes it off the exchange.", s: "ipo" },
    { t: "Rights issue", d: "Issue of new shares offered to existing shareholders in proportion to their holdings, at a discount (pre-emption rights). The main method in Europe.", s: "rights" },
    { t: "General cash offer", d: "US method of issuing new shares offered to existing and new shareholders via underwriters.", s: "rights" },
    { t: "Nil paid rights", d: "Rights sold without being exercised: the buyer still has to pay the subscription price to obtain the shares.", s: "rights" },
    { t: "TERP", d: "Theoretical ex-rights price: (value before + funds raised) / total shares after the issue. E.g. $6m / 1.25m = $4.80.", s: "rights" },
    { t: "Dilution", d: "Fall in value per share caused by issuing new shares at a discounted price.", s: "rights" },
    { t: "Order-driven market", d: "Market where investors’ buy and sell orders are matched directly; the price results from supply and demand (e.g. TSE).", s: "secondary" },
    { t: "Quote-driven market", d: "Market where market makers post bid/offer prices and deal for their own account; other participants deal with them (e.g. Nasdaq).", s: "secondary" },
    { t: "Floor broker", d: "At the NYSE, agent executing clients’ orders for a commission while seeking the best price.", s: "secondary" },
    { t: "Specialist", d: "At the NYSE, the auctioneer for a stock at its trading post: ensures an orderly market and acts as an emergency market maker.", s: "secondary" },
    { t: "Zaraba", d: "Continuous order-matching method during the session on the Tokyo Stock Exchange.", s: "secondary" },
    { t: "Itayose", d: "Tokyo Stock Exchange method that sets a single opening and closing price for each session by executing accumulated orders.", s: "secondary" },
    { t: "Depository receipt (DR)", d: "Negotiable certificate issued by a bank in local currency against a deposit of shares in a foreign company.", s: "other" },
    { t: "ADR", d: "American Depository Receipt (1927): quoted and paying dividends in dollars, traded like a US share.", s: "other" },
    { t: "Stock lending", d: "Lending shares for a fee to a borrower (short seller, options trader, trader who must deliver).", s: "other" },
    { t: "Short selling", d: "Selling a share you do not own (borrowed) hoping to buy it back cheaper later.", s: "other" },
    { t: "Portfolio (basket) trading", d: "Executing large baskets of shares for institutions while minimising costs and risks.", s: "other" },
    { t: "Principal / risk basis", d: "The broker-dealer buys or sells the whole portfolio as counterparty at a quoted price (premium/discount) and bears the unwinding risk.", s: "other" },
    { t: "Agency basis", d: "The broker executes the portfolio at the best price as agent, for a commission, taking no risk.", s: "other" }
  ],
  exos: ["mktcap", "portfolio", "rights", "exdiv", "taa"]
});
