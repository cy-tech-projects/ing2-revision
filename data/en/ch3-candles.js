/* Chapter 3: candlestick revision sheet (“Candlestick sheet” tab), English.
   Candles: [open, high, low, close]. The contexts added here extend CANDLES (defined in ch3.js). */
(function () {
  const UP = [[10, 12.2, 9.6, 12], [12, 14.3, 11.6, 14], [14, 16.4, 13.7, 16.2]];
  const DOWN = [[20, 20.3, 17.8, 18], [18, 18.2, 15.7, 16], [16, 16.3, 13.6, 13.8]];
  Object.assign(CANDLES, {
    standardBoth: [[10, 20.6, 9.6, 20], [20, 20.4, 9.4, 10]],
    standardUpCtx: [...UP, [16.2, 18.6, 15.9, 18.4]],
    spinningCtx: [...UP, [16.5, 19.2, 14.4, 16.9]],
    longdojiCtx: [...UP, [16.6, 19.3, 14, 16.6]],
    gravestoneCtx: [...UP, [16.4, 20, 16.3, 16.4]],
    dragonflyCtx: [...DOWN, [13.6, 13.7, 10, 13.6]],
    shavenTopCtx: [...UP, [16.2, 18.5, 15.4, 18.5]],
    shavenBottomCtx: [...DOWN, [13.8, 14.7, 11.6, 11.6]],
    maruUpCtx: [...UP, [16.2, 19.6, 16.2, 19.6]],
    maruDownCtx: [...DOWN, [13.8, 15.4, 13.6, 15.2], [15.2, 15.2, 11, 11]],
    fractalBuy: [[12, 13, 11, 11.5], [11.5, 12, 10, 10.4], [10.4, 12.4, 10.2, 12.2], [12.2, 13.8, 12, 13.6]],
    fractalSell: [[14, 15, 13, 14.6], [14.6, 16, 14.4, 15.6], [15.6, 15.8, 13.6, 13.8], [13.8, 14, 12.2, 12.4]]
  });
})();

