/* Chapter 3: course notes and definitions (English) */
/* Illustration candles: [open, high, low, close] */
const CANDLES = {
  standardUp: [[10,20.6,9.6,20]],
  standardDown: [[20,20.4,9.4,10]],
  spinning: [[13.5,20,8,14.8]],
  longdoji: [[14,20,8,14]],
  gravestone: [[10,20,9.9,10]],
  dragonfly: [[20,20.1,10,20]],
  dojistar: [[18,18.6,13.2,13.6],[13.2,14.2,12.2,13.2],[13.6,19.6,13.3,19.2]],
  hammer: [[19,19.5,16,16.4],[16.4,16.8,13.2,13.6],[12.6,13.3,8,13]],
  hanging: [[10,13.6,9.8,13.4],[13.4,17,13.2,16.8],[17.6,17.8,13,17.1]],
  shavenTop: [[11,17,9,17]],
  shavenBottom: [[17,19,11,11]],
  maruUp: [[10,20,10,20]],
  maruDown: [[20,20,10,10]],
  invhammer: [[19,19.3,16,16.2],[16.2,16.5,13,13.2],[12,17,11.9,12.6]],
  shooting: [[10,13.4,9.8,13.2],[13.2,16.6,13,16.4],[17,22.5,16.6,16.6]],
  bullEngulf: [[17,17.4,14,14.4],[14.4,14.8,12.6,13],[12.6,16.4,12.2,16]],
  bearEngulf: [[11,14,10.8,13.6],[13.6,15.6,13.4,15.2],[15.6,16,11.6,12.2]]
};

