/* Lecture de graphiques (onglet « Lecture de graphiques » du chapitre 3).
   - un générateur de graphiques en chandeliers : chaque figure est décrite par ses points pivots
     (sommets / creux) en « unités » de prix, puis les bougies sont tirées autour du tracé ;
   - une fiche des figures, un quiz (entraînement ou mode examen) et des sujets rédigés.
   Bilingue : la langue suit <html lang>. Chargé avant le script principal : ses fonctions
   (esc, fmt, shuffle, S, save, chapterHeader, render…) ne sont appelées qu’à l’exécution. */
const CL = (() => {
"use strict";
const EN = document.documentElement.lang === "en";
const tr = (fr, en) => (EN ? en : fr);
const fp = v => fmt(v, 2);
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ===================== hasard reproductible ===================== */
function rng(seed) {
  let a = seed >>> 0;
  const R = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  R.u = (x, y) => x + R() * (y - x);
  R.i = (x, y) => Math.floor(R.u(x, y + 1));
  R.pick = arr => arr[Math.floor(R() * arr.length)];
  R.g = () => { let u = 0; while (!u) u = R(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * R()); };
  return R;
}
const newSeed = () => Math.floor(Math.random() * 2147483647);
const seedOf = s => [...s].reduce((h, c) => (Math.imul(h, 31) + c.charCodeAt(0)) >>> 0, 7);

/* ===================== construction d’un graphique ===================== */
/* Une figure renvoie { lv, sp } : niveaux des points pivots (1 unité ≈ 1,2 % du prix) et nombre de
   barres entre deux points. Le dernier point est le prix actuel. Options : guards (lignes que les
   bougies ne traversent pas), osc (oscillateur aux points pivots), tail (bougies ajoutées à la fin),
   post (retouche des dernières barres), vol (retouche du volume), letters: false. */
const tsOf = sp => sp.reduce((a, s) => (a.push(a[a.length - 1] + s), a), [0]);
const lineAt = (ta, la, tb, lb) => t => la + (lb - la) * (t - ta) / (tb - ta);
function seq() { const lv = [], sp = []; return { lv, sp, push(l, s) { lv.push(l); if (lv.length > 1) sp.push(s); return l; } }; }
/* L0, H1, L1, …, Hn : n jambes haussières, chaque sommet et chaque creux plus haut que le précédent */
function legsUp(R, n, l0) {
  const g = seq(); let lo = g.push(l0);
  for (let k = 0; k < n; k++) {
    const hi = g.push(lo + R.u(3, 3.7), R.i(4, 6));
    if (k < n - 1) lo = g.push(hi - R.u(1.4, 2), R.i(3, 4));
  }
  return g;
}

const BASES = [24, 38, 52, 67, 85, 112, 146, 188];
function build(key, seed) {
  const d = DEF[key], R = rng(seed), m = !d.nomir && d.keys.indexOf(key) === 1;
  const g = d.gen(R, key);
  const mx = Math.max(...g.lv), mn = Math.min(...g.lv), lv = m ? g.lv.map(l => mx + mn - l) : g.lv;
  const ts = tsOf(g.sp), last = lv.length - 1;
  const B = R.pick(BASES) * R.u(0.92, 1.08), U = B * R.u(0.011, 0.014), mid = (mx + mn) / 2;
  const P = lv.map(l => B + U * (l - mid));
  const kinds = P.map((p, k) => k === 0 ? "S" : k === last ? "N" : p > P[k - 1] && p > P[k + 1] ? "H" : p < P[k - 1] && p < P[k + 1] ? "L" : "M");
  const guards = (g.guards || []).map(q => ({ from: ts[q.from], to: ts[q.to], f: lineAt(ts[q.a], P[q.a], ts[q.b], P[q.b]), above: m ? !q.above : q.above }));
  const sig = U * 0.2, eps = U * 0.06, bars = [];
  let pc = P[0];
  for (let i = 0; i <= ts[last]; i++) {
    let k = 0; while (k < last - 1 && ts[k + 1] <= i) k++;
    const ak = ts[k] === i ? k : ts[k + 1] === i ? k + 1 : -1;
    const segs = ak === k && k > 0 ? [k - 1, k] : [k];
    const md = P[k] + (P[k + 1] - P[k]) * (i - ts[k]) / (ts[k + 1] - ts[k]);
    let c = md + R.g() * sig, o = pc + R.g() * sig * 0.3;
    let h = Math.max(o, c) + sig * (0.15 + Math.abs(R.g()) * 0.8), l = Math.min(o, c) - sig * (0.15 + Math.abs(R.g()) * 0.8);
    let hiB = Infinity, loB = -Infinity;
    segs.forEach(s => {
      const top = Math.max(P[s], P[s + 1]), bot = Math.min(P[s], P[s + 1]);
      hiB = Math.min(hiB, ak >= 0 && P[ak] === top ? top : top - eps);
      loB = Math.max(loB, ak >= 0 && P[ak] === bot ? bot : bot + eps);
    });
    if (i === 0) { hiB = Infinity; loB = -Infinity; } /* la 1re bougie n’est pas un pivot : pas de borne */
    guards.forEach(q => { if (i >= q.from && i <= q.to) { const v = q.f(i); if (q.above) loB = Math.max(loB, v); else hiB = Math.min(hiB, v); } });
    if (loB > hiB) loB = hiB = (loB + hiB) / 2;
    h = clamp(h, loB, hiB); l = clamp(l, loB, hiB);
    const kd = ak >= 0 ? kinds[ak] : "";
    if (kd === "H") h = P[ak];
    if (kd === "L") l = P[ak];
    if (h < l) h = l;
    o = clamp(o, l, h); c = clamp(c, l, h);
    if (kd === "H") { o = Math.max(l, Math.min(o, h - sig * 0.2)); c = Math.max(loB, Math.min(c, h - sig * (0.3 + R() * 0.8))); l = Math.min(l, o, c); }
    if (kd === "L") { o = Math.min(h, Math.max(o, l + sig * 0.2)); c = Math.min(hiB, Math.max(c, l + sig * (0.3 + R() * 0.8))); h = Math.max(h, o, c); }
    if (kd === "N") { c = P[ak]; h = Math.max(h, c); l = Math.min(l, c); }
    bars.push([o, h, l, c]); pc = c;
  }
  if (g.tail) { const r0 = pc; g.tail.forEach(b => bars.push(b.map(v => r0 + v * U))); }
  const ch = { key, seed, m, bars, P, ts, kinds, U, B, ext: g.ext == null ? 7 : g.ext, ix: g.ix || {}, extra: {}, showVol: !!g.vol };
  if (g.post) ch.extra = g.post(bars, R, U, key) || {};
  if (g.vol) {
    ch.vol = bars.map(b => (0.65 + 0.5 * R()) * (1 + 0.45 * Math.abs(b[3] - b[0]) / U));
    g.vol(ch, R);
  }
  if (g.osc) {
    const ov = m ? g.osc.map(v => 100 - v) : g.osc;
    ch.osc = bars.map((_, i) => {
      let k = 0; while (k < last - 1 && ts[k + 1] <= i) k++;
      if (i >= ts[last]) return ov[last];
      const a = ov[k], b = ov[k + 1], v = a + (b - a) * (i - ts[k]) / (ts[k + 1] - ts[k]) + R.g() * 2.5;
      return clamp(v, Math.min(a, b) + 1, Math.max(a, b) - 1);
    });
    ts.forEach((t, k) => { ch.osc[t] = ov[k]; });
  }
  ch.letter = {};
  if (g.letters !== false) { let n = 0; kinds.forEach((kd, k) => { if (kd === "H" || kd === "L") ch.letter[k] = "ABCDEFGHIJKLMNOP"[n++]; }); }
  return ch;
}
/* sommet comparé au sommet précédent, creux au creux précédent */
function cls(ch, k) {
  const kd = ch.kinds[k]; let j = k - 1;
  while (j > 0 && ch.kinds[j] !== kd) j--;
  if (j <= 0) return kd;
  const dd = ch.P[k] - ch.P[j], tol = ch.U * 0.3;
  if (kd === "H") return dd > tol ? "HH" : dd < -tol ? "LH" : "EH";
  return dd > tol ? "HL" : dd < -tol ? "LL" : "EL";
}
const prevSame = (ch, k) => { let j = k - 1; while (j > 0 && ch.kinds[j] !== ch.kinds[k]) j--; return j; };
const lettered = ch => Object.keys(ch.letter).map(Number);
const Lt = (ch, k) => ch.letter[k] || "?";
const pt = (ch, k) => `${Lt(ch, k)} (${fp(ch.P[k])})`;
const nowP = ch => ch.bars[ch.bars.length - 1][3];
const lastT = ch => ch.bars.length - 1;
const STRUCT4 = ["HH", "HL", "LH", "LL"];
const CLS_TXT = {
  HH: tr("HH : plus haut plus haut (higher high)", "HH: higher high"),
  HL: tr("HL : plus bas plus haut (higher low)", "HL: higher low"),
  LH: tr("LH : plus haut plus bas (lower high)", "LH: lower high"),
  LL: tr("LL : plus bas plus bas (lower low)", "LL: lower low")
};

/* ===================== annotations ===================== */
const A = {
  h: (p, tone, label, t0, t1, x = {}) => ({ ty: "h", p, tone, label, t0, t1, ...x }),
  seg: (ch, a, b, tone, label, ext = true) => ({ ty: "seg", t0: ch.ts[a], p0: ch.P[a], t1: ch.ts[b], p1: ch.P[b], tone, label, ext }),
  tag: (ch, k, text, tone) => ({ ty: "tag", k, t: ch.ts[k], p: ch.P[k], text, below: ch.kinds[k] === "L" || (ch.kinds[k] !== "H" && ch.P[k] < ch.P[k - 1]), tone }),
  tagAt: (t, p, text, below, tone) => ({ ty: "tag", t, p, text, below, tone }),
  box: (t0, t1, label) => ({ ty: "box", t0, t1, label }),
  arrow: (t, p, up, tone, text) => ({ ty: "arrow", t, p, up, tone, text }),
  meas: (t, p0, p1, text, tone = "acc") => ({ ty: "meas", t, p0, p1, text, tone }),
  blbl: (t, text) => ({ ty: "blbl", t, text }),
  oseg: (t0, v0, t1, v1, tone, label) => ({ ty: "oseg", t0, v0, t1, v1, tone, label })
};
const TONE = { HH: "up", HL: "up", LH: "down", LL: "down", EH: "neck", EL: "neck", H: "ref", L: "ref" };
function swingTags(ch, only) {
  return ch.kinds.map((kd, k) => {
    if ((kd !== "H" && kd !== "L") || (only && !only.includes(k))) return null;
    const c = cls(ch, k), l = ch.letter[k];
    return A.tag(ch, k, l ? `${l} · ${c}` : c, TONE[c]);
  }).filter(Boolean);
}
const nowArrow = (ch, up, text) => A.arrow(lastT(ch), nowP(ch), up, up ? "up" : "down", text);
function fullAnn(ch) { if (!ch._full) ch._full = DEF[ch.key].ann(ch, ch.m, ch.key); return ch._full; }
function qAnn(ch) {
  const d = DEF[ch.key], out = d.qann ? d.qann(ch) : [];
  return out.concat(lettered(ch).map(k => ({ ty: "lt", k })));
}
function shownAnn(ch) { /* corrigé : annotations + lettres des points non étiquetés */
  const full = fullAnn(ch), tagged = new Set(full.filter(a => a.ty === "tag" && a.k != null).map(a => a.k));
  return full.concat(lettered(ch).filter(k => !tagged.has(k)).map(k => ({ ty: "lt", k })));
}

/* ===================== rendu SVG ===================== */
let UID = 0;
function niceStep(raw) {
  const p = 10 ** Math.floor(Math.log10(raw)), r = raw / p;
  return (r <= 1 ? 1 : r <= 2 ? 2 : r <= 2.5 ? 2.5 : r <= 5 ? 5 : 10) * p;
}
function chartSVG(ch, ann) {
  const bars = ch.bars, n = bars.length + ch.ext, uid = ++UID;
  const W = 640, L = 6, RR = 62, T = 14, hP = 250, hV = ch.vol ? 54 : 0, hO = ch.osc ? 84 : 0, G = 16;
  const yV = T + hP + G, yO = yV + (hV ? hV + G : 0);
  const H = (hO ? yO + hO : hV ? yV + hV : T + hP) + 20;
  let lo = Infinity, hi = -Infinity;
  bars.forEach(b => { lo = Math.min(lo, b[2]); hi = Math.max(hi, b[1]); });
  fullAnn(ch).forEach(a => { if (a.ty === "h" || a.ty === "meas") [a.p, a.p0, a.p1].forEach(v => { if (v != null) { lo = Math.min(lo, v); hi = Math.max(hi, v); } }); });
  const pad = (hi - lo) * 0.08; lo -= pad; hi += pad;
  const cw = (W - L - RR) / n, X = i => L + (i + 0.5) * cw, bw = Math.max(1.5, cw * 0.62);
  const Y = p => T + (hi - p) / (hi - lo) * hP, XR = W - RR;
  const st = niceStep((hi - lo) / 5), dec = st >= 1 ? 0 : st >= 0.1 ? 1 : 2;
  let s = `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${tr("Graphique en chandeliers", "Candlestick chart")}"><defs><clipPath id="clp${uid}"><rect x="${L}" y="${T}" width="${XR - L}" height="${hP}"/></clipPath></defs>`;
  for (let k = Math.ceil(lo / st); k * st <= hi; k++) { const v = k * st, y = Y(v); s += `<line class="grid" x1="${L}" x2="${XR}" y1="${y}" y2="${y}"/><text class="ax" x="${XR + 6}" y="${y + 3.5}">${fmt(v, dec)}</text>`; }
  ann.filter(a => a.ty === "box").forEach(a => {
    const x0 = X(a.t0) - cw * 0.6, x1 = X(a.t1) + cw * 0.6;
    s += `<rect class="bx" x="${x0}" y="${T + 2}" width="${x1 - x0}" height="${hP - 4}" rx="4"/>${a.label ? `<text class="at k-neck" x="${(x0 + x1) / 2}" y="${T + 14}" text-anchor="middle">${esc(a.label)}</text>` : ""}`;
  });
  bars.forEach((b, i) => {
    const [o, h, l, c] = b, k = c > o ? "cu" : c < o ? "cd" : "cn", x = X(i), top = Y(Math.max(o, c));
    s += `<line class="${k} wick" x1="${x}" x2="${x}" y1="${Y(h)}" y2="${Y(l)}"/><rect class="${k}" x="${x - bw / 2}" y="${top}" width="${bw}" height="${Math.max(1.3, Y(Math.min(o, c)) - top)}"/>`;
  });
  /* volume */
  if (ch.vol) {
    const vm = Math.max(...ch.vol);
    s += `<text class="pl" x="${L + 2}" y="${yV + 9}">${tr("Volume", "Volume")}</text><line class="grid" x1="${L}" x2="${XR}" y1="${yV + hV}" y2="${yV + hV}"/>`;
    ch.vol.forEach((v, i) => { const b = bars[i], hh = v / vm * (hV - 4); s += `<rect class="vb ${b[3] >= b[0] ? "cu" : "cd"}" x="${X(i) - bw / 2}" y="${yV + hV - hh}" width="${bw}" height="${hh}"/>`; });
  }
  /* oscillateur */
  const YO = v => yO + (100 - v) / 100 * hO;
  if (ch.osc) {
    s += `<rect class="obg" x="${L}" y="${yO}" width="${XR - L}" height="${hO}"/>`;
    [80, 20].forEach(v => { s += `<line class="grid dash" x1="${L}" x2="${XR}" y1="${YO(v)}" y2="${YO(v)}"/><text class="ax" x="${XR + 6}" y="${YO(v) + 3.5}">${v}</text>`; });
    s += `<text class="pl" x="${L + 4}" y="${yO + 11}">${tr("Stochastique %K", "Stochastic %K")}</text><polyline class="osc" points="${ch.osc.map((v, i) => `${X(i)},${YO(v)}`).join(" ")}"/>`;
  }
  /* annotations : traits dans la zone des prix, textes par-dessus */
  let lines = "", texts = "";
  const lab = (x, y, t, tone, anchor = "end") => `<text class="at k-${tone}" x="${clamp(x, L + 4, XR - 4)}" y="${y}" text-anchor="${anchor}">${esc(t)}</text>`;
  /* étiquettes des niveaux : on essaie plusieurs positions pour ne pas recouvrir les lettres, les points ni une autre étiquette */
  const occ = [], boxOf = (x, y, t, anchor) => { const w = t.length * 6.2 + 4, xx = clamp(x, L + 4, XR - 4); return [anchor === "end" ? xx - w : anchor === "middle" ? xx - w / 2 : xx, y - 11, w, 14]; };
  const hit = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
  ann.forEach(a => {
    if (a.ty === "lt") { const x = X(ch.ts[a.k]), y = Y(ch.P[a.k]) + (ch.kinds[a.k] === "L" ? 15 : -15); occ.push([x - 10, y - 10, 20, 20]); }
    if (a.ty === "tag") { const x = X(a.t), y = Y(a.p), yy = a.below ? y + 17 : y - 9; occ.push([x - 5, y - 5, 10, 10], boxOf(x, yy, a.text, "middle")); }
  });
  const place = (cands, t, tone) => {
    const over = b => occ.reduce((sum, o) => sum + (hit(o, b) ? Math.min(o[0] + o[2], b[0] + b[2]) - Math.max(o[0], b[0]) : 0), 0) + (b[1] > T - 2 && b[1] + b[3] < T + hP + 4 ? 0 : 1e4);
    const c = cands.reduce((best, k) => (over(boxOf(k[0], k[1], t, k[2])) < over(boxOf(best[0], best[1], t, best[2])) ? k : best));
    occ.push(boxOf(c[0], c[1], t, c[2])); return lab(c[0], c[1], t, tone, c[2]);
  };
  ann.forEach(a => {
    const tone = a.tone || "acc", dash = ["res", "sup", "neck", "stop", "tgt", "ref"].includes(tone) ? " dash" : "";
    if (a.ty === "h") {
      const x0 = a.t0 != null ? X(a.t0) - cw * 0.5 : L, x1 = a.t1 != null ? Math.min(X(a.t1) + cw * 0.5, XR) : XR, y = Y(a.p);
      lines += `<line class="an k-${tone}${dash}" x1="${x0}" x2="${x1}" y1="${y}" y2="${y}"/>`;
      if (a.label) {
        const up = a.lb ? 13 : -5, dn = a.lb ? -5 : 13, l = [[x0 + 3, y + up, "start"], [x0 + 3, y + dn, "start"]], r = [[x1 - 3, y + up, "end"], [x1 - 3, y + dn, "end"]], mid = [[(x0 + x1) / 2, y + up, "middle"], [(x0 + x1) / 2, y + dn, "middle"]];
        texts += place(a.lp === "l" ? [...l, ...r, ...mid] : [...r, ...l, ...mid], a.label, tone);
      }
    } else if (a.ty === "seg") {
      const t1 = a.ext ? n - 1 : a.t1, p1 = a.ext ? a.p0 + (a.p1 - a.p0) * (t1 - a.t0) / (a.t1 - a.t0) : a.p1;
      lines += `<line class="an k-${tone}${dash}" x1="${X(a.t0)}" x2="${X(t1)}" y1="${Y(a.p0)}" y2="${Y(p1)}"/>`;
      if (a.label) { const yy = clamp(Y(p1), T + 12, T + hP - 4), xm = (X(a.t0) + X(t1)) / 2, ym = (Y(a.p0) + Y(p1)) / 2; texts += place([[X(t1) - 2, a.lb ? yy + 14 : yy - 7, "end"], [X(t1) - 2, a.lb ? yy - 7 : yy + 14, "end"], [xm, a.lb ? ym + 16 : ym - 8, "middle"], [xm, a.lb ? ym - 8 : ym + 16, "middle"]], a.label, tone); }
    } else if (a.ty === "tag") {
      const x = X(a.t), y = Y(a.p);
      texts += `<circle class="dt k-${tone}" cx="${x}" cy="${y}" r="3.4"/>` + lab(x, a.below ? y + 17 : y - 9, a.text, tone, "middle");
    } else if (a.ty === "lt") {
      const x = X(ch.ts[a.k]), below = ch.kinds[a.k] === "L", y = Y(ch.P[a.k]) + (below ? 15 : -15);
      texts += `<g class="lt"><circle cx="${x}" cy="${y}" r="8.5"/><text x="${x}" y="${y + 3.8}" text-anchor="middle">${ch.letter[a.k]}</text></g>`;
    } else if (a.ty === "arrow") {
      const x = Math.min(X(a.t) + cw * 1.8, XR - 8), y = Y(a.p), d = a.up ? -1 : 1, y0 = y - d * 4, y1 = clamp(y + d * 30, T + 14, T + hP - 4);
      texts += `<line class="an k-${tone}" x1="${x}" x2="${x}" y1="${y0}" y2="${y1}" style="stroke-width:2.4"/><path class="af k-${tone}" d="M${x - 6},${y1 - d * 8} L${x + 6},${y1 - d * 8} L${x},${y1 + d * 2} Z"/>`;
      if (a.text) texts += place([[x - 8, y1 + (d > 0 ? 12 : -4), "end"], [x - 8, (y0 + y1) / 2 + 4, "end"]], a.text, tone);
    } else if (a.ty === "meas") {
      const x = X(a.t), ya = Y(a.p0), yb = Y(a.p1);
      lines += `<line class="an k-${tone}" x1="${x}" x2="${x}" y1="${ya}" y2="${yb}"/><line class="an k-${tone}" x1="${x - 5}" x2="${x + 5}" y1="${ya}" y2="${ya}"/><line class="an k-${tone}" x1="${x - 5}" x2="${x + 5}" y1="${yb}" y2="${yb}"/>`;
      if (a.text) texts += lab(x + 7, (ya + yb) / 2 + 4, a.text, tone, "start");
    } else if (a.ty === "blbl") {
      texts += `<text class="ax" x="${X(a.t)}" y="${T + hP + 13}" text-anchor="middle" style="font-weight:700">${esc(a.text)}</text>`;
    } else if (a.ty === "oseg") {
      texts += `<line class="an k-${tone}" x1="${X(a.t0)}" x2="${X(a.t1)}" y1="${YO(a.v0)}" y2="${YO(a.v1)}" style="stroke-width:2.2"/><circle class="dt k-${tone}" cx="${X(a.t0)}" cy="${YO(a.v0)}" r="3.4"/><circle class="dt k-${tone}" cx="${X(a.t1)}" cy="${YO(a.v1)}" r="3.4"/>` + (a.label ? lab(X(a.t1) + 8, YO(a.v1) + 4, a.label, tone, "start") : "");
    }
  });
  const pc = nowP(ch), yc = Y(pc);
  s += `<g clip-path="url(#clp${uid})">${lines}</g>${texts}`;
  s += `<line class="pline" x1="${X(bars.length - 1)}" x2="${XR}" y1="${yc}" y2="${yc}"/><rect class="ptag" x="${XR + 1}" y="${yc - 8}" width="${RR - 3}" height="16" rx="3"/><text class="ptagt" x="${XR + 5}" y="${yc + 3.8}">${fp(pc)}</text>`;
  return s + "</svg>";
}
const fig = (ch, ann) => `<div class="clab">${chartSVG(ch, ann)}</div>`;

/* ===================== textes communs ===================== */
const COURSE = tr("Cours ch. 3", "Course ch. 3"), BONUS = tr("Classique (hors slides)", "Classic (not in the slides)");
const ACTQ = tr("Quelle décision est la plus cohérente avec le cours ?", "Which decision is most consistent with the course?");
const GROUPS = [
  ["struct", tr("Structure : HH, HL, LH, LL", "Structure: HH, HL, LH, LL")],
  ["fig", tr("Figures (double top, tête-épaules…)", "Patterns (double top, head & shoulders…)")],
  ["brk", tr("Trendlines, cassures et volume", "Trendlines, breakouts and volume")],
  ["osc", tr("Divergences", "Divergences")],
  ["candle", tr("Chandeliers dans leur contexte", "Candlesticks in context")],
  ["mech", tr("3-day swing et 4-bar fractal", "3-day swing and 4-bar fractal")]
];
const GNAME = Object.fromEntries(GROUPS);
/* textes de la fiche : courts et repris du cours (what = définition, trade, inval, trap = piège d’examen) */
const MT = (a, b) => m => (m ? b : a), K = s => () => s;
const TXT = {
  up: {
    what: MT(tr("<b>Tendance haussière</b> : plus hauts plus hauts <b>et</b> plus bas plus hauts (HH, HL).", "<b>Uptrend</b>: higher highs <b>and</b> higher lows (HH, HL)."), tr("<b>Tendance baissière</b> : plus hauts plus bas <b>et</b> plus bas plus bas (LH, LL).", "<b>Downtrend</b>: lower highs <b>and</b> lower lows (LH, LL).")),
    trade: MT(tr("Suivre la tendance (Merrill, P2) : acheter les replis, stop sous le dernier creux.", "Follow the trend (Merrill, P2): buy pullbacks, stop below the last low."), tr("Suivre la tendance : vendre les rebonds (<i>fading a rally</i>), stop au-dessus du dernier sommet.", "Follow the trend: sell rallies (<i>fading a rally</i>), stop above the last high.")),
    inval: MT(tr("LH, puis LL, puis cassure de ce LL.", "LH, then LL, then a break of that LL."), tr("HL, puis HH, puis cassure de ce HH.", "HL, then HH, then a break of that HH.")),
    trap: K(tr("« Top pickers and bottom pickers soon become cotton pickers » : ne pas chercher le point de retournement.", "“Top pickers and bottom pickers soon become cotton pickers”: don’t hunt for the turning point."))
  },
  range: {
    what: K(tr("<b>Range</b> : ni haussier ni baissier, le prix évolue dans une fourchette. Le marché alterne range → tendance → range (Merrill, P4).", "<b>Range</b>: neither up nor down, price moves within a band. The market alternates range → trend → range (Merrill, P4).")),
    trade: K(tr("Acheter près du support, vendre près de la résistance, ou attendre la cassure.", "Buy near support, sell near resistance, or wait for the breakout.")),
    inval: K(tr("Clôture hors du range, avec du volume.", "A close outside the range, on volume.")),
    trap: K(tr("Beaucoup de cassures échouent (fake-out / fake-down).", "Many breakouts fail (fake-out / fake-down)."))
  },
  warnTop: {
    what: MT(tr("<b>LH puis LL = WARNING.</b> La tendance haussière n’est pas cassée tant que le prix ne passe pas sous ce lower low.", "<b>LH then LL = WARNING.</b> The uptrend is not broken until price trades below that lower low."), tr("<b>HL puis HH = WARNING.</b> La tendance baissière n’est pas cassée tant que le prix ne passe pas au-dessus de ce higher high.", "<b>HL then HH = WARNING.</b> The downtrend is not broken until price trades above that higher high.")),
    trade: MT(tr("Pas de short. Si l’on est long : resserrer le stop. La continuation reste plus probable (souvent un ABCD).", "No short. If long: tighten the stop. Continuation remains more likely (often an ABCD)."), tr("Pas d’achat. Si l’on est short : resserrer le stop. La continuation reste plus probable (souvent un ABCD).", "No buy. If short: tighten the stop. Continuation remains more likely (often an ABCD).")),
    inval: MT(tr("Cassure du LL → retournement confirmé. Retour au-dessus de l’ancien swing high → continuation buy.", "Break of the LL → confirmed reversal. Back above the old swing high → continuation buy."), tr("Cassure du HH → retournement confirmé. Retour sous l’ancien swing low → continuation sell.", "Break of the HH → confirmed reversal. Back below the old swing low → continuation sell.")),
    trap: K(tr("Warning ≠ changement de tendance.", "Warning ≠ trend change."))
  },
  revDown: {
    what: MT(tr("<b>Changement de tendance</b> : 1. lower high, 2. lower low, 3. le prix passe sous ce lower low, 4. confirmation.", "<b>Trend change</b>: 1. lower high, 2. lower low, 3. price trades below that lower low, 4. confirmation."), tr("<b>Changement de tendance</b> : 1. higher low, 2. higher high, 3. le prix passe au-dessus de ce higher high, 4. confirmation.", "<b>Trend change</b>: 1. higher low, 2. higher high, 3. price trades above that higher high, 4. confirmation.")),
    trade: MT(tr("Vendre les rebonds, stop au-dessus du dernier LH. Si le marché donne tort : couper vite.", "Sell rallies, stop above the last LH. If the market proves you wrong: cut fast."), tr("Acheter les replis, stop sous le dernier HL. Si le marché donne tort : couper vite.", "Buy dips, stop below the last HL. If the market proves you wrong: cut fast.")),
    inval: MT(tr("Retour au-dessus du dernier LH.", "Back above the last LH."), tr("Retour sous le dernier HL.", "Back below the last HL.")),
    trap: K(tr("Confirmé en 5 min ≠ confirmé en daily : choisir son unité de temps.", "Confirmed on 5 min ≠ confirmed on the daily: pick your timeframe."))
  },
  contBuy: {
    what: MT(tr("<b>Continuation buy</b> : le warning échoue. Le LL n’est pas cassé et le prix repasse l’ancien swing high : la correction était un ABCD (deux jambes).", "<b>Continuation buy</b>: the warning fails. The LL holds and price clears the old swing high: the correction was an ABCD (two legs)."), tr("<b>Continuation sell</b> : le warning échoue. Le HH n’est pas dépassé et le prix repasse sous l’ancien swing low : la correction était un ABCD.", "<b>Continuation sell</b>: the warning fails. The HH holds and price falls back below the old swing low: the correction was an ABCD.")),
    trade: MT(tr("Acheter au passage de l’ancien swing high ; stop sous le LL.", "Buy as price clears the old swing high; stop below the LL."), tr("Vendre au passage sous l’ancien swing low ; stop au-dessus du HH.", "Sell as price breaks the old swing low; stop above the HH.")),
    inval: MT(tr("Cassure du LL.", "A break of the LL."), tr("Cassure du HH.", "A break of the HH.")),
    trap: K(tr("Avoir vendu sous le LL n’est pas grave : accepter vite la perte, passer au trade suivant.", "Having sold below the LL is no disaster: take the loss fast, move on."))
  },
  dTop: {
    what: MT(tr("<b>Double top</b> : deux sommets au même niveau, puis cassure de la neckline (le creux entre les deux). Ex. du cours : l’action fin 2001, puis tendance baissière.", "<b>Double top</b>: two highs at the same level, then a break of the neckline (the low between them). Course example: the stock in late 2001, then a downtrend."), tr("<b>Double bottom</b> : deux creux au même niveau, puis cassure de la neckline (le sommet entre les deux).", "<b>Double bottom</b>: two lows at the same level, then a break of the neckline (the high between them).")),
    trade: MT(tr("Vendre la cassure de la neckline ; stop au-dessus des sommets. Objectif classique (hors cours) : hauteur reportée.", "Sell the neckline break; stop above the highs. Classic target (not in the course): height projected."), tr("Acheter la cassure de la neckline ; stop sous les creux. Objectif classique (hors cours) : hauteur reportée.", "Buy the neckline break; stop below the lows. Classic target (not in the course): height projected.")),
    inval: MT(tr("Retour au-dessus des sommets.", "Back above the highs."), tr("Retour sous les creux.", "Back below the lows.")),
    trap: K(tr("Sans cassure de la neckline, pas de figure.", "No neckline break, no pattern."))
  },
  dTopP: {
    what: MT(tr("<b>Double top en formation</b> : deux sommets au même niveau, neckline pas encore cassée.", "<b>Double top forming</b>: two highs at the same level, neckline not broken yet."), tr("<b>Double bottom en formation</b> : deux creux au même niveau, neckline pas encore cassée.", "<b>Double bottom forming</b>: two lows at the same level, neckline not broken yet.")),
    trade: K(tr("Attendre la cassure de la neckline.", "Wait for the neckline break.")),
    inval: MT(tr("Retour au-dessus des sommets.", "Back above the highs."), tr("Retour sous les creux.", "Back below the lows.")),
    trap: K(tr("Agir dès le 2e sommet : ce n’est peut-être qu’un range.", "Acting at the 2nd high: it may just be a range."))
  },
  hs: {
    what: MT(tr("<b>Tête-épaules</b> : trois sommets, celui du milieu (tête) plus haut. Cassure de la ligne de cou = retournement.", "<b>Head &amp; shoulders</b>: three highs, the middle one (head) highest. Neckline break = reversal."), tr("<b>Tête-épaules inversée</b> : trois creux, celui du milieu plus bas. Cassure de la ligne de cou = retournement.", "<b>Inverse head &amp; shoulders</b>: three lows, the middle one lowest. Neckline break = reversal.")),
    trade: MT(tr("Vendre la cassure de la ligne de cou ; stop au-dessus de l’épaule droite.", "Sell the neckline break; stop above the right shoulder."), tr("Acheter la cassure de la ligne de cou ; stop sous l’épaule droite.", "Buy the neckline break; stop below the right shoulder.")),
    inval: MT(tr("Retour au-dessus de l’épaule droite.", "Back above the right shoulder."), tr("Retour sous l’épaule droite.", "Back below the right shoulder.")),
    trap: K(tr("L’épaule droite est un LH : c’est le warning du cours. Attendre la cassure.", "The right shoulder is a LH: the course’s warning. Wait for the break."))
  },
  ascTri: {
    what: MT(tr("<b>Triangle ascendant</b> : résistance horizontale + creux montants. Plutôt haussier.", "<b>Ascending triangle</b>: flat resistance + rising lows. Rather bullish."), tr("<b>Triangle descendant</b> : support horizontal + sommets descendants. Plutôt baissier.", "<b>Descending triangle</b>: flat support + falling highs. Rather bearish.")),
    trade: MT(tr("Acheter la cassure de la résistance ; stop sous le dernier creux.", "Buy the resistance break; stop below the last low."), tr("Vendre la cassure du support ; stop au-dessus du dernier sommet.", "Sell the support break; stop above the last high.")),
    inval: K(tr("Retour à l’intérieur du triangle.", "Back inside the triangle.")),
    trap: K(tr("Prendre position avant la cassure.", "Taking a position before the break."))
  },
  symUp: {
    what: K(tr("<b>Triangle symétrique</b> : sommets descendants + creux montants. Neutre : la cassure donne le sens.", "<b>Symmetrical triangle</b>: falling highs + rising lows. Neutral: the break gives the direction.")),
    trade: K(tr("Suivre la cassure ; stop de l’autre côté du dernier pivot.", "Follow the break; stop beyond the last pivot.")),
    inval: K(tr("Retour à l’intérieur du triangle.", "Back inside the triangle.")),
    trap: K(tr("Parier sur un sens avant la cassure.", "Betting on a direction before the break."))
  },
  bullFlag: {
    what: MT(tr("<b>Drapeau haussier</b> : un mât (hausse verticale), puis un petit canal descendant. Pause, puis continuation.", "<b>Bull flag</b>: a pole (vertical rise), then a small falling channel. Pause, then continuation."), tr("<b>Drapeau baissier</b> : un mât (chute verticale), puis un petit canal montant. Pause, puis continuation.", "<b>Bear flag</b>: a pole (vertical drop), then a small rising channel. Pause, then continuation.")),
    trade: MT(tr("Acheter la sortie par le haut ; stop sous le drapeau.", "Buy the upside break; stop below the flag."), tr("Vendre la sortie par le bas ; stop au-dessus du drapeau.", "Sell the downside break; stop above the flag.")),
    inval: MT(tr("Sortie par le bas.", "A downside break."), tr("Sortie par le haut.", "An upside break.")),
    trap: K(tr("Prendre la pause pour un retournement.", "Mistaking the pause for a reversal."))
  },
  tlDown: {
    what: MT(tr("<b>Trendline break</b> : relier un creux à un creux plus haut et prolonger = support. Si la ligne casse : signal de vente, en théorie.", "<b>Trendline break</b>: join a low to a higher low and extend = support. If the line breaks: a sell signal, in theory."), tr("<b>Trendline break</b> : relier un sommet à un sommet plus bas. Si la ligne casse en tendance baissière : position longue possible.", "<b>Trendline break</b>: join a high to a lower high. If the line breaks in a downtrend: a long position may be ripe.")),
    trade: MT(tr("Signal de vente potentiel ; stop au-dessus du dernier sommet.", "Potential sell signal; stop above the last high."), tr("Signal d’achat potentiel ; stop sous le dernier creux.", "Potential buy signal; stop below the last low.")),
    inval: MT(tr("Retour au-dessus de la ligne.", "Back above the line."), tr("Retour sous la ligne.", "Back below the line.")),
    trap: MT(tr("Cassure de trendline ≠ retournement confirmé (pas encore de LL).", "Trendline break ≠ confirmed reversal (no LL yet)."), tr("Cassure de trendline ≠ retournement confirmé (pas encore de HH).", "Trendline break ≠ confirmed reversal (no HH yet)."))
  },
  fakeOut: {
    what: MT(tr("<b>Fake-out</b> : fausse cassure à la hausse. Le prix teste l’ancien plus haut puis revient dans le range au lieu de continuer.", "<b>Fake-out</b>: a false upside breakout. Price tests the old high, then returns into the range instead of continuing."), tr("<b>Fake-down</b> : fausse cassure à la baisse. Le prix teste l’ancien plus bas puis revient dans le range.", "<b>Fake-down</b>: a false downside breakout. Price tests the old low, then returns into the range.")),
    trade: MT(tr("Ne pas acheter une cassure qui n’a pas tenu : les acheteurs sont piégés.", "Don’t buy a breakout that didn’t hold: buyers are trapped."), tr("Ne pas vendre une cassure qui n’a pas tenu : les vendeurs sont piégés.", "Don’t sell a breakdown that didn’t hold: sellers are trapped.")),
    inval: MT(tr("Nouvelle clôture au-dessus de la résistance.", "A new close above resistance."), tr("Nouvelle clôture sous le support.", "A new close below support.")),
    trap: K(tr("Beaucoup de cassures échouent, sur toutes les unités de temps.", "Many breakouts fail, on every timeframe."))
  },
  brkVol: {
    what: (m, key) => key === "brkVol" ? tr("<b>Dow (A5) : le volume confirme la tendance</b>, il monte dans le sens du mouvement. Cassure + volume = confirmation (ex. : été 2020).", "<b>Dow (A5): volume confirms the trend</b>, it rises in the direction of the move. Breakout + volume = confirmation (e.g. summer 2020).") : tr("<b>Cassure sans volume</b> : pas de confirmation selon Dow.", "<b>Breakout without volume</b>: no confirmation according to Dow."),
    trade: (m, key) => key === "brkVol" ? tr("Acheter la cassure ; stop sous l’ancienne résistance.", "Buy the breakout; stop below the old resistance.") : tr("Attendre une confirmation : risque de fake-out.", "Wait for confirmation: fake-out risk."),
    inval: K(tr("Retour dans le range.", "Back into the range.")),
    trap: K(tr("Oublier le volume : c’est l’axiome A5 de Dow.", "Ignoring volume: it is Dow’s axiom A5."))
  },
  divBear: {
    what: MT(tr("<b>Divergence baissière régulière</b> : prix HH, oscillateur LH → la tendance peut se retourner à la baisse.", "<b>Regular bearish divergence</b>: price HH, oscillator LH → the trend may turn down."), tr("<b>Divergence haussière régulière</b> : prix LL, oscillateur HL → la tendance peut se retourner à la hausse.", "<b>Regular bullish divergence</b>: price LL, oscillator HL → the trend may turn up.")),
    trade: MT(tr("Avertissement seulement : attendre la confirmation, ex. un 4-bar fractal de vente.", "A warning only: wait for confirmation, e.g. a 4-bar fractal sell."), tr("Avertissement seulement : attendre la confirmation, ex. un 4-bar fractal d’achat.", "A warning only: wait for confirmation, e.g. a 4-bar fractal buy.")),
    inval: MT(tr("Nouveau plus haut du prix et de l’oscillateur.", "A new high on both price and oscillator."), tr("Nouveau plus bas du prix et de l’oscillateur.", "A new low on both price and oscillator.")),
    trap: K(tr("Le marché peut continuer après la divergence (ex. du Dow Jones) : attendre.", "The market can keep going after the divergence (Dow Jones example): wait."))
  },
  noDiv: {
    what: K(tr("<b>Situation normale</b> : quand le prix fait un nouveau plus haut, l’oscillateur aussi (ou revient à son dernier plus haut).", "<b>Normal situation</b>: when price makes a new high, so does the oscillator (or it gets back to its last high).")),
    trade: K(tr("Rien à signaler : rester dans le sens de la tendance.", "Nothing to report: stay with the trend.")),
    inval: K(tr("Plus haut du prix sans plus haut de l’oscillateur.", "A price high without an oscillator high.")),
    trap: K(tr("Comparer des sommets qui ne se correspondent pas.", "Comparing highs that don’t match."))
  },
  cHammer: { what: (m, key) => esc(sheetOf(key).forme), trade: (m, key) => esc(sheetOf(key).trade), trap: (m, key) => esc(sheetOf(key).piege), inval: (m, key) => esc(sheetOf(key).signal) },
  tdDown: {
    what: K(tr("<b>3-day swing</b> : si le prix passe sous le plus bas des 3 derniers jours, la tendance est baissière (au-dessus du plus haut : haussière). « It is that simple. »", "<b>3-day swing</b>: if price trades below the lowest low of the last 3 days, the trend is down (above the highest high: up). “It is that simple.”")),
    trade: K(tr("Ligne de partage du biais. Même logique en hebdo : 3-bar break, le dimanche soir.", "The dividing line for your bias. Same logic weekly: the 3-bar break, on Sunday evening.")),
    inval: K(tr("Passage de l’autre côté du plus haut / plus bas des 3 barres.", "A move to the other side of the 3 bars’ high / low.")),
    trap: K(tr("Les 3 barres de référence n’incluent pas la barre du jour.", "The 3 reference bars do not include today’s bar."))
  },
  frBuy: {
    what: K(tr("<b>4-bar fractal</b>. Achat : clôture de 1 &gt; high de 2 <b>et</b> &gt; high de 4. Vente : clôture de 1 &lt; low de 2 <b>et</b> &lt; low de 4.", "<b>4-bar fractal</b>. Buy: close of 1 &gt; high of 2 <b>and</b> &gt; high of 4. Sell: close of 1 &lt; low of 2 <b>and</b> &lt; low of 4.")),
    trade: K(tr("Mécanique, toute unité de temps ; plus elle est longue, plus le signal pèse. Sert à confirmer une divergence.", "Mechanical, any timeframe; the longer it is, the more the signal weighs. Used to confirm a divergence.")),
    inval: K(tr("Signal inverse.", "An opposite signal.")),
    trap: K(tr("Les deux conditions sont cumulatives ; c’est la clôture qui compte ; la barre 3 ne sert pas.", "Both conditions are required; the close is what counts; bar 3 plays no part."))
  }
};
const DEF = {};
const fam = o => { Object.assign(o, TXT[o.keys[0]]); o.keys.forEach(k => { DEF[k] = o; }); };
const listL = (ch, ks) => ks.map(k => Lt(ch, k)).join(", ");
const kindsOf = (ch, kd) => lettered(ch).filter(k => ch.kinds[k] === kd);

/* ---------- 1. tendance haussière / baissière ---------- */
const STRUCT = m => m ? ["down", "range", "warnBot", "revUp", "contSell", "up"] : ["up", "range", "warnTop", "revDown", "contBuy", "down"];
fam({
  keys: ["up", "down"], grp: "struct", course: true, types: ["fig", "swing", "seq", "act", "act"],
  gen(R) { const g = legsUp(R, 4, R.u(0, .6)); const lo = g.push(g.lv[7] - R.u(1.4, 2), R.i(3, 4)); g.push(lo + R.u(1.1, 1.9), R.i(2, 4)); return g; },
  ann: (ch, m) => [...swingTags(ch), A.seg(ch, 6, 8, "tl", m ? tr("Ligne de tendance baissière (résistance)", "Downtrend line (resistance)") : tr("Ligne de tendance haussière (support)", "Uptrend line (support)"))],
  name: m => m ? tr("Tendance baissière (LH + LL)", "Downtrend (LH + LL)") : tr("Tendance haussière (HH + HL)", "Uptrend (HH + HL)"),
  figQ: () => tr("Comment qualifier la situation de ce marché ?", "How would you describe this market?"),
  alt: (m, key) => STRUCT(m).filter(k => k !== key),
  why(ch, m) {
    const H = kindsOf(ch, "H"), Lw = kindsOf(ch, "L");
    return m ? tr(`Les sommets ${listL(ch, H)} sont de plus en plus bas (LH) et les creux ${listL(ch, Lw)} aussi (LL) : c’est la définition d’une tendance baissière.`, `Highs ${listL(ch, H)} keep getting lower (LH) and so do lows ${listL(ch, Lw)} (LL): that is the definition of a downtrend.`)
      : tr(`Les sommets ${listL(ch, H)} sont de plus en plus hauts (HH) et les creux ${listL(ch, Lw)} aussi (HL) : c’est la définition d’une tendance haussière.`, `Highs ${listL(ch, H)} keep getting higher (HH) and so do lows ${listL(ch, Lw)} (HL): that is the definition of an uptrend.`);
  },
  acts: (ch, m) => [
    m ? { q: ACTQ, ok: tr("Suivre la tendance : vendre les rebonds (lower highs), stop au-dessus du dernier sommet", "Follow the trend: sell the rallies (lower highs), stop above the last high"), bad: [tr("Acheter : après une telle baisse, le prix est forcément « bon marché »", "Buy: after such a fall, the price must be “cheap”"), tr("Chercher le creux exact pour acheter (bottom picking)", "Look for the exact bottom to buy (bottom picking)"), tr("Rester à l’écart tant qu’un double bottom n’est pas apparu", "Stay out until a double bottom appears")] }
      : { q: ACTQ, ok: tr("Suivre la tendance : acheter les replis (higher lows), stop sous le dernier creux", "Follow the trend: buy the pullbacks (higher lows), stop below the last low"), bad: [tr("Vendre à découvert : après une telle hausse, le prix est forcément « trop cher »", "Short: after such a rise, the price must be “too expensive”"), tr("Chercher le sommet exact pour vendre (top picking)", "Look for the exact top to sell (top picking)"), tr("Rester à l’écart tant qu’un double top n’est pas apparu", "Stay out until a double top appears")] },
    { q: m ? tr(`Tu vends à découvert le rebond actuel. Où placer logiquement ton stop-loss ?`, `You short the current rally. Where do you logically put your stop-loss?`) : tr(`Tu achètes le repli actuel. Où placer logiquement ton stop-loss ?`, `You buy the current pullback. Where do you logically put your stop-loss?`),
      ok: m ? tr(`Juste au-dessus du dernier lower high ${pt(ch, 8)}`, `Just above the last lower high ${pt(ch, 8)}`) : tr(`Juste sous le dernier higher low ${pt(ch, 8)}`, `Just below the last higher low ${pt(ch, 8)}`),
      bad: m ? [tr(`Juste au-dessus du dernier lower low ${pt(ch, 7)}`, `Just above the last lower low ${pt(ch, 7)}`), tr(`Au-dessus du tout premier sommet ${pt(ch, 1)}`, `Above the very first high ${pt(ch, 1)}`), tr("Pas de stop : la tendance est clairement baissière", "No stop: the trend is clearly down")]
        : [tr(`Juste sous le dernier higher high ${pt(ch, 7)}`, `Just below the last higher high ${pt(ch, 7)}`), tr(`Sous le tout premier creux ${pt(ch, 2)}`, `Below the very first low ${pt(ch, 2)}`), tr("Pas de stop : la tendance est clairement haussière", "No stop: the trend is clearly up")] }
  ],
  plan: (ch, m) => m ? tr(`Vendre les rebonds vers la ligne de tendance ; stop au-dessus du dernier lower high ${pt(ch, 8)}. Rester vendeur tant que la structure LH/LL tient.`, `Sell rallies towards the trendline; stop above the last lower high ${pt(ch, 8)}. Stay short while the LH/LL structure holds.`)
    : tr(`Acheter les replis vers la ligne de tendance ; stop sous le dernier higher low ${pt(ch, 8)}. Rester acheteur tant que la structure HH/HL tient.`, `Buy pullbacks towards the trendline; stop below the last higher low ${pt(ch, 8)}. Stay long while the HH/HL structure holds.`)
});

/* ---------- 2. range ---------- */
const avg = a => a.reduce((x, y) => x + y, 0) / a.length;
fam({
  keys: ["range"], grp: "struct", course: true, types: ["fig", "act", "act"],
  gen(R) {
    const g = seq(); g.push(R.u(4, 6)); const n = R.i(3, 4);
    for (let k = 0; k < n; k++) { g.push(8 + R.u(-.3, .3), R.i(4, 6)); g.push(2 + R.u(-.3, .3), R.i(4, 6)); }
    g.push(R.u(4, 6), R.i(2, 4)); return g;
  },
  lev(ch) { return { res: avg(ch.P.filter((_, k) => ch.kinds[k] === "H")), sup: avg(ch.P.filter((_, k) => ch.kinds[k] === "L")) }; },
  ann(ch) {
    const { res, sup } = DEF.range.lev(ch);
    return [A.h(res, "res", tr("Résistance : haut du range", "Resistance: top of the range")), A.h(sup, "sup", tr("Support : bas du range", "Support: bottom of the range"), null, null, { lb: true }),
      ...kindsOf(ch, "H").map(k => A.tag(ch, k, Lt(ch, k), "down")), ...kindsOf(ch, "L").map(k => A.tag(ch, k, Lt(ch, k), "up"))];
  },
  name: () => tr("Range (marché sans tendance)", "Range-bound market (no trend)"),
  figQ: () => tr("Comment qualifier la situation de ce marché ?", "How would you describe this market?"),
  alt: () => ["up", "down", "warnTop", "warnBot", "dTopP", "fakeOut"],
  why(ch) { const { res, sup } = DEF.range.lev(ch); return tr(`Les sommets ${listL(ch, kindsOf(ch, "H"))} butent tous vers ${fp(res)} et les creux ${listL(ch, kindsOf(ch, "L"))} tiennent vers ${fp(sup)} : aucun HH/HL ni LH/LL ordonné, le marché est en range.`, `Highs ${listL(ch, kindsOf(ch, "H"))} all stall around ${fp(res)} and lows ${listL(ch, kindsOf(ch, "L"))} hold around ${fp(sup)}: no ordered HH/HL or LH/LL, the market is ranging.`); },
  acts(ch) {
    const { res, sup } = DEF.range.lev(ch);
    return [{ q: ACTQ, ok: tr("Pas de tendance à suivre : acheter près du support, vendre près de la résistance, ou attendre une cassure", "No trend to follow: buy near support, sell near resistance, or wait for a breakout"), bad: [tr("Acheter : la tendance est haussière", "Buy: the trend is up"), tr("Vendre à découvert : la tendance est baissière", "Short: the trend is down"), tr("Acheter chaque test de la résistance en anticipant la cassure", "Buy every test of resistance in anticipation of the breakout")] },
      { q: tr("Tu veux acheter dans ce range. Où entrer et où placer ton stop ?", "You want to buy inside this range. Where do you enter and where is your stop?"), ok: tr(`Acheter près du support (≈ ${fp(sup)}), stop juste en dessous`, `Buy near support (≈ ${fp(sup)}), stop just below`), bad: [tr(`Acheter près de la résistance (≈ ${fp(res)}), stop sous le support`, `Buy near resistance (≈ ${fp(res)}), stop below support`), tr(`Acheter au milieu du range (≈ ${fp((res + sup) / 2)}), sans stop`, `Buy in the middle of the range (≈ ${fp((res + sup) / 2)}), no stop`), tr(`Acheter sous le support (≈ ${fp(sup - (res - sup) / 3)}), stop au-dessus de la résistance`, `Buy below support (≈ ${fp(sup - (res - sup) / 3)}), stop above resistance`)] }];
  },
  plan(ch) { const { res, sup } = DEF.range.lev(ch); return tr(`Jouer le range : achat vers ${fp(sup)} (stop juste dessous), vente vers ${fp(res)} (stop juste dessus) ; ou attendre une clôture hors du range pour suivre la cassure.`, `Trade the range: buy around ${fp(sup)} (stop just below), sell around ${fp(res)} (stop just above); or wait for a close outside the range to follow the breakout.`); }
});

/* ---------- 3-5. warning, retournement confirmé, continuation ---------- */
function warnBase(R) {
  const g = legsUp(R, 3, R.u(0, .6));                                   // 0 L0 · 1 H · 2 L · 3 H · 4 L · 5 sommet
  const top = g.lv[5], hl = g.push(top - R.u(1.5, 2), R.i(3, 4));       // 6 higher low
  const lh = g.push(top - R.u(0.8, Math.min(1.3, top - hl - 0.5)), R.i(3, 4)); // 7 lower high
  const ll = g.push(hl - R.u(0.8, 1.4), R.i(3, 5));                     // 8 lower low
  return Object.assign(g, { top, hl, lh, ll });
}
const W_POINTS = (m, k7, k8, k5) => m
  ? [{ q: tr("Quel point est le premier higher low (plus bas plus haut) ?", "Which point is the first higher low?"), k: k7 }, { q: tr("Quel point est le higher high qui a suivi ?", "Which point is the higher high that followed?"), k: k8 }, { q: tr("Quel point est le dernier lower low de la tendance baissière ?", "Which point is the last lower low of the downtrend?"), k: k5 }]
  : [{ q: tr("Quel point est le premier lower high (plus haut plus bas) ?", "Which point is the first lower high?"), k: k7 }, { q: tr("Quel point est le lower low qui a suivi ?", "Which point is the lower low that followed?"), k: k8 }, { q: tr("Quel point est le dernier higher high de la tendance haussière ?", "Which point is the last higher high of the uptrend?"), k: k5 }];
fam({
  keys: ["warnTop", "warnBot"], grp: "struct", course: true, types: ["fig", "swing", "seq", "point", "point", "act", "lvl"],
  gen(R) { const g = warnBase(R); g.push(g.ll + R.u(0.7, (g.lh - g.ll) * 0.7), R.i(2, 3)); return g; },
  ann: (ch, m) => [...swingTags(ch), A.h(ch.P[8], "neck", m ? tr("Sa cassure confirmerait le retournement", "A break would confirm the reversal") : tr("Sa cassure confirmerait le retournement", "A break would confirm the reversal"), ch.ts[6], null, { lb: !m }), A.tagAt(lastT(ch), nowP(ch), "WARNING", m, "neck")],
  name: m => m ? tr("Warning : higher low + higher high (tendance baissière pas encore cassée)", "Warning: higher low + higher high (downtrend not broken yet)") : tr("Warning : lower high + lower low (tendance haussière pas encore cassée)", "Warning: lower high + lower low (uptrend not broken yet)"),
  figQ: () => tr("Comment qualifier la situation de ce marché ?", "How would you describe this market?"),
  alt: (m, key) => STRUCT(m).filter(k => k !== key),
  why: (ch, m) => m ? tr(`Jusqu’au creux ${pt(ch, 5)}, la structure est baissière (LH/LL). Puis ${pt(ch, 7)} est un higher low et ${pt(ch, 8)} un higher high (au-dessus de ${Lt(ch, 6)}) : WARNING. Le prix actuel (${fp(nowP(ch))}) n’a pas dépassé ${Lt(ch, 8)} : la tendance baissière n’est pas encore cassée.`, `Down to low ${pt(ch, 5)}, the structure is bearish (LH/LL). Then ${pt(ch, 7)} is a higher low and ${pt(ch, 8)} a higher high (above ${Lt(ch, 6)}): WARNING. The current price (${fp(nowP(ch))}) has not exceeded ${Lt(ch, 8)}: the downtrend is not broken yet.`)
    : tr(`Jusqu’au sommet ${pt(ch, 5)}, la structure est haussière (HH/HL). Puis ${pt(ch, 7)} est un lower high et ${pt(ch, 8)} un lower low (sous ${Lt(ch, 6)}) : WARNING. Le prix actuel (${fp(nowP(ch))}) n’est pas repassé sous ${Lt(ch, 8)} : la tendance haussière n’est pas encore cassée.`, `Up to high ${pt(ch, 5)}, the structure is bullish (HH/HL). Then ${pt(ch, 7)} is a lower high and ${pt(ch, 8)} a lower low (below ${Lt(ch, 6)}): WARNING. The current price (${fp(nowP(ch))}) has not gone back below ${Lt(ch, 8)}: the uptrend is not broken yet.`),
  points: (ch, m) => [...W_POINTS(m, 7, 8, 5), { q: m ? tr("Au-dessus de quel point le prix doit-il passer pour confirmer le changement de tendance ?", "Above which point must the price trade to confirm the trend change?") : tr("Sous quel point le prix doit-il passer pour confirmer le changement de tendance ?", "Below which point must the price trade to confirm the trend change?"), k: 8 }],
  acts: (ch, m) => [m ? { q: ACTQ, ok: tr(`Warning seulement : ne pas acheter encore ; la tendance baissière tient tant que ${Lt(ch, 8)} n’est pas dépassé (on peut resserrer le stop d’un short)`, `Warning only: do not buy yet; the downtrend holds while ${Lt(ch, 8)} is not exceeded (you can tighten a short’s stop)`), bad: [tr("Acheter immédiatement : higher low + higher high suffisent à confirmer le retournement", "Buy immediately: higher low + higher high are enough to confirm the reversal"), tr("Vendre davantage : un higher high est un signal de vente", "Sell more: a higher high is a sell signal"), tr("Ignorer : un higher high n’a aucune signification", "Ignore it: a higher high means nothing")] }
    : { q: ACTQ, ok: tr(`Warning seulement : ne pas shorter encore ; la tendance haussière tient tant que ${Lt(ch, 8)} n’est pas cassé (on peut resserrer le stop d’un long)`, `Warning only: do not short yet; the uptrend holds while ${Lt(ch, 8)} is not broken (you can tighten a long’s stop)`), bad: [tr("Vendre à découvert immédiatement : lower high + lower low suffisent à confirmer le retournement", "Short immediately: lower high + lower low are enough to confirm the reversal"), tr("Acheter massivement : un lower low est un signal d’achat", "Buy heavily: a lower low is a buy signal"), tr("Ignorer : un lower low n’a aucune signification", "Ignore it: a lower low means nothing")] }],
  lvls: (ch, m) => [{ q: m ? tr("À quel niveau le changement de tendance (baissière → haussière) serait-il confirmé ?", "At what level would the trend change (down → up) be confirmed?") : tr("À quel niveau le changement de tendance (haussière → baissière) serait-il confirmé ?", "At what level would the trend change (up → down) be confirmed?"), v: ch.P[8], w: [ch.P[6], ch.P[7], ch.P[5]], sol: tr(`C’est l’extrême ${pt(ch, 8)} qui doit être cassé : c’est le dernier maillon de la séquence.`, `It is extreme ${pt(ch, 8)} that must be broken: the last link of the sequence.`) }],
  plan: (ch, m) => m ? tr(`Pas d’achat tant que ${pt(ch, 8)} n’est pas dépassé. Un short existant : resserrer le stop. Achat seulement sur cassure de ${Lt(ch, 8)} (retournement confirmé).`, `No buy while ${pt(ch, 8)} is not exceeded. An existing short: tighten the stop. Buy only on a break of ${Lt(ch, 8)} (confirmed reversal).`)
    : tr(`Pas de short tant que ${pt(ch, 8)} n’est pas cassé. Un long existant : resserrer le stop. Vente seulement sur cassure de ${Lt(ch, 8)} (retournement confirmé).`, `No short while ${pt(ch, 8)} is not broken. An existing long: tighten the stop. Sell only on a break of ${Lt(ch, 8)} (confirmed reversal).`)
});
fam({
  keys: ["revDown", "revUp"], grp: "struct", course: true, types: ["fig", "swing", "seq", "point", "act", "act", "lvl"],
  gen(R) { const g = warnBase(R); g.push(g.ll + R.u(0.6, (g.lh - g.ll) * 0.75), R.i(3, 4)); g.push(g.ll - R.u(0.8, 1.4), R.i(3, 5)); return g; },
  ann: (ch, m) => [...swingTags(ch), A.h(ch.P[8], "neck", m ? tr("Higher high dépassé → retournement confirmé", "Higher high exceeded → reversal confirmed") : tr("Lower low cassé → retournement confirmé", "Lower low broken → reversal confirmed"), ch.ts[6], null, { lb: !m }), A.h(ch.P[9] + (m ? -1 : 1) * ch.U * 0.25, "stop", tr("Stop", "Stop"), ch.ts[9], null, { lb: m }), nowArrow(ch, m)],
  name: m => m ? tr("Changement de tendance confirmé : baissière → haussière", "Confirmed trend change: down → up") : tr("Changement de tendance confirmé : haussière → baissière", "Confirmed trend change: up → down"),
  figQ: () => tr("Comment qualifier la situation de ce marché ?", "How would you describe this market?"),
  alt: (m, key) => STRUCT(m).filter(k => k !== key),
  why: (ch, m) => m ? tr(`${pt(ch, 7)} est un higher low, ${pt(ch, 8)} un higher high, puis le prix (${fp(nowP(ch))}) passe au-dessus de ${Lt(ch, 8)} : les 3 étapes sont réunies, le changement de tendance est confirmé.`, `${pt(ch, 7)} is a higher low, ${pt(ch, 8)} a higher high, then the price (${fp(nowP(ch))}) moves above ${Lt(ch, 8)}: all 3 steps are there, the trend change is confirmed.`)
    : tr(`${pt(ch, 7)} est un lower high, ${pt(ch, 8)} un lower low, puis le prix (${fp(nowP(ch))}) passe sous ${Lt(ch, 8)} : les 3 étapes sont réunies, le changement de tendance est confirmé.`, `${pt(ch, 7)} is a lower high, ${pt(ch, 8)} a lower low, then the price (${fp(nowP(ch))}) falls below ${Lt(ch, 8)}: all 3 steps are there, the trend change is confirmed.`),
  points: (ch, m) => [...W_POINTS(m, 7, 8, 5).slice(0, 2), { q: m ? tr("Quel point est le dernier higher low, sous lequel placer le stop d’un achat ?", "Which point is the last higher low, below which a long’s stop goes?") : tr("Quel point est le dernier lower high, au-dessus duquel placer le stop d’une vente ?", "Which point is the last lower high, above which a short’s stop goes?"), k: 9 }, { q: m ? tr("Quel niveau le prix vient-il de dépasser pour confirmer le retournement ?", "Which level has the price just exceeded to confirm the reversal?") : tr("Quel niveau le prix vient-il de casser pour confirmer le retournement ?", "Which level has the price just broken to confirm the reversal?"), k: 8 }],
  acts: (ch, m) => [m ? { q: ACTQ, ok: tr("Retournement confirmé : chercher des achats sur les replis, stop sous le dernier higher low", "Confirmed reversal: look to buy dips, stop below the last higher low"), bad: [tr("Vendre le rebond : la tendance baissière n’est pas affectée", "Sell the bounce: the downtrend is unaffected"), tr("Attendre encore un nouveau plus bas avant de conclure", "Wait for another new low before concluding"), tr("Rien n’est confirmé tant que le prix n’a pas retrouvé son plus haut historique", "Nothing is confirmed until the price is back at its all-time high")] }
    : { q: ACTQ, ok: tr("Retournement confirmé : chercher des ventes sur les rebonds, stop au-dessus du dernier lower high", "Confirmed reversal: look to sell rallies, stop above the last lower high"), bad: [tr("Acheter le repli : la tendance haussière n’est pas affectée", "Buy the dip: the uptrend is unaffected"), tr("Attendre encore un nouveau plus haut avant de conclure", "Wait for another new high before concluding"), tr("Rien n’est confirmé tant que le prix n’est pas revenu au point de départ de la hausse", "Nothing is confirmed until the price is back where the rally started")] },
    { q: m ? tr("Tu achètes maintenant. Où placer ton stop ?", "You buy now. Where is your stop?") : tr("Tu vends à découvert maintenant. Où placer ton stop ?", "You short now. Where is your stop?"),
      ok: m ? tr(`Juste sous le dernier higher low ${pt(ch, 9)}`, `Just below the last higher low ${pt(ch, 9)}`) : tr(`Juste au-dessus du dernier lower high ${pt(ch, 9)}`, `Just above the last lower high ${pt(ch, 9)}`),
      bad: m ? [tr(`Juste sous le niveau cassé ${pt(ch, 8)}`, `Just below the broken level ${pt(ch, 8)}`), tr(`Sous le creux le plus bas ${pt(ch, 5)}`, `Below the lowest low ${pt(ch, 5)}`), tr("Pas de stop : le retournement est confirmé", "No stop: the reversal is confirmed")]
        : [tr(`Juste au-dessus du niveau cassé ${pt(ch, 8)}`, `Just above the broken level ${pt(ch, 8)}`), tr(`Au-dessus du sommet le plus haut ${pt(ch, 5)}`, `Above the highest high ${pt(ch, 5)}`), tr("Pas de stop : le retournement est confirmé", "No stop: the reversal is confirmed")] }],
  lvls: (ch, m) => [{ q: m ? tr("Quel niveau le prix a-t-il dépassé pour confirmer le changement de tendance ?", "Which level did the price exceed to confirm the trend change?") : tr("Quel niveau le prix a-t-il cassé pour confirmer le changement de tendance ?", "Which level did the price break to confirm the trend change?"), v: ch.P[8], w: [ch.P[6], ch.P[7], ch.P[9]], sol: tr(`Le niveau de confirmation est l’extrême ${pt(ch, 8)}.`, `The confirmation level is extreme ${pt(ch, 8)}.`) }],
  plan: (ch, m) => m ? tr(`Achat (ou achat des replis) ; stop sous le dernier higher low ${pt(ch, 9)} ; tant que les creux montent, garder la position et remonter le stop.`, `Buy (or buy the dips); stop below the last higher low ${pt(ch, 9)}; while lows keep rising, hold and trail the stop.`)
    : tr(`Vente à découvert (ou vente des rebonds) ; stop au-dessus du dernier lower high ${pt(ch, 9)} ; tant que les sommets baissent, garder la position et abaisser le stop.`, `Short (or sell the rallies); stop above the last lower high ${pt(ch, 9)}; while highs keep falling, hold and trail the stop down.`)
});
fam({
  keys: ["contBuy", "contSell"], grp: "struct", course: true, types: ["fig", "point", "act", "act"],
  gen(R) { const g = warnBase(R); g.push(g.top + R.u(0.5, 1.1), R.i(5, 7)); return g; },
  ann: (ch, m) => [...swingTags(ch), { ty: "seg", t0: ch.ts[5], p0: ch.P[5], t1: ch.ts[6], p1: ch.P[6], tone: "neck" }, { ty: "seg", t0: ch.ts[6], p0: ch.P[6], t1: ch.ts[7], p1: ch.P[7], tone: "neck" }, { ty: "seg", t0: ch.ts[7], p0: ch.P[7], t1: ch.ts[8], p1: ch.P[8], tone: "neck", label: tr("correction ABCD", "ABCD correction"), lb: !m }, A.h(ch.P[7], "tl", tr("Ancien swing high", "Old swing high"), ch.ts[7], null, { lb: m }), nowArrow(ch, !m)],
  name: m => m ? tr("Continuation sell : le warning échoue, la baisse reprend", "Continuation sell: the warning fails, the decline resumes") : tr("Continuation buy : le warning échoue, la hausse reprend", "Continuation buy: the warning fails, the rally resumes"),
  figQ: () => tr("Comment qualifier la situation de ce marché ?", "How would you describe this market?"),
  alt: (m, key) => STRUCT(m).filter(k => k !== key),
  why: (ch, m) => m ? tr(`${pt(ch, 7)} (higher low) et ${pt(ch, 8)} (higher high) donnaient un warning, mais ${Lt(ch, 8)} n’a jamais été dépassé et le prix (${fp(nowP(ch))}) repasse sous ${Lt(ch, 7)} puis sous ${Lt(ch, 5)} : les points ${Lt(ch, 5)} → ${Lt(ch, 8)} formaient une correction ABCD. Signal de continuation sell.`, `${pt(ch, 7)} (higher low) and ${pt(ch, 8)} (higher high) gave a warning, but ${Lt(ch, 8)} was never exceeded and the price (${fp(nowP(ch))}) falls back below ${Lt(ch, 7)} then ${Lt(ch, 5)}: points ${Lt(ch, 5)} → ${Lt(ch, 8)} were an ABCD correction. Continuation sell signal.`)
    : tr(`${pt(ch, 7)} (lower high) et ${pt(ch, 8)} (lower low) donnaient un warning, mais ${Lt(ch, 8)} n’a jamais été cassé et le prix (${fp(nowP(ch))}) repasse au-dessus de ${Lt(ch, 7)} puis de ${Lt(ch, 5)} : les points ${Lt(ch, 5)} → ${Lt(ch, 8)} formaient une correction ABCD. Signal de continuation buy.`, `${pt(ch, 7)} (lower high) and ${pt(ch, 8)} (lower low) gave a warning, but ${Lt(ch, 8)} was never broken and the price (${fp(nowP(ch))}) moves back above ${Lt(ch, 7)} then ${Lt(ch, 5)}: points ${Lt(ch, 5)} → ${Lt(ch, 8)} were an ABCD correction. Continuation buy signal.`),
  points: (ch, m) => [{ q: m ? tr("Quel point est le higher high du warning, jamais dépassé ensuite ?", "Which point is the warning’s higher high, never exceeded afterwards?") : tr("Quel point est le lower low du warning, jamais cassé ensuite ?", "Which point is the warning’s lower low, never broken afterwards?"), k: 8 }, { q: m ? tr("Quel point est le higher low du warning ?", "Which point is the warning’s higher low?") : tr("Quel point est le lower high du warning ?", "Which point is the warning’s lower high?"), k: 7 }],
  acts: (ch, m) => [m ? { q: ACTQ, ok: tr("Continuation sell : le warning n’a pas abouti, vendre la reprise de la baisse", "Continuation sell: the warning did not play out, sell the resumed decline"), bad: [tr("Acheter : higher low + higher high = tendance haussière confirmée", "Buy: higher low + higher high = confirmed uptrend"), tr("Attendre que le prix dépasse le higher high pour vendre plus haut", "Wait for the price to exceed the higher high to sell higher"), tr("Rester à l’écart : le marché est en range", "Stay out: the market is ranging")] }
    : { q: ACTQ, ok: tr("Continuation buy : le warning n’a pas abouti, acheter la reprise de la hausse", "Continuation buy: the warning did not play out, buy the resumed rally"), bad: [tr("Vendre à découvert : lower high + lower low = tendance baissière confirmée", "Short: lower high + lower low = confirmed downtrend"), tr("Attendre que le prix casse le lower low pour acheter moins cher", "Wait for the price to break the lower low to buy cheaper"), tr("Rester à l’écart : le marché est en range", "Stay out: the market is ranging")] },
    { q: m ? tr("Tu vends sur ce signal. Où placer ton stop ?", "You sell on this signal. Where is your stop?") : tr("Tu achètes sur ce signal. Où placer ton stop ?", "You buy on this signal. Where is your stop?"), ok: m ? tr(`Au-dessus du higher high de la correction ${pt(ch, 8)}`, `Above the correction’s higher high ${pt(ch, 8)}`) : tr(`Sous le lower low de la correction ${pt(ch, 8)}`, `Below the correction’s lower low ${pt(ch, 8)}`), bad: m ? [tr(`Au-dessus de l’ancien swing low ${pt(ch, 5)}`, `Above the old swing low ${pt(ch, 5)}`), tr(`Au-dessus du tout premier sommet ${pt(ch, 1)}`, `Above the very first high ${pt(ch, 1)}`), tr("Pas de stop : la tendance a repris", "No stop: the trend has resumed")] : [tr(`Sous l’ancien swing high ${pt(ch, 5)}`, `Below the old swing high ${pt(ch, 5)}`), tr(`Sous le tout premier creux ${pt(ch, 2)}`, `Below the very first low ${pt(ch, 2)}`), tr("Pas de stop : la tendance a repris", "No stop: the trend has resumed")] }],
  plan: (ch, m) => m ? tr(`Vente sur le passage sous ${pt(ch, 5)} ; stop au-dessus de ${pt(ch, 8)}.`, `Sell on the move below ${pt(ch, 5)}; stop above ${pt(ch, 8)}.`) : tr(`Achat sur le passage au-dessus de ${pt(ch, 5)} ; stop sous ${pt(ch, 8)}.`, `Buy on the move above ${pt(ch, 5)}; stop below ${pt(ch, 8)}.`)
});

/* ---------- 6. double top / double bottom ---------- */
function dtGen(R, pending) {
  const g = legsUp(R, 2, R.u(0, .6));                       // 0 · 1 H · 2 L · 3 H
  const l2 = g.push(g.lv[3] - R.u(1.4, 1.9), R.i(3, 4));    // 4
  const t1 = g.push(l2 + R.u(3.4, 4.2), R.i(4, 6));         // 5 sommet 1
  const nk = g.push(t1 - R.u(2.2, 2.9), R.i(4, 6));         // 6 neckline
  g.push(t1 + R.u(-0.15, 0.15), R.i(4, 6));                 // 7 sommet 2
  g.push(pending ? nk + R.u(0.6, 1.1) : nk - R.u(0.7, 1.2), pending ? R.i(3, 4) : R.i(5, 6));
  return g;
}
const dtLev = ch => { const ex = ch.m ? Math.min(ch.P[5], ch.P[7]) : Math.max(ch.P[5], ch.P[7]), nk = ch.P[6], h = Math.abs(ex - nk), dir = ch.m ? 1 : -1; return { ex, nk, h, dir, tgt: nk + dir * h }; };
fam({
  keys: ["dTop", "dBot"], grp: "fig", course: true, types: ["fig", "point", "act", "act", "lvl", "lvl"],
  gen: R => dtGen(R, false),
  ann(ch, m) {
    const { ex, nk, h, dir, tgt } = dtLev(ch), t7 = ch.ts[7], tn = lastT(ch);
    return [A.tag(ch, 5, `${Lt(ch, 5)} · ${m ? tr("creux 1", "low 1") : tr("sommet 1", "top 1")}`, "neck"), A.tag(ch, 7, `${Lt(ch, 7)} · ${m ? tr("creux 2", "low 2") : tr("sommet 2", "top 2")}`, "neck"),
      A.h((ch.P[5] + ch.P[7]) / 2, m ? "sup" : "res", m ? tr("Support testé 2 fois", "Support tested twice") : tr("Résistance testée 2 fois", "Resistance tested twice"), ch.ts[5] - 2, t7 + 2, { lp: "l", lb: m }),
      A.h(nk, "neck", tr("Neckline", "Neckline"), ch.ts[5], null, { lp: "l", lb: !m }),
      A.meas(t7 + 1, nk, ex, "h"), A.meas(tn + 2, nk, tgt, "h", "up"),
      A.h(tgt, "tgt", tr("Objectif ≈ neckline ± h", "Target ≈ neckline ± h"), t7, null, { lb: !m }),
      A.h(ex - dir * ch.U * 0.3, "stop", "Stop", t7, null, { lb: m }), nowArrow(ch, m)];
  },
  name: m => m ? tr("Double bottom (confirmé)", "Double bottom (confirmed)") : tr("Double top (confirmé)", "Double top (confirmed)"),
  alt: m => m ? ["dBotP", "warnBot", "range", "ihs", "revUp", "ascTri"] : ["dTopP", "warnTop", "range", "hs", "revDown", "descTri"],
  why(ch, m) { const { nk } = dtLev(ch); return m ? tr(`Deux creux au même niveau, ${pt(ch, 5)} et ${pt(ch, 7)}, séparés par le sommet ${pt(ch, 6)} (neckline). Le prix (${fp(nowP(ch))}) est passé au-dessus de ${fp(nk)} : le double bottom est confirmé.`, `Two lows at the same level, ${pt(ch, 5)} and ${pt(ch, 7)}, separated by high ${pt(ch, 6)} (neckline). The price (${fp(nowP(ch))}) has moved above ${fp(nk)}: the double bottom is confirmed.`)
    : tr(`Deux sommets au même niveau, ${pt(ch, 5)} et ${pt(ch, 7)}, séparés par le creux ${pt(ch, 6)} (neckline). Le prix (${fp(nowP(ch))}) est passé sous ${fp(nk)} : le double top est confirmé.`, `Two highs at the same level, ${pt(ch, 5)} and ${pt(ch, 7)}, separated by low ${pt(ch, 6)} (neckline). The price (${fp(nowP(ch))}) has fallen below ${fp(nk)}: the double top is confirmed.`); },
  points: (ch, m) => [{ q: m ? tr("Quel point est la neckline (le sommet entre les deux creux) ?", "Which point is the neckline (the high between the two lows)?") : tr("Quel point est la neckline (le creux entre les deux sommets) ?", "Which point is the neckline (the low between the two highs)?"), k: 6 }, { q: m ? tr("Quel point est le second creux ?", "Which point is the second low?") : tr("Quel point est le second sommet ?", "Which point is the second high?"), k: 7 }],
  acts(ch, m) {
    const { ex, nk, tgt } = dtLev(ch);
    return [m ? { q: tr("Le prix vient de clôturer au-dessus de la neckline. Quelle décision ?", "The price has just closed above the neckline. What do you do?"), ok: tr("Acheter : la neckline est cassée, le double bottom est confirmé ; stop sous les creux", "Buy: the neckline is broken, the double bottom is confirmed; stop below the lows"), bad: [tr("Vendre : le prix bute sur une résistance", "Sell: the price is hitting resistance"), tr("Attendre un troisième creux avant d’agir", "Wait for a third low before acting"), tr("Vendre la cassure : c’est une figure de continuation baissière", "Sell the breakout: it is a bearish continuation pattern")] }
      : { q: tr("Le prix vient de clôturer sous la neckline. Quelle décision ?", "The price has just closed below the neckline. What do you do?"), ok: tr("Vendre à découvert : la neckline est cassée, le double top est confirmé ; stop au-dessus des sommets", "Short: the neckline is broken, the double top is confirmed; stop above the highs"), bad: [tr("Acheter : le prix est revenu sur un support", "Buy: the price is back on support"), tr("Attendre un troisième sommet avant d’agir", "Wait for a third high before acting"), tr("Acheter la cassure : c’est une figure de continuation haussière", "Buy the breakout: it is a bullish continuation pattern")] },
      { q: m ? tr("Tu achètes à la cassure. Où placer ton stop ?", "You buy the breakout. Where is your stop?") : tr("Tu vends à découvert à la cassure. Où placer ton stop ?", "You short the breakout. Where is your stop?"), ok: m ? tr(`Juste sous les deux creux (≈ ${fp(ex)})`, `Just below the two lows (≈ ${fp(ex)})`) : tr(`Juste au-dessus des deux sommets (≈ ${fp(ex)})`, `Just above the two highs (≈ ${fp(ex)})`), bad: m ? [tr(`Juste au-dessus de la neckline (≈ ${fp(nk)})`, `Just above the neckline (≈ ${fp(nk)})`), tr(`Au niveau de l’objectif (≈ ${fp(tgt)})`, `At the target (≈ ${fp(tgt)})`), tr("Aucun stop : la figure est confirmée", "No stop: the pattern is confirmed")] : [tr(`Juste sous la neckline (≈ ${fp(nk)})`, `Just below the neckline (≈ ${fp(nk)})`), tr(`Au niveau de l’objectif (≈ ${fp(tgt)})`, `At the target (≈ ${fp(tgt)})`), tr("Aucun stop : la figure est confirmée", "No stop: the pattern is confirmed")] }];
  },
  lvls(ch, m) {
    const { ex, nk, h, dir, tgt } = dtLev(ch);
    return [{ q: m ? tr(`Creux à ${fp(ch.P[5])} et ${fp(ch.P[7])}, neckline à ${fp(nk)}. Le prix clôture au-dessus de la neckline. Quel objectif donne la méthode classique (hauteur de la figure reportée) ?`, `Lows at ${fp(ch.P[5])} and ${fp(ch.P[7])}, neckline at ${fp(nk)}. The price closes above the neckline. What target does the classic method give (pattern height projected)?`)
        : tr(`Sommets à ${fp(ch.P[5])} et ${fp(ch.P[7])}, neckline à ${fp(nk)}. Le prix clôture sous la neckline. Quel objectif donne la méthode classique (hauteur de la figure reportée) ?`, `Highs at ${fp(ch.P[5])} and ${fp(ch.P[7])}, neckline at ${fp(nk)}. The price closes below the neckline. What target does the classic method give (pattern height projected)?`),
      v: tgt, w: [nk + dir * h / 2, nk + dir * 2 * h, ex - dir * h], sol: tr(`h = |${fp(ex)} − ${fp(nk)}| = ${fp(h)} ; objectif = ${fp(nk)} ${dir > 0 ? "+" : "−"} ${fp(h)} = <b>${fp(tgt)}</b> (méthode classique, hors slides).`, `h = |${fp(ex)} − ${fp(nk)}| = ${fp(h)}; target = ${fp(nk)} ${dir > 0 ? "+" : "−"} ${fp(h)} = <b>${fp(tgt)}</b> (classic method, not in the slides).`) },
    { q: tr("À quel niveau le prix confirme-t-il la figure ?", "At what level does the price confirm the pattern?"), v: nk, w: [ex, ch.P[4], (ex + nk) / 2], sol: tr(`La confirmation vient de la cassure de la neckline ${pt(ch, 6)}.`, `Confirmation comes from the break of neckline ${pt(ch, 6)}.`) }];
  },
  plan(ch, m) { const { ex, nk, h, tgt } = dtLev(ch); return m ? tr(`Achat à la clôture au-dessus de la neckline (${fp(nk)}) ; stop sous les creux (≈ ${fp(ex)}) ; objectif ≈ ${fp(nk)} + ${fp(h)} = ${fp(tgt)}.`, `Buy on the close above the neckline (${fp(nk)}); stop below the lows (≈ ${fp(ex)}); target ≈ ${fp(nk)} + ${fp(h)} = ${fp(tgt)}.`) : tr(`Vente à la clôture sous la neckline (${fp(nk)}) ; stop au-dessus des sommets (≈ ${fp(ex)}) ; objectif ≈ ${fp(nk)} − ${fp(h)} = ${fp(tgt)}.`, `Sell on the close below the neckline (${fp(nk)}); stop above the highs (≈ ${fp(ex)}); target ≈ ${fp(nk)} − ${fp(h)} = ${fp(tgt)}.`); }
});
fam({
  keys: ["dTopP", "dBotP"], grp: "fig", course: true, types: ["fig", "act", "lvl"],
  gen: R => dtGen(R, true),
  ann(ch, m) { const { nk } = dtLev(ch); return [A.tag(ch, 5, `${Lt(ch, 5)} · ${m ? tr("creux 1", "low 1") : tr("sommet 1", "top 1")}`, "neck"), A.tag(ch, 7, `${Lt(ch, 7)} · ${m ? tr("creux 2", "low 2") : tr("sommet 2", "top 2")}`, "neck"), A.h(nk, "neck", tr("Neckline : pas encore cassée", "Neckline: not broken yet"), ch.ts[5], null, { lp: "l", lb: !m })]; },
  name: m => m ? tr("Double bottom en formation (neckline pas encore cassée)", "Double bottom forming (neckline not broken yet)") : tr("Double top en formation (neckline pas encore cassée)", "Double top forming (neckline not broken yet)"),
  alt: m => m ? ["dBot", "warnBot", "range", "ihs", "revUp"] : ["dTop", "warnTop", "range", "hs", "revDown"],
  why(ch, m) { const { nk } = dtLev(ch); return m ? tr(`Deux creux au même niveau (${pt(ch, 5)} et ${pt(ch, 7)}), mais le prix (${fp(nowP(ch))}) est encore sous la neckline ${fp(nk)} : la figure n’est pas confirmée.`, `Two lows at the same level (${pt(ch, 5)} and ${pt(ch, 7)}), but the price (${fp(nowP(ch))}) is still below the ${fp(nk)} neckline: the pattern is not confirmed.`) : tr(`Deux sommets au même niveau (${pt(ch, 5)} et ${pt(ch, 7)}), mais le prix (${fp(nowP(ch))}) est encore au-dessus de la neckline ${fp(nk)} : la figure n’est pas confirmée.`, `Two highs at the same level (${pt(ch, 5)} and ${pt(ch, 7)}), but the price (${fp(nowP(ch))}) is still above the ${fp(nk)} neckline: the pattern is not confirmed.`); },
  acts(ch, m) { const { nk } = dtLev(ch); return [m ? { q: tr("Le second creux est formé, le prix remonte. Quelle décision ?", "The second low is in, the price is rising. What do you do?"), ok: tr(`Attendre la cassure de la neckline (${fp(nk)}) : sans elle, le double bottom n’est pas confirmé`, `Wait for the neckline break (${fp(nk)}): without it, the double bottom is not confirmed`), bad: [tr("Acheter tout de suite : deux creux suffisent", "Buy right away: two lows are enough"), tr("Vendre à découvert : le double bottom est une figure baissière", "Short: the double bottom is a bearish pattern"), tr("Acheter seulement si le prix passe sous les creux", "Buy only if the price falls below the lows")] }
    : { q: tr("Le second sommet est formé, le prix redescend. Quelle décision ?", "The second high is in, the price is falling. What do you do?"), ok: tr(`Attendre la cassure de la neckline (${fp(nk)}) : sans elle, le double top n’est pas confirmé`, `Wait for the neckline break (${fp(nk)}): without it, the double top is not confirmed`), bad: [tr("Vendre à découvert tout de suite : deux sommets suffisent", "Short right away: two highs are enough"), tr("Acheter : le double top est une figure haussière", "Buy: the double top is a bullish pattern"), tr("Vendre seulement si le prix dépasse les sommets", "Sell only if the price exceeds the highs")] }]; },
  lvls(ch, m) { const { ex, nk } = dtLev(ch); return [{ q: m ? tr("Au-dessus de quel niveau le double bottom serait-il confirmé ?", "Above which level would the double bottom be confirmed?") : tr("Sous quel niveau le double top serait-il confirmé ?", "Below which level would the double top be confirmed?"), v: nk, w: [ex, ch.P[4], (ex + nk) / 2], sol: tr(`C’est la neckline ${pt(ch, 6)}, l’extrême entre les deux ${m ? "creux" : "sommets"}.`, `It is the neckline ${pt(ch, 6)}, the extreme between the two ${m ? "lows" : "highs"}.`) }]; },
  plan(ch, m) { const { nk } = dtLev(ch); return m ? tr(`Pas encore d’achat : attendre une clôture au-dessus de ${fp(nk)}.`, `No buy yet: wait for a close above ${fp(nk)}.`) : tr(`Pas encore de vente : attendre une clôture sous ${fp(nk)}.`, `No sell yet: wait for a close below ${fp(nk)}.`); }
});

/* ---------- 7. tête-épaules (classique) ---------- */
fam({
  keys: ["hs", "ihs"], grp: "fig", course: false, types: ["fig", "point", "act", "lvl"],
  gen(R) {
    const g = seq(); g.push(R.u(0, .5));
    g.push(g.lv[0] + R.u(3, 3.4), R.i(4, 6)); g.push(g.lv[1] - R.u(1.4, 1.8), R.i(3, 4));
    const ls = g.push(g.lv[2] + R.u(3, 3.5), R.i(4, 5)), n1 = g.push(ls - R.u(1.8, 2.2), R.i(3, 5));
    g.push(ls + R.u(1.6, 2.1), R.i(4, 6)); const n2 = g.push(n1 + R.u(-.25, .25), R.i(4, 6));
    g.push(ls + R.u(-.4, .25), R.i(3, 5));
    const ts = tsOf(g.sp), tn = ts[7] + R.i(4, 5);
    g.push(lineAt(ts[4], n1, ts[6], n2)(tn) - R.u(.6, 1), tn - ts[7]); return g;
  },
  lev(ch) { const nk = (ch.P[4] + ch.P[6]) / 2, hd = ch.P[5], h = Math.abs(hd - nk), dir = ch.m ? 1 : -1; return { nk, hd, h, dir, tgt: nk + dir * h }; },
  ann(ch, m) { const { h, dir, tgt, nk } = DEF.hs.lev(ch); return [A.tag(ch, 3, `${Lt(ch, 3)} · ${tr("épaule G", "left sh.")}`, "neck"), A.tag(ch, 5, `${Lt(ch, 5)} · ${tr("tête", "head")}`, "neck"), A.tag(ch, 7, `${Lt(ch, 7)} · ${tr("épaule D", "right sh.")}`, "neck"), A.seg(ch, 4, 6, "neck", tr("Ligne de cou", "Neckline")), A.meas(ch.ts[5] + 1, nk, ch.P[5], "h"), A.h(tgt, "tgt", tr("Objectif ≈ ligne de cou ± h", "Target ≈ neckline ± h"), ch.ts[7], null, { lb: !m }), A.h(ch.P[7] - dir * ch.U * 0.3, "stop", "Stop", ch.ts[7], null, { lb: m }), nowArrow(ch, m)]; },
  name: m => m ? tr("Tête-épaules inversée (inverse head & shoulders)", "Inverse head & shoulders") : tr("Tête-épaules (head & shoulders)", "Head & shoulders"),
  alt: m => m ? ["dBot", "revUp", "warnBot", "ascTri"] : ["dTop", "revDown", "warnTop", "descTri"],
  why: (ch, m) => m ? tr(`${pt(ch, 3)}, ${pt(ch, 5)} (le plus bas : la tête) et ${pt(ch, 7)} forment trois creux ; la ligne de cou relie ${Lt(ch, 4)} et ${Lt(ch, 6)}. Le prix (${fp(nowP(ch))}) est passé au-dessus : figure confirmée.`, `${pt(ch, 3)}, ${pt(ch, 5)} (the lowest: the head) and ${pt(ch, 7)} are three lows; the neckline joins ${Lt(ch, 4)} and ${Lt(ch, 6)}. The price (${fp(nowP(ch))}) has moved above it: pattern confirmed.`)
    : tr(`${pt(ch, 3)}, ${pt(ch, 5)} (le plus haut : la tête) et ${pt(ch, 7)} forment trois sommets ; la ligne de cou relie ${Lt(ch, 4)} et ${Lt(ch, 6)}. Le prix (${fp(nowP(ch))}) est passé dessous : figure confirmée.`, `${pt(ch, 3)}, ${pt(ch, 5)} (the highest: the head) and ${pt(ch, 7)} are three highs; the neckline joins ${Lt(ch, 4)} and ${Lt(ch, 6)}. The price (${fp(nowP(ch))}) has fallen below it: pattern confirmed.`),
  points: () => [{ q: tr("Quel point est la tête ?", "Which point is the head?"), k: 5 }, { q: tr("Quel point est l’épaule droite ?", "Which point is the right shoulder?"), k: 7 }, { q: tr("Quel point est l’épaule gauche ?", "Which point is the left shoulder?"), k: 3 }],
  acts: (ch, m) => [{ q: tr("Le prix vient de casser la ligne de cou. Quelle décision ?", "The price has just broken the neckline. What do you do?"), ok: m ? tr("Acheter ; stop sous l’épaule droite", "Buy; stop below the right shoulder") : tr("Vendre à découvert ; stop au-dessus de l’épaule droite", "Short; stop above the right shoulder"), bad: m ? [tr("Vendre : trois creux = tendance baissière", "Sell: three lows = downtrend"), tr("Acheter seulement quand le prix repasse sous la tête", "Buy only when the price falls back below the head"), tr("Attendre une quatrième épaule", "Wait for a fourth shoulder")] : [tr("Acheter : trois sommets = tendance haussière", "Buy: three highs = uptrend"), tr("Vendre seulement quand le prix dépasse la tête", "Sell only when the price exceeds the head"), tr("Attendre une quatrième épaule", "Wait for a fourth shoulder")] }],
  lvls(ch) { const { nk, hd, h, dir, tgt } = DEF.hs.lev(ch); return [{ q: tr(`Tête à ${fp(hd)}, ligne de cou vers ${fp(nk)}. Cassure de la ligne de cou : quel objectif donne la méthode classique ?`, `Head at ${fp(hd)}, neckline around ${fp(nk)}. Neckline break: what target does the classic method give?`), v: tgt, w: [nk + dir * h / 2, hd - dir * 2 * h, nk + dir * Math.abs(ch.P[3] - nk)], sol: tr(`h = |${fp(hd)} − ${fp(nk)}| = ${fp(h)} ; objectif ≈ ${fp(nk)} ${dir > 0 ? "+" : "−"} ${fp(h)} = <b>${fp(tgt)}</b>.`, `h = |${fp(hd)} − ${fp(nk)}| = ${fp(h)}; target ≈ ${fp(nk)} ${dir > 0 ? "+" : "−"} ${fp(h)} = <b>${fp(tgt)}</b>.`) }]; },
  plan(ch, m) { const { nk, tgt } = DEF.hs.lev(ch); return m ? tr(`Achat sur cassure de la ligne de cou (≈ ${fp(nk)}) ; stop sous l’épaule droite ${pt(ch, 7)} ; objectif ≈ ${fp(tgt)}.`, `Buy on the neckline break (≈ ${fp(nk)}); stop below the right shoulder ${pt(ch, 7)}; target ≈ ${fp(tgt)}.`) : tr(`Vente sur cassure de la ligne de cou (≈ ${fp(nk)}) ; stop au-dessus de l’épaule droite ${pt(ch, 7)} ; objectif ≈ ${fp(tgt)}.`, `Sell on the neckline break (≈ ${fp(nk)}); stop above the right shoulder ${pt(ch, 7)}; target ≈ ${fp(tgt)}.`); }
});

/* ---------- 8. triangles et drapeaux (classiques) ---------- */
fam({
  keys: ["ascTri", "descTri"], grp: "fig", course: false, types: ["fig", "act", "lvl"],
  gen(R) {
    const g = seq(); g.push(R.u(0, .5)); const res = g.lv[0] + R.u(6.5, 7.3);
    g.push(res, R.i(6, 8)); g.push(g.lv[0] + R.u(2, 2.6), R.i(4, 5)); g.push(res + R.u(-.12, .12), R.i(3, 5));
    g.push(g.lv[2] + R.u(1.4, 1.8), R.i(3, 4)); g.push(res + R.u(-.12, .12), R.i(3, 4));
    const ts = tsOf(g.sp), t6 = ts[5] + R.i(2, 3);
    g.push(Math.min(lineAt(ts[2], g.lv[2], ts[4], g.lv[4])(t6) + R.u(0, .15), res - .9), t6 - ts[5]);
    g.push(res + R.u(.8, 1.2), R.i(3, 4));
    g.guards = [{ a: 2, b: 4, from: 2, to: 6, above: true }]; return g;
  },
  lev(ch) { const lvl = (ch.P[1] + ch.P[3] + ch.P[5]) / 3, h = Math.abs(lvl - ch.P[2]), dir = ch.m ? -1 : 1; return { lvl, h, dir, tgt: lvl + dir * h }; },
  ann(ch, m) { const { lvl, tgt } = DEF.ascTri.lev(ch); return [A.h(lvl, m ? "sup" : "res", m ? tr("Support horizontal", "Flat support") : tr("Résistance horizontale", "Flat resistance"), ch.ts[1] - 1, ch.ts[5] + 4, { lp: "l", lb: m }), A.seg(ch, 2, 4, m ? "res" : "sup", m ? tr("Sommets descendants", "Falling highs") : tr("Creux ascendants", "Rising lows")), A.meas(ch.ts[2], ch.P[2], lvl, "h"), A.h(tgt, "tgt", tr("Objectif ≈ cassure ± h", "Target ≈ breakout ± h"), ch.ts[5], null, { lb: m }), nowArrow(ch, !m)]; },
  name: m => m ? tr("Triangle descendant (cassure baissière)", "Descending triangle (downside break)") : tr("Triangle ascendant (cassure haussière)", "Ascending triangle (upside break)"),
  alt: m => m ? ["ascTri", "symDn", "bearFlag", "range", "dBot"] : ["descTri", "symUp", "bullFlag", "range", "dTop"],
  why: (ch, m) => m ? tr(`${listL(ch, [1, 3, 5])} : trois creux au même niveau (support) ; ${listL(ch, [2, 4, 6])} : sommets de plus en plus bas. Le prix (${fp(nowP(ch))}) casse le support.`, `${listL(ch, [1, 3, 5])}: three lows at the same level (support); ${listL(ch, [2, 4, 6])}: lower and lower highs. The price (${fp(nowP(ch))}) breaks support.`)
    : tr(`${listL(ch, [1, 3, 5])} : trois sommets au même niveau (résistance) ; ${listL(ch, [2, 4, 6])} : creux de plus en plus hauts. Le prix (${fp(nowP(ch))}) casse la résistance.`, `${listL(ch, [1, 3, 5])}: three highs at the same level (resistance); ${listL(ch, [2, 4, 6])}: higher and higher lows. The price (${fp(nowP(ch))}) breaks resistance.`),
  acts: (ch, m) => [{ q: ACTQ, ok: m ? tr("Vendre la cassure du support ; stop au-dessus du dernier sommet descendant", "Sell the support break; stop above the last falling high") : tr("Acheter la cassure de la résistance ; stop sous le dernier creux ascendant", "Buy the resistance break; stop below the last rising low"), bad: m ? [tr("Acheter : le support a été testé trois fois, il tiendra", "Buy: support has been tested three times, it will hold"), tr("Acheter : des sommets descendants annoncent une hausse", "Buy: falling highs announce a rally"), tr("Rien : un triangle est toujours neutre", "Nothing: a triangle is always neutral")] : [tr("Vendre : la résistance a été testée trois fois, elle tiendra", "Sell: resistance has been tested three times, it will hold"), tr("Vendre : des creux ascendants annoncent une baisse", "Sell: rising lows announce a decline"), tr("Rien : un triangle est toujours neutre", "Nothing: a triangle is always neutral")] }],
  lvls(ch, m) { const { lvl, h, dir, tgt } = DEF.ascTri.lev(ch); return [{ q: m ? tr(`Support vers ${fp(lvl)}, premier sommet du triangle à ${fp(ch.P[2])}. Cassure du support : objectif classique ?`, `Support around ${fp(lvl)}, first high of the triangle at ${fp(ch.P[2])}. Support break: classic target?`) : tr(`Résistance vers ${fp(lvl)}, premier creux du triangle à ${fp(ch.P[2])}. Cassure de la résistance : objectif classique ?`, `Resistance around ${fp(lvl)}, first low of the triangle at ${fp(ch.P[2])}. Resistance break: classic target?`), v: tgt, w: [lvl + dir * h / 2, lvl + dir * Math.abs(lvl - ch.P[6]), lvl + dir * 2 * h], sol: tr(`h = |${fp(lvl)} − ${fp(ch.P[2])}| = ${fp(h)} ; objectif ≈ ${fp(lvl)} ${dir > 0 ? "+" : "−"} ${fp(h)} = <b>${fp(tgt)}</b>.`, `h = |${fp(lvl)} − ${fp(ch.P[2])}| = ${fp(h)}; target ≈ ${fp(lvl)} ${dir > 0 ? "+" : "−"} ${fp(h)} = <b>${fp(tgt)}</b>.`) }]; },
  plan(ch, m) { const { lvl, tgt } = DEF.ascTri.lev(ch); return m ? tr(`Vente sur cassure du support (${fp(lvl)}) ; stop au-dessus de ${pt(ch, 6)} ; objectif ≈ ${fp(tgt)}.`, `Sell on the support break (${fp(lvl)}); stop above ${pt(ch, 6)}; target ≈ ${fp(tgt)}.`) : tr(`Achat sur cassure de la résistance (${fp(lvl)}) ; stop sous ${pt(ch, 6)} ; objectif ≈ ${fp(tgt)}.`, `Buy on the resistance break (${fp(lvl)}); stop below ${pt(ch, 6)}; target ≈ ${fp(tgt)}.`); }
});
fam({
  keys: ["symUp", "symDn"], grp: "fig", course: false, types: ["fig", "act", "lvl"],
  gen(R) {
    for (let n = 0; ; n++) {
      const g = seq(); g.push(R.u(0, .5));
      g.push(g.lv[0] + R.u(7, 7.8), R.i(6, 8)); g.push(g.lv[1] - R.u(4.4, 5), R.i(4, 5));
      g.push(g.lv[1] - R.u(.7, .9), R.i(3, 4)); g.push(g.lv[2] + R.u(.7, .9), R.i(3, 4));
      const ts = tsOf(g.sp), up = lineAt(ts[1], g.lv[1], ts[3], g.lv[3]), dn = lineAt(ts[2], g.lv[2], ts[4], g.lv[4]);
      const t5 = ts[4] + R.i(3, 4), t6 = t5 + R.i(2, 3), t7 = t6 + R.i(3, 4);
      g.push(up(t5) - R.u(0, .1), t5 - ts[4]); g.push(dn(t6) + R.u(0, .1), t6 - t5);
      if (g.lv[5] - g.lv[6] < 0.9 && n < 30) continue;
      g.push(up(t7) + R.u(.8, 1.2), t7 - t6);
      g.guards = [{ a: 1, b: 3, from: 1, to: 6, above: false }, { a: 2, b: 4, from: 2, to: 6, above: true }];
      g.brk = up(t7); return g;
    }
  },
  lev(ch) { const s = DEF.symUp.lineAt(ch), h = Math.abs(ch.P[1] - ch.P[2]), dir = ch.m ? -1 : 1, brk = s(lastT(ch)); return { h, dir, brk, tgt: brk + dir * h }; },
  lineAt: ch => lineAt(ch.ts[1], ch.P[1], ch.ts[3], ch.P[3]),
  ann(ch, m) { const { tgt } = DEF.symUp.lev(ch); return [A.seg(ch, 1, 3, "res", tr("Sommets descendants", "Falling highs"), true), A.seg(ch, 2, 4, "sup", tr("Creux ascendants", "Rising lows")), A.meas(ch.ts[2], ch.P[2], ch.P[1], "h"), A.h(tgt, "tgt", tr("Objectif ≈ cassure ± h", "Target ≈ breakout ± h"), ch.ts[6], null, { lb: m }), nowArrow(ch, !m)]; },
  name: m => m ? tr("Triangle symétrique (cassure baissière)", "Symmetrical triangle (downside break)") : tr("Triangle symétrique (cassure haussière)", "Symmetrical triangle (upside break)"),
  alt: m => m ? ["symUp", "descTri", "bearFlag", "range"] : ["symDn", "ascTri", "bullFlag", "range"],
  why: (ch, m) => tr(`Sommets ${listL(ch, m ? [2, 4, 6] : [1, 3, 5])} de plus en plus bas, creux ${listL(ch, m ? [1, 3, 5] : [2, 4, 6])} de plus en plus hauts : triangle symétrique. Le prix (${fp(nowP(ch))}) en sort par le ${m ? "bas" : "haut"}.`, `Highs ${listL(ch, m ? [2, 4, 6] : [1, 3, 5])} keep falling, lows ${listL(ch, m ? [1, 3, 5] : [2, 4, 6])} keep rising: symmetrical triangle. The price (${fp(nowP(ch))}) breaks out to the ${m ? "downside" : "upside"}.`),
  acts: (ch, m) => [{ q: ACTQ, ok: m ? tr("Suivre la cassure : vendre, stop au-dessus du dernier sommet du triangle", "Follow the break: sell, stop above the triangle’s last high") : tr("Suivre la cassure : acheter, stop sous le dernier creux du triangle", "Follow the break: buy, stop below the triangle’s last low"), bad: [tr("Jouer le retour au centre du triangle", "Play the return to the middle of the triangle"), m ? tr("Acheter : les creux montent, donc la hausse va reprendre", "Buy: lows are rising, so the rally will resume") : tr("Vendre : les sommets baissent, donc la baisse va reprendre", "Sell: highs are falling, so the decline will resume"), tr("Rien : on ne trade jamais un triangle", "Nothing: you never trade a triangle")] }],
  lvls(ch, m) { const { h, dir, brk, tgt } = DEF.symUp.lev(ch); return [{ q: tr(`Base du triangle : ${fp(ch.P[1])} et ${fp(ch.P[2])} ; cassure vers ${fp(brk)}. Objectif classique ?`, `Triangle base: ${fp(ch.P[1])} and ${fp(ch.P[2])}; breakout around ${fp(brk)}. Classic target?`), v: tgt, w: [brk + dir * h / 2, ch.P[1] + dir * h, brk + dir * Math.abs(ch.P[3] - ch.P[4])], sol: tr(`h = |${fp(ch.P[1])} − ${fp(ch.P[2])}| = ${fp(h)} ; objectif ≈ ${fp(brk)} ${dir > 0 ? "+" : "−"} ${fp(h)} = <b>${fp(tgt)}</b>.`, `h = |${fp(ch.P[1])} − ${fp(ch.P[2])}| = ${fp(h)}; target ≈ ${fp(brk)} ${dir > 0 ? "+" : "−"} ${fp(h)} = <b>${fp(tgt)}</b>.`) }]; },
  plan(ch, m) { const { brk, tgt } = DEF.symUp.lev(ch); return tr(`${m ? "Vente" : "Achat"} sur la cassure (≈ ${fp(brk)}) ; stop ${m ? "au-dessus du dernier sommet" : "sous le dernier creux"} du triangle ${pt(ch, 6)} ; objectif ≈ ${fp(tgt)}.`, `${m ? "Sell" : "Buy"} on the breakout (≈ ${fp(brk)}); stop ${m ? "above the last high" : "below the last low"} of the triangle ${pt(ch, 6)}; target ≈ ${fp(tgt)}.`); }
});
fam({
  keys: ["bullFlag", "bearFlag"], grp: "fig", course: false, types: ["fig", "act", "lvl"],
  gen(R) {
    const g = seq(); g.push(R.u(1, 1.5));
    g.push(g.lv[0] + R.u(.9, 1.3), R.i(3, 4)); g.push(g.lv[0] - R.u(.3, .6), R.i(3, 4)); g.push(g.lv[2] + R.u(6.5, 7.5), R.i(5, 6));
    let t = tsOf(g.sp)[3]; const t3 = t, s = -R.u(.12, .17), w = R.u(.9, 1.1), lo = x => g.lv[3] - 1.2 + s * (x - t3), hi = x => lo(x) + w;
    [lo, hi, lo, hi, lo].forEach((f, k) => { const d = k ? 2 : R.i(2, 3); t += d; g.push(f(t) + R.u(-.06, .06), d); });
    const tn = t + R.i(3, 4); g.push(hi(tn) + R.u(.8, 1.1), tn - t);
    g.guards = [{ a: 4, b: 6, from: 4, to: 8, above: true }, { a: 5, b: 7, from: 4, to: 8, above: false }]; return g;
  },
  lev(ch) { const brk = lineAt(ch.ts[5], ch.P[5], ch.ts[7], ch.P[7])(lastT(ch)), h = Math.abs(ch.P[3] - ch.P[2]), dir = ch.m ? -1 : 1; return { brk, h, dir, tgt: brk + dir * h }; },
  ann(ch, m) { const { tgt } = DEF.bullFlag.lev(ch); return [A.meas(ch.ts[3] - 1, ch.P[2], ch.P[3], tr("mât (h)", "pole (h)")), A.seg(ch, 5, 7, m ? "sup" : "res", "", true), A.seg(ch, 4, 6, m ? "sup" : "res", tr("Drapeau", "Flag"), true), A.h(tgt, "tgt", tr("Objectif ≈ cassure ± h", "Target ≈ breakout ± h"), ch.ts[7], null, { lb: m }), nowArrow(ch, !m)]; },
  name: m => m ? tr("Drapeau baissier (bear flag)", "Bear flag") : tr("Drapeau haussier (bull flag)", "Bull flag"),
  alt: m => m ? ["bullFlag", "descTri", "symDn", "contSell"] : ["bearFlag", "ascTri", "symUp", "contBuy"],
  why: (ch, m) => tr(`Mât : de ${pt(ch, 2)} à ${pt(ch, 3)}. Puis le prix oscille dans un petit canal ${m ? "montant" : "descendant"} (${listL(ch, [4, 5, 6, 7, 8])}) et en sort par le ${m ? "bas" : "haut"} (${fp(nowP(ch))}).`, `Pole: from ${pt(ch, 2)} to ${pt(ch, 3)}. Then the price swings in a small ${m ? "rising" : "falling"} channel (${listL(ch, [4, 5, 6, 7, 8])}) and breaks out of the ${m ? "bottom" : "top"} (${fp(nowP(ch))}).`),
  acts: (ch, m) => [{ q: ACTQ, ok: m ? tr("Vendre la cassure du bas du drapeau : la baisse reprend", "Sell the break of the bottom of the flag: the decline resumes") : tr("Acheter la cassure du haut du drapeau : la hausse reprend", "Buy the break of the top of the flag: the rally resumes"), bad: m ? [tr("Acheter : le drapeau monte, la tendance s’est retournée", "Buy: the flag is rising, the trend has turned"), tr("Attendre un double bottom", "Wait for a double bottom"), tr("Vendre seulement au-dessus du sommet du mât", "Sell only above the top of the pole")] : [tr("Vendre : le drapeau baisse, la tendance s’est retournée", "Sell: the flag is falling, the trend has turned"), tr("Attendre un double top", "Wait for a double top"), tr("Acheter seulement sous le pied du mât", "Buy only below the foot of the pole")] }],
  lvls(ch, m) { const { brk, h, dir, tgt } = DEF.bullFlag.lev(ch); return [{ q: tr(`Mât de ${fp(ch.P[2])} à ${fp(ch.P[3])} ; le prix sort du drapeau vers ${fp(brk)}. Objectif classique ?`, `Pole from ${fp(ch.P[2])} to ${fp(ch.P[3])}; the price breaks out of the flag around ${fp(brk)}. Classic target?`), v: tgt, w: [ch.P[3] + dir * h, brk + dir * h / 2, brk + dir * Math.abs(ch.P[5] - ch.P[4]) * 2], sol: tr(`h = |${fp(ch.P[3])} − ${fp(ch.P[2])}| = ${fp(h)} ; objectif ≈ ${fp(brk)} ${dir > 0 ? "+" : "−"} ${fp(h)} = <b>${fp(tgt)}</b>.`, `h = |${fp(ch.P[3])} − ${fp(ch.P[2])}| = ${fp(h)}; target ≈ ${fp(brk)} ${dir > 0 ? "+" : "−"} ${fp(h)} = <b>${fp(tgt)}</b>.`) }]; },
  plan(ch, m) { const { brk, tgt } = DEF.bullFlag.lev(ch); return tr(`${m ? "Vente" : "Achat"} sur la sortie du drapeau (≈ ${fp(brk)}) ; stop ${m ? "au-dessus du haut" : "sous le bas"} du drapeau ${pt(ch, 8)} ; objectif ≈ ${fp(tgt)}.`, `${m ? "Sell" : "Buy"} on the flag breakout (≈ ${fp(brk)}); stop ${m ? "above the top" : "below the bottom"} of the flag ${pt(ch, 8)}; target ≈ ${fp(tgt)}.`); }
});

/* ---------- 9. trendline break, fausses cassures, volume ---------- */
fam({
  keys: ["tlDown", "tlUp"], grp: "brk", course: true, types: ["fig", "act", "act"],
  gen(R) {
    const g = seq(); g.push(R.u(0, .4));
    g.push(g.lv[0] + R.u(3, 3.4), R.i(4, 5)); g.push(g.lv[1] - R.u(1.6, 2), R.i(3, 4)); g.push(g.lv[2] + R.u(3.2, 3.6), R.i(4, 5));
    g.push(g.lv[2] + R.u(1.4, 1.9), R.i(3, 4)); g.push(g.lv[4] + R.u(3, 3.4), R.i(4, 5));
    let ts = tsOf(g.sp); const tl = lineAt(ts[2], g.lv[2], ts[4], g.lv[4]), t6 = ts[5] + R.i(3, 4);
    g.push(tl(t6) + R.u(.05, .25), t6 - ts[5]); g.push(g.lv[6] + R.u(2.4, 2.9), R.i(4, 5));
    ts = tsOf(g.sp); const tn = ts[7] + R.i(5, 6); g.push(tl(tn) - R.u(.7, 1), tn - ts[7]);
    g.guards = [{ a: 2, b: 4, from: 2, to: 7, above: true }]; return g;
  },
  ann: (ch, m) => [...swingTags(ch), A.seg(ch, 2, 4, "tl", m ? tr("Ligne de tendance baissière", "Downtrend line") : tr("Ligne de tendance haussière", "Uptrend line")), nowArrow(ch, m, m ? tr("cassure", "break") : tr("cassure", "break"))],
  name: m => m ? tr("Cassure d’une ligne de tendance baissière (trendline break)", "Break of a downtrend line (trendline break)") : tr("Cassure d’une ligne de tendance haussière (trendline break)", "Break of an uptrend line (trendline break)"),
  alt: m => m ? ["revUp", "fakeOut", "warnBot", "down", "dBot"] : ["revDown", "fakeDown", "warnTop", "up", "dTop"],
  why: (ch, m) => m ? tr(`La ligne relie les sommets ${Lt(ch, 2)} et ${Lt(ch, 4)} (sommet plus bas) ; ${Lt(ch, 6)} vient la toucher. La dernière bougie (${fp(nowP(ch))}) clôture au-dessus : trendline break, signal d’achat potentiel — même si le dernier sommet ${Lt(ch, 5)} n’est pas encore dépassé.`, `The line joins highs ${Lt(ch, 2)} and ${Lt(ch, 4)} (a lower high); ${Lt(ch, 6)} touches it. The last candle (${fp(nowP(ch))}) closes above: trendline break, potential buy signal — even though the last high ${Lt(ch, 5)} has not been exceeded yet.`)
    : tr(`La ligne relie les creux ${Lt(ch, 2)} et ${Lt(ch, 4)} (creux plus haut) ; ${Lt(ch, 6)} vient la toucher. La dernière bougie (${fp(nowP(ch))}) clôture dessous : trendline break, signal de vente potentiel — même si le dernier creux ${Lt(ch, 6)} n’est pas encore cassé.`, `The line joins lows ${Lt(ch, 2)} and ${Lt(ch, 4)} (a higher low); ${Lt(ch, 6)} touches it. The last candle (${fp(nowP(ch))}) closes below: trendline break, potential sell signal — even though the last low ${Lt(ch, 6)} has not been broken yet.`),
  acts: (ch, m) => [{ q: tr("Que signale la dernière bougie ?", "What does the last candle signal?"), ok: m ? tr("Cassure de la ligne de tendance baissière : signal d’achat potentiel", "Break of the downtrend line: potential buy signal") : tr("Cassure de la ligne de tendance haussière : signal de vente potentiel", "Break of the uptrend line: potential sell signal"), bad: m ? [tr("Signal de vente : le prix rebondit sur sa résistance", "Sell signal: the price is bouncing off resistance"), tr("Aucun signal : une ligne de tendance ne sert qu’à décorer le graphique", "No signal: a trendline is just chart decoration"), tr("Changement de tendance confirmé : le dernier higher high est dépassé", "Confirmed trend change: the last higher high has been exceeded")] : [tr("Signal d’achat : le prix rebondit sur son support", "Buy signal: the price is bouncing off support"), tr("Aucun signal : une ligne de tendance ne sert qu’à décorer le graphique", "No signal: a trendline is just chart decoration"), tr("Changement de tendance confirmé : le dernier lower low est cassé", "Confirmed trend change: the last lower low has been broken")] },
    { q: tr("Comment trace-t-on la ligne de ce graphique ?", "How is the line on this chart drawn?"), ok: m ? tr(`En reliant un sommet à un sommet plus bas (${Lt(ch, 2)} puis ${Lt(ch, 4)}) et en la prolongeant`, `By joining a high to a lower high (${Lt(ch, 2)} then ${Lt(ch, 4)}) and extending it`) : tr(`En reliant un creux à un creux plus haut (${Lt(ch, 2)} puis ${Lt(ch, 4)}) et en la prolongeant`, `By joining a low to a higher low (${Lt(ch, 2)} then ${Lt(ch, 4)}) and extending it`), bad: m ? [tr(`En reliant deux creux (${Lt(ch, 1)} et ${Lt(ch, 3)})`, `By joining two lows (${Lt(ch, 1)} and ${Lt(ch, 3)})`), tr("En reliant le plus haut et le plus bas du graphique", "By joining the chart’s highest and lowest points"), tr("En traçant la moyenne des clôtures", "By plotting the average of the closes")] : [tr(`En reliant deux sommets (${Lt(ch, 1)} et ${Lt(ch, 3)})`, `By joining two highs (${Lt(ch, 1)} and ${Lt(ch, 3)})`), tr("En reliant le plus bas et le plus haut du graphique", "By joining the chart’s lowest and highest points"), tr("En traçant la moyenne des clôtures", "By plotting the average of the closes")] }],
  plan: (ch, m) => m ? tr(`Achat potentiel sur la cassure de la ligne ; stop sous ${pt(ch, 6)} ; confirmation si ${Lt(ch, 5)} est dépassé.`, `Potential buy on the line break; stop below ${pt(ch, 6)}; confirmation if ${Lt(ch, 5)} is exceeded.`) : tr(`Vente potentielle sur la cassure de la ligne ; stop au-dessus de ${pt(ch, 7)} ; confirmation si ${Lt(ch, 6)} est cassé.`, `Potential sell on the line break; stop above ${pt(ch, 7)}; confirmation if ${Lt(ch, 6)} is broken.`)
});
fam({
  keys: ["fakeOut", "fakeDown"], grp: "brk", course: true, types: ["fig", "act", "act"],
  gen(R) {
    const g = seq(); g.push(R.u(4, 5.5));
    for (let k = 0; k < 3; k++) { g.push(8 + R.u(-.25, .25), R.i(4, 6)); g.push(2 + R.u(-.3, .3), R.i(4, 6)); }
    g.push(8 + R.u(.9, 1.3), R.i(5, 6)); g.push(8 - R.u(1.3, 2.2), R.i(3, 4)); return g;
  },
  lev: ch => ({ res: (ch.P[1] + ch.P[3] + ch.P[5]) / 3, sup: (ch.P[2] + ch.P[4] + ch.P[6]) / 3 }),
  ann(ch, m) { const { res, sup } = DEF.fakeOut.lev(ch); return [A.h(res, m ? "sup" : "res", m ? tr("Support du range", "Range support") : tr("Résistance du range", "Range resistance"), null, null, { lp: "l", lb: m }), A.h(sup, m ? "res" : "sup", m ? tr("Résistance du range", "Range resistance") : tr("Support du range", "Range support"), null, null, { lp: "l", lb: !m }), A.tag(ch, 7, `${Lt(ch, 7)} · ${m ? "fake-down" : "fake-out"}`, m ? "up" : "down"), nowArrow(ch, m)]; },
  name: m => m ? tr("Fake-down (fausse cassure baissière)", "Fake-down (false downside breakout)") : tr("Fake-out (fausse cassure haussière)", "Fake-out (false upside breakout)"),
  alt: m => m ? ["fakeOut", "range", "dBot", "tlDown", "down"] : ["fakeDown", "brkVol", "range", "dTop", "up"],
  why: (ch, m) => m ? tr(`Le range tient entre ≈ ${fp(DEF.fakeOut.lev(ch).res)} et ≈ ${fp(DEF.fakeOut.lev(ch).sup)}. ${pt(ch, 7)} passe sous le support, mais le prix (${fp(nowP(ch))}) est déjà revenu dans le range : fake-down.`, `The range holds between ≈ ${fp(DEF.fakeOut.lev(ch).res)} and ≈ ${fp(DEF.fakeOut.lev(ch).sup)}. ${pt(ch, 7)} breaks below support, but the price (${fp(nowP(ch))}) is already back inside the range: fake-down.`)
    : tr(`Le range tient entre ≈ ${fp(DEF.fakeOut.lev(ch).sup)} et ≈ ${fp(DEF.fakeOut.lev(ch).res)}. ${pt(ch, 7)} passe au-dessus de la résistance, mais le prix (${fp(nowP(ch))}) est déjà revenu dans le range : fake-out.`, `The range holds between ≈ ${fp(DEF.fakeOut.lev(ch).sup)} and ≈ ${fp(DEF.fakeOut.lev(ch).res)}. ${pt(ch, 7)} breaks above resistance, but the price (${fp(nowP(ch))}) is already back inside the range: fake-out.`),
  acts: (ch, m) => [{ q: m ? tr("Le prix a enfoncé l’ancien plus bas puis est revenu dans le range. Comment l’interpréter ?", "The price broke the old low then came back into the range. How do you read it?") : tr("Le prix a dépassé l’ancien plus haut puis est revenu dans le range. Comment l’interpréter ?", "The price exceeded the old high then came back into the range. How do you read it?"),
      ok: m ? tr("Fake-down : les vendeurs de la cassure sont piégés, une remontée vers le haut du range devient possible", "Fake-down: the breakout sellers are trapped, a move back to the top of the range becomes possible") : tr("Fake-out : les acheteurs de la cassure sont piégés, une baisse vers le bas du range devient possible", "Fake-out: the breakout buyers are trapped, a drop to the bottom of the range becomes possible"),
      bad: m ? [tr("Cassure valide : vendre, la tendance baissière a commencé", "Valid break: sell, the downtrend has started"), tr("Changement de tendance baissière confirmé par un lower low", "Bearish trend change confirmed by a lower low"), tr("Rien : seule la clôture hebdomadaire compte", "Nothing: only the weekly close matters")] : [tr("Cassure valide : acheter, la tendance haussière a commencé", "Valid break: buy, the uptrend has started"), tr("Changement de tendance haussière confirmé par un higher high", "Bullish trend change confirmed by a higher high"), tr("Rien : seule la clôture hebdomadaire compte", "Nothing: only the weekly close matters")] },
    { q: tr("Qu’aurait-il fallu faire au moment de la cassure ?", "What should you have done when the price broke out?"), ok: tr("Attendre une clôture au-delà du niveau (et du volume) avant d’entrer", "Wait for a close beyond the level (and volume) before entering"), bad: [tr("Entrer dès le premier tick au-delà du niveau, sans stop", "Enter on the first tick beyond the level, with no stop"), tr("Doubler la position quand le prix revient dans le range", "Double the position when the price comes back into the range"), tr("Placer le stop au milieu du range", "Put the stop in the middle of the range")] }],
  plan: (ch, m) => m ? tr(`Pas de vente : la cassure a échoué. Achat possible vers le haut du range, stop sous ${pt(ch, 7)}.`, `No sell: the break failed. A buy towards the top of the range is possible, stop below ${pt(ch, 7)}.`) : tr(`Pas d’achat : la cassure a échoué. Vente possible vers le bas du range, stop au-dessus de ${pt(ch, 7)}.`, `No buy: the breakout failed. A sell towards the bottom of the range is possible, stop above ${pt(ch, 7)}.`)
});
const VOL_EXTRA = [{ t: tr("Le volume ne sert à rien : seul le prix compte", "Volume is useless: only price matters") }, { t: tr("Un volume en baisse confirme toujours une cassure", "Falling volume always confirms a breakout") }];
fam({
  keys: ["brkVol", "brkWeak"], grp: "brk", course: true, nomir: true, types: ["fig", "act"],
  gen(R, key) {
    const g = seq(); g.push(R.u(3, 4));
    for (let k = 0; k < 3; k++) { g.push(7 + R.u(-.2, .2), R.i(4, 5)); g.push(2.5 + R.u(-.3, .3), R.i(4, 5)); }
    g.push(7 + R.u(1.3, 1.8), R.i(5, 6));
    g.vol = (ch, R2) => {
      const res = (ch.P[1] + ch.P[3] + ch.P[5]) / 3; let hit = false;
      ch.bars.forEach((b, i) => {
        if (i <= ch.ts[6]) return;
        if (b[3] > res || hit) { hit = true; ch.vol[i] *= key === "brkVol" ? R2.u(2.3, 3.2) : R2.u(0.3, 0.45); }
        else if (key === "brkWeak") ch.vol[i] *= 0.7;
      });
    };
    return g;
  },
  ann(ch, key) { const res = (ch.P[1] + ch.P[3] + ch.P[5]) / 3; return [A.h(res, "res", tr("Résistance cassée", "Broken resistance"), null, null, { lp: "l" }), A.h((ch.P[2] + ch.P[4] + ch.P[6]) / 3, "sup", tr("Support", "Support"), null, null, { lp: "l", lb: true }), nowArrow(ch, true, ch.key === "brkVol" ? tr("volume ↑", "volume ↑") : tr("volume ↓", "volume ↓"))]; },
  name: (m, key) => key === "brkVol" ? tr("Cassure confirmée par le volume (il augmente dans le sens du mouvement)", "Breakout confirmed by volume (it rises in the direction of the move)") : tr("Cassure sur volume faible : peu de conviction, risque de fake-out", "Breakout on weak volume: little conviction, fake-out risk"),
  figQ: () => tr("Le prix casse la résistance du range. Que t’apprend le volume ?", "The price breaks the range resistance. What does volume tell you?"),
  alt: (m, key) => [key === "brkVol" ? "brkWeak" : "brkVol", ...VOL_EXTRA],
  why: (ch, m, key) => ch.key === "brkVol" ? tr("Les barres de volume de la cassure sont 2 à 3 fois plus hautes que celles du range : le volume augmente dans le sens du mouvement, la cassure est confirmée (théorie de Dow, principe 5).", "The breakout’s volume bars are 2 to 3 times taller than in the range: volume rises with the move, the breakout is confirmed (Dow theory, principle 5).") : tr("Le prix sort du range, mais les barres de volume de la cassure sont plus basses que celles du range : pas de confirmation par le volume, prudence (risque de fake-out).", "The price leaves the range, but the breakout’s volume bars are lower than in the range: no volume confirmation, be careful (fake-out risk)."),
  acts: ch => [ch.key === "brkVol" ? { q: ACTQ, ok: tr("Acheter : la cassure est confirmée par le volume ; stop sous l’ancienne résistance", "Buy: the breakout is confirmed by volume; stop below the old resistance"), bad: [tr("Vendre : un pic de volume annonce toujours un sommet", "Sell: a volume spike always marks a top"), tr("Attendre que le volume retombe pour acheter", "Wait for volume to drop before buying"), tr("Vendre à découvert : le prix est sorti du range, il va y revenir", "Short: the price left the range, it will come back")] }
    : { q: ACTQ, ok: tr("Rester prudent : cassure non confirmée par le volume, attendre une confirmation", "Be careful: breakout not confirmed by volume, wait for confirmation"), bad: [tr("Acheter massivement : toute cassure est valide", "Buy heavily: every breakout is valid"), tr("Un volume faible confirme que les vendeurs ont disparu : acheter", "Low volume confirms sellers have gone: buy"), tr("Le volume n’a d’importance que sur les actions de petite taille", "Volume only matters for small-cap stocks")] }],
  plan: ch => ch.key === "brkVol" ? tr("Achat sur la cassure ou sur un retour vers l’ancienne résistance ; stop sous celle-ci ; laisser courir tant que la structure reste haussière.", "Buy the breakout or a pullback to the old resistance; stop below it; let it run while the structure stays bullish.") : tr("Pas d’achat agressif : attendre des clôtures au-dessus de la résistance avec un volume en hausse ; sinon, se méfier d’un fake-out.", "No aggressive buy: wait for closes above resistance with rising volume; otherwise beware of a fake-out.")
});

/* ---------- 10. divergences ---------- */
const DIV_EXTRA = { t: tr("Divergence haussière : prix HH et oscillateur HH", "Bullish divergence: price HH and oscillator HH") };
function divGen(R, osc) { const g = legsUp(R, 3, R.u(0, .5)); g.push(g.lv[5] - R.u(1, 1.5), R.i(3, 4)); g.osc = osc(R); return g; }
fam({
  keys: ["divBear", "divBull"], grp: "osc", course: true, types: ["fig", "act"],
  gen: R => divGen(R, R2 => [40, 82 + R2.u(-3, 3), 36, 85 + R2.u(-3, 3), 34, 64 + R2.u(-4, 3), 44]),
  ann: (ch, m) => [...swingTags(ch), { ty: "seg", t0: ch.ts[3], p0: ch.P[3], t1: ch.ts[5], p1: ch.P[5], tone: m ? "up" : "down", label: m ? tr("prix : LL", "price: LL") : tr("prix : HH", "price: HH"), lb: m }, A.oseg(ch.ts[3], ch.osc[ch.ts[3]], ch.ts[5], ch.osc[ch.ts[5]], m ? "up" : "down", m ? "HL" : "LH")],
  name: m => m ? tr("Divergence haussière régulière (prix LL, oscillateur HL)", "Regular bullish divergence (price LL, oscillator HL)") : tr("Divergence baissière régulière (prix HH, oscillateur LH)", "Regular bearish divergence (price HH, oscillator LH)"),
  figQ: () => tr("Compare les sommets (ou les creux) du prix et du stochastique. Que vois-tu ?", "Compare the highs (or lows) of price and of the stochastic. What do you see?"),
  alt: (m, key) => [m ? "divBear" : "divBull", "noDiv", DIV_EXTRA],
  why: (ch, m) => m ? tr(`Le prix fait un plus bas plus bas en ${Lt(ch, 5)} (${fp(ch.P[5])} < ${fp(ch.P[3])}) alors que le stochastique remonte (${Math.round(ch.osc[ch.ts[5]])} > ${Math.round(ch.osc[ch.ts[3]])}) : divergence haussière régulière. C’est un avertissement à confirmer.`, `Price makes a lower low at ${Lt(ch, 5)} (${fp(ch.P[5])} < ${fp(ch.P[3])}) while the stochastic rises (${Math.round(ch.osc[ch.ts[5]])} > ${Math.round(ch.osc[ch.ts[3]])}): regular bullish divergence. A warning that needs confirmation.`)
    : tr(`Le prix fait un plus haut plus haut en ${Lt(ch, 5)} (${fp(ch.P[5])} > ${fp(ch.P[3])}) alors que le stochastique baisse (${Math.round(ch.osc[ch.ts[5]])} < ${Math.round(ch.osc[ch.ts[3]])}) : divergence baissière régulière. C’est un avertissement à confirmer.`, `Price makes a higher high at ${Lt(ch, 5)} (${fp(ch.P[5])} > ${fp(ch.P[3])}) while the stochastic falls (${Math.round(ch.osc[ch.ts[5]])} < ${Math.round(ch.osc[ch.ts[3]])}): regular bearish divergence. A warning that needs confirmation.`),
  acts: (ch, m) => [{ q: tr("Quelle est la bonne réaction ?", "What is the right reaction?"), ok: m ? tr("C’est un avertissement : attendre une confirmation (par ex. un 4-bar fractal d’achat) avant d’acheter", "It is a warning: wait for confirmation (e.g. a 4-bar fractal buy) before buying") : tr("C’est un avertissement : attendre une confirmation (par ex. un 4-bar fractal de vente) avant de vendre", "It is a warning: wait for confirmation (e.g. a 4-bar fractal sell) before selling"), bad: m ? [tr("Acheter immédiatement : une divergence suffit", "Buy immediately: a divergence is enough"), tr("Vendre : l’oscillateur est bas, la baisse continue", "Sell: the oscillator is low, the decline continues"), tr("Ignorer : les divergences n’ont de sens qu’en range", "Ignore it: divergences only matter in a range")] : [tr("Vendre immédiatement : une divergence suffit", "Sell immediately: a divergence is enough"), tr("Acheter : l’oscillateur est haut, la hausse continue", "Buy: the oscillator is high, the rally continues"), tr("Ignorer : les divergences n’ont de sens qu’en range", "Ignore it: divergences only matter in a range")] }],
  plan: (ch, m) => m ? tr(`Pas d’achat immédiat. Attendre un signal de confirmation (4-bar fractal d’achat, cassure d’un sommet) ; stop alors sous ${pt(ch, 5)}.`, `No immediate buy. Wait for a confirmation signal (4-bar fractal buy, break of a high); then stop below ${pt(ch, 5)}.`) : tr(`Pas de vente immédiate. Attendre un signal de confirmation (4-bar fractal de vente, cassure d’un creux) ; stop alors au-dessus de ${pt(ch, 5)}.`, `No immediate sell. Wait for a confirmation signal (4-bar fractal sell, break of a low); then stop above ${pt(ch, 5)}.`)
});
fam({
  keys: ["noDiv"], grp: "osc", course: true, types: ["fig", "act"],
  gen: R => divGen(R, R2 => [40, 70 + R2.u(-3, 3), 34, 79 + R2.u(-2, 2), 36, 89 + R2.u(-2, 3), 50]),
  ann: ch => [...swingTags(ch), { ty: "seg", t0: ch.ts[3], p0: ch.P[3], t1: ch.ts[5], p1: ch.P[5], tone: "up", label: tr("prix : HH", "price: HH") }, A.oseg(ch.ts[3], ch.osc[ch.ts[3]], ch.ts[5], ch.osc[ch.ts[5]], "up", "HH")],
  name: () => tr("Pas de divergence : prix et oscillateur font de nouveaux sommets ensemble", "No divergence: price and oscillator make new highs together"),
  figQ: () => tr("Compare les sommets (ou les creux) du prix et du stochastique. Que vois-tu ?", "Compare the highs (or lows) of price and of the stochastic. What do you see?"),
  alt: () => ["divBear", "divBull", DIV_EXTRA],
  why: ch => tr(`Le prix fait un plus haut plus haut en ${Lt(ch, 5)} et le stochastique aussi (${Math.round(ch.osc[ch.ts[5]])} > ${Math.round(ch.osc[ch.ts[3]])}) : pas de divergence, la hausse est confirmée par l’oscillateur.`, `Price makes a higher high at ${Lt(ch, 5)} and so does the stochastic (${Math.round(ch.osc[ch.ts[5]])} > ${Math.round(ch.osc[ch.ts[3]])}): no divergence, the oscillator confirms the rally.`),
  acts: () => [{ q: tr("Quelle est la bonne lecture ?", "What is the right reading?"), ok: tr("Situation normale : l’oscillateur confirme les nouveaux sommets, la tendance haussière reste saine", "Normal situation: the oscillator confirms the new highs, the uptrend remains healthy"), bad: [tr("Divergence baissière : préparer une vente", "Bearish divergence: get ready to sell"), tr("L’oscillateur au-dessus de 80 impose de vendre immédiatement", "An oscillator above 80 means you must sell immediately"), tr("Divergence haussière : acheter davantage", "Bullish divergence: buy more")] }],
  plan: () => tr("Rester dans le sens de la tendance ; surveiller l’apparition d’une divergence sur les prochains sommets.", "Stay with the trend; watch for a divergence on the next highs.")
});

/* ---------- 11. chandeliers dans leur contexte ---------- */
const CPAT = {
  cHammer: { id: "hammer", top: false, tail: [[-0.15, 0.2, -2.4, 0.12]] },
  cInvHammer: { id: "invhammer", top: false, tail: [[-0.25, 1.9, -0.4, -0.1]] },
  cBullEng: { id: "bullEngulf", top: false, tail: [[0.1, 0.25, -0.9, -0.75], [-0.95, 0.7, -1.1, 0.55]] },
  cDragonfly: { id: "dragonfly", top: false, tail: [[-0.05, -0.05, -2.3, -0.05]] },
  cDojiStar: { id: "dojistar", top: false, tail: [[0, 0.1, -1.8, -1.7], [-1.9, -1.5, -2.3, -1.9], [-1.8, 0.35, -1.9, 0.3]] },
  cHanging: { id: "hanging", top: true, tail: [[0.35, 0.6, -1.9, 0.5]] },
  cShooting: { id: "shooting", top: true, tail: [[0.25, 2.7, 0.0, 0.05]] },
  cBearEng: { id: "bearEngulf", top: true, tail: [[-0.1, 0.9, -0.25, 0.75], [0.95, 1.1, -0.7, -0.55]] },
  cGravestone: { id: "gravestone", top: true, tail: [[0.05, 2.3, 0.05, 0.05]] }
};
const CTWIN = { cHammer: "cHanging", cHanging: "cHammer", cInvHammer: "cShooting", cShooting: "cInvHammer", cBullEng: "cBearEng", cBearEng: "cBullEng", cDragonfly: "cGravestone", cGravestone: "cDragonfly", cDojiStar: "cGravestone" };
const sheetOf = key => (typeof CANDLE_SHEET !== "undefined" ? CANDLE_SHEET : []).find(p => p.id === CPAT[key].id) || { n: key, signal: "", trade: "", piege: "", forme: "", kind: "indec" };
const cTail = ch => { const n = CPAT[ch.key].tail.length, e = lastT(ch); return [e - n + 1, e]; };
fam({
  keys: Object.keys(CPAT), grp: "candle", course: true, nomir: true, types: ["fig", "csig", "act"],
  gen(R, key) {
    const p = CPAT[key], g = legsUp(R, 3, R.u(0, .6));
    const lo = g.push(g.lv[5] - R.u(1.4, 1.9), R.i(3, 4)); g.push(g.lv[5] + R.u(.8, 1.3), R.i(3, 5));
    if (!p.top) { g.lv.forEach((l, i) => { g.lv[i] = 10 - l; }); }
    g.tail = p.tail; g.letters = false; g.ext = 6; return g;
  },
  qann: ch => { const [a, b] = cTail(ch); return [A.box(a, b)]; },
  ann(ch) { const [a, b] = cTail(ch), s = sheetOf(ch.key); return [...swingTags(ch), A.box(a, b, s.n)]; },
  name: (m, key) => sheetOf(key).n,
  figQ: () => tr("Quel pattern de chandeliers est encadré ?", "Which candlestick pattern is highlighted?"),
  alt: (m, key) => [CTWIN[key], ...shuffle(Object.keys(CPAT).filter(k => k !== key && k !== CTWIN[key]))],
  why(ch) { const s = sheetOf(ch.key); return `${esc(s.forme)} ${tr("Contexte", "Context")} : ${CPAT[ch.key].top ? tr("en haut d’une tendance haussière.", "at the top of an uptrend.") : tr("au creux d’une tendance baissière.", "at the bottom of a downtrend.")} ${esc(s.signal)}`; },
  acts(ch) { const s = sheetOf(ch.key), others = [CTWIN[ch.key], ...shuffle(Object.keys(CPAT).filter(k => k !== ch.key && k !== CTWIN[ch.key]))].map(k => sheetOf(k).trade).filter(t => t && t !== s.trade); return [{ q: tr(`Comment trader ce ${s.n} selon le cours ?`, `How do you trade this ${s.n} according to the course?`), ok: esc(s.trade), bad: [...new Set(others)].slice(0, 3).map(esc) }]; }
});

/* ---------- 12. 3-day swing et 4-bar fractal ---------- */
function walk(R, n) { const g = seq(); g.push(R.u(4, 6)); let up = R() < .5; for (let k = 0; k < n; k++) { const l = g.lv[g.lv.length - 1]; g.push(clamp(l + (up ? 1 : -1) * R.u(1.1, 2.2), 0, 10), R.i(2, 3)); up = !up; } g.letters = false; g.ext = 5; return g; }
const TD_EXTRA = { t: tr("Il faut 3 clôtures consécutives en baisse pour conclure à une tendance baissière", "You need 3 consecutive lower closes to call a downtrend") };
fam({
  keys: ["tdDown", "tdUp", "tdNone"], grp: "mech", course: true, nomir: true, types: ["fig"],
  gen(R, key) {
    const g = walk(R, 6);
    g.post = (bars, R2, U) => {
      const n = bars.length, ref = bars.slice(n - 4, n - 1), HH = Math.max(...ref.map(b => b[1])), LL = Math.min(...ref.map(b => b[2])), o = bars[n - 2][3];
      let c, h, l;
      if (key === "tdDown") { c = LL - R2.u(.3, .6) * U; l = c - R2.u(.05, .2) * U; h = Math.min(Math.max(o, c) + R2.u(.05, .2) * U, HH - .1 * U); }
      else if (key === "tdUp") { c = HH + R2.u(.3, .6) * U; h = c + R2.u(.05, .2) * U; l = Math.max(Math.min(o, c) - R2.u(.05, .2) * U, LL + .1 * U); }
      else { c = LL + (HH - LL) * R2.u(.3, .7); h = Math.min(HH - .1 * U, Math.max(o, c) + .2 * U); l = Math.max(LL + .1 * U, Math.min(o, c) - .2 * U); }
      bars[n - 1] = [clamp(o, l, h), h, l, c];
      return { HH, LL };
    };
    return g;
  },
  qann: ch => { const n = ch.bars.length; return [A.box(n - 4, n - 2), A.blbl(n - 4, "J−3"), A.blbl(n - 3, "J−2"), A.blbl(n - 2, "J−1"), A.blbl(n - 1, tr("auj.", "today"))]; },
  ann(ch) { const n = ch.bars.length, { HH, LL } = ch.extra, k = ch.key; return [...DEF.tdDown.qann(ch), A.h(HH, "res", tr("Plus haut des 3 dernières barres", "Highest high of the last 3 bars"), n - 4, null, { lp: "l" }), A.h(LL, "sup", tr("Plus bas des 3 dernières barres", "Lowest low of the last 3 bars"), n - 4, null, { lp: "l", lb: true }), ...(k === "tdNone" ? [] : [nowArrow(ch, k === "tdUp")])]; },
  name: (m, key) => ({ tdDown: tr("Prix sous le plus bas des 3 dernières barres : tendance baissière", "Price below the lowest low of the last 3 bars: downtrend"), tdUp: tr("Prix au-dessus du plus haut des 3 dernières barres : tendance haussière", "Price above the highest high of the last 3 bars: uptrend"), tdNone: tr("Prix entre le plus haut et le plus bas des 3 dernières barres : pas de nouveau signal", "Price between the highest high and lowest low of the last 3 bars: no new signal") })[key],
  figQ: () => tr("Applique la règle du 3-day swing à la dernière barre (le prix actuel).", "Apply the 3-day swing rule to the last bar (the current price)."),
  alt: (m, key) => ["tdDown", "tdUp", "tdNone", TD_EXTRA].filter(k => k !== key),
  why(ch) { const { HH, LL } = ch.extra, c = nowP(ch); return tr(`Sur les 3 barres précédentes : plus haut = ${fp(HH)}, plus bas = ${fp(LL)}. Prix actuel = ${fp(c)} → ${c < LL ? "sous le plus bas : tendance baissière." : c > HH ? "au-dessus du plus haut : tendance haussière." : "entre les deux : pas de nouveau signal."}`, `Over the previous 3 bars: highest high = ${fp(HH)}, lowest low = ${fp(LL)}. Current price = ${fp(c)} → ${c < LL ? "below the low: downtrend." : c > HH ? "above the high: uptrend." : "in between: no new signal."}`); }
});
const FR_EXTRA = { t: tr("Signal d’achat : clôture de 1 au-dessus du plus haut de la barre 3", "Buy signal: bar 1 closes above the high of bar 3") };
fam({
  keys: ["frBuy", "frSell", "frNone"], grp: "mech", course: true, nomir: true, types: ["fig"],
  gen(R, key) {
    const g = walk(R, 5);
    g.post = (bars, R2, U) => {
      const n = bars.length, b4 = bars[n - 4], b2 = bars[n - 2], o = b2[3];
      let c;
      if (key === "frBuy") c = Math.max(b2[1], b4[1]) + R2.u(.2, .8) * U;
      else if (key === "frSell") c = Math.min(b2[2], b4[2]) - R2.u(.2, .8) * U;
      else c = b4[1] > b2[1] + .5 * U ? (b2[1] + b4[1]) / 2 : b4[2] < b2[2] - .5 * U ? (b2[2] + b4[2]) / 2 : (b2[1] + b2[2]) / 2;
      bars[n - 1] = [o, Math.max(o, c) + R2.u(.05, .25) * U, Math.min(o, c) - R2.u(.05, .25) * U, c];
    };
    return g;
  },
  qann: ch => { const n = ch.bars.length; return [4, 3, 2, 1].map((v, i) => A.blbl(n - 4 + i, String(v))); },
  ann(ch) {
    const n = ch.bars.length, b4 = ch.bars[n - 4], b2 = ch.bars[n - 2], sell = ch.key === "frSell" || (ch.key === "frNone" && nowP(ch) < b2[2]);
    return [...DEF.frBuy.qann(ch), sell ? A.h(b2[2], "sup", tr("Low 2", "Low 2"), n - 2, null, { lb: true }) : A.h(b2[1], "res", tr("High 2", "High 2"), n - 2), sell ? A.h(b4[2], "sup", tr("Low 4", "Low 4"), n - 4, null, { lp: "l", lb: true }) : A.h(b4[1], "res", tr("High 4", "High 4"), n - 4, null, { lp: "l" }), ...(ch.key === "frNone" ? [] : [nowArrow(ch, ch.key === "frBuy")])];
  },
  name: (m, key) => ({ frBuy: tr("Signal d’achat : clôture de 1 > plus haut de 2 ET de 4", "Buy signal: close of 1 > high of 2 AND of 4"), frSell: tr("Signal de vente : clôture de 1 < plus bas de 2 ET de 4", "Sell signal: close of 1 < low of 2 AND of 4"), frNone: tr("Aucun signal : les deux conditions ne sont pas réunies", "No signal: both conditions are not met") })[key],
  figQ: () => tr("Les bougies sont numérotées de la plus récente (1) à la plus ancienne (4). Le 4-bar fractal donne-t-il un signal ?", "Candles are numbered from the most recent (1) to the oldest (4). Does the 4-bar fractal give a signal?"),
  alt: (m, key) => ["frBuy", "frSell", "frNone", FR_EXTRA].filter(k => k !== key),
  why(ch) {
    const n = ch.bars.length, b4 = ch.bars[n - 4], b2 = ch.bars[n - 2], c = nowP(ch), buy = c > b2[1] && c > b4[1], sell = c < b2[2] && c < b4[2];
    return tr(`Clôture de 1 = ${fp(c)}. Achat si > High 2 (${fp(b2[1])}) et > High 4 (${fp(b4[1])}) → ${buy ? "oui" : "non"}. Vente si < Low 2 (${fp(b2[2])}) et < Low 4 (${fp(b4[2])}) → ${sell ? "oui" : "non"}.`, `Close of 1 = ${fp(c)}. Buy if > High 2 (${fp(b2[1])}) and > High 4 (${fp(b4[1])}) → ${buy ? "yes" : "no"}. Sell if < Low 2 (${fp(b2[2])}) and < Low 4 (${fp(b4[2])}) → ${sell ? "yes" : "no"}.`);
  }
});

/* ===================== questions ===================== */
const isM = key => !DEF[key].nomir && DEF[key].keys.indexOf(key) === 1;
const NAME = key => DEF[key].name(isM(key), key);
const swingCands = ch => lettered(ch).filter(k => STRUCT4.includes(cls(ch, k)));
function typeOk(ch, t) {
  const d = DEF[ch.key];
  if (t === "swing") return swingCands(ch).length > 0;
  if (t === "seq") return swingCands(ch).length >= 4;
  if (t === "point") return !!d.points;
  if (t === "lvl") return !!d.lvls;
  if (t === "act") return !!d.acts;
  return true;
}
function figQText(key) { const d = DEF[key]; return d.figQ ? d.figQ(isM(key), key) : tr("Quelle figure reconnais-tu sur ce graphique ?", "Which pattern do you see on this chart?"); }
function altTexts(key, pool) {
  const d = DEF[key], raw = d.alt(isM(key), key), keys = raw.filter(a => typeof a === "string" && DEF[a]), lits = raw.filter(a => typeof a !== "string").map(a => a.t);
  const ok = keys.filter(k => !pool || pool.has(k)), rest = keys.filter(k => !ok.includes(k));
  return [...shuffle(ok), ...shuffle(rest)].map(NAME).concat(lits);
}
/* une question = { key, type, ch, prompt, choices (html), answer, sol (html) } */
function makeQ(key, type, pool) {
  const ch = build(key, newSeed()), d = DEF[key], m = ch.m;
  if (!typeOk(ch, type)) type = "fig";
  const mk = (prompt, ok, bad, sol = "", keep) => { const opts = keep ? [ok, ...bad] : shuffle([ok, ...bad.slice(0, 3)]); return { key, type, ch, prompt, choices: opts, answer: opts.indexOf(ok), sol }; };
  if (type === "fig") {
    const ok = NAME(key), bad = [...new Set(altTexts(key, pool).filter(t => t !== ok))].slice(0, 3);
    return mk(figQText(key), ok, bad);
  }
  if (type === "swing") {
    const k = pickOne(swingCands(ch)), c = cls(ch, k), j = prevSame(ch, k), kd = ch.kinds[k];
    const sol = kd === "H" ? tr(`On compare le sommet ${pt(ch, k)} au sommet précédent ${pt(ch, j)} : il est plus ${c === "HH" ? "haut" : "bas"} → <b>${c}</b>.`, `Compare high ${pt(ch, k)} with the previous high ${pt(ch, j)}: it is ${c === "HH" ? "higher" : "lower"} → <b>${c}</b>.`)
      : tr(`On compare le creux ${pt(ch, k)} au creux précédent ${pt(ch, j)} : il est plus ${c === "HL" ? "haut" : "bas"} → <b>${c}</b>.`, `Compare low ${pt(ch, k)} with the previous low ${pt(ch, j)}: it is ${c === "HL" ? "higher" : "lower"} → <b>${c}</b>.`);
    return { key, type, ch, prompt: tr(`Comment qualifier le point ${Lt(ch, k)} ?`, `How would you label point ${Lt(ch, k)}?`), choices: STRUCT4.map(x => CLS_TXT[x]), answer: STRUCT4.indexOf(c), sol };
  }
  if (type === "seq") {
    const cs = swingCands(ch), st = Math.floor(Math.random() * (cs.length - 3)), win = cs.slice(st, st + 4), good = win.map(k => cls(ch, k));
    const FL = { HH: "LH", LH: "HH", HL: "LL", LL: "HL" }, fmtS = a => a.join(" · ");
    const vars = new Set([fmtS(good)]);
    for (let n = 0; vars.size < 4 && n < 60; n++) { const v = good.map(x => (Math.random() < 0.4 ? FL[x] : x)); vars.add(fmtS(v)); }
    const bad = [...vars].slice(1);
    return mk(tr(`Quelle suite décrit correctement les points ${win.map(k => Lt(ch, k)).join(", ")} (chacun comparé au sommet ou au creux précédent) ?`, `Which sequence correctly describes points ${win.map(k => Lt(ch, k)).join(", ")} (each compared with the previous high or low)?`), fmtS(good), bad,
      win.map(k => `${Lt(ch, k)} : ${cls(ch, k)}`).join(" · "));
  }
  if (type === "point") {
    const p = pickOne(d.points(ch, m)), others = shuffle(lettered(ch).filter(k => k !== p.k)), near = others.sort((a, b) => Math.abs(a - p.k) - Math.abs(b - p.k)).slice(0, 5);
    return mk(p.q, tr(`Point ${Lt(ch, p.k)}`, `Point ${Lt(ch, p.k)}`), shuffle(near).slice(0, 3).map(k => tr(`Point ${Lt(ch, k)}`, `Point ${Lt(ch, k)}`)), tr(`Réponse : <b>${Lt(ch, p.k)}</b> (${fp(ch.P[p.k])}).`, `Answer: <b>${Lt(ch, p.k)}</b> (${fp(ch.P[p.k])}).`));
  }
  if (type === "act") { const a = pickOne(d.acts(ch, m)); return mk(a.q, a.ok, shuffle(a.bad)); }
  if (type === "lvl") {
    const l = pickOne(d.lvls(ch, m)), vals = [l.v];
    l.w.forEach(w => { let x = w; while (vals.some(v => Math.abs(v - x) < ch.U * 0.25)) x += ch.U * 0.6; vals.push(x); });
    return mk(l.q, fp(l.v), vals.slice(1).map(fp), l.sol);
  }
  if (type === "csig") {
    const s = sheetOf(key), ks = ["up", "down", "cont", "indec"];
    return { key, type, ch, prompt: tr("Que signale ce pattern à cet endroit du graphique ?", "What does this pattern signal at this point on the chart?"), choices: ks.map(k => KIND[k][0]), answer: ks.indexOf(s.kind), sol: esc(s.signal) };
  }
  return makeQ(key, "fig", pool);
}
const pickOne = arr => arr[Math.floor(Math.random() * arr.length)];
const TYPE_LBL = { fig: tr("Identifier", "Identify"), swing: "HH / HL / LH / LL", seq: tr("Structure", "Structure"), point: tr("Repérer un point", "Spot a point"), act: tr("Décision", "Decision"), lvl: tr("Niveau de prix", "Price level"), csig: tr("Signal", "Signal") };

/* ===================== état ===================== */
const ST = { mode: "quiz", filt: "all", hide: false, seeds: {}, quiz: null, pref: { groups: GROUPS.map(g => g[0]), bonus: true, n: "20", exam: false }, subj: null, sgrp: "all" };
let TIMER = null;
const stats = () => { if (!S.cl) S.cl = { n: 0, ok: 0, best: null, bestExam: null, subj: 0 }; return S.cl; };
function poolKeys(groups, bonus) { return Object.keys(DEF).filter(k => groups.includes(DEF[k].grp) && (bonus || DEF[k].course)); }

function startQuiz(keys) {
  const p = ST.pref, pool = new Set(poolKeys(p.groups.length ? p.groups : ["struct"], p.bonus));
  const list = keys || [...pool];
  const n = +p.n, items = [];
  let bag = [];
  while (items.length < n) {
    if (!bag.length) bag = shuffle(list);
    const key = bag.pop(), d = DEF[key];
    items.push(makeQ(key, pickOne(d.types), pool));
  }
  ST.quiz = { items, i: 0, pick: [], done: false, exam: p.exam, t0: Date.now(), pool };
}

/* ===================== vues ===================== */
const chipCourse = d => `<span class="chip ${d.course ? "acc" : "amber"}">${d.course ? COURSE : BONUS}</span>`;
function view(ch) {
  const modes = [["quiz", tr("Quiz graphiques", "Chart quiz")], ["subj", tr("Sujet d’examen rédigé", "Written exam question")], ["sheet", tr("Fiche des figures", "Pattern sheet")]];
  const bar = `<div class="row noprint">${modes.map(([k, l]) => `<button class="chip ${ST.mode === k ? "on" : ""}" data-clmode="${k}">${l}</button>`).join("")}</div>`;
  return `${chapterHeader(ch, "graph")}${bar}${ST.mode === "sheet" ? vSheet() : ST.mode === "subj" ? vSubj() : vQuiz()}`;
}

/* ----- fiche (mise en page façon LaTeX, comme les fiches PDF) ----- */
const SECT = [
  { t: tr("Structure du marché", "Market structure"), defs: [["up", "down"], ["range"]] },
  { t: tr("Changement de tendance", "Trend change"), defs: [["warnTop"], ["revDown"], ["contBuy"]] },
  { t: tr("Double top et double bottom", "Double top and double bottom"), defs: [["dTop", "dBot"], ["dTopP"]] },
  { t: tr("Trendlines, faux mouvements et volume", "Trendlines, fake moves and volume"), defs: [["tlDown", "tlUp"], ["fakeOut", "fakeDown"], ["brkVol", "brkWeak"]] },
  { t: tr("Divergences", "Divergences"), defs: [["divBear", "divBull"], ["noDiv"]] },
  { t: tr("Indicateurs mécaniques", "Mechanical indicators"), defs: [["tdDown"], ["frBuy", "frSell"]] },
  { t: tr("Hors slides : figures classiques", "Not in the slides: classic patterns"), defs: [["hs", "ihs"], ["ascTri", "descTri"], ["symUp"], ["bullFlag", "bearFlag"]] }
];
const PDF_HREF = (EN ? "../" : "") + "fiches/ch3-graphiques.pdf";
let FIGN = 0;
function texFig(key) {
  const ch = build(key, ST.seeds[key] || seedOf(key));
  return `<figure class="tx-fig" id="cl-${key}">${fig(ch, ST.hide ? qAnn(ch) : shownAnn(ch))}<figcaption><b>Figure ${++FIGN}.</b> <span class="tx-hid">${esc(NAME(key))}</span> <button class="tx-re noprint" data-clre="${key}" title="${tr("Autre exemple", "Another example")}">↻</button></figcaption></figure>`;
}
function texDef(keys, num) {
  const d = DEF[keys[0]], k0 = keys[0];
  const what = keys.map(k => `<span class="tx-hid">${d.what(isM(k), k)}</span>`).join(" ");
  return `<div class="tx-def"><p><span class="tx-th">${tr("Définition", "Definition")} ${num}.</span> ${what}</p>
    <div class="tx-figs">${keys.map(texFig).join("")}</div>
    <p><b>${tr("Trader", "Trading")}.</b> ${d.trade(isM(k0), k0)} <b>${tr("Invalidé si", "Invalidated if")} :</b> ${d.inval(isM(k0), k0)}</p>
    <p class="tx-trap"><i>${tr("Piège d’examen", "Exam trap")}.</i> ${d.trap(isM(k0), k0)}</p></div>`;
}
function vSheet() {
  FIGN = 0;
  const vocab = [
    ["HH / HL", tr("plus haut plus haut / plus bas plus haut", "higher high / higher low")],
    ["LH / LL", tr("plus haut plus bas / plus bas plus bas", "lower high / lower low")],
    [tr("Résistance", "Resistance"), tr("niveau où la pression vendeuse dépasse la pression acheteuse", "level where selling pressure exceeds buying pressure")],
    ["Support", tr("niveau où la pression acheteuse dépasse la pression vendeuse", "level where buying pressure exceeds selling pressure")],
    ["Neckline", tr("l’extrême entre les deux sommets (ou creux) d’une figure", "the extreme between a pattern’s two highs (or lows)")],
    ["Fake-out / fake-down", tr("fausse cassure à la hausse / à la baisse", "false upside / downside breakout")]
  ];
  return `<div class="row between noprint"><span class="muted small">${tr("Graphiques générés par le quiz ; ↻ pour un autre exemple.", "Charts drawn by the quiz generator; ↻ for another example.")}</span>
    <div class="row"><button class="btn sm ${ST.hide ? "primary" : ""}" id="clHide">${ST.hide ? tr("Tout afficher", "Show everything") : tr("Mode entraînement : cacher", "Practice mode: hide")}</button><a class="btn sm" href="${PDF_HREF}" target="_blank" rel="noopener">${tr("Fiche PDF (LaTeX)", "PDF sheet (LaTeX, in French)")}</a><button class="btn sm ghost" id="clPrint">${tr("Imprimer", "Print")}</button></div></div>
  <article class="tex ${ST.hide ? "hid" : ""}">
    <header class="tx-title"><div class="tx-meta">CY Tech — ING2 · Equity Markets &amp; Trading Strategies</div>
      <h1>${tr("Chapitre 3 — Lecture de graphiques", "Chapter 3 — Reading charts")}</h1>
      <div class="tx-sub">${tr("Structure, figures, cassures, divergences", "Structure, patterns, breakouts, divergences")}</div>
      <div class="tx-meta">${tr("Fiche de synthèse", "Summary sheet")}</div></header>
    <div class="tx-abs"><b>${tr("Résumé", "Abstract")}.</b> ${tr("Lire un graphique, c’est étiqueter ses sommets et ses creux, puis attendre la confirmation avant d’agir. Tout ce qui est marqué « hors slides » n’est pas dans le cours.", "Reading a chart means labelling its highs and lows, then waiting for confirmation before acting. Anything marked “not in the slides” is not in the course.")}</div>
    <h2>1. ${tr("Méthode", "Method")}</h2>
    <ol class="tx-ol">
      <li>${tr("Choisir son unité de temps.", "Pick your timeframe.")}</li>
      <li>${tr("Repérer les sommets et les creux.", "Spot the highs and lows.")}</li>
      <li>${tr("Comparer chaque sommet au précédent (HH ou LH), chaque creux au précédent (HL ou LL).", "Compare each high with the previous one (HH or LH), each low with the previous one (HL or LL).")}</li>
      <li>${tr("Tracer support, résistance, trendline ; regarder volume et oscillateur.", "Draw support, resistance, trendline; check volume and oscillator.")}</li>
      <li>${tr("Conclure : figure, confirmation, entrée, stop.", "Conclude: pattern, confirmation, entry, stop.")}</li>
    </ol>
    <table class="tx-tab"><caption><b>Table 1.</b> ${tr("Vocabulaire.", "Vocabulary.")}</caption><thead><tr><th>${tr("Terme", "Term")}</th><th>${tr("Sens", "Meaning")}</th></tr></thead><tbody>${vocab.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</tbody></table>
    ${SECT.map((s, i) => `<h2>${i + 2}. ${s.t}</h2>${s.defs.map((ks, j) => texDef(ks, `${i + 2}.${j + 1}`)).join("")}`).join("")}
    <p class="tx-foot">${tr("Chandeliers : voir l’onglet", "Candlesticks: see the")} <a href="#ch3-bougies">${tr("Fiche chandeliers", "Candlestick sheet")}</a>${tr(".", " tab.")}</p>
  </article>`;
}

/* ----- quiz ----- */
function vQuiz() {
  const Q = ST.quiz;
  if (!Q) return qSetup();
  if (Q.done) return qResult();
  return qCard();
}
function qSetup() {
  const p = ST.pref, s = stats(), n = poolKeys(p.groups, p.bonus).length;
  return `<div class="panel setup">
    <h3 style="font-size:19px;font-weight:800">${tr("Quiz graphiques", "Chart quiz")}</h3>
    <p class="muted small" style="margin:0">${tr("Chaque question tire un graphique en chandeliers inédit : reconnaître la figure, étiqueter les sommets et creux (HH, HL, LH, LL), repérer un point, choisir la décision de trading ou calculer un niveau. Après chaque réponse, le graphique s’affiche annoté comme dans un corrigé.", "Each question draws a brand-new candlestick chart: recognise the pattern, label highs and lows (HH, HL, LH, LL), spot a point, choose the trading decision or work out a level. After each answer, the chart is shown annotated like a model answer.")}</p>
    ${s.n ? `<p class="small" style="margin:0"><span class="chip acc">${tr("Réponses", "Answers")} : ${s.ok} / ${s.n}</span> ${s.best != null ? `<span class="chip up">${tr("record entraînement", "practice best")} ${s.best} %</span>` : ""} ${s.bestExam != null ? `<span class="chip up">${tr("record examen", "exam best")} ${s.bestExam} %</span>` : ""}</p>` : ""}
    <div class="grid">
      <fieldset style="border:0;padding:0;margin:0;display:grid;gap:6px"><legend class="small muted" style="font-weight:600;margin-bottom:6px">${tr("Thèmes", "Topics")}</legend>${GROUPS.map(([k, l]) => `<label style="flex-direction:row;display:flex;gap:8px;align-items:center;color:var(--ink);font-weight:400"><input type="checkbox" class="clg" value="${k}" ${p.groups.includes(k) ? "checked" : ""}> ${l}</label>`).join("")}</fieldset>
      <div style="display:grid;gap:14px;align-content:start">
        <label for="clN">${tr("Nombre de questions", "Number of questions")}<select class="select" id="clN">${["10", "20", "30", "40"].map(v => `<option value="${v}" ${p.n === v ? "selected" : ""}>${v}</option>`).join("")}</select></label>
        <label style="flex-direction:row;display:flex;gap:8px;align-items:center;color:var(--ink);font-weight:400"><input type="checkbox" id="clBonus" ${p.bonus ? "checked" : ""}> ${tr("Inclure les figures classiques hors slides (tête-épaules, triangles, drapeaux)", "Include classic patterns not in the slides (head & shoulders, triangles, flags)")}</label>
        <label style="flex-direction:row;display:flex;gap:8px;align-items:center;color:var(--ink);font-weight:400"><input type="checkbox" id="clExam" ${p.exam ? "checked" : ""}> ${tr("Mode examen : chronomètre, correction à la fin", "Exam mode: timer, answers at the end")}</label>
      </div>
    </div>
    <div class="row"><button class="btn primary" id="clGo" ${n ? "" : "disabled"}>${tr("Lancer le quiz", "Start the quiz")}</button><span class="muted small">${n} ${tr("configurations possibles", "possible setups")}</span></div>
  </div>`;
}
function optsHTML(it, pk, reveal) {
  return it.choices.map((c, k) => {
    let cl = "";
    if (reveal) { if (k === it.answer) cl = "right"; else if (k === pk) cl = "wrong"; } else if (k === pk) cl = "picked";
    return `<button class="opt ${cl}" data-clo="${k}" ${reveal ? "disabled" : ""}><span class="L">${"ABCD"[k]}</span><span>${c}</span><span>${cl === "right" ? "✓" : cl === "wrong" ? "✗" : ""}</span></button>`;
  }).join("");
}
function solHTML(it, ok) {
  const d = DEF[it.key], ch = it.ch;
  return `<div class="explain ${ok ? "ok" : "ko"}"><b>${ok == null ? "" : ok ? tr("Bonne réponse", "Correct") : tr("Mauvaise réponse", "Wrong")}${ok == null ? "" : " · "}${esc(NAME(it.key))}</b>${it.sol ? `<div style="margin:4px 0">${it.sol}</div>` : ""}<div class="small">${d.why(ch, ch.m, it.key)}</div></div>`;
}
function qCard() {
  const Q = ST.quiz, it = Q.items[Q.i], pk = Q.pick[Q.i], answered = pk !== undefined, reveal = answered && !Q.exam;
  const good = Q.pick.filter((x, k) => x === Q.items[k].answer).length, d = DEF[it.key];
  const head = Q.exam
    ? `<div class="row between"><span class="timer" id="clClock">00:00</span><span class="mono small muted">${Q.pick.filter(x => x !== undefined).length} / ${Q.items.length} ${tr("répondues", "answered")}</span></div><div class="qnav">${Q.items.map((_, k) => `<button class="${Q.pick[k] !== undefined ? "ans" : ""} ${k === Q.i ? "cur" : ""}" data-clj="${k}">${k + 1}</button>`).join("")}</div>`
    : `<div class="qhead"><span class="row" style="gap:6px"><span class="chip acc">${GNAME[d.grp]}</span><span class="chip">${TYPE_LBL[it.type]}</span>${d.course ? "" : `<span class="chip amber">${BONUS}</span>`}</span><span class="mono small muted">${tr("Question", "Question")} ${Q.i + 1} / ${Q.items.length} · ${good} ${tr("bonne(s)", "correct")}</span></div>${meter(Q.i + (answered ? 1 : 0), Q.items.length)}`;
  const foot = Q.exam
    ? `<div class="row between"><button class="btn ghost" id="clPrev" ${Q.i === 0 ? "disabled" : ""}>‹ ${tr("Précédente", "Previous")}</button><div class="row"><button class="btn" id="clNext2" ${Q.i === Q.items.length - 1 ? "disabled" : ""}>${tr("Suivante", "Next")} ›</button><button class="btn primary" id="clEnd">${tr("Terminer", "Finish")}</button></div></div><div id="clConfirm"></div>`
    : reveal ? `<div class="row end"><button class="btn primary" id="clNext">${Q.i < Q.items.length - 1 ? tr("Question suivante ›", "Next question ›") : tr("Voir le résultat", "See the result")}</button></div>`
      : `<p class="small muted" style="margin:0">${tr("Raccourcis", "Shortcuts")} : <span class="kbd">1</span>–<span class="kbd">4</span> ${tr("pour répondre", "to answer")}, <span class="kbd">${tr("Entrée", "Enter")}</span> ${tr("pour continuer", "to continue")}.</p>`;
  return `${head}<div class="qcard"><h2>${esc(it.prompt)}</h2>${fig(it.ch, reveal ? shownAnn(it.ch) : qAnn(it.ch))}<div class="opts">${optsHTML(it, pk, reveal)}</div>${reveal ? solHTML(it, pk === it.answer) : ""}${foot}</div>`;
}
function qResult() {
  const Q = ST.quiz, n = Q.items.length, good = Q.items.filter((it, k) => Q.pick[k] === it.answer).length, pc = pct(good, n);
  const byG = {}; Q.items.forEach((it, k) => { const g = DEF[it.key].grp; byG[g] = byG[g] || [0, 0]; byG[g][1]++; if (Q.pick[k] === it.answer) byG[g][0]++; });
  const wrong = Q.items.map((it, k) => ({ it, k })).filter(x => Q.pick[x.k] !== x.it.answer);
  const sec = Math.round((Date.now() - Q.t0) / 1000);
  const review = (Q.exam ? Q.items.map((it, k) => ({ it, k })) : wrong).map(({ it, k }) => {
    const pk = Q.pick[k], ok = pk === it.answer;
    return `<article class="study"><h3><span class="mono" style="color:var(--accent)">Q${k + 1}</span>${esc(it.prompt)} <span class="chip ${ok ? "up" : "down"}">${ok ? "✓" : "✗"}</span></h3>${fig(it.ch, shownAnn(it.ch))}
      <div class="small">${ok ? `<div style="color:var(--up)">✓ ${it.choices[it.answer]}</div>` : `<div style="color:var(--down)">${pk === undefined ? tr("Pas de réponse", "No answer") : tr("Ta réponse", "Your answer") + " : " + it.choices[pk]}</div><div style="color:var(--up)">${tr("Bonne réponse", "Correct answer")} : ${it.choices[it.answer]}</div>`}</div>${solHTML(it, null)}</article>`;
  }).join("");
  return `<div class="qcard"><div class="result">${ring(pc)}<h2 style="font-family:var(--f-display);font-size:24px">${good} / ${n} ${tr("bonnes réponses", "correct answers")}</h2>
    <p class="muted" style="margin:0">${Q.exam ? `${tr("Temps", "Time")} : ${Math.floor(sec / 60)} min ${String(sec % 60).padStart(2, "0")} s · ` : ""}${pc >= 85 ? tr("Excellent : tu lis les graphiques comme un pro.", "Excellent: you read charts like a pro.") : pc >= 60 ? tr("Pas mal. Revois les corrigés ci-dessous.", "Not bad. Go over the model answers below.") : tr("À retravailler : relis la fiche des figures puis recommence.", "Needs work: reread the pattern sheet and try again.")}</p>
    <div class="bychap">${Object.entries(byG).map(([g, [a, b]]) => `<div><div class="small muted">${GNAME[g]}</div><b>${a} / ${b}</b></div>`).join("")}</div>
    <div class="row" style="justify-content:center"><button class="btn primary" id="clAgain">${tr("Nouveau quiz", "New quiz")}</button>${wrong.length ? `<button class="btn" id="clRetry">${tr(`Rejouer les ${wrong.length} configuration(s) ratée(s)`, `Replay the ${wrong.length} missed setup(s)`)}</button>` : ""}<button class="btn ghost" id="clSetup">${tr("Changer les réglages", "Change settings")}</button></div></div></div>
  ${review ? `<h3 style="font-size:18px">${Q.exam ? tr("Corrigé complet", "Full answers") : tr("Tes erreurs, corrigées", "Your mistakes, corrected")}</h3>${review}` : ""}`;
}
function finishQuiz() {
  const Q = ST.quiz; Q.done = true;
  const n = Q.items.length, good = Q.items.filter((it, k) => Q.pick[k] === it.answer).length, pc = pct(good, n), s = stats();
  s.n += n; s.ok += good;
  if (Q.exam) s.bestExam = Math.max(s.bestExam || 0, pc); else s.best = Math.max(s.best || 0, pc);
  save(); clearInterval(TIMER);
}

/* ----- sujet rédigé ----- */
const SUBJ_GROUPS = ["struct", "fig", "brk", "osc"];
function newSubj() {
  const keys = poolKeys(ST.sgrp === "all" ? SUBJ_GROUPS : [ST.sgrp], ST.pref.bonus);
  const key = pickOne(keys), ch = build(key, newSeed());
  ST.subj = { key, ch, open: {}, all: false };
}
function subjQs(sj) {
  const { key, ch } = sj, d = DEF[key], m = ch.m, out = [], ls = swingCands(ch);
  if (ls.length >= 3) out.push({ q: tr("Étiquette les sommets et les creux marqués d’une lettre (HH, HL, LH ou LL). Que conclus-tu sur la structure du marché ?", "Label the lettered highs and lows (HH, HL, LH or LL). What do you conclude about the market structure?"), a: `<p>${lettered(ch).map(k => `<b>${Lt(ch, k)}</b> : ${STRUCT4.includes(cls(ch, k)) ? cls(ch, k) : tr("1er point de référence", "1st reference point")}`).join(" · ")}</p>` });
  out.push({ q: d.figQ && d.grp === "osc" ? d.figQ(m, key) : tr("Quelle figure ou situation de marché identifies-tu ? Justifie avec les points du graphique.", "Which pattern or market situation do you identify? Justify with points on the chart."), a: `<p><b>${esc(NAME(key))}</b>. ${d.why(ch, m, key)}</p>` });
  out.push({ q: tr("Quelle décision de trading en découle ? Précise l’entrée, le stop et, si la méthode le permet, l’objectif.", "What trading decision follows? Give the entry, the stop and, if the method allows, the target."), a: `<p>${d.plan ? d.plan(ch, m, key) : d.trade(m, key)}</p>` });
  out.push({ q: tr("Qu’est-ce qui invaliderait ton analyse ? Quel piège faut-il éviter ?", "What would invalidate your analysis? Which trap must be avoided?"), a: `<p>${d.inval(m, key)}</p><p class="muted">${d.trap(m, key)}</p>` });
  return out;
}
function vSubj() {
  if (!ST.subj) newSubj();
  const sj = ST.subj, d = DEF[sj.key], qs = subjQs(sj), s = stats();
  return `<div class="panel" style="display:grid;gap:12px">
    <div class="row between"><p class="muted" style="margin:0;max-width:60ch">${tr("Comme à l’examen : un graphique, des questions enchaînées. Rédige tes réponses (dans ta tête ou sur papier), puis compare avec le corrigé et le graphique annoté.", "Like in the exam: one chart, a chain of questions. Write your answers (in your head or on paper), then compare with the model answer and the annotated chart.")}</p>
      <div class="row"><select class="select" id="clSg" aria-label="${tr("Thème", "Topic")}"><option value="all">${tr("Tous les thèmes", "All topics")}</option>${SUBJ_GROUPS.map(g => `<option value="${g}" ${ST.sgrp === g ? "selected" : ""}>${GNAME[g]}</option>`).join("")}</select><button class="btn primary sm" id="clNewS">${tr("Nouveau sujet", "New question")}</button></div></div>
    <div class="row" style="gap:6px"><span class="chip">${tr("Sujets corrigés", "Questions done")} : ${s.subj}</span>${sj.all ? chipCourse(d) : ""}</div>
  </div>
  <article class="study">
    <h3><span class="mono" style="color:var(--accent)">${tr("Sujet", "Question")}</span>${tr("Analyse du graphique ci-dessous (prix actuel en étiquette sombre à droite)", "Analyse the chart below (current price in the dark tag on the right)")}</h3>
    ${fig(sj.ch, sj.all ? shownAnn(sj.ch) : qAnn(sj.ch))}
    <div class="steps">${qs.map((x, k) => `<div class="step"><div class="sq"><span>${x.q}</span></div>${sj.open[k] || sj.all ? `<div class="sa">${x.a}</div>` : ""}${sj.all ? "" : `<div class="row"><button class="btn sm ${sj.open[k] ? "ghost" : ""}" data-cls="${k}">${sj.open[k] ? tr("Masquer la réponse", "Hide the answer") : tr("Voir la réponse", "Show the answer")}</button></div>`}</div>`).join("")}</div>
    <div class="row end">${sj.all ? `<button class="btn primary" id="clNewS2">${tr("Sujet suivant ›", "Next question ›")}</button>` : `<button class="btn up" id="clAll">${tr("Voir le corrigé complet et le graphique annoté", "Show the full answer and annotated chart")}</button>`}</div>
  </article>`;
}

/* ===================== interactions ===================== */
function answer(k) {
  const Q = ST.quiz; if (!Q || Q.done) return;
  if (!Q.exam && Q.pick[Q.i] !== undefined) return;
  if (k >= Q.items[Q.i].choices.length) return;
  Q.pick[Q.i] = k;
  if (Q.exam && Q.i < Q.items.length - 1) Q.i++;
  render();
}
function next() {
  const Q = ST.quiz; if (!Q || Q.done || Q.exam || Q.pick[Q.i] === undefined) return;
  if (Q.i < Q.items.length - 1) Q.i++; else finishQuiz();
  render(); window.scrollTo({ top: 0 });
}
function bind() {
  clearInterval(TIMER);
  $$("[data-clmode]").forEach(b => b.onclick = () => { ST.mode = b.dataset.clmode; render(); });
  /* fiche */
  const hide = $("#clHide"); if (hide) hide.onclick = () => { ST.hide = !ST.hide; render(); };
  const pr = $("#clPrint"); if (pr) pr.onclick = () => { ST.hide = false; render(); setTimeout(() => window.print(), 60); };
  $$("[data-clf]").forEach(b => b.onclick = () => { ST.filt = b.dataset.clf; render(); });
  $$("[data-clre]").forEach(b => b.onclick = () => { ST.seeds[b.dataset.clre] = newSeed(); render(); });
  $$(".tex.hid .tx-hid").forEach(h => h.onclick = () => h.classList.toggle("shown"));
  /* quiz */
  const go = $("#clGo");
  if (go) {
    $$(".clg").forEach(c => c.onchange = () => { ST.pref.groups = $$(".clg").filter(x => x.checked).map(x => x.value); render(); });
    $("#clN").onchange = e => { ST.pref.n = e.target.value; };
    $("#clBonus").onchange = e => { ST.pref.bonus = e.target.checked; render(); };
    $("#clExam").onchange = e => { ST.pref.exam = e.target.checked; };
    go.onclick = () => { startQuiz(); render(); };
  }
  $$("[data-clo]").forEach(b => b.onclick = () => answer(+b.dataset.clo));
  const nx = $("#clNext"); if (nx) nx.onclick = next;
  $$("[data-clj]").forEach(b => b.onclick = () => { ST.quiz.i = +b.dataset.clj; render(); });
  const pv = $("#clPrev"); if (pv) pv.onclick = () => { ST.quiz.i--; render(); };
  const n2 = $("#clNext2"); if (n2) n2.onclick = () => { ST.quiz.i++; render(); };
  const end = $("#clEnd");
  if (end) end.onclick = () => {
    const Q = ST.quiz, left = Q.items.filter((_, k) => Q.pick[k] === undefined).length;
    if (left && !$("#clConfirm").innerHTML) { $("#clConfirm").innerHTML = `<div class="confirm">${left} ${tr("question(s) sans réponse.", "unanswered question(s).")} <button class="btn sm down" id="clForce">${tr("Terminer quand même", "Finish anyway")}</button></div>`; $("#clForce").onclick = () => { finishQuiz(); render(); window.scrollTo({ top: 0 }); }; return; }
    finishQuiz(); render(); window.scrollTo({ top: 0 });
  };
  const clock = $("#clClock");
  if (clock) { const tick = () => { const s = Math.round((Date.now() - ST.quiz.t0) / 1000); clock.textContent = `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; }; tick(); TIMER = setInterval(() => { if (!document.body.contains(clock)) clearInterval(TIMER); else tick(); }, 1000); }
  const ag = $("#clAgain"); if (ag) ag.onclick = () => { startQuiz(); render(); };
  const su = $("#clSetup"); if (su) su.onclick = () => { ST.quiz = null; render(); };
  const rt = $("#clRetry"); if (rt) rt.onclick = () => { const Q = ST.quiz, keys = [...new Set(Q.items.filter((it, k) => Q.pick[k] !== it.answer).map(it => it.key))]; startQuiz(keys); render(); };
  /* sujet */
  const sg = $("#clSg"); if (sg) sg.onchange = e => { ST.sgrp = e.target.value; newSubj(); render(); };
  [$("#clNewS"), $("#clNewS2")].forEach(b => { if (b) b.onclick = () => { newSubj(); render(); window.scrollTo({ top: 0 }); }; });
  $$("[data-cls]").forEach(b => b.onclick = () => { const k = b.dataset.cls; ST.subj.open[k] = !ST.subj.open[k]; render(); });
  const all = $("#clAll"); if (all) all.onclick = () => { ST.subj.all = true; stats().subj++; save(); render(); };
}
function key(e) {
  if (ST.mode !== "quiz" || !ST.quiz || ST.quiz.done || !$(".clab")) return false;
  const n = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
  if (n !== undefined) { answer(n); return true; }
  if (e.key === "Enter" && !ST.quiz.exam) { e.preventDefault(); next(); return true; }
  return false;
}
function homePanel() {
  return `<section class="panel"><div class="row between"><h3 style="font-size:19px;font-weight:800">${tr("Lecture de graphiques", "Chart reading")}</h3><span class="chip acc">${tr("graphiques générés à l’infini", "endless generated charts")}</span></div>
    <p class="muted" style="margin:8px 0 12px;font-size:15px">${tr("Double top, HH/HL, LH/LL, warning ou retournement confirmé, trendlines, fake-outs, divergences, volume, 3-day swing… Reconnais les figures sur des graphiques en chandeliers tirés au hasard, en quiz ou en sujet rédigé, avec corrigé annoté.", "Double top, HH/HL, LH/LL, warning or confirmed reversal, trendlines, fake-outs, divergences, volume, 3-day swing… Spot the patterns on randomly drawn candlestick charts, as a quiz or a written question, with annotated answers.")}</p>
    <div class="row"><a class="btn primary sm" href="#ch3-graph" data-clgo="quiz">${tr("Quiz graphiques", "Chart quiz")}</a><a class="btn sm" href="#ch3-graph" data-clgo="subj">${tr("Sujet d’examen", "Exam question")}</a><a class="btn sm" href="#ch3-graph" data-clgo="sheet">${tr("Fiche des figures", "Pattern sheet")}</a></div></section>`;
}
function bindHome() { $$("[data-clgo]").forEach(a => a.addEventListener("click", () => { ST.mode = a.dataset.clgo; })); }

/* styles du module */
const css = document.createElement("style");
css.textContent = `
.clab{background:var(--bg);border-radius:10px;padding:6px 4px;overflow-x:auto}
.clab svg{display:block;width:100%;height:auto;min-width:430px}
.clab .grid{stroke:var(--line);stroke-width:1}.clab .grid.dash{stroke-dasharray:3 3}
.clab .ax{fill:var(--muted);font:10.5px var(--f-mono)}
.clab .wick{stroke-width:1.1}
.clab .pl{fill:var(--muted);font:700 10px var(--f-mono);letter-spacing:.06em;text-transform:uppercase}
.clab .vb{opacity:.45}.clab .obg{fill:var(--surface)}.clab .osc{fill:none;stroke:var(--accent);stroke-width:1.6}
.clab .pline{stroke:var(--ink);stroke-width:1;stroke-dasharray:2 3;opacity:.6}.clab .ptag{fill:var(--ink)}.clab .ptagt{fill:var(--bg);font:700 10.5px var(--f-mono)}
.clab .k-res,.clab .k-stop,.clab .k-down{--c:var(--down)}.clab .k-sup,.clab .k-tgt,.clab .k-up{--c:var(--up)}.clab .k-neck{--c:var(--amber)}.clab .k-tl,.clab .k-acc{--c:var(--accent)}.clab .k-ref{--c:var(--muted)}
.clab .an{fill:none;stroke:var(--c);stroke-width:1.7}.clab .an.dash{stroke-dasharray:6 4}.clab .af{fill:var(--c)}
.clab .at{fill:var(--c);font:700 11px var(--f-body);paint-order:stroke;stroke:var(--bg);stroke-width:3.5px;stroke-linejoin:round}
.clab .dt{fill:var(--c);stroke:var(--bg);stroke-width:1.5}
.clab .lt circle{fill:var(--surface);stroke:var(--accent);stroke-width:1.5}.clab .lt text{fill:var(--accent);font:700 11px var(--f-mono)}
.clab .bx{fill:var(--amber-soft);stroke:var(--amber);stroke-dasharray:4 3;opacity:.75}
.tex{font-family:"CMU Serif","Latin Modern Roman","Computer Modern",Georgia,serif;font-size:17px;line-height:1.45;color:var(--ink);background:var(--surface);border:1px solid var(--line);border-radius:4px;padding:clamp(20px,5vw,56px) clamp(16px,6vw,64px);max-width:860px;width:100%;margin:0 auto;box-shadow:var(--shadow)}
.tex h1,.tex h2{font-family:inherit;font-weight:700;letter-spacing:0}
.tx-title{text-align:center;margin-bottom:18px}.tx-title h1{font-size:26px;margin:10px 0 4px}.tx-sub{font-style:italic;font-size:18px}.tx-meta{font-size:13px;color:var(--muted)}
.tx-abs{font-size:15px;margin:0 auto 6px;max-width:88%}
.tex h2{font-size:20px;margin:26px 0 8px}
.tex p{margin:6px 0}.tex a{color:var(--accent)}
.tx-ol{margin:6px 0;padding-left:26px}
.tx-th{font-weight:700}.tx-def{margin:14px 0 18px}
.tx-figs{display:grid;gap:14px;margin:12px 0}
.tx-fig{margin:0 auto;width:100%;max-width:620px}.tx-fig .clab{background:transparent;border:1px solid var(--line);border-radius:2px}.tx-fig .clab svg{min-width:340px}
.tx-fig figcaption{font-size:14px;text-align:center;margin-top:4px}
.tx-re{border:0;background:none;color:var(--accent);cursor:pointer;font-size:15px;padding:0 4px}
.tx-trap{font-size:15.5px}
.tx-tab{border-collapse:collapse;margin:10px auto;font-size:15px;caption-side:top}.tx-tab caption{font-size:14px;margin-bottom:4px}
.tx-tab thead tr{border-top:2px solid var(--ink);border-bottom:1px solid var(--ink)}.tx-tab tbody tr:last-child{border-bottom:2px solid var(--ink)}.tx-tab th,.tx-tab td{padding:4px 14px;text-align:left;vertical-align:top}
.tx-foot{font-size:14px;color:var(--muted);margin-top:22px}
.tex.hid .tx-hid{filter:blur(6px);cursor:pointer;user-select:none}.tex.hid .tx-hid.shown{filter:none}
@media print{.tex{border:0;box-shadow:none;padding:0;max-width:none}.tx-def{break-inside:avoid}.clab svg{min-width:0}}`;
document.head.appendChild(css);
const cmu = document.createElement("link"); cmu.rel = "stylesheet"; cmu.href = "https://cdn.jsdelivr.net/npm/computer-modern@0.1.2/cmu-serif.css"; document.head.appendChild(cmu);

return { tab: tr("Lecture de graphiques", "Chart reading"), nav: tr("Quiz graphiques", "Chart quiz"), view, bind, key, homePanel, bindHome, _t: { DEF, build, makeQ, cls, chartSVG, fullAnn, qAnn, shownAnn, subjQs, typeOk, ST } };
})();