/* kind: cont = continuation · up = bullish reversal · down = bearish reversal · indec = indecision · meca = mechanical signal */
const CANDLE_SHEET = [
  {
    id: "standard", num: "1", n: "Standard pattern", en: "Strong-close candle", kind: "cont", solo: "standardBoth", ctx: "standardUpCtx", img: "c3-p095",
    forme: "Long body, strong close, small shadows on each side. Green/blue: close well above the open; red: well below.",
    repr: "The dominant camp (buyers if green, sellers if red) controlled the session from start to finish.",
    ctx_t: "Anywhere within a trend.",
    signal: "Continuation: the market keeps doing what it is already doing (green → up, red → down). Gives no clue of a reversal.",
    trade: "Stay with the trend; don’t look for a turning point in it.",
    piege: "Don’t confuse it with the marubozu (no shadows) or the shaven top/bottom (one shadow missing)."
  },
  {
    id: "spinning", num: "2", n: "Spinning top", en: "Spinning top", kind: "indec", solo: "spinning", ctx: "spinningCtx", img: "c3-p097",
    forme: "Small body in the middle, long shadows on both sides. The colour matters little.",
    repr: "Neither buyers nor sellers won: little directional conviction, consolidation.",
    ctx_t: "After an up or down trend: warns of a pause or of exhaustion.",
    signal: "Neutral. After a long rise it is a sign of weakness, but not a sell signal in itself.",
    trade: "To short after a rise: wait for the price to trade BELOW the spinning top’s low (confirmation).",
    piege: "A doji has no body (open = close); a spinning top has a small body."
  },
  {
    id: "longdoji", num: "3a", n: "Long-legged doji", en: "Also called a doji star", kind: "indec", solo: "longdoji", ctx: "longdojiCtx", img: "c3-p104",
    forme: "Open = close (no body, just a horizontal line) and long upper and lower shadows: a cross.",
    repr: "“Doji” = “the same thing” in Japanese: the zone where bulls and bears meet. Total indecision after a turbulent session.",
    ctx_t: "Mainly after a trend: a potential reversal pattern.",
    signal: "Indecision; a warning signal, not yet a reversal.",
    trade: "If you are long: raise the stop just below the doji’s low, take (some) profits or wait for more information. No immediate short.",
    piege: "To go short, the course prefers the gravestone doji. Spinning top = small body; doji = no body."
  },
  {
    id: "gravestone", num: "3b", n: "Gravestone doji", en: "Gravestone doji", kind: "down", solo: "gravestone", ctx: "gravestoneCtx", img: "c3-p108",
    forme: "Upside-down “T”: open, close and low at the same level, at the bottom; long upper shadow.",
    repr: "Buyers pushed the price up, then the market rejected that level and closed at the low: the “gravestone of the bulls”.",
    ctx_t: "After a rise, often under a resistance.",
    signal: "Associated with a sell signal. Three scenarios: small setback then a resumption (unlikely), a move into a range (more likely), a top at least temporary (more likely).",
    trade: "Confirmation: the market trades below the gravestone’s low. If the price breaks that low, the weakness is confirmed.",
    piege: "It is the exact opposite of the dragonfly doji. Context matters: a gravestone in the middle of a range means little."
  },
  {
    id: "dragonfly", num: "3c", n: "Dragonfly doji", en: "Dragonfly doji", kind: "up", solo: "dragonfly", ctx: "dragonflyCtx", img: "c3-p111",
    forme: "“T” shape: open, high and close at the same level, at the top; long lower shadow.",
    repr: "Sellers pushed the price sharply lower during the session, then buyers came back strong and brought the price back to the open.",
    ctx_t: "Often at market bottoms, at support, after a decline.",
    signal: "Potential bullish reversal. “Sellers tried to take control, buyers came back strong.” After a rise it may instead signal buyers losing strength: context decides.",
    trade: "Buy with a stop just below the dragonfly’s low (if it breaks, the setup has failed). Many wait for a confirmation candle (a bullish close above).",
    piege: "It is the opposite of the gravestone. Don’t confuse it with the hammer, which has a small body."
  },
  {
    id: "dojistar", num: "3d", n: "Doji star (pattern of three)", en: "Three-candle doji pattern", kind: "up", solo: "dojistar", ctx: "dojistar", img: "c3-p115",
    forme: "Three candles: one in the direction of the trend, a doji, then one in the opposite direction.",
    repr: "The trend stalls (doji = indecision), then the opposite camp takes over in the very next session.",
    ctx_t: "At tops and bottoms, after a pronounced trend.",
    signal: "One of the strongest reversals. Bullish version: the candle AFTER the doji closes above the high of the candle BEFORE the doji → a rise is likely (bearish version: the reverse).",
    trade: "Don’t look at the doji alone: wait for the 3rd candle to confirm.",
    piege: "It is a “pattern of three”: without the confirming candle, it is just a doji."
  },
  {
    id: "hammer", num: "4a", n: "Hammer", en: "Umbrella pattern", kind: "up", solo: "hammer", ctx: "hammer", img: "c3-p123",
    forme: "Small body at the top of the candle, little or no upper shadow, lower shadow 2 to 3 times as long as the body. The body’s colour matters little.",
    repr: "The market fell sharply during the session, then strong buying pressure brought it back up: it has found support.",
    ctx_t: "At the bottom of a decline.",
    signal: "An important bullish reversal pattern: strong demand, a good support level.",
    trade: "Buy with a stop below the low of the long shadow; a confirmation candle strengthens the signal.",
    piege: "Same shape as the hanging man: only the context (bottom or top) changes the name and the meaning."
  },
  {
    id: "hanging", num: "4b", n: "Hanging man", en: "Umbrella pattern", kind: "down", solo: "hanging", ctx: "hanging", img: "c3-p121",
    forme: "Exactly the hammer’s shape: small body at the top, long lower shadow (2 to 3 times the body), little or no upper shadow.",
    repr: "At the top of a rise, the market shows signs of weakness: it aggressively tests lower during the session, even though it closes well above its low.",
    ctx_t: "At the top of a rise.",
    signal: "A potential bearish reversal, but one that requires confirmation.",
    trade: "Confirmation: a close below support within the next three periods, or a trendline break.",
    piege: "Don’t sell on the hanging man alone. Hammer = same shape at the bottom."
  },
  {
    id: "shavenTop", num: "5", n: "Shaven top", en: "No upper shadow", kind: "cont", solo: "shavenTop", ctx: "shavenTopCtx", img: "c3-p124",
    forme: "No upper shadow: the session’s high equals the close (or the open). A lower shadow exists.",
    repr: "Bullish momentum: buyers stayed in control up to the top of the session. A close at the high near resistance: buyers are trying to break it.",
    ctx_t: "In a rise; at the end of a long rally, the trend may be overextended.",
    signal: "A continuation pattern, less important; it may indicate resistance if it appears after a strong rise.",
    trade: "Use with a confirmation candle; it does not signal a reversal on its own.",
    piege: "Marubozu = NO shadows; shaven top = only no upper shadow."
  },
  {
    id: "shavenBottom", num: "6", n: "Shaven bottom", en: "No lower shadow", kind: "cont", solo: "shavenBottom", ctx: "shavenBottomCtx", img: "c3-p124",
    forme: "No lower shadow: the session’s low equals the close (or the open). An upper shadow exists.",
    repr: "Bearish momentum: sellers dominated the session right to the end.",
    ctx_t: "In a decline; after a long fall, the trend may be overextended and support near.",
    signal: "A continuation pattern, less important; it may indicate support if it appears after a strong decline.",
    trade: "More reliable if the next candle confirms (e.g. a shaven bottom followed by a bullish candle after a decline).",
    piege: "Bearish marubozu = no shadow at all."
  },
  {
    id: "maruUp", num: "7", n: "Bullish marubozu", en: "Bullish marubozu", kind: "cont", solo: "maruUp", ctx: "maruUpCtx", img: "c3-p132",
    forme: "A single full candle with no shadow at all: open = low, close = high.",
    repr: "Total conviction: buyers controlled the session from start to finish.",
    ctx_t: "Start or confirmation of a rise; very common on short-term charts after an economic release.",
    signal: "Confirmation of an uptrend or the start of a rise.",
    trade: "Long positions can be considered, especially after a pullback or at support.",
    piege: "Standard pattern = small shadows; marubozu = no shadows."
  },
  {
    id: "maruDown", num: "7", n: "Bearish marubozu", en: "Bearish marubozu", kind: "cont", solo: "maruDown", ctx: "maruDownCtx", img: "c3-p135",
    forme: "A single full candle with no shadow at all: open = high, close = low.",
    repr: "Sellers’ total conviction: “there is nothing but selling pressure on this candle”.",
    ctx_t: "Start or confirmation of a decline; typically after a failed rebound in a downtrend.",
    signal: "Confirmation of a downtrend: a strong sell-short signal, especially after a rally or at resistance.",
    trade: "Short positions can be considered, stop above the high.",
    piege: "Shaven bottom = an upper shadow exists; marubozu = none."
  },
  {
    id: "invhammer", num: "8a", n: "Inverted hammer", en: "Inverted hammer", kind: "up", solo: "invhammer", ctx: "invhammer", img: "c3-p136",
    forme: "The opposite of the umbrella: small body at the bottom (open ≈ close), long upper shadow, little or no lower shadow.",
    repr: "After a decline, buyers tried to push the price higher; they could not hold, but the market finds a support zone.",
    ctx_t: "After a decline, at support.",
    signal: "Potential bullish reversal, to be confirmed.",
    trade: "Buy signal if the next candle confirms (a bullish close above the inverted hammer).",
    piege: "Same shape as the shooting star: only the context (after a decline or a rise) changes the meaning."
  },
  {
    id: "shooting", num: "8b", n: "Shooting star", en: "Shooting star", kind: "down", solo: "shooting", ctx: "shooting", img: "c3-p136",
    forme: "Same shape as the inverted hammer: small body at the bottom, long upper shadow, little or no lower shadow.",
    repr: "Buyers pushed the price to a new high, then sellers took back control and drove the price back near the open.",
    ctx_t: "After a rise, ideally on a new high or at resistance.",
    signal: "A powerful bearish reversal… only if it forms on a new high.",
    trade: "Sell / short signal if the next candle confirms (a bearish close below the shooting star).",
    piege: "Without a new high, the signal is weak. Inverted hammer = same shape after a decline."
  },
  {
    id: "bullEngulf", num: "2 bars", n: "Bullish engulfing", en: "Bullish engulfing", kind: "up", solo: "bullEngulf", ctx: "bullEngulf", img: "c3-p144",
    forme: "Two candles: a small bearish candle, then a large bullish candle whose BODY entirely engulfs the body of the previous one (shadows matter little).",
    repr: "Sellers were in charge, then strong buying pressure turned the session around and recovered all the lost ground: sentiment shifts.",
    ctx_t: "After a decline or pullback; more reliable at support, when oversold, with more volume on the 2nd candle. A prior trend is needed.",
    signal: "One of the strongest 2-bar reversals. The larger the 2nd candle relative to the 1st, the stronger the signal.",
    trade: "Aggressive entry (anticipate), normal (at the close or next open) or cautious (order above the high of the engulfing bar). Stop below its low. Then stop to break-even, trailing stop, exit on signals (look for a “runner”).",
    piege: "On a daily chart, the gap between the open and the previous close matters; on 5 minutes, much less."
  },
  {
    id: "bearEngulf", num: "2 bars", n: "Bearish engulfing", en: "Bearish engulfing", kind: "down", solo: "bearEngulf", ctx: "bearEngulf", img: "c3-p147",
    forme: "Two candles: a bullish candle, then a large bearish candle whose body engulfs the previous one (open above the previous close, close below its open).",
    repr: "The rise looked solid (often after breaking an old high), then sellers take it all back: the candle sets the tone for a new downtrend.",
    ctx_t: "After a rise, on a new high or at resistance.",
    signal: "A strong bearish reversal. The two candles combined look like a shooting star.",
    trade: "Short at the close, at the next open or below the low of the engulfing bar; stop above its high. If the bars are very long (“road map bars”), trade smaller.",
    piege: "There must be an uptrend to reverse; in the middle of a range, the signal is worth little."
  },
  {
    id: "fractal", num: "4 bars", n: "4-bar fractal", en: "4-bar fractal", kind: "meca", solo: "fractalBuy", ctx: "fractalSell", img: "c3-p162",
    forme: "Four candles numbered from the most recent (1) to the oldest (4). Left: buy signal; right: sell signal.",
    repr: "A simple, mechanical measure of a turning point, valid on any time frame.",
    ctx_t: "Anywhere; ideal for confirming a divergence or a trend warning.",
    signal: "BUY: bar 1 close > high of bar 2 AND > high of bar 4. SELL: bar 1 close < low of bar 2 AND < low of bar 4.",
    trade: "The longer the time frame, the more weight the signal carries. It captures lasting trends, with many small losses and small gains (stops).",
    piege: "The two conditions are cumulative; bar 3 plays no part."
  }
];
