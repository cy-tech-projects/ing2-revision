/* Chapter 4: course notes and definitions (English) */
CHAPTERS.push({
  id: "ch4", num: 4,
  title: "Fundamental analysis and valuation",
  en: "Equity markets & trading strategies",
  blurb: "EMH vs behavioural finance, limited arbitrage, balance sheet and income statement, EBIT/EBITDA, EPS and dividends, ratios, multiples (P/E, EV/EBITDA, Tobin’s q), dividend discount models, CAPM, free cash flows, WACC and the LTCM case.",
  sections: [
    { id: "emh", t: "Efficiency, Fama and Shiller", html: `
<p><b>Efficient market hypothesis (EMH)</b>: actual prices reflect fundamental values. With rational agents and no frictions, a security’s price equals the <b>discounted sum of expected future cash flows</b>; investors process all available information correctly (“they understand Bayes’ law”) and the discount rate is consistent with acceptable preferences.</p>
<div class="note"><b>No free lunch</b>: no investment strategy can durably earn average risk-adjusted returns above what its risk warrants.</div>
<h4>Fama’s position (1998)</h4>
<ul>
<li>In studies of long-term return anomalies, <b>overreaction</b> is as common as <b>underreaction</b>, and post-event continuation as frequent as post-event reversal: this is <b>consistent with efficiency</b> (the expected value of abnormal returns is zero; chance produces anomalies evenly split on both sides).</li>
<li>Many anomalies <b>disappear</b> with a different model of normal returns or a different statistical method.</li>
<li><b>Bad-model problem</b>: testing abnormal returns requires a model of “normal” returns; as the horizon lengthens, specification errors grow faster than volatility → severe problems for long-term studies.</li>
<li>Fama also criticises the studies for not testing an alternative to the efficiency model. Conclusion: the anomalies do not justify rejecting efficiency.</li>
</ul>
<h4>Shiller’s contribution (Nobel)</h4>
<p>Fama showed in the 1960s that prices are unpredictable in the short term; Shiller showed in the early 1980s that they are <b>predictable over several years</b> and that they <b>fluctuate much more than dividends</b> → for him, the market is inefficient.</p>
<div class="formulas">
<div class="formula"><span>Pₜ</span> = Eₜ(Pₜ*) = Eₜ Σₖ Dₜ₊ₖ / (1 + r)ᵏ<small>Pₜ: actual market price; Pₜ*: “ex post rational” (perfect foresight) price; Dₜ₊ₖ: actual future dividends; r: constant discount rate. A share’s value is the expected present value of “the check in the mail”.</small></div>
</div>
${FIG("c4-p010", "Real US stock prices 1871–2013 (blue) and the ex post rational price (red), after Shiller (1981)")}
<p>The actual price (blue) swings sharply around a much smoother rational price (red): that is “excess volatility”.</p>
<p>Understanding prices is not just for economists: sociology (collective consciousness, Durkheim; collective memory, Halbwachs), social psychology (groupthink, Janis), selective attention (William James; rational inattention, Sims; Gabaix), the equity premium puzzle (Mehra &amp; Prescott; Benartzi &amp; Thaler), media and social epidemics (Shiller, <i>Irrational Exuberance</i>), even biology, epidemiology and neuroeconomics.</p>` },
    { id: "arb", t: "Mispricing and limited arbitrage", html: `
<h4>Example 1: Ford and General Motors</h4>
<p>Ford’s fundamental value: $20. Irrational, overly pessimistic traders push the price down to $15. According to the EMH, rational arbitrageurs <b>buy Ford</b> and <b>short a substitute</b> (GM, with similar cash flows) to hedge: the buying pressure brings Ford back to $20.</p>
<h4>Example 2: when the price moves further away</h4>
<ul>
<li>An asset trades at $5; the trader is sure it will be worth $10 one day. He buys and promises his investors a $5 gain.</li>
<li>The price falls to $2.50: rationally, he should <b>buy more</b> (potential gain $7.50).</li>
<li>But investors, who have lost half their money, think the trader is mad and <b>withdraw their funds</b>. If he has to sell, he loses and pushes the price even lower; if he is leveraged, he may go bankrupt.</li>
</ul>
<table><tr><th></th><th>EMH</th><th>Behavioural finance (BF)</th></tr>
<tr><td>1) A mispricing is an attractive opportunity</td><td>Yes</td><td><b>Disputes it</b>: correcting a mispricing can be risky and costly, hence unattractive</td></tr>
<tr><td>2) Rational traders exploit it immediately</td><td>Yes</td><td>Agrees: a genuine opportunity is quickly exploited</td></tr></table>
<p>BF implication: a badly mispriced asset can <b>stay mispriced</b>.</p>
<h4>What attracts (or not) arbitrageurs</h4>
<ul>
<li>You must be able to put direct pressure on the price: the more intermediaries, the more the arbitrageur’s signal turns into noise.</li>
<li>Attractive markets: <b>bonds</b> (value easy to calculate and to realise quickly); <b>foreign exchange</b> (going after central banks defending a non-market rate).</li>
<li>The <b>stock market</b> is harder: absolute and relative value are hard to estimate, and the gain may take a long time to realise. Hence prices more prone to manipulation and bubbles.</li>
</ul>` },
    { id: "bs", t: "Financial statements and the balance sheet", html: `
<p>Fundamental analysis starts from the <b>financial statements</b>: balance sheet, income statement and cash flow statement. Historical data, but the starting point for forecasts. Most traders combine technical and quantitative analysis (ch. 3) with fundamental analysis (ch. 4).</p>
<p>A common share gives a share of <b>net assets</b> (total assets − total liabilities) and the right to dividends if they are paid. Unlike a bond, <b>no predetermined return and no redemption date</b>: valuation is complex. Factors: assets (including intangibles: brands, patents, reputation, client relationships), liabilities, forecasts of sales, costs, profits and dividends, strategy and competitive advantage, order book, quality of management, sector and competition.</p>
<div class="two">
<div class="note"><b>Balance sheet</b>: financial position at a date (e.g. year end): assets, then liabilities and equity.</div>
<div class="note"><b>Income statement</b> (profit and loss account in the UK): income and expenditure over a period. The <b>cash flow statement</b> shows how cash was generated and spent (depreciation is not a cash flow).</div>
</div>
<div class="formulas"><div class="formula"><span>Balance sheet</span> Assets = Liabilities + Shareholders’ equity<small>Shareholders’ equity = total assets − total liabilities = net assets.</small></div></div>
<h4>Assets</h4>
<ul>
<li><b>Fixed assets</b>: long-term resources used in the business, not for resale; including long-term investments and joint ventures.
<ul><li><b>Tangible</b>: land, buildings, machinery, vehicles, at historic cost less accumulated depreciation (in the UK, property may be revalued). <b>Depreciation</b> spreads the cost over the useful life.</li>
<li><b>Intangible</b>: only those <b>acquired in a takeover</b> appear on the balance sheet; a brand built in-house does not (a controversial practice).</li></ul></li>
<li><b>Current assets</b>: cash and items convertible into cash within a year: inventory (raw materials, work in progress, finished goods), accounts receivable (debtors in the UK), short-term investments (T-bills).</li>
</ul>
<h4>Sources of funds</h4>
<ul>
<li><b>Liabilities</b>: short-term (bank credit, trade creditors) and falling due after one year (long-term bank loans, bonds).</li>
<li><b>Shareholders’ equity</b> (shareholders’ funds, net worth): cash paid in by shareholders + <b>retained earnings</b>, reinvested in the business.</li>
<li>Equity is <b>risk capital</b>: a residual claim. In liquidation, trade creditors and lenders are paid first; what remains belongs to shareholders. Preferred dividends are deducted from net income to obtain the profit belonging to common shareholders.</li>
<li>Current + long-term liabilities = debt capital; together with equity they form <b>total capital = total assets</b>. Debt holders have first claim on the assets.</li>
</ul>
<div class="shots">${FIG("c4-p033", "The balance sheet equation illustrated", "sm")}${FIG("c4-p034", "Wal-Mart assets at 31/01/2008", "sm")}${FIG("c4-p035", "Wal-Mart liabilities and equity", "sm")}</div>
<p>Wal-Mart at 31 January 2008: total assets ≈ <b>$163.5bn</b> = liabilities + shareholders’ equity.</p>` },
    { id: "is", t: "Income statement and accruals accounting", html: `
<p><b>Accruals accounting</b>: revenues and costs are recorded in the period in which the revenue is <b>earned</b> and the cost <b>incurred</b>, not when cash changes hands (cash accounting). E.g. goods delivered for $1,000 this year are a sale of this year even if the client pays next year; the related costs are matched to the same period.</p>
<h4>Why it matters for trading</h4>
<ul>
<li><b>Earnings quality</b>: how much of the profit is backed by cash? Inflated profits can signal weak fundamentals or a liquidity problem.</li>
<li><b>Timing</b>: earnings announcements are based on accruals; the market may misprice aggressive accruals; traders watch for earnings management → <b>post-earnings drift</b>.</li>
<li><b>Cash flow vs profit</b>: a firm can report profits with poor cash flow (a red flag); the cash flow statement reveals liquidity risk.</li>
<li>Models (P/E, discounted earnings, residual income) use accounting profits: understanding accruals helps interpret analysts’ forecasts and spot unrealistic expectations.</li>
<li><b>Manipulation and anomalies</b>: earnings smoothing; firms with <b>high accruals tend to underperform</b> (accrual anomaly) → <b>alpha</b> generation from accounting signals.</li>
</ul>
<h4>Wal-Mart, financial year ended 31 January 2008 ($m)</h4>
${FIG("c4-p041", "Simplified Wal-Mart income statement")}
<table><tr><th>Item</th><th>$m</th></tr>
<tr><td>Revenues</td><td>378,799</td></tr><tr><td>− Cost of goods sold (COGS)</td><td>286,515</td></tr><tr><td>= Gross profit</td><td>92,284</td></tr>
<tr><td>− Selling, general and administrative expenses (SG&amp;A)</td><td>70,288</td></tr><tr><td>= <b>Operating profit</b></td><td><b>21,996</b></td></tr>
<tr><td>− Net interest expense</td><td>1,798</td></tr><tr><td>− Income tax expense</td><td>6,908</td></tr><tr><td>− Exceptional items</td><td>153</td></tr><tr><td>− Minority interests</td><td>406</td></tr>
<tr><td>= <b>Net income</b> (bottom line)</td><td><b>12,731</b></td></tr></table>
<ul>
<li><b>Gross profit</b> = sales − direct cost of goods (store wages, purchases). <b>Operating profit</b> = gross profit − SG&amp;A (marketing…): earning capacity of ongoing activities.</li>
<li><b>Net income</b>: the year’s profit attributable to shareholders; part is paid as dividends, the rest added to equity (retained earnings).</li>
<li><b>Exceptional items</b>: non-recurring (restructurings, acquisition costs); analysts isolate them to see the underlying trend.</li>
<li><b>Minority interests</b> (non-controlling interest): the share of a subsidiary’s profits belonging to outside shareholders; deducted to obtain the profit of Wal-Mart’s own shareholders.</li>
</ul>` },
    { id: "ebitda", t: "EBIT and EBITDA", html: `
<ul>
<li><b>EBIT</b> (Earnings Before Interest and Tax): operating profit, in principle <b>normalised</b> (excluding exceptional items) to compare underlying profitability over time and forecast better.</li>
<li>Excluding <b>interest</b>: focuses on the business, not the capital structure. Excluding <b>tax</b>: strips out differences between tax regimes.</li>
<li>EBIT is not a cash flow: it is calculated after non-cash charges, the <b>depreciation</b> of tangible assets and the <b>amortization</b> of intangible assets.</li>
<li><b>EBITDA</b> (… Depreciation and Amortization): closer to cash flow (without being one); reduces distortions caused by different depreciation policies.</li>
</ul>
<div class="formulas"><div class="formula"><span>Wal-Mart 2008</span> EBIT 21,996 + depreciation and amortization 6,317 = <b>EBITDA $28,313m</b></div></div>
<h4>Criticisms of EBITDA</h4>
<ul>
<li><b>Warren Buffett</b>: depreciation, although non-cash, approximates the annual spending needed to maintain the asset base; ignoring it overstates profitability.</li>
<li>It ignores <b>capital intensity</b>: airlines, utilities and telecoms must reinvest massively; two firms with the same EBITDA can generate very different cash.</li>
<li>It is not a cash flow: it excludes changes in <b>working capital</b>, <b>capital expenditure (CapEx)</b>, taxes and interest — all real cash outflows. A firm with high EBITDA can run out of cash.</li>
<li>Manipulable (“adjusted EBITDA” removing items labelled non-recurring), hard to compare across sectors, disconnected from shareholder value (which depends on net income and free cash flow), it ignores financing costs, crucial for leveraged firms.</li>
<li>Useful for comparing operating margins within a capital-intensive sector, but <b>no substitute for rigorous analysis</b>.</li>
</ul>` },
    { id: "eps", t: "EPS, dividends and dividend policy", html: `
<div class="formulas"><div class="formula"><span>EPS</span> = Net income attributable to common shareholders / weighted average number of shares<small>Complications: deduct preferred dividends; include or exclude exceptional items; use the weighted average of shares over the period.</small></div>
<div class="formula"><span>Diluted EPS</span> = Earnings / <b>diluted</b> weighted average number of shares<small>Includes potential shares (employee stock options and similar instruments).</small></div></div>
${FIG("c4-p053", "Wal-Mart EPS figures at 31 January 2008")}
<p>Wal-Mart: ≈ 4,072m diluted shares; net income $12,731m → diluted EPS <b>$3.13</b>; adding back $153m of exceptional items ($12,884m) → <b>$3.16</b>. Large brokers have a “rule book” to normalise EPS consistently. Limits of EPS: it reflects accounting conventions (depreciation) and ignores the <b>capital used</b> to produce that profit.</p>
<h4>Dividend per share (DPS)</h4>
<div class="formulas"><div class="formula"><span>Dividend payout</span> = DPS / EPS × 100 = 0.88 / 3.13 = <b>28.1%</b></div><div class="formula"><span>Dividend cover</span> = EPS / DPS = 3.13 / 0.88 = <b>3.6×</b><small>Wal-Mart could have paid its dividend more than 3 times out of its earnings: a comfortable margin.</small></div></div>
<h4>Dividend policy</h4>
<ul>
<li>In theory dividends vary with profits; in practice shareholders want <b>steady, rising</b> dividends, smoothed over the cycle: a dividend can be maintained in a loss-making year out of retained earnings (not indefinitely).</li>
<li>High-growth firms (Microsoft in earlier years) pay nothing and reinvest everything, as long as they find high-return projects; when growth slows, they start paying out.</li>
</ul>
${FIG("c4-p060", "Wal-Mart EPS and DPS, 1999–2008")}
<p>Wal-Mart’s EPS rises much faster than its DPS: the firm reinvested most of its profits while paying a steadily rising dividend.</p>` },
    { id: "ratios", t: "Ratios: liquidity, profitability, leverage", html: `
<p>The base case for forecasting next year’s EPS: historical EPS and its growth rate, adjusted for what is known about changes in the firm and its environment. Methods must be <b>consistent</b> so that companies can be compared.</p>
<h4>Liquidity</h4>
<div class="formulas"><div class="formula"><span>Current ratio</span> = Current assets / Current liabilities</div><div class="formula"><span>Quick (acid) ratio</span> = (Current assets − Inventory) / Current liabilities<small>More demanding: inventory may be hard to turn into cash.</small></div></div>
<p>Wal-Mart 2008: current ratio 0.8 and quick ratio 0.2 → current liabilities &gt; current assets. <b>Working capital</b> = current assets − current liabilities; the faster a firm grows, the more it must invest in it. Worrying in <b>heavy engineering</b> (work in progress hard to sell quickly); for a <b>fast-turnover retailer</b>, a ratio &lt; 1 can be a sign of <b>efficiency</b> (goods bought on credit and sold before the supplier is paid).</p>
<h4>Profitability</h4>
<div class="formulas">
<div class="formula"><span>Margins</span> gross = gross profit / sales; operating = operating profit / sales; net = net income / sales (× 100)<small>Luxury goods and perfumes: very high margins; food retailing: low margins (competition), defended by massive purchasing, own brands and higher-margin products. Wal-Mart 2008: net margin 3.4%, operating margin 5.8%.</small></div>
<div class="formula"><span>ROE</span> = Net income / Shareholders’ equity (balance sheet) × 100<small>Book value, not market capitalisation. An accounting measure, not directly comparable with bond returns. Deduct preferred dividends; sometimes average equity.</small></div>
<div class="formula"><span>ROTA</span> = Net income / Total assets × 100<small>Return on all assets (= total capital, debt + equity).</small></div>
<div class="formula"><span>Asset turnover</span> = Sales / Total assets ⇒ <b>ROTA = net profit margin × asset turnover</b><small>Beating competitors: better margins, or more sales per dollar of assets (e.g. more sales per square metre).</small></div></div>
<h4>Leverage (gearing)</h4>
<div class="formulas"><div class="formula"><span>D/E</span> = Long-term debt / Shareholders’ equity<small>Variants: LT debt / (LT debt + equity); debt net of cash. Accounting measures: market capitalisation is often well above book value (brand, R&amp;D, internally developed intangibles).</small></div>
<div class="formula"><span>Interest cover</span> = Operating profit / Interest expense<small>Wal-Mart 2008: 10. Close to 1 = danger. Linked to lenders’ willingness and to credit ratings.</small></div></div>
<ul>
<li>Debt is cheaper (and its interest deductible), but shareholders demand more for the extra risk. Used well, it boosts shareholders’ profits; in difficulty, interest is still due → more variable returns, risk of liquidation.</li>
<li><b>Private equity</b>: highly leveraged buyouts; if the business delivers, the debt is repaid and the shareholders own a thriving firm; the risk: paying too much on optimistic forecasts, especially if several funds bid against each other.</li>
</ul>` },
    { id: "mult", t: "Investor ratios and valuation multiples", html: `
<div class="formulas"><div class="formula"><span>P/E</span> = Share price / EPS<small>Historic (past EPS) or prospective (forecast EPS). A “payback” measure: a prospective P/E of 20 = 20 years of earnings to recoup the price.</small></div>
<div class="formula"><span>Dividend yield</span> = DPS / Share price<small>The share’s income return, comparable with money market rates; ignores share price growth.</small></div></div>
<ul>
<li>Compare the P/Es of <b>similar companies</b>: a higher P/E reflects stronger expected growth or lower risk. Investors pay a premium for growth.</li>
<li>When <b>interest rates fall</b>, P/Es tend to rise (for given earnings).</li>
<li>Growth stocks: high P/E, low (or no) yield. High yield: either a price collapsed by uncertainty, or a safe stock with no growth (utility).</li>
<li>Rule: if you think growth is higher than the price builds in → <b>buy</b>; if the market has overstated it → <b>sell</b>.</li>
</ul>
<h4>Valuing with a multiple</h4>
<div class="formulas"><div class="formula"><span>Flotation Inc.</span> Forecast EPS $10 × average comparable P/E 20 = <b>$200</b></div></div>
<p>Difficulties: <b>comparability</b> of earnings (depreciation, goodwill); a <b>sample group</b> with similar activities, growth and risk (a problem in Google’s 2004 IPO); comparables must trade at <b>fair value</b>; unusable with <b>negative earnings</b>.</p>
<h4>Companies with no earnings</h4>
<ul>
<li><b>Price/sales</b>: the average market cap / sales multiple of a comparable sample, applied to the company. The dot-com bubble reminded investors that a company that will never make money is eventually worth nothing.</li>
<li><b>Price/book</b>: market capitalisation / book equity. Intuitive, stable, usable with negative earnings; but based on accounting measures (adjust for depreciation policies).</li>
</ul>
<h4>Enterprise value and EV/EBITDA</h4>
<div class="formulas"><div class="formula"><span>Enterprise value (EV)</span> = Market value of debt + Market capitalisation</div>
<div class="formula"><span>Multiple</span> = EV / EBITDA<small>EBITDA pays lenders <b>and</b> shareholders: it is therefore set against total value, not equity alone. In an IPO: EV = forecast EBITDA × comparables’ multiple; equity value = EV − debt.</small></div></div>
<h4>Tobin’s q</h4>
<div class="formulas"><div class="formula"><span>q</span> = Firm value / Replacement value of its assets<small>In equilibrium, q ≈ 1.</small></div></div>
<ul>
<li><b>q &gt; 1: overvalued → go short</b>: competitors can recreate the same assets more cheaply, so the value should fall.</li>
<li><b>q &lt; 1: undervalued → go long</b>: a takeover target, a cheap way into the sector, so the value should rise.</li>
<li>In practice only <b>tangible</b> assets go in the denominator → q is often &gt; 1. Reading: <b>high q</b> = a unique competitive advantage (brands, patents, know-how), an incentive to invest; <b>low q</b> = highly competitive, commoditised sectors, or targets for managers who would “sweat” the assets harder.</li>
</ul>` },
    { id: "ddm", t: "Dividend discount models", html: `
<p>Multiples are a <b>relative</b> valuation (a comparable, fairly valued sample). The alternative: discount future cash flows (dividends or free cash flows) at the required rate of return.</p>
<div class="formulas">
<div class="formula"><span>Holding period return</span> = (d₁ + S₁) / S₀ − 1<small>Buy at $100, dividend $10, sell at $110 → (10 + 110)/100 − 1 = 20% (10% income + 10% capital gain).</small></div>
<div class="formula"><span>Basic model</span> S₀ = (d₁ + S₁) / (1 + rₑ)<small>120 / 1.2 = $100. Over two years: S₀ = d₁/(1+rₑ) + (d₂ + S₂)/(1+rₑ)²; to infinity, S₀ = Σ dₜ / (1+rₑ)ᵗ: the price discounts all information about future dividends.</small></div>
<div class="formula"><span>Perpetuity</span> PV₀ = CF₁ / r<small>Perpetual bond with a $4 coupon, required return 5% → 4 / 0.05 = $80 (current yield 5%). Far-off cash flows, heavily discounted, count for little.</small></div>
<div class="formula"><span>Gordon (constant growth)</span> S₀ = d₁ / (rₑ − g), with d₁ = d₀ × (1 + g)</div></div>
<h4>DDM Inc.</h4>
<p>Dividend paid $5 (EPS $10, 50% payout), growth 8%, required return 12%: S₀ = 5 × 1.08 / (0.12 − 0.08) = <b>$135</b>. Below $135: buy; above: sell (ignoring costs).</p>
<div class="formulas">
<div class="formula"><span>Implied return</span> rₑ = d₁ / S₀ + g<small>Bought at $120: 5.4 / 120 + 0.08 = 12.5% &gt; 12% → a bargain. = prospective dividend yield + growth. Stocks in a sector can be ranked this way (with care: a higher return may reflect more risk).</small></div>
<div class="formula"><span>Dividend yield</span> d₁ / S₀ = rₑ − g ⇔ g = rₑ − d₁/S₀<small>At $135: 5.4/135 = 4% ⇒ implied g = 12 − 4 = 8%. If you believe g = 7.52% instead: S₀ = 5 × 1.0752 / (0.12 − 0.0752) = $120.</small></div>
<div class="formula"><span>Prospective P/E</span> S₀ / e₁ = b / (rₑ − g)<small>b = payout ratio. DDM Inc.: 135 / 10.8 = 0.5 / 0.04 = 12.5.</small></div></div>
<ul>
<li>Raising the payout ratio is not enough to lift the P/E: less is reinvested, so growth falls. What matters is the <b>reinvestment rate of return</b>. If it exceeds the required return, paying out less raises the P/E (competitive advantage: brands, patents, networks, skills).</li>
<li>A lower required return (falling interest rates) raises the P/E; rising rates lower it.</li>
</ul>
<h4>Multi-stage models</h4>
<p>Growth far above the economy cannot last forever (the firm would become the whole economy). <b>Stage 1</b>: forecast and discount dividends for a few years; <b>stage 2</b>: terminal value (Gordon), discounted.</p>
${FIG("c4-p127", "DDM Inc.: forecast dividends for years 1 to 5 and their present value at 12%")}
<div class="formulas"><div class="formula"><span>DDM, 2 stages</span> 8% for 5 years then 6% (sector average)<small>PV of dividends years 1–5 = $22.44; terminal value at year 5 = 7.35 × 1.06 / (0.12 − 0.06) = $129.85; PV = 129.85 / 1.12⁵ = $73.68; <b>S₀ = $96.12</b> (vs $135 with perpetual 8% growth). Three stages (8% for 5 years, 7% for 5 years, then 6%): $99.27.</small></div></div>` },
    { id: "capm", t: "CAPM, beta and the risk premium", html: `
<p>The discount rate must reflect risk: lower for a utility than for a cyclical tech stock. The <b>CAPM</b> (William Sharpe, 1960s) starts from the idea that shares return more, but more variably, than government securities (the risk-free rate).</p>
<div class="formulas"><div class="formula"><span>CAPM</span> rₐ = r_f + β × (r_m − r_f)<small>r_f: risk-free rate over the holding period; r_m: return on the diversified market portfolio; r_m − r_f: market risk premium; β: the security’s sensitivity to the market.</small></div></div>
<ul>
<li>β measures the sensitivity of the security’s <b>excess return</b> (return − risk-free rate) to the market’s. β = 1: the security moves with the market (blue chips). E.g. r_f = 6%, r_m = 10%: β = 1 → 10%; β = 2 → 6 + 2 × 4 = <b>14%</b>.</li>
<li>β &gt; 1: amplifies the market, adds risk (technology, construction, cyclical sectors). β &lt; 1: reduces portfolio risk (utilities, investment-grade bonds). A portfolio’s β is the <b>weighted average</b> of the βs.</li>
</ul>
<h4>The equity risk premium</h4>
<ul>
<li>Historical method: the average return gap between an equity index and T-bills/bonds over a long period, added to the current nominal Treasury yield, then adjusted by β.</li>
<li>Controversy: 7–8% in the US (1926–mid-1990s), less with pre-1926 and early-2000s data. A period of exceptional growth, without the disruptions suffered by France, Germany or Japan: a “historical aberration”? Too high a premium exaggerates risk and <b>understates</b> the market’s value.</li>
<li><b>Dimson, Marsh &amp; Staunton (2002)</b>: forward-looking premium of <b>5.3%</b> in the US, 3.6% in the UK, 3.9% for the world; a case for a global approach.</li>
<li>Why the premium may have fallen: more diversification opportunities, sharply lower transaction costs, greater participation (more liquid, more fairly priced markets). Or twentieth-century investors expected less than they got.</li>
</ul>
<div class="formulas"><div class="formula"><span>Implied premium (DDM)</span> Index at 1,000, dividend yield 3% → d₁ = 30; r_f = 4%, g = 4%<small>With a 4.5% historical premium: r = 8.5% → value = 30 / (0.085 − 0.04) = 667, well below 1,000. The premium implied at the 1,000 level is 3%: 30 / (0.07 − 0.04) = 1,000. Valuations are very sensitive to the premium assumed.</small></div></div>
<h4>Diversification, beta and alpha</h4>
<ul>
<li><b>Diversifiable</b> (specific, unsystematic) risk: almost eliminated with 10 to 20 randomly chosen stocks; thereafter the effect levels off. What remains is <b>systematic</b> (market) risk. The CAPM rewards only the latter, measured by β.</li>
<li>Estimation: regression of the stock’s (excess) returns on the market’s (monthly, weekly or daily, over 2 to 5 years). The <b>slope</b> = β; the <b>intercept</b> = <b>alpha</b> (abnormal return not explained by β).</li>
</ul>
<div class="shots">${FIG("c4-p151", "Market and stock excess returns over 10 periods", "sm")}${FIG("c4-p153", "Regression line: slope = β, intercept = α", "sm")}</div>
<p>In the example: β ≈ 1 and α ≈ 0.8%. Alpha is used to assess active managers: without adjusting for β, a higher return can be shown simply by holding very risky stocks.</p>
<h4>CAPM assumptions and APT</h4>
<p>The CAPM assumes: always well-diversified portfolios; β captures all relevant risks; homogeneous expectations; a risk-free asset with a known return; efficient markets with no transaction costs, liquidity problems or irrationality. The <b>APT</b> (arbitrage pricing theory) is multi-factor: a share’s premium = the sum of the premia of several economic factors (rates, inflation, GDP, credit spreads, commodities) × its sensitivity to each; it does not specify the factors and, like the CAPM, rewards only systematic risk.</p>` },
    { id: "fcf", t: "Free cash flows and WACC", html: `
<p>Many analysts discount <b>free cash flows</b> rather than dividends (dividends weigh less in total returns; companies with no dividend have positive FCF).</p>
<ul>
<li><b>FCFF</b> (free cash flow to the firm): cash generated by operations, after tax and after the investment needed to remain a going concern; it goes to lenders and then, residually, to shareholders. Negative: capital providers put money in; positive: cash can be paid out.</li>
<li>Firm value (EV) = PV of FCF + PV of non-operating assets (marketable securities, excess cash). Funded by debt and equity: a relatively safe stream for lenders, a risky one for shareholders. <b>Equity value = EV − debt</b>.</li>
<li>Forecasting FCF: a spreadsheet of sales, direct and overhead costs, CapEx, working capital needs; the faster the growth, the more investment is needed. An iterative process, cross-checked with other methods (EV/EBITDA) and sensitivity analysis.</li>
</ul>
${FIG("c4-p166", "From sales to free cash flow (course example, $m)")}
<div class="formulas"><div class="formula"><span>FCFF</span> = EBITDA − tax on EBIT − CapEx − increase in working capital<small>800 − 210 (30% × 700) − 200 − 40 = <b>$350m</b>.</small></div></div>
<h4>WACC</h4>
<div class="formulas"><div class="formula"><span>Effective cost of debt</span> = 6% × (1 − 30%) = <b>4.2%</b><small>$6 of interest on $100 reduces the tax bill by $1.80.</small></div>
<div class="formula"><span>WACC</span> = 10% × 0.65 + 4.2% × 0.35 = <b>8%</b><small>Cost of equity via the CAPM; cost of debt = Treasury yield + credit spread (or CAPM with a debt beta). Weights at market values (market cap; debt = PV of interest and principal at the appropriate rate), which assumes an optimal capital structure and a fair market cap.</small></div></div>
<h4>Residual value</h4>
<ul>
<li>FCF can hardly be forecast beyond 6 to 8 years (10 at most): a <b>terminal value</b> is needed (the value of the going concern at year n).</li>
<li>EV = PV of FCF over n years + PV of the residual value + PV of non-operating assets.</li>
<li>Methods: an <b>EBITDA multiple</b> applied to year-n EBITDA (comparables’ average); or a multiple of the book value of assets, their replacement or resale value at year n.</li>
</ul>` },
    { id: "ltcm", t: "Limits of arbitrage and the LTCM case", html: `
<h4>Shleifer &amp; Vishny (1997), “The Limits of Arbitrage”</h4>
<p>A landmark Journal of Finance paper: arbitrageurs cannot bring out-of-line prices back to value if they are <b>time- or credit-constrained</b>. Highly leveraged, if prices move further away before returning: “the market can stay irrational longer than they can stay solvent”.</p>
<ul>
<li>Three players: <b>noise traders</b>, specialised <b>arbitrageurs</b>, and <b>investors</b> who give them funds without trading themselves. Fundamental value V known to the arbitrageurs, not to their investors; 3 periods; at t = 3 the price equals V (no long-run fundamental risk).</li>
<li>Pessimistic noise traders: demand [V − Sₜ]/pₜ; the shock S₂ may exceed S₁ (the mispricing deepens before correcting).</li>
<li>Limited resources Fₜ; at t = 2: p₂ = V − S₂ + F₂, with F₂ &lt; S₂ (not enough funds to bring the price to V). At t = 1 they invest D₁ ≤ F₁, keeping cash just in case.</li>
<li>Key: the funds entrusted at t = 2 depend on <b>past performance</b> (F₂ = F₁ × G(…), G increasing). Lacking information, investors withdraw funds after losses… precisely when the opportunity is best. This is <b>performance-based arbitrage</b>.</li>
</ul>
<h4>The LTCM case (1998)</h4>
<ul>
<li>John Meriwether’s hedge fund, based in Greenwich (Connecticut), incorporated in Delaware; low overheads, trades through Bear Stearns, client relations by Merrill Lynch (many intermediaries); hedge fund status to avoid the regulation of mutual funds. In late 1993, money raised from wealthy individuals, celebrities, universities, then the Italian central bank: <b>$1.01bn</b> at launch (1994).</li>
<li>Strategy: <b>convergence trading</b> and fixed-income arbitrage (US Treasuries, Japanese government bonds, gilts, Italian BTPs, Latin American debt…) with quantitative models. E.g. buy the old benchmark (less liquid, cheaper) and short the new benchmark (more liquid, more expensive), betting on convergence; exposed to the yield curve (a flattening makes the shorted 30-year bond dearer and penalises the 29.75-year bond held).</li>
<li>Early 1998: equity <b>$4.72bn</b>, borrowings <b>&gt; $124.5bn</b>, assets ≈ $129bn → <b>leverage &gt; 25:1</b>; off-balance-sheet derivatives with a notional value of ≈ <b>$1.25 trillion</b>. Counterparties across Wall Street: risk of a chain reaction.</li>
<li>23 September 1998: Goldman Sachs, AIG and Berkshire Hathaway offer $250m to the partners + a $3.75bn injection: refused. The <b>New York Fed</b> organises a <b>$3.625bn</b> bailout by the major creditors (Barclays, Chase, Deutsche Bank, Goldman Sachs, Merrill Lynch, J.P. Morgan, Morgan Stanley, UBS, Société Générale, Paribas, Crédit Agricole…), who receive 90% of the fund. Total losses: <b>$4.6bn</b>; positions later liquidated at a small profit for the rescuers.</li>
<li>Lesson: prices can move away from value and it may be impossible to profit for lack of capital: exactly the prediction of the limits of arbitrage.</li>
</ul>` }
  ],
  defs: [
    { t: "Efficient market hypothesis (EMH)", d: "Prices reflect fundamental values: the discounted sum of expected future cash flows, with information processed correctly. No risk-adjusted free lunch.", s: "emh" },
    { t: "Bad-model problem", d: "Problem raised by Fama: testing abnormal returns requires a model of normal returns; over long periods, its errors grow faster than volatility and distort anomaly studies.", s: "emh" },
    { t: "Ex post rational price (P*)", d: "The price a share would have if future dividends were known perfectly (Shiller). The actual price is far more volatile than P*.", s: "emh" },
    { t: "Excess volatility (Shiller)", d: "The finding that share prices fluctuate much more than the dividends they are supposed to discount; Shiller’s argument against efficiency and for predictability over several years.", s: "emh" },
    { t: "Mispricing", d: "A gap between an asset’s price and its fundamental value. EMH: a quickly corrected opportunity. Behavioural finance: correcting it can be risky and costly, so it may persist.", s: "arb" },
    { t: "Limited arbitrage", d: "The idea that arbitrageurs cannot always bring prices back to value: risk the gap widens, costs, capital and credit constraints, investors withdrawing funds.", s: "arb" },
    { t: "Substitute asset", d: "A security with similar future cash flows (e.g. GM for Ford) that the arbitrageur shorts to hedge the purchase of the undervalued asset.", s: "arb" },
    { t: "Balance sheet", d: "Statement of financial position at a date: assets, liabilities and equity. Assets = Liabilities + Shareholders’ equity.", s: "bs" },
    { t: "Shareholders’ equity", d: "Total assets − total liabilities (net assets): capital paid in by shareholders + retained earnings. Risk capital, a residual claim.", s: "bs" },
    { t: "Fixed assets", d: "Long-term resources used in the business, not held for resale: tangible (land, machinery) and intangible, plus long-term investments.", s: "bs" },
    { t: "Intangible assets", d: "Non-physical assets (brands, patents, reputation). Only those acquired in a takeover appear on the balance sheet; internally created ones do not (a controversial practice).", s: "bs" },
    { t: "Current assets", d: "Cash and items convertible into cash within a year: inventory, accounts receivable (debtors), short-term investments (T-bills).", s: "bs" },
    { t: "Depreciation / amortization", d: "A charge spreading an asset’s cost over its useful life: depreciation for tangible assets, amortization for intangibles. An accounting entry, not a cash flow.", s: "bs" },
    { t: "Retained earnings", d: "Accumulated profits belonging to shareholders but not paid out, reinvested in the business; they increase equity.", s: "bs" },
    { t: "Accruals accounting", d: "Revenues and costs are recorded in the period in which they are earned or incurred, not when cash is received or paid.", s: "is" },
    { t: "Earnings quality", d: "The share of accounting profit backed by cash. Earnings inflated by accruals can signal weak fundamentals or liquidity risk.", s: "is" },
    { t: "Accrual anomaly", d: "The finding that firms with high accruals tend to underperform; traders exploit it to generate alpha from accounting signals.", s: "is" },
    { t: "Post-earnings drift", d: "The tendency of the share price to keep drifting in the direction of the surprise after an earnings announcement; linked to slow or mistaken pricing of accruals.", s: "is" },
    { t: "Operating profit", d: "Gross profit − selling, general and administrative expenses (SG&A): earning capacity of ongoing activities. Called EBIT by some analysts.", s: "is" },
    { t: "Net income (bottom line)", d: "Profit after interest, tax, exceptional items and minorities, attributable to shareholders; paid out as dividends or retained.", s: "is" },
    { t: "Exceptional items", d: "Non-recurring charges or gains (restructuring, acquisition costs), isolated to read the underlying profit trend.", s: "is" },
    { t: "Minority interests", d: "The share of a subsidiary’s profits (or equity) belonging to shareholders other than the parent; deducted to obtain the group’s result.", s: "is" },
    { t: "EBIT", d: "Earnings Before Interest and Tax: normalised operating profit (excluding exceptional items), independent of capital structure and tax. Not a cash flow.", s: "ebitda" },
    { t: "EBITDA", d: "Earnings Before Interest, Tax, Depreciation and Amortization = EBIT + depreciation and amortization. Closer to cash flow, but ignores CapEx, working capital, tax and interest.", s: "ebitda" },
    { t: "Adjusted EBITDA", d: "EBITDA “adjusted” by the company for items it labels non-recurring or non-cash; a flexibility that can paint an overly rosy picture.", s: "ebitda" },
    { t: "Capital intensity", d: "The need to invest in physical assets to keep operating (airlines, utilities, telecoms). EBITDA hides it, hence Buffett’s criticism.", s: "ebitda" },
    { t: "EPS (earnings per share)", d: "Net income attributable to common shareholders (after preferred dividends) / weighted average number of shares.", s: "eps" },
    { t: "Diluted EPS", d: "EPS calculated with a share count including potential shares (stock options, similar instruments). Wal-Mart 2008: $3.13.", s: "eps" },
    { t: "Dividend payout ratio", d: "DPS / EPS: the share of earnings paid out as dividends. Wal-Mart 2008: 0.88 / 3.13 = 28.1%.", s: "eps" },
    { t: "Dividend cover", d: "EPS / DPS: the number of times the dividend could have been paid out of the year’s earnings. Wal-Mart 2008: 3.6×.", s: "eps" },
    { t: "Dividend policy", d: "The practice of paying steady, rising dividends smoothed over the cycle; high-growth firms often pay nothing and reinvest everything.", s: "eps" },
    { t: "Current ratio", d: "Current assets / current liabilities: ability to meet short-term liabilities. Wal-Mart 2008: 0.8.", s: "ratios" },
    { t: "Quick ratio (acid ratio)", d: "(Current assets − inventory) / current liabilities: a more demanding version of the current ratio. Wal-Mart 2008: 0.2.", s: "ratios" },
    { t: "Working capital", d: "Current assets − current liabilities. The faster a firm grows, the more it must invest in working capital (cash, inventory).", s: "ratios" },
    { t: "Net profit margin", d: "Net income / sales × 100: bottom-line profit per dollar of sales. Wal-Mart 2008: 3.4% (operating margin 5.8%).", s: "ratios" },
    { t: "ROE (return on equity)", d: "Net income / book shareholders’ equity × 100: the shareholders’ accounting return (not market capitalisation).", s: "ratios" },
    { t: "ROTA (return on total assets)", d: "Net income / total assets × 100 = net profit margin × asset turnover.", s: "ratios" },
    { t: "Asset turnover", d: "Sales / total assets: sales generated per dollar of assets, a measure of how efficiently assets are used.", s: "ratios" },
    { t: "Gearing", d: "The British name for leverage: the proportion of debt in the funding mix (e.g. long-term debt / equity).", s: "ratios" },
    { t: "Interest cover", d: "Operating profit / interest expense. Wal-Mart 2008: 10. Close to 1: danger of default; linked to credit ratings.", s: "ratios" },
    { t: "Prospective P/E", d: "Share price / next year’s forecast EPS. A “payback” measure: a P/E of 20 = 20 years of earnings to recoup the price.", s: "mult" },
    { t: "Dividend yield", d: "DPS / share price: the share’s income return, comparable with money market rates; ignores share price growth.", s: "mult" },
    { t: "Price/sales", d: "Market capitalisation / revenue: a multiple used to value a company with no earnings, from a comparable sample.", s: "mult" },
    { t: "Price/book", d: "Market capitalisation / book equity: intuitive, stable, usable with negative earnings, but dependent on accounting conventions.", s: "mult" },
    { t: "Enterprise value", d: "Market value of debt + market capitalisation: the firm’s total value.", s: "mult" },
    { t: "EV/EBITDA", d: "Enterprise value / EBITDA. Sets EBITDA (which pays lenders and shareholders) against the firm’s total value.", s: "mult" },
    { t: "Tobin’s q", d: "Firm value / replacement value of its assets. q > 1: overvalued (short); q < 1: undervalued, a takeover target (long); in equilibrium q ≈ 1.", s: "mult" },
    { t: "Holding period return", d: "(Dividend + sale price) / purchase price − 1: total return, income + capital gain.", s: "ddm" },
    { t: "Dividend discount model (DDM)", d: "A share’s value is the present value of expected future dividends, discounted at the required return.", s: "ddm" },
    { t: "Perpetuity", d: "A constant, never-ending cash flow: PV₀ = CF₁ / r. E.g. a $4 coupon, required return 5% → $80.", s: "ddm" },
    { t: "Gordon growth model", d: "Constant-growth DDM: S₀ = d₁ / (rₑ − g), with d₁ = d₀ × (1 + g). DDM Inc.: 5.4 / 0.04 = $135.", s: "ddm" },
    { t: "Implied return", d: "The return expected from buying at the market price: rₑ = d₁ / S₀ + g (prospective dividend yield + growth).", s: "ddm" },
    { t: "Terminal (residual) value", d: "The value of the share or firm at the end of the forecast period, often calculated with Gordon or an EBITDA multiple, then discounted.", s: "ddm" },
    { t: "Two-stage DDM", d: "Dividends forecast explicitly for a few years, then a constant-growth terminal value. DDM Inc.: 22.44 + 73.68 = $96.12.", s: "ddm" },
    { t: "CAPM", d: "Capital Asset Pricing Model (Sharpe): rₐ = r_f + β(r_m − r_f). Only systematic risk is rewarded.", s: "capm" },
    { t: "Beta (β)", d: "Sensitivity of a security’s excess return to the market’s; the slope of the regression. β = 1: moves with the market; β = 2: twice as risky.", s: "capm" },
    { t: "Alpha (α)", d: "Intercept of the regression: abnormal return not explained by beta. Used to judge whether a manager has really added value.", s: "capm" },
    { t: "Market risk premium", d: "r_m − r_f: the extra return demanded for holding a diversified equity portfolio rather than the risk-free asset.", s: "capm" },
    { t: "Systematic / diversifiable risk", d: "Diversifiable (specific): eliminated with 10 to 20 stocks. Systematic (market): remains in a diversified portfolio; the only one rewarded under the CAPM.", s: "capm" },
    { t: "Dimson, Marsh & Staunton (2002)", d: "Study estimating a forward-looking risk premium of 5.3% in the US, 3.6% in the UK and 3.9% for the world, well below the historical 7–8%.", s: "capm" },
    { t: "APT (arbitrage pricing theory)", d: "Multi-factor model: a share’s premium is the sum of the premia of several economic factors weighted by its sensitivity to each; does not specify the factors.", s: "capm" },
    { t: "Free cash flow to the firm (FCFF)", d: "Operating cash after tax and necessary investment (CapEx, working capital), available to lenders then shareholders. E.g.: 800 − 210 − 200 − 40 = 350.", s: "fcf" },
    { t: "WACC", d: "Weighted average cost of capital: cost of equity and effective (after-tax) cost of debt, weighted by their market values. E.g.: 10% × 0.65 + 4.2% × 0.35 = 8%.", s: "fcf" },
    { t: "Effective cost of debt", d: "Interest rate × (1 − tax rate), since interest is deductible: 6% × 0.7 = 4.2%.", s: "fcf" },
    { t: "Non-operating assets", d: "Investments (T-bills, listed shares) and excess cash, added to the PV of FCF to obtain firm value.", s: "fcf" },
    { t: "Limits of arbitrage (Shleifer & Vishny, 1997)", d: "Time- or credit-constrained arbitrageurs cannot correct prices: “the market can stay irrational longer than they can stay solvent”.", s: "ltcm" },
    { t: "Noise traders", d: "Traders driven by beliefs not grounded in value (here pessimistic) whose shocks push the price away from V.", s: "ltcm" },
    { t: "Performance-based arbitrage", d: "The funds entrusted to arbitrageurs depend on their past performance: after losses, investors withdraw funds at the worst moment.", s: "ltcm" },
    { t: "Convergence trading", d: "LTCM’s strategy: exploiting, with quantitative models, gaps between closely related liquid securities (e.g. old and new benchmark), betting on their convergence.", s: "ltcm" },
    { t: "LTCM", d: "Meriwether’s hedge fund: $4.72bn of equity for $124.5bn of borrowings (leverage > 25:1) in 1998; rescued by its major creditors under the New York Fed ($3.625bn); losses $4.6bn.", s: "ltcm" }
  ],
  exos: ["eps4", "ratios4", "gordon", "twostage", "capm", "wacc", "fcff", "evebitda"]
});