CHAPTERS.push({
  id: "ch3", num: 3,
  title: "Technical analysis",
  en: "Equity markets & trading strategies",
  blurb: "Dow theory, trends and trend changes, Merrill’s principles, trend indicators, Japanese candlesticks (the essential 8), engulfing, the 4-bar fractal and divergences.",
  sections: [
    { id: "hist", t: "Origins and definitions", html: `
<ul>
<li><b>Charles H. Dow</b> (co-founder of Dow Jones and the <i>Wall Street Journal</i>): <b>Dow theory</b> laid the foundations of Western technical analysis: <b>markets move in trends</b>, <b>price discounts all known information</b>, <b>volume confirms the move</b>.</li>
<li>Earlier origins: <b>Japan (16th–18th centuries)</b>, rice traders and <b>candlestick</b> charts. <b>Munehisa Homma</b> formalised the technique (price action, market psychology, patterns). Doji, Hammer and Engulfing date from this era.</li>
</ul>
<table><tr><th>Era</th><th>Development</th><th>Key figures</th></tr>
<tr><td>1600s (Japan)</td><td>Rice price charting</td><td>Munehisa Homma</td></tr>
<tr><td>Late 1800s (USA)</td><td>Dow theory, trend analysis</td><td>Charles H. Dow</td></tr>
<tr><td>Early 1900s</td><td>Systematisation of Dow theory</td><td>Hamilton, Rhea</td></tr>
<tr><td>1970s → today</td><td>Technical indicators, computing</td><td>Wilder, Pring, Murphy</td></tr></table>
<div class="two">
<div class="note up"><b>Up-trend</b>: the market makes <b>higher highs</b> and <b>higher lows</b>.</div>
<div class="note down"><b>Down-trend</b>: the market makes <b>lower highs</b> and <b>lower lows</b>.</div>
</div>` },
    { id: "dow", t: "Dow theory", html: `
<p>Developed from Charles Dow’s writings and formalised by <b>William Hamilton</b> and <b>Robert Rhea</b>. Core principle: <b>markets move in discernible trends and cycles</b>.</p>

<h4>The 6 key ideas</h4>
<ol>
<li>The market has <b>three trends</b>: <b>primary, secondary, minor</b>.</li>
<li>Trends have <b>three phases</b>: <b>accumulation, public participation, speculation</b>.</li>
<li>The averages <b>discount everything</b>.</li>
<li>The averages must <b>confirm each other</b>.</li>
<li><b>Volume confirms</b> the trend.</li>
<li>A trend remains in effect <b>until clear reversal signals appear</b>.</li>
</ol>
<h4>“Mathematical” summary</h4>
<div class="formulas">
<div class="formula"><span>(A1)</span> Pₜ = Tₜ⁽¹⁾ + Tₜ⁽²⁾ + Tₜ⁽³⁾<small>Price = sum of the primary, secondary and minor trends.</small></div>
<div class="formula"><span>(A2)</span> Bull: accumulation → participation → speculation · Bear: <b>distribution → panic → despair</b></div>
<div class="formula"><span>(A3)</span> Pₜ = f(all known and expected information at t)</div>
<div class="formula"><span>(A4)</span> ΔIₜ · ΔTₜ &gt; 0 ⇒ valid trend<small>Iₜ = industrial average (DJIA), Tₜ = transportation average (DJTA): they must move in the same direction.</small></div>
<div class="formula"><span>(A5)</span> Uptrend: ΔPₜ &gt; 0 ⇒ ΔVₜ &gt; 0 · Downtrend: ΔPₜ &lt; 0 ⇒ ΔVₜ &gt; 0<small>Volume increases in the direction of the trend.</small></div>
<div class="formula"><span>(A6)</span> The primary trend persists until a break of significant support/resistance.</div>
</div>
<h4>Example: the COVID-19 crash and recovery (2020)</h4>
<ul>
<li>Primary bull trend 2010–2019. Secondary reaction: Feb–Mar 2020 crash (S&amp;P 500 ≈ <b>−34%</b>).</li>
<li>Bear phases: <b>distribution</b> (early 2020), <b>panic</b> (March 2020), <b>despair</b> (bottom on <b>23 March</b>).</li>
<li>Confirmation: DJIA and DJTA both collapsed. Reversal in spring with the policy response; confirmed in summer 2020 (both averages broke resistance on volume).</li>
</ul>
<h4>Dow theory vs the efficient market hypothesis (EMH)</h4>
<table><tr><th>Dow theory</th><th>EMH</th></tr>
<tr><td>Look for confirmation across averages and from volume. E.g. DJIA and DJTA make higher highs on strong volume → buy signal.</td><td>Such signals should have <b>zero</b> predictive power once costs and risks are considered.</td></tr>
<tr><td>Early studies (<b>Cowles, 1934</b>): little forecasting power. More recently: <b>momentum</b> effects consistent with trend continuation.</td><td>Supported in weak form (prices reflect past information quickly). <b>Anomalies</b>: momentum, value, post-earnings drift.</td></tr>
<tr><td>“Markets have <b>tides, waves and ripples</b> — learn to read them.”</td><td>“Markets are <b>efficient coin tosses</b> — don’t bother reading them.”</td></tr>
<tr><td>COVID: the March crash confirmed a bear trend; the summer breakout on high volume confirmed a new bull trend → <b>predictability</b>.</td><td>Crash and rebound reflected <b>new information</b> (pandemic, fiscal/monetary response) → <b>unpredictability</b>.</td></tr></table>` },
    { id: "trend", t: "Trends and trend change", html: `
<ul>
<li>Uptrend: the lows at points 1, 3, 5 are each higher than the previous one, and so are the highs at 2, 4, 6.</li>
<li><b>Short selling</b>: sell now and buy back later (hopefully cheaper); you pocket the difference → you can profit in a downtrend.</li>
<li>Stock example: uptrend until 2001, <b>double top</b> in late 2001, then a decline: the <b>moving average</b> turns down, the price moves <b>below</b> the moving average, with lower highs and lower lows; an attempt to recover in 2005 fails.</li>
<li>Australian dollar: two tops close together, then a big drop below the last low, then a sideways range that never reaches the old high → a move into a downtrend.</li>
</ul>
<div class="shots">${FIG("c3-p016", "Rising tops and bottoms, trend line", "sm")}${FIG("c3-p020", "A stock: up phases (blue) then down phases (red)", "sm")}${FIG("c3-p023", "Australian dollar: from up to down", "sm")}</div>
<div class="note"><b>Definition of a trend change (up → down)</b>:<br>1. the market first makes a <b>lower high</b>;<br>2. then a <b>lower low</b>;<br>3. then it <b>trades below that lower low</b>;<br>4. if it takes out the lower low → <b>confirmation</b> of the trend change.</div>
<ul>
<li>Gold example: point 1 is a lower high, point 2 a lower low, by point 3 the downtrend is confirmed; as soon as the price trades below point 2, you can argue a trend change has taken place.</li>
<li><b>Lower high + lower low = WARNING</b>, but not yet a trend change: as long as the lower low is not broken, the uptrend remains in place. It may be a two-legged correction, an <b>ABCD</b>. The probability of reversal is lower than that of continuation.</li>
<li>If the warning fails and the price passes back above the old swing high → a <b>“continuation buy”</b> signal.</li>
<li>Being wrong (selling below point 6 while the market goes back up) is not catastrophic: <b>accept the loss quickly</b>, close the position, move on to the next opportunity.</li>
<li>A trend change confirmed on a <b>short time frame</b> does <b>not</b> mean the trend has changed on a longer one. For a 5–10 minute trade on a 5-minute chart, the daily/weekly trend matters little → <b>choosing your time frame</b> is a key step.</li>
</ul>
<div class="shots">${FIG("c3-p026", "Gold: 1 lower high, 2 lower low, 3 confirmation", "sm")}${FIG("c3-p057", "Lower high + lower low = warning", "sm")}${FIG("c3-p065", "Lower low broken = confirmation", "sm")}${FIG("c3-p071", "ABCD correction", "sm")}${FIG("c3-p070", "Continuation buy", "sm")}${FIG("c3-p067", "EUR/USD: points 1 to 7", "sm")}</div>
<div class="note"><b>Range-bound / ranging market</b>: neither up nor down, the market moves <b>within a range</b> (higher lows <i>and</i> lower highs). Some traders prefer ranges, others trends. TA is a way to read the market’s mood, find entries and place <b>stop-losses</b>.</div>
${FIG("c3-p027", "A ranging market", "sm")}` },
    { id: "merrill", t: "Merrill’s 4 principles of price behaviour", html: `
<p><b>Arthur Merrill</b>: price movements are driven by supply and demand, themselves shaped by human behaviour.</p>
<ol>
<li><b>Price is the only absolute truth</b> in the market; it cannot be falsified.</li>
<li>Trending markets have a <b>higher probability of continuing</b> than of reversing.</li>
<li>The <b>end of trends</b> can be classified into distinct categories.</li>
<li>The market <b>alternates</b> between ranging and trending phases.</li>
</ol>
<h4>Principle 1: “value doesn’t exist”</h4>
<ul>
<li>In a supermarket, cheaper rice is attractive; in the market it is different. There is <b>no cheap or expensive, only “the price”</b>. A stock that fell from $1 to $0.50 is not “cheap”: you must ask why it has fallen 50%.</li>
<li>2008 example: an investor buys a falling bank because it is “cheap”… it goes bankrupt. <b>Lehman Brothers 2004–2009</b>: cheaper and cheaper every day, until it was worth <b>nothing</b>.</li>
<li>Trends persist because developments are <b>self-reinforcing</b>; a persistent decline is read as a sign that something is wrong.</li>
<li>When a market falls, accept not knowing why; when it rises without obvious reason, don’t dismiss the rise: the market is bigger than us. In markets you must train yourself to <b>buy because the price has risen</b> (unlike butter at the supermarket).</li>
</ul>
${FIG("c3-p036", "Lehman Brothers 2004–2009", "sm")}
<h4>Principle 2: “follow the herd — follow the trend”</h4>
<ul>
<li>Following the trend = following the majority; favour the <b>long-term trend</b> over short-term fluctuations.</li>
<li>Daily up but 60-minute down → trade against the 60-minute decline in the direction of the daily: <b>“fading the 60-minute trend in the direction of the Daily trend”</b>.</li>
<li>Euro-Yen: strong trend (blue) and weak counter-moves (green) used as entry points. Euro-Dollar: daily downtrend over 4 months, confirmed by the 30-minute chart (April–July 2018); the higher time frame’s trend prevails.</li>
<li><b>Fading a rally</b>: selling during a temporary rise in a downtrend, betting that the dominant trend will resume; the higher price offers a better short entry.</li>
<li>“<b>Top pickers and bottom pickers soon become cotton pickers</b>”: trying to pick the exact turning point is painful, unnecessary work; following the trend is more effective.</li>
<li>Observations: once a trend is established, expect <b>continuation</b>; big trends rarely end without <b>warning signs</b> (price spikes, unusual volume, media euphoria, a shift into a range); a large part of the move often comes <b>at the very end</b>.</li>
</ul>
<div class="shots">${FIG("c3-p039", "Euro-Yen: strong (blue) and weak (green) trend", "sm")}${FIG("c3-p041", "Euro-Dollar: daily downtrend", "sm")}${FIG("c3-p043", "Selling the rallies (orange lines)", "sm")}</div>
<h4>Principle 3: the end of a trend</h4>
<ol>
<li>The market reaches a <b>significant price level</b> (previous high/low, round number, a price “too good to be true”).</li>
<li>A <b>volume spike</b> at that level → an imminent trend change.</li>
<li>An <b>emotional high / low</b> (to be spotted in the media): a <b>selling spike</b> (fear, crash) or a <b>“frenzy and hype”</b> phase.</li>
</ol>
<p>Or the market simply reaches a key level and goes “2 steps forward, 2 steps back”: a <b>range</b>, which may resolve in the prior direction or by a reversal.</p>
<h4>Principle 4: ranging → trending → ranging</h4>
<ul>
<li>All markets alternate between ranges and trends. E.g. gold: in a range (higher lows and lower highs), then a sharp break lower → a new trend; longs sell lower and lower.</li>
<li>The market moves in <b>swings</b> within a broader trend. Aim: <b>trade in the direction of the long-term trend</b>, entering during temporary counter-moves (sell rallies in a downtrend, buy dips in an uptrend). The difference between pros and novices: <b>experience</b>.</li>
</ul>
<div class="shots">${FIG("c3-p053", "Gold: from range to trend", "sm")}${FIG("c3-p056", "Turning points and the big-picture trend", "sm")}</div>
<h4>“The market is always right”</h4>
<ul>
<li>Disputing the price is futile: a stock at $100 that once traded at $200 is worth $100 today. The price is the <b>consensus truth</b> of the moment (you don’t have to agree). That truth is <b>dynamic</b>.</li>
<li>Hence the value of the <b>ATR (Average True Range)</b>: the average of high-low ranges over a period → a measure of how much the market’s “truth” can change.</li>
<li><b>Panic of 1907</b> (Bankers’ / Rich Man’s Panic): about 3 weeks from mid-October, NYSE ≈ −50% from its peak of the previous year; liquidity squeeze at New York banks, loss of depositor confidence, <b>bucket shops</b>. Lesson: one stock can affect a whole market; investors sell healthy stocks in panic.</li>
</ul>` },
    { id: "indic", t: "Trend indicators and daily routine", html: `
<h4>The 3-day swing</h4>
<ul>
<li>Built from the highs and lows of the last few days. Rule: if the price trades <b>below the lowest low of the last 3 days</b>, the trend is <b>down</b> (and above the highest high of the last 3 days → up).</li>
<li>This level is the <b>dividing line</b> between an uptrend and a downtrend. “It is that simple.”</li>
</ul>
<div class="shots">${FIG("c3-p076", "The 3-day swing", "sm")}${FIG("c3-p078", "3-day swing on the Euro-Dollar", "sm")}</div>
<h4>Trendline breaks</h4>
<ul>
<li>Connect a low to a <b>higher low</b> and extend it → a <b>support</b> zone. If the line is broken → a potential sell signal.</li>
<li>Connect a high to a <b>lower high</b> in a downtrend: a break of that line → a potential long position.</li>
</ul>
${FIG("c3-p080", "Euro-Dollar: trendline breaks", "sm")}
<h4>Daily work routine</h4>
<ul>
<li>A systematic preparation process that should become second nature (a few minutes per instrument).</li>
<li>Limit yourself to a small number of instruments (e.g. EUR/USD, GBP/USD, USD/CHF, USD/JPY, EUR/JPY, GBP/JPY; for day trading: GBP/USD, EUR/USD or the more volatile EUR/JPY) to learn their behaviour.</li>
<li><b>Weekly bias</b>: look for confirmation in one direction (long or short); useful but it can reduce flexibility.</li>
<li><b>3-bar break</b> method: look at the last 3 bars (weeks or days), note the <b>highest high</b> and <b>lowest low</b>; a break above / below signals a potential trend change. The weekly chart is reviewed on <b>Sunday evening</b>; the same method on the daily (sometimes earlier confirmation).</li>
</ul>
${FIG("c3-p084", "Weekly Euro-Dollar: high and low of the last 3 bars", "sm")}` },
    { id: "candles", t: "Japanese candlesticks", html: `
<ul>
<li>A candle uses 4 pieces of data: <b>OPEN, HIGH, LOW, CLOSE</b> for the period (5 min, 1 h, day…). A bar chart uses the same, but the candle adds <b>colour coding</b> (red: close &lt; open; green/blue: close &gt; open) showing which “force” is in charge: the <b>bulls</b> (up) or the <b>bears</b> (down).</li>
<li>It is first and foremost a <b>pattern recognition system</b>.</li>
<li>Two components: the <b>body</b>, between open and close, and the <b>shadow (tail)</b> above and below. Both are equally important.</li>
<li>Aim: know who is winning the battle between <b>buying and selling pressure</b>, and be the first to see the balance of power shift. There are false signals: don’t use candles alone.</li>
<li>“The open is made by amateurs, the close by professionals”: take it with a pinch of salt. <b>Trade what you see, not what you think</b>.</li>
</ul>
${FIG("c3-p087", "Construction of a bullish and a bearish candle", "sm")}
<h4>The shadow (tail)</h4>
<ol>
<li>It shows <b>where power shifted</b> from one camp to the other (at the extremes of the period).</li>
<li>It indicates <b>uncertainty</b> about what comes next: is a camp’s failure temporary or lasting?</li>
</ol>
<ul>
<li>In an uptrend, <b>upper shadows</b> = the bulls’ failure to dominate; long bearish shadows may foreshadow what is coming (supply absorbed for now).</li>
<li>In a downtrend: upper shadows = the bulls gathering strength; lower shadows = the bears failed to hold their advantage.</li>
</ul>` },
    { id: "patterns", t: "The essential 8 patterns", html: `
<p>A simplification of the hundreds of patterns: it is “foolish” to try to learn them all.</p>
${FIG("c3-p094", "The essential 8 patterns", "sm")}
<div class="pgrid">
<div class="pcard"><div class="pc" data-c="standardUp"></div><div><b>1. Standard pattern</b><p>Strong close, small shadows on either side. A <b>continuation</b> pattern: the market keeps doing what it does (green → up, red → down). Gives <b>no clue of a reversal</b>.</p></div></div>
<div class="pcard"><div class="pc" data-c="spinning"></div><div><b>2. Spinning top</b><p>Small body, long shadows on both sides. <b>Neutral</b>, consolidation, little conviction; warns of a pause. A sign of weakness, but wait for the price to trade below its low to confirm a short.</p></div></div>
<div class="pcard"><div class="pc" data-c="longdoji"></div><div><b>3a. Doji / Long-legged doji</b><p>“The same thing” in Japanese: open = close. A <b>reversal</b> pattern, where bulls and bears meet; <b>indecision</b>. If long: raise the stop-loss under the doji’s low, take profits or wait; no immediate short.</p></div></div>
<div class="pcard"><div class="pc" data-c="gravestone"></div><div><b>3b. Gravestone doji</b><p>Closes at its low after trying to move higher: the “gravestone of the bulls”. After a rise: short setback (unlikely), range (more likely) or a top (more likely). Associated with a <b>sell signal</b>, to be confirmed by a break of its low.</p></div></div>
<div class="pcard"><div class="pc" data-c="dragonfly"></div><div><b>3c. Dragonfly doji</b><p>The opposite of the gravestone, a “T” shape: long lower shadow, open/high/close at the same level. Often at <b>bottoms</b>: “sellers tried, buyers came back strong”. Stop below its low, wait for a confirmation candle.</p></div></div>
<div class="pcard"><div class="pc" data-c="dojistar"></div><div><b>3d. Doji star (pattern of three)</b><p>One of the strongest reversals, at tops and bottoms. Look at the candle before and after: here the candle after closes <b>above the high</b> of the one before → a rise is likely.</p></div></div>
<div class="pcard"><div class="pc" data-c="hammer"></div><div><b>4a. Umbrella: Hammer</b><p>Small body, little or no upper shadow, <b>lower shadow 2 to 3 times the body</b>. At the <b>bottom</b> of a decline: a strong bullish reversal (strong demand, good support). Colour matters little.</p></div></div>
<div class="pcard"><div class="pc" data-c="hanging"></div><div><b>4b. Umbrella: Hanging man</b><p>Same shape at the <b>top</b> of a rise: the market aggressively tests lower but closes well above its low. Confirmation required: a close below support within the next <b>3 periods</b> or a trendline break.</p></div></div>
<div class="pcard"><div class="pc" data-c="shavenTop"></div><div><b>5. Shaven top</b><p><b>No upper shadow</b> (high = open or close). Bullish momentum: buyers in control all the way to the top. At the end of a rally it may signal an overextended trend, even resistance. Continuation, less important.</p></div></div>
<div class="pcard"><div class="pc" data-c="shavenBottom"></div><div><b>6. Shaven bottom</b><p><b>No lower shadow</b>. Bearish momentum: sellers dominant. After a strong decline, may indicate support. Use with a confirmation candle.</p></div></div>
<div class="pcard"><div class="pc" data-c="maruUp"></div><div><b>7. Marubozu</b><p><b>No shadows at all</b>. Bullish: open = low, close = high; bearish: open = high, close = low. <b>Total conviction</b>, confirmation or start of a trend. Common on short-term charts after <b>economic releases</b>.</p></div></div>
<div class="pcard"><div class="pc" data-c="shooting"></div><div><b>8. Inverted hammer / Shooting star</b><p>The opposite of the umbrella: small body <b>at the bottom</b>, <b>long upper shadow</b>. <b>Inverted hammer</b> after a decline (support, buy after confirmation). <b>Shooting star</b> after a rise, a powerful bearish reversal <b>only on a new high</b>.</p></div></div>
</div>
<h4>Support and resistance</h4>
<div class="shots">${FIG("c3-p104", "Long-legged doji at the top", "sm")}${FIG("c3-p108", "Gravestone doji", "sm")}${FIG("c3-p111", "Dragonfly doji", "sm")}${FIG("c3-p115", "Doji star", "sm")}${FIG("c3-p121", "Hanging man", "sm")}${FIG("c3-p123", "Hammer", "sm")}${FIG("c3-p124", "Shaven patterns", "sm")}${FIG("c3-p132", "Marubozu", "sm")}</div>
<div class="two">
<div class="note"><b>Resistance</b>: a level where selling pressure exceeds buying pressure and stops the price rising. A close at the high near resistance → buyers are trying to break it.</div>
<div class="note"><b>Support</b>: a level where buying pressure exceeds selling pressure and stops the price falling. A strong close above support → it is holding.</div>
</div>` },
    { id: "engulf", t: "Engulfing, time frames and entries", html: `
<h4>The engulfing line</h4>
<div class="pgrid two-col">
<div class="pcard"><div class="pc" data-c="bullEngulf"></div><div><b>Bullish engulfing</b><p>A small bearish candle followed by a large bullish candle whose <b>body engulfs</b> the previous one (shadows matter little). After a decline or pullback, more reliable at support / when oversold, with <b>more volume</b> on the 2nd candle. Entry: long at the close or the next open.</p></div></div>
<div class="pcard"><div class="pc" data-c="bearEngulf"></div><div><b>Bearish engulfing</b><p>The market breaks an old high, the rise looks solid, then a bearish candle engulfs the previous one: it sets the tone for a <b>new bear trend</b>. The 2 candles combined resemble a <b>shooting star</b>.</p></div></div>
</div>
<ul>
<li>One of the strongest <b>2-bar</b> reversal patterns. A prior trend is needed. The gap between the open and the previous close matters on a daily chart (not on a 5-minute chart).</li>
<li>The larger the 2nd candle relative to the 1st, the stronger the signal.</li>
</ul>
<div class="shots">${FIG("c3-p140", "Engulfing, part 1: the trend", "sm")}${FIG("c3-p141", "Part 2: the gap", "sm")}${FIG("c3-p143", "Parts 3 and 4: the engulfing", "sm")}${FIG("c3-p147", "A classic bearish engulfing", "sm")}</div>
<h4>Time frames</h4>
<ul>
<li>Choose your time frame according to your goals, risk tolerance and style (tick charts, 5 min, hourly, daily), then trade <b>in the direction of that horizon’s trend</b>. Candlesticks work on all time frames.</li>
<li><b>Daily</b>: trend identification (3-day rule). <b>1 h and 4 h</b>: swing trading, longer patterns. <b>15 min</b>: a good short/long-term compromise. <b>Shorter frames</b>: entries, execution.</li>
</ul>
<h4>Fake moves</h4>
<ul>
<li>Traders try to profit from <b>breakouts</b> (long above an old high, short below an old low), but many fail: the old extreme is tested and the price <b>returns into the range</b>.</li>
<li><b>Fake-out</b> = false upward breakout; <b>fake-down</b> = false downward breakout.</li>
</ul>
${FIG("c3-p151", "Fake-down and fake-out", "sm")}
<h4>Engulfing in day trading: entry</h4>
<ol>
<li><b>Aggressive</b>: enter assuming the engulfing will form; exit if it does not.</li>
<li><b>Normal</b>: wait for the pattern to complete.</li>
<li><b>Cautious</b>: wait for the next bar to trade through the high (buy) / low (sell) of the engulfing bar.</li>
</ol>
<p>An order just above the high of the engulfing bar can automate the entry. The long bars of a market that has already fallen a lot are “<b>road map bars</b>”: if the stop is wide, trade smaller.</p>
<div class="shots">${FIG("c3-p154", "Entry and stop-loss", "sm")}${FIG("c3-p156", "Engulfing bar and stop", "sm")}${FIG("c3-p157", "Bullish engulfing: 7–8 S&P 500 points", "sm")}${FIG("c3-p158", "Bearish engulfing: 8 points", "sm")}</div>
<h4>Engulfing: exit</h4>
<ul>
<li>The aim is to catch a “<b>runner</b>”: don’t take profits on a monetary criterion.</li>
<li>If the market moves your way → stop to <b>break-even</b>. If a trend develops → trail the stop progressively.</li>
<li>If a reversal pattern (e.g. a doji) appears → <b>tighten the stop</b>. A volume spike at support/resistance → tight stop or take profit.</li>
<li>Otherwise: <b>patience</b>; a good 10-minute engulfing can last an hour or more.</li>
</ul>` },
    { id: "fractal", t: "4-bar fractal and divergences", html: `
<h4>The 4-bar fractal</h4>
<p>A simple, <b>mechanical</b> measure of a turning point, over <b>4 candles</b>, valid on any time frame (the longer the frame, the more impact the signal has). Considered one of the most solid trend-change indicators; you will also have small losses and small gains (stops).</p>
<p>Candles numbered from the most recent (1) to the oldest (4):</p>
<div class="two">
<div class="note up"><b>Buy signal</b>: the <b>close</b> of bar 1 is <b>above the high</b> of bar 2 <b>and</b> above the <b>high</b> of bar 4 (three bars back).</div>
<div class="note down"><b>Sell signal</b>: the <b>close</b> of bar 1 is <b>below the low</b> of bar 2 <b>and</b> below the <b>low</b> of bar 4.</div>
</div>
<div class="shots">${FIG("c3-p162", "4-bar fractal: buy signal", "sm")}${FIG("c3-p163", "4-bar fractal: sell signal", "sm")}</div>
<h4>Divergences</h4>
<ul>
<li>An <b>oscillator</b> moves between two bounds (e.g. 0 to 100). The <b>stochastic</b> compares the current close with the high-low range over a period.</li>
<li>Normally, when the price makes a new high, so does the oscillator (or it reaches its last high).</li>
<li><b>Divergence</b>: price and oscillator do not move together (e.g. a lower high on price, a higher high on the oscillator). It is a <b>warning</b>: wait for confirmation, for instance a <b>4-bar fractal sell signal</b>.</li>
</ul>
<div class="shots">${FIG("c3-p165", "Normal situation: no divergence", "sm")}${FIG("c3-p167", "Divergence: lower high on price, higher high on the oscillator", "sm")}</div>
<table><tr><th>Regular divergence</th><th>Price</th><th>Indicator</th><th>Signal</th></tr>
<tr><td><b>Bearish</b> (bearish regular)</td><td>Higher highs</td><td>Lower highs</td><td>The trend may reverse <b>down</b></td></tr>
<tr><td><b>Bullish</b> (bullish regular)</td><td>Lower lows</td><td>Higher lows</td><td>The trend may reverse <b>up</b></td></tr></table>` }
  ],
  defs: [
    { t: "Dow theory", d: "Charles Dow’s approach (formalised by Hamilton and Rhea): markets move in trends (primary, secondary, minor) and phases; the averages discount everything and must confirm each other, volume confirms; a trend lasts until a clear reversal signal.", s: "dow" },
    { t: "Munehisa Homma", d: "Legendary Japanese rice trader, credited with formalising candlestick analysis (price action, psychology, patterns).", s: "hist" },
    { t: "Up-trend", d: "A series of higher highs and higher lows.", s: "hist" },
    { t: "Down-trend", d: "A series of lower highs and lower lows.", s: "hist" },
    { t: "Primary / secondary / minor trends", d: "The three trend levels of Dow theory, from longest to shortest; price is their sum.", s: "dow" },
    { t: "Accumulation / participation / speculation", d: "The three phases of a bull trend according to Dow.", s: "dow" },
    { t: "Distribution / panic / despair", d: "The three phases of a bear trend according to Dow (e.g. COVID 2020: bottom on 23 March).", s: "dow" },
    { t: "Confirmation of the averages", d: "Dow principle: the Dow Jones Industrial (DJIA) and Dow Jones Transportation (DJTA) averages must move in the same direction to validate the trend.", s: "dow" },
    { t: "Range-bound market", d: "Market with no trend, moving within a range (higher lows and lower highs).", s: "trend" },
    { t: "Short selling", d: "Selling an asset now to buy it back later, hopefully cheaper, pocketing the difference.", s: "trend" },
    { t: "Trend change (definition)", d: "To go from up to down: a lower high, then a lower low, then a break of that lower low, which confirms the change.", s: "trend" },
    { t: "Warning (lower high + lower low)", d: "Alert signal: the uptrend is not broken until the lower low is taken out; continuation remains more likely.", s: "trend" },
    { t: "ABCD", d: "A two-legged correction (two consecutive moves against the trend), very common; afterwards the trend often resumes.", s: "trend" },
    { t: "Continuation buy", d: "Buy signal when a warning fails and the price passes back above the old swing high.", s: "trend" },
    { t: "Double top", d: "Two close highs failing at the same level; often the start of a downtrend.", s: "trend" },
    { t: "Arthur Merrill", d: "Influential author on price action: prices are driven by supply and demand, themselves shaped by human behaviour; 4 principles.", s: "merrill" },
    { t: "Principle 1: “value doesn’t exist”", d: "There is no cheap or expensive, only the price; a falling stock is not a bargain (Lehman Brothers).", s: "merrill" },
    { t: "Fading", d: "Trading against a short-term move in the direction of the dominant trend (e.g. selling a rally in a downtrend).", s: "merrill" },
    { t: "“Top pickers and bottom pickers soon become cotton pickers”", d: "Trying to catch the exact turning point is painful, unnecessary work; better to follow the trend.", s: "merrill" },
    { t: "Selling spike / frenzy and hype", d: "Emotional trend endings: a fear-driven selling peak (crash) or a euphoric phase where the market seems unstoppable.", s: "merrill" },
    { t: "“The market is always right”", d: "The market price is the consensus truth of the moment; disputing the price is futile, even if you disagree.", s: "merrill" },
    { t: "ATR (Average True Range)", d: "Average of high-low ranges over a period; a volatility measure of how much the market’s “truth” can change.", s: "merrill" },
    { t: "Panic of 1907", d: "Bankers’ / Rich Man’s Panic: NYSE ≈ −50%; liquidity squeeze, loss of confidence, bucket shops. One stock can affect a whole market.", s: "merrill" },
    { t: "Bucket shop", d: "An early, unregulated form of brokerage house where wild speculation took place (involved in the 1907 panic).", s: "merrill" },
    { t: "3-day swing", d: "Trend indicator: if the price trades below the lowest low of the last 3 days, the trend is down (above the highest high → up).", s: "indic" },
    { t: "Trendline", d: "A line connecting a low to a higher low (support) or a high to a lower high (resistance), extended into the future.", s: "indic" },
    { t: "Trendline break", d: "A break of a trendline: potential sell signal (support line broken) or buy signal (resistance line broken in a downtrend).", s: "indic" },
    { t: "Bias", d: "Preferred direction (long or short) for the week, for which you seek confirmation; it can reduce flexibility.", s: "indic" },
    { t: "3-bar break", d: "Bias method: note the high and low of the last 3 bars; a break above/below signals a potential trend change.", s: "indic" },
    { t: "Candlestick (OHLC)", d: "Bar built from a period’s Open, High, Low and Close, colour-coded according to whether the close is above or below the open.", s: "candles" },
    { t: "Body", d: "Part of the candle between the open and the close.", s: "candles" },
    { t: "Shadow / tail", d: "Part of the candle above and below the body, up to the high and down to the low; shows where power shifted and uncertainty.", s: "candles" },
    { t: "Bulls / bears", d: "Bulls: buyers who want prices higher. Bears: sellers who want prices lower.", s: "candles" },
    { t: "Standard pattern", d: "Candle with a strong close and small shadows: a continuation pattern, with no clue of a reversal.", s: "patterns", c: "standardUp" },
    { t: "Spinning top", d: "Small body and long shadows on each side: a neutral pattern, consolidation, little conviction.", s: "patterns", c: "spinning" },
    { t: "Doji", d: "“The same thing” in Japanese: open = close. A reversal / indecision pattern where bulls and bears meet.", s: "patterns", c: "longdoji" },
    { t: "Long-legged doji", d: "Doji with long shadows on both sides and no body (also called a doji star); strong indecision.", s: "patterns", c: "longdoji" },
    { t: "Gravestone doji", d: "Doji that closes at its low after trying to rise; the “gravestone of the bulls”, associated with a sell signal.", s: "patterns", c: "gravestone" },
    { t: "Dragonfly doji", d: "T-shaped doji: long lower shadow, open/high/close at the same level; often at bottoms (buyers come back strong).", s: "patterns", c: "dragonfly" },
    { t: "Doji star (pattern of three)", d: "Doji between two candles: a strong reversal if confirmed by the next candle (e.g. a close above the high of the candle before).", s: "patterns", c: "dojistar" },
    { t: "Umbrella pattern", d: "Small body, little or no upper shadow, lower shadow 2 to 3 times the body. Hammer at the bottom, hanging man at the top.", s: "patterns", c: "hammer" },
    { t: "Hammer", d: "Umbrella at the bottom of a downtrend: an important bullish reversal, strong demand, good support.", s: "patterns", c: "hammer" },
    { t: "Hanging man", d: "Umbrella at the top of an uptrend: a sign of weakness, to be confirmed by a close below support within the next 3 periods.", s: "patterns", c: "hanging" },
    { t: "Shaven top", d: "Candle with no upper shadow: strong bullish momentum; at the end of a rally it may signal an overextended trend.", s: "patterns", c: "shavenTop" },
    { t: "Shaven bottom", d: "Candle with no lower shadow: strong bearish momentum; after a strong decline it may signal support.", s: "patterns", c: "shavenBottom" },
    { t: "Marubozu", d: "Candle with no shadows at all: bullish (open = low, close = high) or bearish (open = high, close = low); one camp’s total conviction.", s: "patterns", c: "maruUp" },
    { t: "Inverted hammer", d: "Small body at the bottom, long upper shadow, after a decline: a potential bullish reversal, to be confirmed.", s: "patterns", c: "invhammer" },
    { t: "Shooting star", d: "Small body at the bottom, long upper shadow, after a rise: a powerful bearish reversal, only on a new high.", s: "patterns", c: "shooting" },
    { t: "Resistance", d: "Level where selling pressure exceeds buying pressure and stops the price rising.", s: "patterns" },
    { t: "Support", d: "Level where buying pressure exceeds selling pressure and stops the price falling.", s: "patterns" },
    { t: "Engulfing", d: "2-bar pattern in which the current bar’s body engulfs the previous one’s; one of the strongest reversals.", s: "engulf", c: "bullEngulf" },
    { t: "Bullish engulfing", d: "A small bearish candle followed by a large bullish candle engulfing its body: a bullish reversal, strengthened by volume.", s: "engulf", c: "bullEngulf" },
    { t: "Bearish engulfing", d: "A small bullish candle followed by a large bearish candle engulfing its body: possible start of a downtrend.", s: "engulf", c: "bearEngulf" },
    { t: "Stop-loss", d: "A preset order that automatically closes the position if the price reaches a given level, to limit losses.", s: "engulf" },
    { t: "Break-even", d: "Moving the stop-loss to the entry price: the trade can no longer lose.", s: "engulf" },
    { t: "Fake-out / fake-down", d: "False upward (fake-out) or downward (fake-down) breakout: the price tests the extreme then returns into the range.", s: "engulf" },
    { t: "Runner", d: "A trade that keeps going your way for a long time; you let it run with a trailing stop rather than a monetary target.", s: "engulf" },
    { t: "Road map bars", d: "Long bars in a market that has already moved a lot; if the stop is wide, trade smaller.", s: "engulf" },
    { t: "4-bar fractal", d: "Mechanical signal: buy if bar 1 closes above the highs of bars 2 and 4; sell if it closes below the lows of bars 2 and 4.", s: "fractal" },
    { t: "Oscillator", d: "Indicator that moves between two bounds (e.g. 0 to 100) as the market moves.", s: "fractal" },
    { t: "Stochastic", d: "Oscillator comparing the current close with the high-low range over a period.", s: "fractal" },
    { t: "Divergence", d: "Disagreement between price and an oscillator; a warning that needs confirmation (e.g. 4-bar fractal).", s: "fractal" },
    { t: "Bearish regular divergence", d: "Price: higher highs; indicator: lower highs → the trend may reverse down.", s: "fractal" },
    { t: "Bullish regular divergence", d: "Price: lower lows; indicator: higher lows → the trend may reverse up.", s: "fractal" }
  ],
  exos: ["fractal", "threebar", "trendid", "pattern"]
});
