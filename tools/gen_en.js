const GEN = {
  ratio() {
    const t = pick(["pe", "pb", "de", "roi", "roa"]);
    if (t === "pe") {
      const p = rint(20, 240), e = round(rnd(1.5, 12), 2), a = p / e;
      return { title: "P/E ratio", html: `<p>A share trades at <b>$${fmt(p)}</b> and its earnings per share (EPS) are <b>$${fmt(e)}</b>. Calculate its P/E.</p>`, kind: "num", answer: a, unit: "", sol: F("P/E", `= Price / EPS = ${fmt(p)} / ${fmt(e)} = <b>${fmt(a)}</b>`, "Investors pay $" + fmt(a) + " for $1 of earnings.") };
    }
    if (t === "pb") {
      const eq = rint(2, 40) * 100, sh = rint(10, 80), bv = eq / sh, p = round(bv * rnd(0.6, 3), 2), a = p / bv;
      return { title: "P/B ratio", html: `<p>A company has <b>$${fmt(eq, 0)}m</b> of shareholders’ equity (book value) and <b>${sh}m</b> shares. The share price is <b>$${fmt(p)}</b>. Calculate the P/B.</p>`, kind: "num", answer: a, unit: "", sol: F("BVPS", `= ${fmt(eq, 0)} / ${sh} = $${fmt(bv)}`) + F("P/B", `= ${fmt(p)} / ${fmt(bv)} = <b>${fmt(a)}</b>`, a > 1 ? "P/B > 1: the market values the firm above its book value." : "P/B < 1: the market values the firm below its book value.") };
    }
    if (t === "de") {
      const d = rint(50, 900), e = rint(100, 1200), a = d / e;
      return { title: "D/E ratio", html: `<p>Total debt: <b>€${d}m</b>. Shareholders’ equity: <b>€${e}m</b>. Calculate the D/E ratio.</p>`, kind: "num", answer: a, unit: "", sol: F("D/E", `= ${d} / ${e} = <b>${fmt(a)}</b>`, "The higher it is, the more the company relies on debt (leverage, risk).") };
    }
    if (t === "roi") {
      const c = rint(5, 50) * 1000, pr = Math.round(c * rnd(-0.1, 0.6)), a = pr / c * 100;
      return { title: "ROI", html: `<p>You invest <b>€${fmt(c, 0)}</b> and make a net profit of <b>€${fmt(pr, 0)}</b>. Calculate the ROI (in %).</p>`, kind: "num", answer: a, unit: "%", sol: F("ROI", `= Net profit / Cost × 100 = ${fmt(pr, 0)} / ${fmt(c, 0)} × 100 = <b>${fmt(a)}%</b>`) };
    }
    const ni = rint(5, 200), ta = rint(200, 4000), a = ni / ta * 100;
    return { title: "ROA", html: `<p>Net income: <b>$${ni}m</b>. Total assets: <b>$${fmt(ta, 0)}m</b>. Calculate the ROA (in %).</p>`, kind: "num", answer: a, unit: "%", sol: F("ROA", `= Net income / Total assets × 100 = ${ni} / ${fmt(ta, 0)} × 100 = <b>${fmt(a)}%</b>`) };
  },
  dr() {
    const H = pick([0.8, 1, 1.2, 1.5, 2]), L = pick([0.2, 0.3, 0.4, 0.5]), r = pick([0.04, 0.05, 0.08, 0.1, 0.125, 0.2]);
    const D = (H + L) / 2, a = D / r;
    return { title: "Fundamental value D/r", html: `<p>A risky asset pays a dividend of <b>$${fmt(H)}</b> or <b>$${fmt(L)}</b> per period, each with probability ½. The safe asset’s rate is <b>${fmt(r * 100, r * 100 % 1 ? 1 : 0)}%</b>. What is the asset’s fundamental value (infinite horizon)?</p>`, kind: "num", answer: a, unit: "$", sol: F("D", `= (H + L) / 2 = (${fmt(H)} + ${fmt(L)}) / 2 = $${fmt(D, 3)}`) + F("Value", `= D / r = ${fmt(D, 3)} / ${fmt(r, 3)} = <b>$${fmt(a)}</b>`, "In a finite-horizon experiment, the final redemption is set at this value to keep the fundamental value constant.") };
  },
  ballholt() {
    const k = pick([4, 5, 6, 8, 10]), d = pick([0.5, 1, 2]), a = d * k;
    return { title: "Asset with random destruction (Ball & Holt)", html: `<p>At the end of each period, each share has a <b>1/${k}</b> probability of being destroyed. It pays a dividend of <b>$${fmt(d)}</b> per period. For a risk-neutral agent, which final redemption value <b>R</b> keeps the fundamental value <b>constant</b> in every round?</p>`, kind: "num", answer: a, unit: "$", sol: F("Recursion", `V = d + (1 − 1/${k}) × V ⇒ V × (1/${k}) = d ⇒ V = d × ${k} = <b>$${fmt(a)}</b>`, `Check: ${fmt(d)} + (${k - 1}/${k}) × ${fmt(a)} = $${fmt(d + (k - 1) / k * a)}. With k = 6 and d = $1 you get Ball & Holt’s $6.`) };
  },
  dealerspread() {
    const bid = round(rnd(20, 120), 2), sp = pick([0.02, 0.05, 0.1, 0.2]), ask = round(bid + sp, 2), q = pick([500, 1000, 2000, 5000]), a = q * sp;
    return { title: "A dealer’s profit", html: `<p>A dealer quotes <b>bid $${fmt(bid)} / ask $${fmt(ask)}</b>. It buys <b>${fmt(q, 0)}</b> shares from a selling client, then resells them to a buying client without its quotes having moved. What is its profit?</p>`, kind: "num", answer: a, unit: "$", sol: F("Spread", `= ask − bid = ${fmt(ask)} − ${fmt(bid)} = $${fmt(sp)}`) + F("Profit", `= ${fmt(q, 0)} × ${fmt(sp)} = <b>$${fmt(a)}</b>`, "The spread rewards immediacy and inventory risk. Had the price fallen before resale, the dealer could have lost money.") };
  },
  mktcap() {
    const sh = rint(20, 500), p = round(rnd(5, 150), 2);
    if (Math.random() < 0.5) {
      const a = sh * p;
      return { title: "Market capitalisation", html: `<p>A company has <b>${sh}m</b> shares outstanding trading at <b>$${fmt(p)}</b>. What is its market capitalisation (in $m)?</p>`, kind: "num", answer: a, unit: "$m", sol: F("Market cap", `= ${sh}m × ${fmt(p)} = <b>$${fmt(a)}m</b>`) };
    }
    const op = rint(1, 20), cv = rint(1, 30), a = (sh + op + cv) * p;
    return { title: "Fully diluted market capitalisation", html: `<p>A company has <b>${sh}m</b> shares outstanding trading at <b>$${fmt(p)}</b>. Stock options could create <b>${op}m</b> shares and convertible bonds <b>${cv}m</b>. What is the market capitalisation on a fully diluted basis (in $m)?</p>`, kind: "num", answer: a, unit: "$m", sol: F("Diluted shares", `= ${sh} + ${op} + ${cv} = ${sh + op + cv}m`) + F("Diluted cap.", `= ${sh + op + cv} × ${fmt(p)} = <b>$${fmt(a)}m</b>`) };
  },
  portfolio() {
    const sA = pick([20, 25, 30, 35]), sB = pick([25, 30, 35, 40, 45]), rA = pick([8, 10, 12, 15, 20]), rB = pick([12, 15, 18, 25]);
    const w = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8]), rho = pick([-0.5, -0.2, 0, 0.2, 0.4, 0.6, 0.8]);
    const t1 = (w * sA) ** 2, t2 = ((1 - w) * sB) ** 2, t3 = 2 * w * (1 - w) * sA * sB * rho, v = t1 + t2 + t3, a = Math.sqrt(v), ret = w * rA + (1 - w) * rB;
    return { title: "Portfolio risk (Markowitz)", html: `<p>Stock A: return ${rA}%, σ = <b>${sA}%</b>. Stock B: return ${rB}%, σ = <b>${sB}%</b>. Correlation ρ = <b>${fmt(rho, 1)}</b>. The portfolio holds <b>${Math.round(w * 100)}% of A</b> and ${Math.round((1 - w) * 100)}% of B. Calculate the portfolio’s standard deviation σp (in %).</p>`, kind: "num", answer: a, unit: "%", sol: F("σp²", `= (${fmt(w, 1)}×${sA})² + (${fmt(1 - w, 1)}×${sB})² + 2×${fmt(w, 1)}×${fmt(1 - w, 1)}×${sA}×${sB}×${fmt(rho, 1)}`) + F("", `= ${fmt(t1)} + ${fmt(t2)} + ${fmt(t3)} = ${fmt(v)}`) + F("σp", `= √${fmt(v)} = <b>${fmt(a)}%</b>`, `Expected return: ${fmt(ret)}%. Weighted average risk (no diversification): ${fmt(w * sA + (1 - w) * sB)}%.`) };
  },
  rights() {
    const p = round(rnd(3, 20), 2), k = pick([2, 3, 4, 5]), disc = pick([0.15, 0.2, 0.25, 0.3]), s = round(p * (1 - disc), 2);
    const terp = (k * p + s) / (k + 1), right = terp - s, askRight = Math.random() < 0.5;
    return { title: askRight ? "Value of a right (nil paid)" : "Theoretical ex-rights price (TERP)", html: `<p>A share trades at <b>$${fmt(p)}</b>. The company launches a rights issue: <b>1 new share for every ${k}</b> held, at a subscription price of <b>$${fmt(s)}</b>. Assume the funds raised simply add to the company’s value. ${askRight ? "What is the theoretical value of a right (per new share)?" : "What is the theoretical share price after the issue?"}</p>`, kind: "num", answer: askRight ? right : terp, unit: "$", sol: F("TERP", `= (${k} × ${fmt(p)} + 1 × ${fmt(s)}) / (${k} + 1) = ${fmt(k * p + s)} / ${k + 1} = <b>$${fmt(terp, 3)}</b>`, "Same result as (value before + funds raised) / number of shares after.") + F("Right", `= TERP − subscription price = ${fmt(terp, 3)} − ${fmt(s)} = <b>$${fmt(right, 3)}</b>`, `Not $${fmt(p - s)} (= ${fmt(p)} − ${fmt(s)}): dilution must be taken into account.`) };
  },
  exdiv() {
    const p = round(rnd(20, 120), 2), d = round(rnd(0.3, 3), 2), a = p - d;
    return { title: "Ex-dividend price", html: `<p>A share trades at <b>$${fmt(p)}</b> cum-dividend the day before its ex-dividend date. The upcoming dividend is <b>$${fmt(d)}</b>. All else equal, at what price do you expect the ex-dividend open?</p>`, kind: "num", answer: a, unit: "$", sol: F("xd price", `≈ ${fmt(p)} − ${fmt(d)} = <b>$${fmt(a)}</b>`, "On the xd date, the buyer is no longer entitled to the dividend: the price falls by roughly its amount.") };
  },
  taa() {
    const f = pick([100, 150, 200, 250, 500]), w = pick([30, 35, 40, 45]), dw = pick([5, 10, -5, -10]), w2 = w + dw, a = f * dw / 100;
    return { title: "Tactical asset allocation", html: `<p>A global equity fund manages <b>€${f}m</b>. US equities make up <b>${w}%</b> of the benchmark index and the fund is neutral. The allocation committee sets the US weight at <b>${w2}%</b> for the quarter. How much (in €m) must the fund add to US equities? <span class="muted">(negative if it must withdraw)</span></p>`, kind: "num", answer: a, unit: "€m", sol: F("Amount", `= ${f} × (${w2}% − ${w}%) = <b>€${fmt(a)}m</b>`, dw > 0 ? "The fund is overweight the US." : "The fund is underweight the US.") };
  },
  fractal() {
    const mk = (o, c) => [round(o), round(Math.max(o, c) + rnd(0.3, 1.4)), round(Math.min(o, c) - rnd(0.3, 1.4)), round(c)];
    const sc = pick(["buy", "sell", "none"]);
    const o4 = 100 + rnd(-2, 2), b4 = mk(o4, o4 + rnd(-2.2, 2.2));
    const b3 = mk(b4[3] + rnd(-0.4, 0.4), b4[3] + rnd(-2.2, 2.2));
    const b2 = mk(b3[3] + rnd(-0.4, 0.4), b3[3] + rnd(-2.2, 2.2));
    const o1 = b2[3] + rnd(-0.4, 0.4);
    let c1;
    if (sc === "buy") c1 = Math.max(b2[1], b4[1]) + rnd(0.2, 1.4);
    else if (sc === "sell") c1 = Math.min(b2[2], b4[2]) - rnd(0.2, 1.4);
    else c1 = Math.abs(b4[1] - b2[1]) > 0.5 ? (b2[1] + b4[1]) / 2 : (b2[1] + b2[2]) / 2;
    const b1 = mk(o1, c1);
    const ok = sc === "buy" ? 0 : sc === "sell" ? 1 : 2;
    const bars = [b4, b3, b2, b1];
    const tbl = `<table class="datatable"><tr><th>Bar</th><th>Open</th><th>High</th><th>Low</th><th>Close</th></tr>${bars.map((b, i) => `<tr><td>${4 - i}${i === 3 ? " (current)" : ""}</td><td>${fmt(b[0])}</td><td>${fmt(b[1])}</td><td>${fmt(b[2])}</td><td>${fmt(b[3])}</td></tr>`).join("")}</table>`;
    const buy = b1[3] > b2[1] && b1[3] > b4[1], sell = b1[3] < b2[2] && b1[3] < b4[2];
    const sol = `<p>Close of bar 1 = <b>${fmt(b1[3])}</b>. Buy if it exceeds High(2) = ${fmt(b2[1])} <b>and</b> High(4) = ${fmt(b4[1])} → ${buy ? "yes" : "no"}. Sell if it is below Low(2) = ${fmt(b2[2])} <b>and</b> Low(4) = ${fmt(b4[2])} → ${sell ? "yes" : "no"}.</p><p><b>Answer: ${["buy signal", "sell signal", "no signal"][ok]}.</b></p>`;
    return { title: "4-bar fractal", html: `<p>Here are the last 4 candles (from the oldest, 4, to the current one, 1). Does the 4-bar fractal give a signal?</p><div class="figbox">${candleSVG(bars, { w: 26, gap: 18, h: 150, labels: ["4", "3", "2", "1"] })}</div><div class="tablewrap">${tbl}</div>`, kind: "choice", choices: ["Buy signal", "Sell signal", "No signal"], answer: ok, sol };
  },
  threebar() {
    const base = rint(80, 160) + rnd(0, 1);
    const bars = [0, 1, 2].map(() => { const m = base + rnd(-3, 3), hi = m + rnd(0.8, 2.5), lo = m - rnd(0.8, 2.5); return [round(hi), round(lo)]; });
    const HH = Math.max(...bars.map(b => b[0])), LL = Math.min(...bars.map(b => b[1]));
    const sc = pick([0, 1, 2]);
    const px = round(sc === 0 ? HH + rnd(0.2, 1.5) : sc === 1 ? LL - rnd(0.2, 1.5) : LL + (HH - LL) * rnd(0.25, 0.75));
    const tbl = `<table class="datatable"><tr><th>Week</th><th>High</th><th>Low</th></tr>${bars.map((b, i) => `<tr><td>W−${3 - i}</td><td>${fmt(b[0])}</td><td>${fmt(b[1])}</td></tr>`).join("")}<tr><td><b>Current price</b></td><td colspan="2"><b>${fmt(px)}</b></td></tr></table>`;
    return { title: "3-bar break (weekly bias)", html: `<p>It is Sunday evening and you are preparing the week on the EUR/USD weekly chart (in pips ×100 for simplicity). Which signal does the 3-bar break method give?</p><div class="tablewrap">${tbl}</div>`, kind: "choice", choices: ["Break of the high: long bias", "Break of the low: short bias", "No break: no signal"], answer: sc, sol: `<p>High of the 3 bars = <b>${fmt(HH)}</b>; low of the 3 bars = <b>${fmt(LL)}</b>. Current price = ${fmt(px)} → ${sc === 0 ? "above the high: bullish signal." : sc === 1 ? "below the low: bearish signal." : "in between: no signal."}</p>` };
  },
  trendid() {
    const SC = {
      up: { p: [10, 15, 12, 17.5, 14.5, 20, 17, 22.5], a: 0, t: "The lows (1, 3, 5, 7) rise and so do the highs (2, 4, 6, 8): higher highs and higher lows = uptrend." },
      down: { p: [24, 19, 21.5, 16.5, 19, 14, 16.5, 11.5], a: 1, t: "The highs (1, 3, 5, 7) fall and so do the lows (2, 4, 6, 8): lower highs and lower lows = downtrend." },
      warn: { p: [10, 15, 12.5, 19, 16, 18, 14, 16.2], a: 2, t: "After the rise (high 4, low 5), point 6 is a lower high and point 7 a lower low. But the price (point 8) has not moved back below point 7: it is a WARNING, the uptrend is not yet broken (perhaps an ABCD)." },
      conf: { p: [10, 15, 12.5, 19, 16, 18, 14, 16.2, 12.5], a: 3, t: "Lower high (6), lower low (7), then the price (9) moves below the lower low at point 7: the up → down trend change is confirmed." },
      range: { p: [12, 17, 12.4, 16.7, 11.8, 17.2, 12.3, 16.8], a: 4, t: "Highs and lows oscillate in the same band, with no orderly sequence of higher or lower highs / lows: a ranging market." }
    };
    const key = pick(Object.keys(SC)), sc = SC[key], s = rnd(0.8, 1.4), off = rint(20, 150);
    const pts = sc.p.map(v => round(off + v * s + rnd(-0.2, 0.2) * s));
    return { title: "Reading the trend", html: `<p>The numbered points are the successive highs and lows (swings); the orange point is the current price. How would you describe the situation?</p><div class="figbox">${zigzagSVG(pts)}</div><p class="small muted">Values: ${pts.map((v, i) => `${i + 1} = ${fmt(v)}`).join(" · ")}</p>`, kind: "choice", choices: ["Uptrend", "Downtrend", "Warning: no trend change yet", "Trend change confirmed (up → down)", "Range"], answer: sc.a, sol: `<p>${sc.t}</p>` };
  },
  pattern() {
    const N = { standardUp: "Standard pattern", spinning: "Spinning top", longdoji: "Long-legged doji", gravestone: "Gravestone doji", dragonfly: "Dragonfly doji", dojistar: "Doji star (pattern of three)", hammer: "Hammer", hanging: "Hanging man", shavenTop: "Shaven top", shavenBottom: "Shaven bottom", maruUp: "Bullish marubozu", maruDown: "Bearish marubozu", invhammer: "Inverted hammer", shooting: "Shooting star", bullEngulf: "Bullish engulfing", bearEngulf: "Bearish engulfing" };
    const keys = Object.keys(N), k = pick(keys);
    const choices = shuffle([k, ...shuffle(keys.filter(x => x !== k)).slice(0, 3)]);
    const ctx = CANDLES[k].length > 1 ? "The candles on the left give the context; identify the pattern formed by the last candle(s)." : "Identify the pattern.";
    const def = CH.ch3.defs.find(d => d.c === k && d.t.toLowerCase().startsWith(N[k].split(" ")[0].toLowerCase())) || CH.ch3.defs.find(d => d.c === k);
    return { title: "Recognising a candlestick", html: `<p>${ctx}</p><div class="figbox">${candleSVG(CANDLES[k], { w: 26, gap: 14, h: 140 })}</div>`, kind: "choice", choices: choices.map(x => N[x]), answer: choices.indexOf(k), sol: `<p><b>${N[k]}</b>${def ? ": " + esc(def.d) : ""}</p>` };
  },
  /* ----- chapter 4 ----- */
  eps4() {
    const ni = rint(800, 6000), sh = rint(200, 2000), opt = rint(5, 80), exc = rint(20, 300), dps = round(rnd(0.2, 0.6) * ni / (sh + opt), 2);
    const basic = ni / sh, dil = ni / (sh + opt), adj = (ni + exc) / (sh + opt);
    const t = pick(["dil", "adj", "payout", "cover"]);
    const head = `<p>Net income: <b>$${fmt(ni, 0)}m</b> (after <b>$${exc}m</b> of exceptional charges). Weighted average number of shares: <b>${sh}m</b>; with stock options, <b>${sh + opt}m</b> on a diluted basis. Dividend per share: <b>$${fmt(dps)}</b>.</p>`;
    const base = F("Basic EPS", `= ${fmt(ni, 0)} / ${sh} = $${fmt(basic)}`) + F("Diluted EPS", `= ${fmt(ni, 0)} / ${sh + opt} = $${fmt(dil)}`);
    if (t === "dil") return { title: "Diluted EPS", html: head + `<p>Calculate diluted EPS (exceptional items included).</p>`, kind: "num", answer: dil, unit: "$", sol: base + `<p class="small muted">Diluted EPS includes the shares stock options would create: it is always ≤ basic EPS.</p>` };
    if (t === "adj") return { title: "Diluted EPS excluding exceptional items", html: head + `<p>Calculate diluted EPS <b>excluding exceptional items</b>.</p>`, kind: "num", answer: adj, unit: "$", sol: F("Adjusted income", `= ${fmt(ni, 0)} + ${exc} = $${fmt(ni + exc, 0)}m`) + F("Adjusted diluted EPS", `= ${fmt(ni + exc, 0)} / ${sh + opt} = <b>$${fmt(adj)}</b>`, "As for Wal-Mart 2008: 12,884 / 4,072 = $3.16 vs $3.13.") };
    if (t === "payout") return { title: "Dividend payout ratio", html: head + `<p>Calculate the dividend payout ratio from diluted EPS (in %).</p>`, kind: "num", answer: dps / dil * 100, unit: "%", sol: base + F("Payout", `= DPS / EPS = ${fmt(dps)} / ${fmt(dil)} × 100 = <b>${fmt(dps / dil * 100)}%</b>`) };
    return { title: "Dividend cover", html: head + `<p>Calculate the dividend cover from diluted EPS.</p>`, kind: "num", answer: dil / dps, unit: "×", sol: base + F("Cover", `= EPS / DPS = ${fmt(dil)} / ${fmt(dps)} = <b>${fmt(dil / dps)}×</b>`, "It is the inverse of the payout ratio.") };
  },
  ratios4() {
    const sales = rint(2000, 20000), margin = rnd(0.02, 0.12), ni = Math.round(sales * margin), ta = Math.round(sales * rnd(0.5, 1.6)), eq = Math.round(ta * rnd(0.25, 0.6));
    const ca = Math.round(ta * rnd(0.2, 0.45)), inv = Math.round(ca * rnd(0.2, 0.6)), cl = Math.round(ca * rnd(0.6, 1.6));
    const op = Math.round(ni * rnd(1.4, 2)), intr = Math.max(1, Math.round(op / rnd(1.5, 12)));
    const tbl = `<div class="tablewrap"><table class="datatable"><tr><th>Item</th><th>$m</th></tr><tr><td>Sales</td><td>${fmt(sales, 0)}</td></tr><tr><td>Operating profit</td><td>${fmt(op, 0)}</td></tr><tr><td>Interest expense</td><td>${fmt(intr, 0)}</td></tr><tr><td>Net income</td><td>${fmt(ni, 0)}</td></tr><tr><td>Total assets</td><td>${fmt(ta, 0)}</td></tr><tr><td>Shareholders’ equity</td><td>${fmt(eq, 0)}</td></tr><tr><td>Current assets</td><td>${fmt(ca, 0)}</td></tr><tr><td>of which inventory</td><td>${fmt(inv, 0)}</td></tr><tr><td>Current liabilities</td><td>${fmt(cl, 0)}</td></tr></table></div>`;
    const R = {
      current: ["Current ratio", ca / cl, "", F("Current ratio", `= ${fmt(ca, 0)} / ${fmt(cl, 0)} = <b>${fmt(ca / cl)}</b>`, "< 1: worrying in heavy engineering, sometimes a sign of efficiency for a fast-turnover retailer.")],
      quick: ["Quick ratio", (ca - inv) / cl, "", F("Quick ratio", `= (${fmt(ca, 0)} − ${fmt(inv, 0)}) / ${fmt(cl, 0)} = <b>${fmt((ca - inv) / cl)}</b>`, "Excludes inventory, which can be hard to turn into cash quickly.")],
      roe: ["ROE (%)", ni / eq * 100, "%", F("ROE", `= ${fmt(ni, 0)} / ${fmt(eq, 0)} × 100 = <b>${fmt(ni / eq * 100)}%</b>`, "Book equity, not market capitalisation.")],
      rota: ["ROTA (%)", ni / ta * 100, "%", F("Net margin", `= ${fmt(ni, 0)} / ${fmt(sales, 0)} = ${fmt(ni / sales * 100)}%`) + F("Asset turnover", `= ${fmt(sales, 0)} / ${fmt(ta, 0)} = ${fmt(sales / ta)}`) + F("ROTA", `= margin × turnover = <b>${fmt(ni / ta * 100)}%</b>`)],
      cover: ["Interest cover", op / intr, "×", F("Interest cover", `= ${fmt(op, 0)} / ${fmt(intr, 0)} = <b>${fmt(op / intr)}×</b>`, op / intr < 2 ? "Close to 1: a dangerous situation." : "Wal-Mart 2008: 10.")]
    };
    const k = pick(Object.keys(R)), [lab, ans, unit, sol] = R[k];
    return { title: "Financial ratios", html: `<p>Extract from a company’s accounts:</p>${tbl}<p>Calculate: <b>${lab}</b>.</p>`, kind: "num", answer: ans, unit, sol };
  },
  gordon() {
    const d0 = round(rnd(1, 8), 2), g = pick([0.02, 0.03, 0.04, 0.05, 0.06, 0.07, 0.08]), re = round(g + pick([0.02, 0.03, 0.04, 0.05, 0.06]), 2), d1 = d0 * (1 + g), S = d1 / (re - g);
    if (Math.random() < 0.6) return { title: "Gordon growth model", html: `<p>A company has just paid a dividend of <b>$${fmt(d0)}</b>. Perpetual growth of <b>${fmt(g * 100, 0)}%</b> a year is expected. The required return is <b>${fmt(re * 100, 0)}%</b>. What is the fair value of the share?</p>`, kind: "num", answer: S, unit: "$", sol: F("d₁", `= ${fmt(d0)} × ${fmt(1 + g)} = $${fmt(d1, 3)}`) + F("S₀", `= d₁ / (rₑ − g) = ${fmt(d1, 3)} / (${fmt(re)} − ${fmt(g)}) = <b>$${fmt(S)}</b>`, "Classic trap: using d₀ instead of d₁.") };
    const P = round(S * rnd(0.8, 1.2), 2), imp = d1 / P + g;
    return { title: "Implied return", html: `<p>Last dividend paid: <b>$${fmt(d0)}</b>; expected perpetual growth: <b>${fmt(g * 100, 0)}%</b>. The share trades at <b>$${fmt(P)}</b>. What is the implied return (in %)? Is it a bargain if the required return is ${fmt(re * 100, 0)}%?</p>`, kind: "num", answer: imp * 100, unit: "%", sol: F("Implied return", `= d₁ / P + g = ${fmt(d1, 3)} / ${fmt(P)} + ${fmt(g)} = <b>${fmt(imp * 100)}%</b>`, imp > re ? `Above the required ${fmt(re * 100, 0)}%: the share looks cheap (like DDM Inc. at $120: 12.5% > 12%).` : `Below the required ${fmt(re * 100, 0)}%: the share looks expensive.`) };
  },
  twostage() {
    const d0 = round(rnd(2, 6), 2), g1 = pick([0.08, 0.1, 0.12, 0.15]), n = pick([3, 4, 5]), g2 = pick([0.03, 0.04, 0.05, 0.06]), re = pick([0.1, 0.11, 0.12]);
    let pv = 0, d = d0; const rows = [];
    for (let t = 1; t <= n; t++) { d = d * (1 + g1); const p = d / (1 + re) ** t; pv += p; rows.push([t, d, p]); }
    const tv = d * (1 + g2) / (re - g2), pvtv = tv / (1 + re) ** n, S = pv + pvtv;
    return { title: "Two-stage DDM", html: `<p>Last dividend: <b>$${fmt(d0)}</b>. Growth of <b>${fmt(g1 * 100, 0)}%</b> for <b>${n} years</b>, then <b>${fmt(g2 * 100, 0)}%</b> in perpetuity. Required return: <b>${fmt(re * 100, 0)}%</b>. What is the share’s fair value today?</p>`, kind: "num", answer: S, unit: "$", sol: `<div class="tablewrap"><table class="datatable"><tr><th>Year</th><th>Dividend</th><th>PV at ${fmt(re * 100, 0)}%</th></tr>${rows.map(r => `<tr><td>${r[0]}</td><td>${fmt(r[1])}</td><td>${fmt(r[2])}</td></tr>`).join("")}<tr><td colspan="2">Total</td><td>${fmt(pv)}</td></tr></table></div>` + F("Terminal value year " + n, `= ${fmt(d)} × ${fmt(1 + g2)} / (${fmt(re)} − ${fmt(g2)}) = $${fmt(tv)}`) + F("PV of terminal value", `= ${fmt(tv)} / ${fmt(1 + re)}^${n} = $${fmt(pvtv)}`) + F("S₀", `= ${fmt(pv)} + ${fmt(pvtv)} = <b>$${fmt(S)}</b>`, "The method of the DDM Inc. example: 22.44 + 73.68 = $96.12.") };
  },
  capm() {
    const rf = pick([2, 3, 4, 5, 6]), mrp = pick([3, 4, 4.5, 5, 6]);
    if (Math.random() < 0.55) {
      const b = pick([0.5, 0.7, 0.8, 1, 1.2, 1.5, 2]), r = rf + b * mrp;
      return { title: "CAPM: required return", html: `<p>Risk-free rate: <b>${fmt(rf, 1)}%</b>. Market risk premium: <b>${fmt(mrp, 1)}%</b>. The share’s beta: <b>${fmt(b, 1)}</b>. What is the required return (in %)?</p>`, kind: "num", answer: r, unit: "%", sol: F("rₐ", `= r_f + β(r_m − r_f) = ${fmt(rf, 1)} + ${fmt(b, 1)} × ${fmt(mrp, 1)} = <b>${fmt(r)}%</b>`, b > 1 ? "β > 1: the security amplifies the market." : b < 1 ? "β < 1: the security reduces a portfolio’s risk." : "β = 1: the market return.") };
    }
    const w = pick([0.2, 0.3, 0.4, 0.5, 0.6]), b1 = pick([0.6, 0.8, 1.2, 1.5]), b2 = pick([0.5, 0.9, 1.1, 1.8]), bp = w * b1 + (1 - w) * b2, r = rf + bp * mrp;
    return { title: "CAPM: portfolio beta", html: `<p>Portfolio: <b>${Math.round(w * 100)}%</b> in a share with beta <b>${fmt(b1, 1)}</b> and ${Math.round((1 - w) * 100)}% in a share with beta <b>${fmt(b2, 1)}</b>. r_f = ${fmt(rf, 1)}%, risk premium = ${fmt(mrp, 1)}%. What is the portfolio’s required return (in %)?</p>`, kind: "num", answer: r, unit: "%", sol: F("Portfolio β", `= ${fmt(w, 1)} × ${fmt(b1, 1)} + ${fmt(1 - w, 1)} × ${fmt(b2, 1)} = ${fmt(bp)}`, "Weighted average of the betas.") + F("r", `= ${fmt(rf, 1)} + ${fmt(bp)} × ${fmt(mrp, 1)} = <b>${fmt(r)}%</b>`) };
  },
  wacc() {
    const ke = pick([8, 9, 10, 11, 12]), kd = pick([4, 5, 6, 7]), t = pick([25, 30, 33]), we = pick([0.5, 0.6, 0.65, 0.7, 0.8]);
    const kdn = kd * (1 - t / 100), w = ke * we + kdn * (1 - we);
    return { title: "WACC", html: `<p>Cost of equity: <b>${ke}%</b>. Cost of debt: <b>${kd}%</b>. Tax rate: <b>${t}%</b>. Equity: <b>${Math.round(we * 100)}%</b> of the market value of capital, debt: ${Math.round((1 - we) * 100)}%. Calculate the WACC (in %).</p>`, kind: "num", answer: w, unit: "%", sol: F("Effective cost of debt", `= ${kd}% × (1 − ${t}%) = ${fmt(kdn)}%`, "Interest is tax-deductible.") + F("WACC", `= ${ke} × ${fmt(we, 2)} + ${fmt(kdn)} × ${fmt(1 - we, 2)} = <b>${fmt(w)}%</b>`, "Course example: 10 × 0.65 + 4.2 × 0.35 = 8%.") };
  },
  fcff() {
    const sales = rint(20, 80) * 100, cogs = Math.round(sales * rnd(0.45, 0.6)), sga = Math.round(sales * rnd(0.15, 0.25)), ebitda = sales - cogs - sga, da = Math.round(ebitda * rnd(0.1, 0.3)), ebit = ebitda - da;
    const t = pick([0.25, 0.3]), tax = Math.round(ebit * t), capex = Math.round(ebitda * rnd(0.15, 0.35)), dwc = Math.round(ebitda * rnd(0.02, 0.1)), f = ebitda - tax - capex - dwc;
    return { title: "Free cash flow to the firm", html: `<div class="tablewrap"><table class="datatable"><tr><th>Item</th><th>$m</th></tr><tr><td>Sales</td><td>${fmt(sales, 0)}</td></tr><tr><td>Cost of goods sold</td><td>${fmt(cogs, 0)}</td></tr><tr><td>SG&amp;A</td><td>${fmt(sga, 0)}</td></tr><tr><td>Depreciation and amortization</td><td>${fmt(da, 0)}</td></tr><tr><td>Capital expenditure (CapEx)</td><td>${fmt(capex, 0)}</td></tr><tr><td>Increase in working capital</td><td>${fmt(dwc, 0)}</td></tr></table></div><p>Tax rate: <b>${t * 100}%</b> of EBIT. Calculate the FCFF (in $m).</p>`, kind: "num", answer: f, unit: "$m", sol: F("EBITDA", `= ${fmt(sales, 0)} − ${fmt(cogs, 0)} − ${fmt(sga, 0)} = ${fmt(ebitda, 0)}`) + F("EBIT", `= ${fmt(ebitda, 0)} − ${fmt(da, 0)} = ${fmt(ebit, 0)}; tax = ${fmt(tax, 0)}`) + F("FCFF", `= ${fmt(ebitda, 0)} − ${fmt(tax, 0)} − ${fmt(capex, 0)} − ${fmt(dwc, 0)} = <b>$${fmt(f, 0)}m</b>`, "Same structure as the course example: 800 − 210 − 200 − 40 = 350.") };
  },
  evebitda() {
    const ebitda = rint(50, 600), mult = pick([6, 7, 8, 9, 10, 12]), debt = Math.round(ebitda * rnd(0.5, 3)), sh = rint(20, 200), ev = ebitda * mult, eqv = ev - debt;
    return { title: "Valuation by EV/EBITDA", html: `<p>For an IPO, forecast EBITDA is <b>$${ebitda}m</b>. Comparable companies trade at <b>${mult} times</b> EBITDA. The company has <b>$${debt}m</b> of debt and <b>${sh}m</b> shares. What is the theoretical value of one share?</p>`, kind: "num", answer: eqv / sh, unit: "$", sol: F("Enterprise value", `= ${ebitda} × ${mult} = $${fmt(ev, 0)}m`) + F("Equity", `= EV − debt = ${fmt(ev, 0)} − ${debt} = $${fmt(eqv, 0)}m`) + F("Per share", `= ${fmt(eqv, 0)} / ${sh} = <b>$${fmt(eqv / sh)}</b>`, "EBITDA pays lenders and shareholders: apply it to total value, then subtract the debt.") };
  }
};
