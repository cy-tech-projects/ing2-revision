"use strict";
/* Moteur ING2 — partagé par toutes les matières (sauf equity/, ancien moteur).
   La matière se configure dans son index.html via l'objet SUBJECT (voir le skill ing2-revision). */
const CFG = Object.assign({ key: "ing2-subject", name: "Révisions", bilingual: false, eyebrow: "Révisions ING2", h1: "Réviser", intro: "", tape: [], search: "Rechercher une notion…", exbook: { title: "Corrigés", sub: "" }, latex: false, macros: {}, train: false }, typeof SUBJECT !== "undefined" ? SUBJECT : {});
const BI = !!CFG.bilingual;
/* ===================== utilitaires ===================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const strip = s => String(s).replace(/<[^>]*>/g, "");
const shuffle = arr => { const a = [...arr]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pickOne = arr => arr[Math.floor(Math.random() * arr.length)];
const pct = (a, b) => (b ? Math.round(100 * a / b) : 0);
const r1 = (x, d = 1) => Math.round(x * 10 ** d) / 10 ** d;
const en = p => Array.isArray(p) ? p[0] : p;
const frOf = p => Array.isArray(p) ? p[1] : "";
const tr = p => Array.isArray(p) ? T(p[0], p[1]) : p;

/* ===================== données ===================== */
CHAPTERS.forEach(ch => {
  ["sections", "defs", "qcm", "open", "studies", "exos", "formulas", "vocab"].forEach(k => { if (!ch[k]) ch[k] = []; });
  ch.qcm.forEach((q, i) => { q.id = ch.id + "q" + i; q.ch = ch.id; q.lv = q.lv || 2; q.a = 0; });
  ch.defs.forEach((d, i) => { d.id = ch.id + "d" + i; d.ch = ch.id; });
  ch.open.forEach((o, i) => { o.id = ch.id + "o" + i; o.ch = ch.id; o.lv = o.lv || 2; });
  ch.studies.forEach((t, i) => { t.id = ch.id + "s" + i; t.ch = ch.id; t.lv = t.lv || 2; });
  ch.formulas.forEach((f, i) => { f.id = ch.id + "f" + i; });
});
const LV = ["", "Facile", "Moyen", "Difficile", "Expert"];
const lvChip = lv => `<span class="chip lv${lv}" title="Niveau ${lv}/4"><span class="lvbar" aria-hidden="true">${[1, 2, 3, 4].map(k => `<i class="${k <= lv ? "on" : ""}"></i>`).join("")}</span>${LV[lv]}</span>`;
const OTYPES = { def: "Définition", explain: "Explication", compare: "Comparaison", calc: "Calcul", case: "Cas pratique", discuss: "Discussion" };
const CH = Object.fromEntries(CHAPTERS.map(c => [c.id, c]));
const ALLQ = CHAPTERS.flatMap(c => c.qcm);
const QBYID = Object.fromEntries(ALLQ.map(q => [q.id, q]));
const OBYID = Object.fromEntries(CHAPTERS.flatMap(c => c.open).map(o => [o.id, o]));
const secName = (ch, sid) => (ch.sections.find(s => s.id === sid) || {}).t || "";
const TABS = [["cours", "Fiche de cours"], ["defs", "Définitions"], ["qcm", "QCM"], ["open", "Questions ouvertes"], ["etudes", "Études de cas"], ["exos", "Exercices"]];

/* ===================== progression (navigateur) ===================== */
const KEYST = CFG.key;
const blankState = () => ({ qok: {}, best: {}, cards: {}, open: {}, kp: {}, drafts: {}, wrong: {}, exo: {}, study: {}, frAll: false, qfr: false, ebk: {}, tr: {}, trs: null, trp: null });
let S = blankState();
try { const raw = localStorage.getItem(KEYST); if (raw) S = Object.assign(S, JSON.parse(raw)); } catch (e) { /* stockage indisponible */ }
function save() { try { localStorage.setItem(KEYST, JSON.stringify(S)); } catch (e) { /* ignore */ } }
function chStats(ch) {
  return {
    q: ch.qcm.filter(x => S.qok[x.id] === 1).length, qt: ch.qcm.length,
    d: ch.defs.filter(x => S.cards[x.id] === "known").length, dt: ch.defs.length,
    o: ch.open.filter(x => S.open[x.id] === "ok").length, ot: ch.open.length,
    s: ch.studies.filter(x => S.study[x.id] === "ok").length, st: ch.studies.length
  };
}

/* ===================== état de navigation ===================== */
let QZ = null, EX = null, FC = {}, PREF = {}, OPENF = {}, menuOpen = false;
const EXI = {};
function go(h) { if (location.hash === "#" + h) render(); else location.hash = h; }
function parseRoute() {
  const h = (location.hash || "#home").slice(1);
  const m = h.match(/^(ch\d+)-(cours|defs|qcm|open|etudes|exos)$/);
  if (m && CH[m[1]]) return { view: m[2], ch: CH[m[1]] };
  if (["exam", "errors", "formulas", "english", "exbook"].includes(h) || (h === "train" && CFG.train)) return { view: h };
  return { view: "home" };
}

/* ===================== barre latérale ===================== */
function renderSide(r) {
  const cur = r.ch ? r.ch.id : null, nWrong = Object.keys(S.wrong).filter(id => QBYID[id]).length;
  $("#nav").innerHTML = `
    <a href="#home" class="${r.view === "home" ? "on" : ""}">Accueil</a>
    <div class="nav-label">Chapitres</div>
    ${CHAPTERS.map(ch => {
      const st = chStats(ch), on = cur === ch.id;
      const tick = k => k === "qcm" ? `<span class="tick">${st.q}/${st.qt}</span>` : k === "defs" ? `<span class="tick">${st.d}/${st.dt}</span>` : k === "open" ? `<span class="tick">${st.o}/${st.ot}</span>` : k === "etudes" ? `<span class="tick">${st.s}/${st.st}</span>` : "";
      return `<a href="#${ch.id}-cours" class="chap ${on ? "on" : ""}"><span class="n">${ch.num}</span><span>${esc(ch.title)}</span></a>
      ${on ? TABS.map(([k, l]) => `<a href="#${ch.id}-${k}" class="sub ${r.view === k ? "on" : ""}">${l}${tick(k)}</a>`).join("") : ""}`;
    }).join("")}
    <div class="nav-label">Outils</div>
    <a href="#formulas" class="${r.view === "formulas" ? "on" : ""}">Formulaire</a>
    ${typeof ENGLISH !== "undefined" ? `<a href="#english" class="${r.view === "english" ? "on" : ""}">Exam English</a>` : ""}
    ${EXBOOK.length ? `<a href="#exbook" class="${r.view === "exbook" ? "on" : ""}">${esc(CFG.exbook.nav || "Exercise books corrigés")}</a>` : ""}
    <div class="nav-label">Entraînement</div>
    ${CFG.train ? `<a href="#train" class="${r.view === "train" ? "on" : ""}">Mode train<span class="tick">${trainDue()}</span></a>` : ""}
    <a href="#exam" class="${r.view === "exam" ? "on" : ""}">Examen blanc</a>
    <a href="#errors" class="${r.view === "errors" ? "on" : ""}">Mes erreurs<span class="tick">${nWrong}</span></a>`;
}

/* ===================== vues ===================== */
function chapterHeader(ch, tab) {
  return `<header class="chead"><div class="eyebrow">${BI ? "Chapter" : "Chapitre"} ${ch.num}</div><h1>${esc(ch.title)}</h1>${ch.fr ? `<div class="fr-t">${esc(ch.fr)}</div>` : ""}</header>
  <nav class="tabs" aria-label="Modes de révision">${TABS.map(([k, l]) => `<a href="#${ch.id}-${k}" class="${k === tab ? "on" : ""}">${l}</a>`).join("")}</nav>`;
}
const meter = (a, b, cls = "") => `<div class="meter ${cls}"><i style="width:${pct(a, b)}%"></i></div>`;

function viewHome() {
  const nd = CHAPTERS.reduce((n, c) => n + c.defs.length, 0), no = CHAPTERS.reduce((n, c) => n + c.open.length, 0), ns = CHAPTERS.reduce((n, c) => n + c.studies.length, 0);
  const tapeHTML = CFG.tape.map(t => `<span>▸ <b>${esc(t)}</b></span>`).join("");
  return `<section class="hero">
    <div class="eyebrow">${CFG.eyebrow}</div>
    <h1>${CFG.h1}</h1>
    <p>${CFG.intro}</p>
  </section>
  ${CFG.tape.length ? `<div class="tape" aria-hidden="true"><div class="tape-track">${tapeHTML}${tapeHTML}</div></div>` : ""}
  <div class="stats">
    <div class="stat"><div class="v">${ALLQ.length}</div><div class="l">questions QCM</div></div>
    <div class="stat"><div class="v">${nd}</div><div class="l">définitions</div></div>
    <div class="stat"><div class="v">${no}</div><div class="l">questions ouvertes</div></div>
    <div class="stat"><div class="v">${ns}</div><div class="l">études de cas</div></div>
    <div class="stat"><div class="v">${CHAPTERS.reduce((n, c) => n + c.exos.length, 0)}</div><div class="l">exercices générés</div></div>
  </div>
  ${CFG.train ? trainHomePanel() : ""}
  <div class="duo">
    <div class="panel"><h3>Examen blanc</h3><p>QCM mélangés des chapitres choisis, sans correction immédiate, chronomètre, note sur 20 par chapitre, plus un sujet de rédaction par chapitre.</p><a class="btn primary" href="#exam">Lancer un examen</a></div>
    ${typeof ENGLISH !== "undefined" ? `<div class="panel"><h3>Exam English</h3><p>Les tournures pour rédiger en anglais (« In a perfect capital market… », « This is because… ») et tout le vocabulaire du cours, avec un mode « cacher l’anglais » pour s’auto-tester.</p><a class="btn" href="#english">Ouvrir</a> <a class="btn" href="#formulas">Formulaire</a></div>` : `<div class="panel"><h3>Formulaire</h3><p>Toutes les formules du cours, chapitre par chapitre, prêtes à imprimer.</p><a class="btn" href="#formulas">Ouvrir le formulaire</a></div>`}
  </div>
  <div class="chapters">${CHAPTERS.map(ch => {
    const st = chStats(ch), best = S.best[ch.id];
    return `<article class="chcard"><div class="big">${ch.num}</div><div>
      <h2>${esc(ch.title)}</h2>${ch.fr ? `<div class="fr-t">${esc(ch.fr)}</div>` : ""}
      <p>${esc(ch.blurb)}</p>
      <div class="progress3">
        <div><div class="lab"><span>QCM réussis</span><b>${st.q}/${st.qt}</b></div>${meter(st.q, st.qt, "up")}</div>
        <div><div class="lab"><span>Définitions sues</span><b>${st.d}/${st.dt}</b></div>${meter(st.d, st.dt)}</div>
        <div><div class="lab"><span>Rédactions</span><b>${st.o}/${st.ot}</b></div>${meter(st.o, st.ot, "amber")}</div>
        <div><div class="lab"><span>Études de cas</span><b>${st.s}/${st.st}</b></div>${meter(st.s, st.st)}</div>
      </div>
      <div class="row">
        <a class="btn primary sm" href="#${ch.id}-cours">Fiche</a>
        <a class="btn sm" href="#${ch.id}-defs">Flashcards</a>
        <a class="btn sm" href="#${ch.id}-qcm">QCM${best != null ? ` <span class="chip up">record ${best} %</span>` : ""}</a>
        <a class="btn sm" href="#${ch.id}-open">Questions ouvertes</a>
        <a class="btn sm" href="#${ch.id}-etudes">Études de cas</a>
        <a class="btn sm" href="#${ch.id}-exos">Exercices</a>
      </div></div></article>`;
  }).join("")}</div>
  <section class="panel">
    <div class="row between"><h3 style="font-size:19px;font-weight:800">Chercher une notion</h3><span class="muted small">${BI ? "en anglais ou en français" : "dans les définitions"}</span></div>
    <input id="gsearch" class="input" style="width:100%;margin-top:12px" placeholder="${esc(CFG.search)}" autocomplete="off">
    <div id="gres" class="gloss" style="margin-top:12px"></div>
  </section>`;
}
function bindHome() {
  const inp = $("#gsearch"), out = $("#gres");
  inp.addEventListener("input", () => {
    const q = inp.value.trim().toLowerCase();
    if (q.length < 2) { out.innerHTML = ""; return; }
    const hits = CHAPTERS.flatMap(c => c.defs).filter(d => strip(d.t.join(" ") + " " + d.d.join(" ")).toLowerCase().includes(q)).slice(0, 14);
    out.innerHTML = hits.length ? hits.map(d => glossItem(d, q)).join("") : `<div class="empty">Aucune définition trouvée.</div>`;
  });
}

/* ----- fiche ----- */
function viewCours(ch) {
  return `${chapterHeader(ch, "cours")}
  ${BI ? `<div class="hint-fr">Clique sur n’importe quelle phrase anglaise pour afficher sa traduction en dessous (re-clique pour la masquer).</div>` : ""}
  <div class="toc">${ch.sections.map((s, i) => `<button class="chip" data-jump="${s.id}">${i + 1}. ${esc(s.t)}</button>`).join("")}</div>
  <div class="row end"><button class="btn sm ghost" data-all="open">Tout déplier</button><button class="btn sm ghost" data-all="close">Tout replier</button></div>
  ${ch.sections.map((s, i) => {
    const nq = ch.qcm.filter(q => q.s === s.id).length, nd = ch.defs.filter(d => d.s === s.id).length;
    return `<details class="sec" id="sec-${s.id}" open><summary><span class="sn">${ch.num}.${i + 1}</span><h3>${esc(s.t)}<small>${esc(s.tf || "")}</small></h3><span class="chev">›</span></summary>
    <div class="body">${s.html}
      <div class="sec-foot">${nq ? `<button class="btn sm primary" data-secqcm="${s.id}">QCM sur cette section (${nq})</button>` : ""}${nd ? `<button class="btn sm" data-secdef="${s.id}">Définitions de la section (${nd})</button>` : ""}</div>
    </div></details>`;
  }).join("")}`;
}
function bindCours(ch) {
  $$("[data-jump]").forEach(b => b.onclick = () => { const el = $("#sec-" + b.dataset.jump); el.open = true; el.scrollIntoView({ behavior: "smooth", block: "start" }); });
  $$("[data-all]").forEach(b => b.onclick = () => $$(".sec").forEach(d => d.open = b.dataset.all === "open"));
  $$("[data-secqcm]").forEach(b => b.onclick = () => { PREF[ch.id] = Object.assign(prefOf(ch), { section: b.dataset.secqcm, count: "all", level: "prog" }); startQuiz(ch); go(ch.id + "-qcm"); });
  $$("[data-secdef]").forEach(b => b.onclick = () => { FC[ch.id] = Object.assign(fcState(ch), { mode: "list", section: b.dataset.secdef, search: "" }); go(ch.id + "-defs"); });
}

/* ----- définitions ----- */
function fcState(ch) {
  if (!FC[ch.id]) FC[ch.id] = { mode: "cards", dir: "en", filter: "all", section: "all", order: null, i: 0, flipped: false, search: "" };
  return FC[ch.id];
}
function fcList(ch, st) {
  let list = ch.defs.filter(d => st.section === "all" || d.s === st.section);
  if (st.filter === "review") list = list.filter(d => S.cards[d.id] === "review");
  if (st.filter === "new") list = list.filter(d => !S.cards[d.id]);
  if (st.filter === "known") list = list.filter(d => S.cards[d.id] === "known");
  return list;
}
function hl(t, q) {
  const s = esc(strip(t)); if (!q) return s;
  const i = s.toLowerCase().indexOf(esc(q)); return i < 0 ? s : s.slice(0, i) + "<mark>" + s.slice(i, i + esc(q).length) + "</mark>" + s.slice(i + esc(q).length);
}
function glossItem(d, q) {
  const st = S.cards[d.id];
  return `<div class="gitem"><b>${hl(d.t[0], q)}</b>${d.t[1] ? ` <span class="tf">— ${hl(d.t[1], q)}</span>` : ""}<p>${hl(d.d[0], q)}</p>${d.d[1] ? `<p class="f">${hl(d.d[1], q)}</p>` : ""}
    <div class="row" style="margin-top:6px;gap:6px"><span class="chip">Ch. ${CH[d.ch].num} · ${esc(secName(CH[d.ch], d.s))}</span>${st === "known" ? `<span class="chip up">sue</span>` : st === "review" ? `<span class="chip down">à revoir</span>` : ""}</div></div>`;
}
function viewDefs(ch) {
  const st = fcState(ch);
  const secOpts = `<option value="all">Toutes les sections</option>` + ch.sections.map(s => `<option value="${s.id}" ${st.section === s.id ? "selected" : ""}>${esc(s.t)}</option>`).join("");
  const counts = { all: ch.defs.length, new: ch.defs.filter(d => !S.cards[d.id]).length, review: ch.defs.filter(d => S.cards[d.id] === "review").length, known: ch.defs.filter(d => S.cards[d.id] === "known").length };
  let body = "";
  if (st.mode === "cards") {
    const list = fcList(ch, st);
    if (!st.order || st.order.length !== list.length || st.order.some(id => !list.find(d => d.id === id))) { st.order = list.map(d => d.id); st.i = 0; }
    if (!list.length) body = `<div class="panel empty">Aucune carte dans cette sélection.</div>`;
    else {
      st.i = Math.min(st.i, st.order.length - 1);
      const d = ch.defs.find(x => x.id === st.order[st.i]), s = S.cards[d.id];
      const front = st.dir === "en" || !BI
        ? `<div class="term">${d.t[0]}</div><div class="muted small">${BI ? "Donne la définition en anglais" : "Donne la définition"}</div>`
        : `<div class="term term-fr">${d.t[1]}</div><div class="muted small">Quel est le terme anglais ? Et sa définition ?</div>`;
      body = `<div class="fc-wrap">
        <div class="row between"><span class="mono small muted">Carte ${st.i + 1} / ${st.order.length}</span><button class="btn sm ghost" id="fcShuffle">Mélanger</button></div>
        <div class="flash ${st.flipped ? "flipped" : ""}" id="flash" tabindex="0" role="button" aria-label="Retourner la carte">
          <div class="flash-inner">
            <div class="face front"><span class="tag chip">${esc(secName(ch, d.s))}</span>${s ? `<span class="st chip ${s === "known" ? "up" : "down"}">${s === "known" ? "sue" : "à revoir"}</span>` : ""}${front}<div class="hint">clic ou <span class="kbd">Espace</span> pour retourner</div></div>
            <div class="face back"><div class="eyebrow">${d.t[0]}${d.t[1] ? ` · <span style="color:var(--fr)">${d.t[1]}</span>` : ""}</div><div class="def">${d.d[0]}</div>${d.d[1] ? `<div class="def-fr">${d.d[1]}</div>` : ""}<div class="hint"><span class="kbd">←</span> à revoir · <span class="kbd">→</span> je savais</div></div>
          </div></div>
        <div class="row" style="justify-content:center">
          <button class="btn sm ghost" id="fcPrev" ${st.i === 0 ? "disabled" : ""}>‹ Précédente</button>
          <button class="btn down" id="fcReview">À revoir</button>
          <button class="btn up" id="fcKnow">Je savais</button>
          <button class="btn sm ghost" id="fcNext" ${st.i >= st.order.length - 1 ? "disabled" : ""}>Suivante ›</button>
        </div></div>`;
    }
  } else {
    const q = st.search.trim().toLowerCase();
    const list = ch.defs.filter(d => (st.section === "all" || d.s === st.section) && (!q || strip(d.t.join(" ") + " " + d.d.join(" ")).toLowerCase().includes(q)));
    body = `<input id="gl-search" class="input" style="width:100%" placeholder="Rechercher un terme…" value="${esc(st.search)}" autocomplete="off"><div class="gloss" id="gl-list">${list.length ? list.map(d => glossItem(d, q)).join("") : `<div class="empty">Aucun résultat.</div>`}</div>`;
  }
  return `${chapterHeader(ch, "defs")}
  <div class="row between">
    <div class="row"><button class="chip ${st.mode === "cards" ? "on" : ""}" data-mode="cards">Flashcards</button><button class="chip ${st.mode === "list" ? "on" : ""}" data-mode="list">Glossaire</button></div>
    <select class="select" id="fcSec" aria-label="Section">${secOpts}</select>
  </div>
  ${st.mode === "cards" ? `${BI ? `<div class="row"><span class="small muted">Sens :</span><button class="chip ${st.dir === "en" ? "on" : ""}" data-dir="en">Terme anglais → définition</button><button class="chip ${st.dir === "fr" ? "on" : ""}" data-dir="fr">Terme français → terme anglais</button></div>` : ""}
  <div class="row">${[["all", "Toutes"], ["new", "Jamais vues"], ["review", "À revoir"], ["known", "Sues"]].map(([k, l]) => `<button class="chip ${st.filter === k ? "on" : ""}" data-filter="${k}">${l} · ${counts[k]}</button>`).join("")}</div>` : ""}
  ${body}`;
}
function bindDefs(ch) {
  const st = fcState(ch);
  $$("[data-mode]").forEach(b => b.onclick = () => { st.mode = b.dataset.mode; render(); });
  $$("[data-dir]").forEach(b => b.onclick = () => { st.dir = b.dataset.dir; st.flipped = false; render(); });
  $$("[data-filter]").forEach(b => b.onclick = () => { st.filter = b.dataset.filter; st.order = null; st.flipped = false; render(); });
  $("#fcSec").onchange = e => { st.section = e.target.value; st.order = null; st.flipped = false; render(); };
  const flash = $("#flash");
  if (flash) {
    flash.onclick = () => { st.flipped = !st.flipped; flash.classList.toggle("flipped", st.flipped); };
    $("#fcShuffle").onclick = () => { st.order = shuffle(st.order); st.i = 0; st.flipped = false; render(); };
    $("#fcPrev").onclick = () => fcMove(ch, -1);
    $("#fcNext").onclick = () => fcMove(ch, 1);
    $("#fcKnow").onclick = () => fcMark(ch, "known");
    $("#fcReview").onclick = () => fcMark(ch, "review");
  }
  const gs = $("#gl-search");
  if (gs) gs.oninput = () => {
    st.search = gs.value; const q = st.search.trim().toLowerCase();
    const list = ch.defs.filter(d => (st.section === "all" || d.s === st.section) && (!q || strip(d.t.join(" ") + " " + d.d.join(" ")).toLowerCase().includes(q)));
    $("#gl-list").innerHTML = list.length ? list.map(d => glossItem(d, q)).join("") : `<div class="empty">Aucun résultat.</div>`;
  };
}
function fcMove(ch, dir) { const st = fcState(ch); st.i = Math.max(0, Math.min(st.order.length - 1, st.i + dir)); st.flipped = false; render(); }
function fcMark(ch, v) {
  const st = fcState(ch), id = st.order[st.i]; S.cards[id] = v; save();
  const list = fcList(ch, st);
  if (st.filter !== "all" && !list.find(d => d.id === id)) { st.order = st.order.filter(x => x !== id); if (st.i >= st.order.length) st.i = Math.max(0, st.order.length - 1); }
  else if (st.i < st.order.length - 1) st.i++;
  st.flipped = false; render();
}

/* ----- QCM ----- */
const LEVELS = [["all", "Tous niveaux"], ["1", "Facile"], ["2", "Moyen"], ["3", "Difficile"], ["4", "Expert"], ["34", "Difficile + Expert"], ["prog", "Progressif (facile → expert)"]];
const lvlOk = (q, l) => l === "all" || l === "prog" || (l === "34" ? q.lv >= 3 : q.lv === +l);
function prefOf(ch) { if (!PREF[ch.id]) PREF[ch.id] = { section: "all", count: "10", level: "all" }; return PREF[ch.id]; }
const lvLabel = l => (LEVELS.find(x => x[0] === l) || ["", ""])[1];
const makeItem = q => ({ q, order: shuffle(q.o.map((_, i) => i)), pick: null });
function startQuiz(ch, pool, label) {
  const p = prefOf(ch);
  let list = shuffle(pool || ch.qcm.filter(q => (p.section === "all" || q.s === p.section) && lvlOk(q, p.level)));
  if (!pool && p.count !== "all") {
    if (p.level === "prog") {
      const n = +p.count, by = [1, 2, 3, 4].map(l => list.filter(q => q.lv === l)), out = [];
      for (let k = 0; out.length < n && by.some(b => b.length); k = (k + 1) % 4) if (by[k].length) out.push(by[k].shift());
      list = out;
    } else list = list.slice(0, +p.count);
  }
  if (!pool && p.level === "prog") list.sort((a, b) => a.lv - b.lv);
  QZ = { key: ch.id, ch: ch.id, items: list.map(makeItem), i: 0, done: false, label: label || (p.section === "all" ? "Tout le chapitre" : secName(ch, p.section)) + (p.level !== "all" ? " · " + lvLabel(p.level).toLowerCase() : "") };
}
function startErrQuiz() {
  const list = shuffle(Object.keys(S.wrong).map(id => QBYID[id]).filter(Boolean));
  QZ = { key: "errors", ch: null, items: list.map(makeItem), i: 0, done: false, label: "Mes erreurs" };
}
const trBtn = () => !BI ? "" : `<button class="trbtn ${S.qfr ? "on" : ""}" data-qfr title="Afficher la traduction de la question et des réponses">${S.qfr ? "Masquer la traduction" : "Traduire"}</button>`;
const qTitle = q => `<h2>${q.q[0]}${S.qfr && BI && q.q[1] ? `<span class="qfr">${q.q[1]}</span>` : ""}</h2>`;
const optBody = o => `<span>${o[0]}${S.qfr && BI && o[1] ? `<span class="ofr">${o[1]}</span>` : ""}</span>`;
function quizCard() {
  const it = QZ.items[QZ.i], q = it.q, answered = it.pick !== null, ok = it.pick === q.a;
  const opts = it.order.map((oi, k) => {
    let cls = "";
    if (answered) { if (oi === q.a) cls = "right"; else if (oi === it.pick) cls = "wrong"; }
    return `<button class="opt ${cls}" data-oi="${oi}" ${answered ? "disabled" : ""}><span class="L">${"ABCD"[k]}</span>${optBody(q.o[oi])}<span>${cls === "right" ? "✓" : cls === "wrong" ? "✗" : ""}</span></button>`;
  }).join("");
  return `<div class="qhead"><span class="chip acc">${QZ.ch ? esc(QZ.label) : `Ch. ${CH[q.ch].num} · ${esc(secName(CH[q.ch], q.s))}`}</span><span class="row" style="gap:8px">${lvChip(q.lv)}<span class="mono small muted">Question ${QZ.i + 1} / ${QZ.items.length} · ${QZ.items.filter(x => x.pick === x.q.a).length} bonne(s)</span></span></div>
  ${meter(QZ.i + (answered ? 1 : 0), QZ.items.length)}
  <div class="qcard"><div class="qtop">${qTitle(q)}${trBtn()}</div><div class="opts">${opts}</div>
  ${answered ? `<div class="explain ${ok ? "ok" : "ko"}"><b>${ok ? "Bonne réponse" : "Mauvaise réponse — la bonne : " + q.o[q.a][0]}</b>${q.e}</div>
  <div class="row end"><button class="btn primary" id="qNext">${QZ.i < QZ.items.length - 1 ? "Question suivante ›" : "Voir le résultat"}</button></div>` : `<p class="small muted" style="margin:0">Raccourcis : <span class="kbd">1</span>–<span class="kbd">4</span> pour répondre${BI ? `, <span class="kbd">T</span> pour traduire` : ""}, <span class="kbd">Entrée</span> pour continuer.</p>`}
  </div>`;
}
function ring(p) {
  const r = 60, c = 2 * Math.PI * r, col = p >= 70 ? "var(--up)" : p >= 50 ? "var(--amber)" : "var(--down)";
  return `<svg class="ring" viewBox="0 0 150 150"><circle class="bgc" cx="75" cy="75" r="${r}"/><circle class="fgc" cx="75" cy="75" r="${r}" stroke="${col}" stroke-dasharray="${c * p / 100} ${c}"/><text x="75" y="86" text-anchor="middle">${p}%</text></svg>`;
}
const reviewItem = (x, k) => {
  const ok = x.pick === x.q.a;
  return `<div class="ritem ${ok ? "ok" : ""}"><div class="q">${k != null ? k + 1 + ". " : ""}${lvChip(x.q.lv)} ${x.q.q[0]}${x.q.q[1] ? `<div class="ofr">${x.q.q[1]}</div>` : ""}</div>${ok ? `<div class="a">✓ ${x.q.o[x.q.a][0]}</div>` : `<div class="y">${x.pick === null ? "Pas de réponse" : "Ta réponse : " + x.q.o[x.pick][0]}</div><div class="a">Bonne réponse : ${x.q.o[x.q.a][0]}${x.q.o[x.q.a][1] ? ` <span class="ofr" style="display:inline">(${x.q.o[x.q.a][1]})</span>` : ""}</div>`}<div class="muted">${x.q.e}</div></div>`;
};
function quizResult() {
  const n = QZ.items.length, good = QZ.items.filter(x => x.pick === x.q.a).length, p = pct(good, n);
  const msg = p >= 85 ? "Excellent, c’est maîtrisé." : p >= 70 ? "Bien. Relis les explications des erreurs." : p >= 50 ? "Moyen : repasse par la fiche puis recommence." : "À retravailler : commence par la fiche et les flashcards.";
  const wrong = QZ.items.filter(x => x.pick !== x.q.a);
  return `<div class="qcard"><div class="result">${ring(p)}<h2 style="font-family:var(--f-display);font-size:24px">${good} / ${n} bonnes réponses</h2><p class="muted" style="margin:0">${msg}</p>
    <div class="row" style="justify-content:center"><button class="btn primary" id="qAgain">Nouveau QCM</button>${wrong.length ? `<button class="btn" id="qRetryWrong">Refaire les ${wrong.length} erreur(s)</button>` : ""}<button class="btn ghost" id="qSetup">Changer les réglages</button></div></div></div>
  ${wrong.length ? `<h3 style="font-size:18px">Tes erreurs</h3><div class="review">${wrong.map(x => reviewItem(x)).join("")}</div>` : ""}`;
}
function quizSetup(ch) {
  const p = prefOf(ch), best = S.best[ch.id];
  const pool = ch.qcm.filter(q => lvlOk(q, p.level));
  const n = pool.filter(q => p.section === "all" || q.s === p.section).length;
  const dist = [1, 2, 3, 4].map(l => `${lvChip(l)} <span class="mono small">${ch.qcm.filter(q => q.lv === l).length}</span>`).join(" ");
  return `<div class="panel setup">
    <div class="row between"><h3 style="font-size:19px;font-weight:800">Nouveau QCM</h3>${best != null ? `<span class="chip up">Record : ${best} %</span>` : ""}</div>
    <div class="grid">
      <label for="qLvl">Niveau<select class="select" id="qLvl">${LEVELS.map(([v, l]) => `<option value="${v}" ${p.level === v ? "selected" : ""}>${l} (${ch.qcm.filter(q => lvlOk(q, v)).length})</option>`).join("")}</select></label>
      <label for="qSec">Section<select class="select" id="qSec"><option value="all">Tout le chapitre (${pool.length})</option>${ch.sections.map(s => { const k = pool.filter(q => q.s === s.id).length; return k ? `<option value="${s.id}" ${p.section === s.id ? "selected" : ""}>${esc(s.t)} (${k})</option>` : ""; }).join("")}</select></label>
      <label for="qCount">Nombre de questions<select class="select" id="qCount">${["10", "20", "30", "all"].map(v => `<option value="${v}" ${p.count === v ? "selected" : ""}>${v === "all" ? "Toutes (" + n + ")" : v}</option>`).join("")}</select></label>
    </div>
    <div class="row" style="gap:10px">${dist}</div>
    <p class="small muted" style="margin:0"><b>Facile</b> : restituer une notion · <b>Moyen</b> : l’appliquer ou distinguer deux notions proches · <b>Difficile</b> : raisonner en plusieurs étapes, faire un calcul, déjouer un piège · <b>Expert</b> : combiner plusieurs notions ou chapitres, calcul complet, nuance fine du cours.</p>
    <div class="row"><button class="btn primary" id="qStart">Commencer</button><span class="muted small">${BI ? "Questions et réponses en anglais (bouton « Traduire » si besoin), explications en français." : "Options mélangées à chaque fois, explication après chaque réponse."}</span></div>
  </div>`;
}
function viewQcm(ch) {
  const inner = !QZ || QZ.key !== ch.id ? quizSetup(ch) : QZ.done ? quizResult() : quizCard();
  return `${chapterHeader(ch, "qcm")}<div id="quiz" style="display:grid;gap:14px">${inner}</div>`;
}
function answerQuiz(oi) {
  const it = QZ.items[QZ.i]; if (it.pick !== null) return;
  it.pick = oi;
  const ok = oi === it.q.a;
  S.qok[it.q.id] = ok ? 1 : 0;
  if (ok) delete S.wrong[it.q.id]; else S.wrong[it.q.id] = 1;
  save(); render();
}
function nextQuiz() {
  if (QZ.items[QZ.i].pick === null) return;
  if (QZ.i < QZ.items.length - 1) QZ.i++;
  else {
    QZ.done = true;
    if (QZ.ch && QZ.items.length >= 10) { const p = pct(QZ.items.filter(x => x.pick === x.q.a).length, QZ.items.length); S.best[QZ.ch] = Math.max(S.best[QZ.ch] || 0, p); save(); }
  }
  render(); window.scrollTo({ top: 0 });
}
function bindQuizCommon() {
  $$(".opt[data-oi]").forEach(b => b.onclick = () => answerQuiz(+b.dataset.oi));
  const nx = $("#qNext"); if (nx) nx.onclick = nextQuiz;
}
function bindQuiz(ch) {
  const st = $("#qStart");
  if (st) {
    $("#qLvl").onchange = e => { const p = prefOf(ch); p.level = e.target.value; if (p.section !== "all" && !ch.qcm.some(q => q.s === p.section && lvlOk(q, p.level))) p.section = "all"; render(); };
    $("#qSec").onchange = e => { prefOf(ch).section = e.target.value; render(); };
    $("#qCount").onchange = e => { prefOf(ch).count = e.target.value; };
    st.onclick = () => { startQuiz(ch); render(); };
  }
  bindQuizCommon();
  const ag = $("#qAgain"); if (ag) ag.onclick = () => { startQuiz(CH[QZ.ch]); render(); };
  const rw = $("#qRetryWrong"); if (rw) rw.onclick = () => { const w = QZ.items.filter(x => x.pick !== x.q.a).map(x => x.q); QZ = { key: QZ.key, ch: QZ.ch, items: shuffle(w).map(makeItem), i: 0, done: false, label: "Erreurs du dernier QCM" }; render(); };
  const su = $("#qSetup"); if (su) su.onclick = () => { QZ = null; render(); };
}

/* ----- questions ouvertes ----- */
function openFilter(ch) { if (!OPENF[ch.id]) OPENF[ch.id] = { st: "all", type: "all", lv: "all" }; return OPENF[ch.id]; }
function viewOpen(ch) {
  const f = openFilter(ch);
  const list = ch.open.filter(o => (f.st === "all" || S.open[o.id] !== "ok") && (f.type === "all" || o.type === f.type) && (f.lv === "all" || o.lv === +f.lv));
  const types = Object.keys(OTYPES).filter(t => ch.open.some(o => o.type === t));
  return `${chapterHeader(ch, "open")}
  <p class="muted" style="margin:0">${BI ? "Rédige ta réponse <b>en anglais</b>, puis compare avec le corrigé (chaque phrase du corrigé se traduit au clic) et coche les points clés que tu as cités." : "Rédige ta réponse, puis compare avec le corrigé et coche les points clés que tu as cités."} Ton brouillon est gardé dans ce navigateur.</p>
  <div class="row"><button class="chip ${f.st === "all" ? "on" : ""}" data-ost="all">Toutes · ${ch.open.length}</button><button class="chip ${f.st === "review" ? "on" : ""}" data-ost="review">Non maîtrisées · ${ch.open.filter(o => S.open[o.id] !== "ok").length}</button></div>
  <div class="row"><span class="small muted">Type :</span><button class="chip ${f.type === "all" ? "on" : ""}" data-otype="all">Tous</button>${types.map(t => `<button class="chip ${f.type === t ? "on" : ""}" data-otype="${t}">${OTYPES[t]} · ${ch.open.filter(o => o.type === t).length}</button>`).join("")}</div>
  <div class="row"><span class="small muted">Niveau :</span><button class="chip ${f.lv === "all" ? "on" : ""}" data-olv="all">Tous</button>${[1, 2, 3, 4].map(l => `<button class="chip ${f.lv === String(l) ? "on" : ""}" data-olv="${l}">${LV[l]} · ${ch.open.filter(o => o.lv === l).length}</button>`).join("")}</div>
  ${list.length ? list.map(o => openItem(o, ch.open.indexOf(o) + 1)).join("") : `<div class="panel empty">Aucune question dans cette sélection.</div>`}`;
}
function openItem(o, n) {
  const kp = S.kp[o.id] || [], st = S.open[o.id], nk = kp.filter(Boolean).length;
  return `<details class="oq" data-oid="${o.id}"><summary><span class="qn">Q${n}</span><span class="qt">${o.q[0]}${o.q[1] ? `<span class="qfr">${o.q[1]}</span>` : ""}<span class="row" style="gap:6px;margin-top:6px;font-weight:400">${lvChip(o.lv)}${o.type ? `<span class="chip typechip">${OTYPES[o.type]}</span>` : ""}<span class="chip">Ch. ${CH[o.ch].num}</span></span></span><span>${st === "ok" ? `<span class="chip up">maîtrisée</span>` : st === "review" ? `<span class="chip down">à revoir</span>` : ""}</span></summary>
  <div class="oqb">
    ${o.ctx ? `<div class="note">${o.ctx}</div>` : ""}
    <textarea id="dr-${o.id}" data-draft="${o.id}" placeholder="${BI ? "Your answer in English…" : "Ta réponse…"}" spellcheck="true" lang="${BI ? "en" : "fr"}">${esc(S.drafts[o.id] || "")}</textarea>
    <div class="row"><button class="btn primary sm" data-reveal="${o.id}">Voir le corrigé</button><span class="chip">${esc(secName(CH[o.ch], o.s))}</span></div>
    <div class="reveal" id="rv-${o.id}" hidden>
      <div class="model"><h4>${BI ? "Model answer" : "Corrigé type"}</h4>${o.a.map(p => `<p>${tr(p)}</p>`).join("")}</div>
      <div class="kp" style="margin-top:12px"><b class="small">Points clés attendus <span class="mono" id="kc-${o.id}">${nk}/${o.k.length}</span></b>${o.k.map((k, i) => `<label><input type="checkbox" data-kp="${o.id}" data-ki="${i}" ${kp[i] ? "checked" : ""}><span>${en(k)}${frOf(k) ? `<span class="ofr">${frOf(k)}</span>` : ""}</span></label>`).join("")}</div>
      <div class="row" style="margin-top:12px"><span class="small muted">Ton auto-évaluation :</span><button class="btn sm down" data-rate="review" data-id="${o.id}">À revoir</button><button class="btn sm up" data-rate="ok" data-id="${o.id}">Maîtrisée</button></div>
    </div>
  </div></details>`;
}
let draftTimer = null;
function bindOpen(ch) {
  if (ch && CH[ch.id]) {
    const f = openFilter(ch);
    $$("[data-ost]").forEach(b => b.onclick = () => { f.st = b.dataset.ost; render(); });
    $$("[data-otype]").forEach(b => b.onclick = () => { f.type = b.dataset.otype; render(); });
    $$("[data-olv]").forEach(b => b.onclick = () => { f.lv = b.dataset.olv; render(); });
  }
  $$("[data-draft]").forEach(t => t.oninput = () => { S.drafts[t.dataset.draft] = t.value; clearTimeout(draftTimer); draftTimer = setTimeout(save, 400); });
  $$("[data-reveal]").forEach(b => b.onclick = () => { const r = $("#rv-" + b.dataset.reveal); r.hidden = !r.hidden; b.textContent = r.hidden ? "Voir le corrigé" : "Masquer le corrigé"; });
  $$("[data-kp]").forEach(c => c.onchange = () => {
    const id = c.dataset.kp, arr = S.kp[id] || []; arr[+c.dataset.ki] = c.checked; S.kp[id] = arr; save();
    $("#kc-" + id).textContent = `${arr.filter(Boolean).length}/${OBYID[id].k.length}`;
  });
  $$("[data-rate]").forEach(b => b.onclick = () => {
    S.open[b.dataset.id] = b.dataset.rate; save();
    const tag = b.closest("details").querySelector("summary > span:last-child");
    tag.innerHTML = b.dataset.rate === "ok" ? `<span class="chip up">maîtrisée</span>` : `<span class="chip down">à revoir</span>`;
    renderSide(parseRoute());
  });
}

/* ----- études de cas ----- */
const STO = {};
function viewStudies(ch) {
  const done = ch.studies.filter(t => S.study[t.id] === "ok").length;
  return `${chapterHeader(ch, "etudes")}
  <div class="row between"><p class="muted" style="margin:0">Les exemples chiffrés du cours, découpés en questions. Réponds sur papier, puis déplie chaque réponse.</p><span class="chip acc" id="stCount">Terminées : ${done} / ${ch.studies.length}</span></div>
  ${ch.studies.length ? ch.studies.map((t, i) => studyCard(t, i)).join("") : `<div class="panel empty">Pas encore d’étude de cas pour ce chapitre.</div>`}`;
}
function studyCard(t, i) {
  const open = STO[t.id] || [], st = S.study[t.id];
  return `<article class="study" id="st-${t.id}"><h3><span class="mono" style="color:var(--accent)">${BI ? "Case" : "Cas"} ${i + 1}</span>${en(t.t)} <small>${frOf(t.t)}</small> ${lvChip(t.lv)}${st === "ok" ? `<span class="chip up">terminée</span>` : ""}</h3>
    <div class="intro">${t.intro}</div>
    <div class="steps">${t.steps.map((sp, k) => `<div class="step"><div class="sq"><span>${tr(sp.q)}</span></div>
      ${open[k] ? `<div class="sa">${sp.a}</div>` : ""}
      <div class="row"><button class="btn sm ${open[k] ? "ghost" : ""}" data-stp="${t.id}" data-k="${k}">${open[k] ? "Masquer la réponse" : "Voir la réponse"}</button></div></div>`).join("")}</div>
    <div class="row end"><button class="btn sm ghost" data-stall="${t.id}">Tout déplier</button><button class="btn sm ${st === "ok" ? "" : "up"}" data-stdone="${t.id}">${st === "ok" ? "Marquer à refaire" : "Marquer comme terminée"}</button></div>
  </article>`;
}
function bindStudies(ch) {
  const redraw = id => { const t = ch.studies.find(x => x.id === id), el = $("#st-" + id), tmp = document.createElement("div"); tmp.innerHTML = studyCard(t, ch.studies.indexOf(t)); el.replaceWith(tmp.firstElementChild); bindStudies(ch); };
  $$("[data-stp]").forEach(b => b.onclick = () => { const a = STO[b.dataset.stp] || (STO[b.dataset.stp] = []); a[+b.dataset.k] = !a[+b.dataset.k]; redraw(b.dataset.stp); });
  $$("[data-stall]").forEach(b => b.onclick = () => { const t = ch.studies.find(x => x.id === b.dataset.stall); STO[t.id] = t.steps.map(() => true); redraw(t.id); });
  $$("[data-stdone]").forEach(b => b.onclick = () => {
    const id = b.dataset.stdone; if (S.study[id] === "ok") delete S.study[id]; else S.study[id] = "ok"; save(); redraw(id); renderSide(parseRoute());
    $("#stCount").textContent = `Terminées : ${ch.studies.filter(t => S.study[t.id] === "ok").length} / ${ch.studies.length}`;
  });
}

/* ----- exercices générés ----- */
const tolOf = ans => Math.max(0.011, Math.abs(ans) * 0.01);
function exInst(ch, idx) { const k = ch.id + idx; if (!EXI[k]) EXI[k] = { g: GEN[ch.exos[idx]](), res: null, showSol: false, val: "" }; return EXI[k]; }
function exoCard(ch, idx) {
  const I = exInst(ch, idx), g = I.g;
  let ans;
  if (g.kind === "num") {
    ans = `<div class="ansrow"><input class="input" id="ex-${ch.id}-${idx}" data-exin="${idx}" inputmode="decimal" placeholder="Ta réponse" value="${esc(I.val)}" aria-label="Réponse">${g.unit ? `<span class="muted">${esc(g.unit)}</span>` : ""}<button class="btn primary sm" data-excheck="${idx}">Vérifier</button><button class="btn sm ghost" data-exsol="${idx}">${I.showSol ? "Masquer" : "Voir"} la solution</button>${I.res ? `<span class="fb ${I.res}">${I.res === "ok" ? "✓ Correct" : "✗ Pas tout à fait"}</span>` : ""}</div>`;
  } else {
    ans = `<div class="opts">${g.choices.map((c, i) => { let cls = ""; if (I.res) { if (i === g.answer) cls = "right"; else if (i === I.pick) cls = "wrong"; } return `<button class="opt ${cls}" data-exch="${idx}" data-ci="${i}" ${I.res ? "disabled" : ""}><span class="L">${"ABCDEFGH"[i]}</span><span>${en(c)}${S.qfr && frOf(c) ? `<span class="ofr">${frOf(c)}</span>` : ""}</span><span>${cls === "right" ? "✓" : cls === "wrong" ? "✗" : ""}</span></button>`; }).join("")}</div>`;
  }
  const showSol = I.showSol || (g.kind === "choice" && I.res);
  return `<article class="exo" data-exo="${idx}"><h3><span class="mono" style="color:var(--accent)">Ex. ${idx + 1}</span>${en(g.title)} <small>${frOf(g.title)}</small></h3>
    <div class="stmt">${g.html}</div>${ans}
    ${showSol ? `<div class="sol">${g.kind === "num" ? `<p style="margin:0 0 8px"><b>${BI ? "Answer" : "Réponse"} : ${fmtN(g.answer)}${g.unit ? " " + esc(g.unit) : ""}</b></p>` : ""}${g.sol}</div>` : ""}
    <div class="row end"><button class="btn sm" data-exnew="${idx}">Nouvel énoncé ↻</button></div></article>`;
}
function viewExos(ch) {
  const st = S.exo[ch.id] || { done: 0, ok: 0 };
  return `${chapterHeader(ch, "exos")}
  <div class="row between"><p class="muted" style="margin:0">Chaque exercice se régénère avec de nouveaux chiffres. Tolérance d’arrondi : 1 %. Virgule ou point acceptés. ${BI ? "Énoncés en anglais : clique sur une phrase pour la traduire." : ""}</p><span class="chip acc" id="exCount">Réussis : ${st.ok} / ${st.done}</span></div>
  ${ch.exos.map((_, i) => exoCard(ch, i)).join("")}`;
}
function exoScore(ch, ok) { const st = S.exo[ch.id] || { done: 0, ok: 0 }; st.done++; if (ok) st.ok++; S.exo[ch.id] = st; save(); }
function bindExos(ch) {
  $$("[data-exin]").forEach(inp => {
    inp.oninput = () => { exInst(ch, +inp.dataset.exin).val = inp.value; };
    inp.onkeydown = e => { if (e.key === "Enter") { e.preventDefault(); checkNum(ch, +inp.dataset.exin); } };
  });
  $$("[data-excheck]").forEach(b => b.onclick = () => checkNum(ch, +b.dataset.excheck));
  $$("[data-exsol]").forEach(b => b.onclick = () => { const I = exInst(ch, +b.dataset.exsol); I.showSol = !I.showSol; rerenderExo(ch, +b.dataset.exsol); });
  $$("[data-exnew]").forEach(b => b.onclick = () => { delete EXI[ch.id + b.dataset.exnew]; rerenderExo(ch, +b.dataset.exnew); });
  $$("[data-exch]").forEach(b => b.onclick = () => { const idx = +b.dataset.exch, I = exInst(ch, idx); if (I.res) return; I.pick = +b.dataset.ci; I.res = I.pick === I.g.answer ? "ok" : "ko"; exoScore(ch, I.res === "ok"); rerenderExo(ch, idx); });
}
function checkNum(ch, idx) {
  const I = exInst(ch, idx), raw = (I.val || "").replace(/[\s %$€M]/g, "").replace(",", ".");
  const v = parseFloat(raw);
  if (!raw || isNaN(v)) { I.res = null; rerenderExo(ch, idx); return; }
  const ok = Math.abs(v - I.g.answer) <= tolOf(I.g.answer);
  if (I.res !== "ok") exoScore(ch, ok);
  I.res = ok ? "ok" : "ko"; rerenderExo(ch, idx);
}
function rerenderExo(ch, idx) {
  const el = $(`.exo[data-exo="${idx}"]`); if (!el) return render();
  const tmp = document.createElement("div"); tmp.innerHTML = exoCard(ch, idx); el.replaceWith(tmp.firstElementChild);
  bindExos(ch);
  const st = S.exo[ch.id] || { done: 0, ok: 0 }; $("#exCount").textContent = `Réussis : ${st.ok} / ${st.done}`;
  const inp = $(`#ex-${ch.id}-${idx}`); if (inp && !EXI[ch.id + idx].res) inp.focus();
}

/* Matière en LaTeX : une formule « $$A,\quad B$$ » est coupée aux \quad de premier niveau en morceaux $\displaystyle A$
   qui passent à la ligne sur téléphone (formulaire et mode train). */
function texWrap(f) {
  const m = /^\s*\$\$([\s\S]*)\$\$\s*$/.exec(f);
  if (!CFG.latex || !m) return f;
  const s = m[1], parts = [];
  let depth = 0, last = 0;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (c === "\\") {
      const w = /^\\q?quad(?![a-zA-Z])/.exec(s.slice(i));
      if (w && depth === 0) { parts.push(s.slice(last, i)); i += w[0].length - 1; last = i + 1; } else i++;
    } else if ("{([".includes(c)) depth++;
    else if ("})]".includes(c)) depth--;
  }
  parts.push(s.slice(last));
  return parts.map(p => p.trim()).filter(Boolean).map(p => `<span class="fpart">$\\displaystyle ${p}$</span>`).join(" ");
}

/* ----- formulaire ----- */
function viewFormulas() {
  return `<header class="chead"><div class="eyebrow">Outils</div><h1>Formulaire</h1><div class="fr-t">Toutes les formules du cours, chapitre par chapitre</div></header>
  <div class="row end noprint"><button class="btn sm" onclick="window.print()">Imprimer</button></div>
  ${CHAPTERS.filter(c => c.formulas.length).map(ch => `<section class="fgroup"><h3>Ch. ${ch.num} · ${esc(ch.title)}</h3>
    ${ch.formulas.map(f => `<div class="fcard"><div class="fn">${tr(f.n)}</div>${F("", texWrap(f.f))}${f.d ? `<div class="small">${tr(f.d)}</div>` : ""}</div>`).join("")}</section>`).join("")}`;
}

/* ----- Exam English ----- */
let VT = { hide: "none", q: "" };
function viewEnglish() {
  const voc = CHAPTERS.flatMap(ch => ch.vocab.map(v => ({ e: v[0], f: v[1], ch: ch.num })));
  const q = VT.q.trim().toLowerCase();
  const list = voc.filter(v => !q || (v.e + " " + v.f).toLowerCase().includes(q));
  return `<header class="chead"><div class="eyebrow">Outils</div><h1>Exam English</h1><div class="fr-t">Rédiger ses réponses en anglais sans perdre de points</div></header>
  ${ENGLISH.tips ? `<div class="panel body">${ENGLISH.tips}</div>` : ""}
  ${ENGLISH.phrases.map(g => `<section class="fgroup"><h3>${g.g}</h3><div class="phr">${g.items.map(p => `<div class="p">${tr(p)}</div>`).join("")}</div></section>`).join("")}
  <section class="fgroup"><h3>Vocabulaire du cours (${voc.length} termes)</h3>
    <div class="row"><input id="vtq" class="input" style="flex:1;min-width:200px" placeholder="Filtrer…" value="${esc(VT.q)}" autocomplete="off">
      <button class="chip ${VT.hide === "none" ? "on" : ""}" data-vh="none">Tout voir</button><button class="chip ${VT.hide === "en" ? "on" : ""}" data-vh="en">Cacher l’anglais</button><button class="chip ${VT.hide === "fr" ? "on" : ""}" data-vh="fr">Cacher le français</button></div>
    <p class="small muted" style="margin:0">En mode « cacher », clique sur un mot flouté pour le révéler.</p>
    <div class="panel" style="padding:8px 14px"><table class="vt ${VT.hide === "en" ? "hide-en" : VT.hide === "fr" ? "hide-fr" : ""}" id="vtab"><tr><th>English</th><th>Ch.</th><th>Français</th></tr>${list.map(v => `<tr><td><span>${v.e}</span></td><td class="mono small muted">${v.ch}</td><td><span>${v.f}</span></td></tr>`).join("")}</table></div>
  </section>`;
}
function bindEnglish() {
  const q = $("#vtq"); q.oninput = () => { VT.q = q.value; const pos = q.selectionStart; render(); const n = $("#vtq"); n.focus(); n.setSelectionRange(pos, pos); };
  $$("[data-vh]").forEach(b => b.onclick = () => { VT.hide = b.dataset.vh; render(); });
  $("#vtab").onclick = e => { const s = e.target.closest("td span"); if (s) s.classList.toggle("shown"); };
}

/* ----- exercise books ----- */
const EBO = {};
function viewExbook() {
  return `<header class="chead"><div class="eyebrow">Outils</div><h1>${esc(CFG.exbook.title)}</h1>${CFG.exbook.sub ? `<div class="fr-t">${esc(CFG.exbook.sub)}</div>` : ""}</header>
  <p class="muted" style="margin:0">Énoncés résumés${BI ? " en anglais (traduction au clic)" : ""}, puis la correction pas à pas. Cherche d’abord sur papier.</p>
  ${EXBOOK.map(x => `<article class="study" id="eb-${x.id.replace(".", "-")}"><h3><span class="mono" style="color:var(--accent)">${BI ? "Exercise" : "Exercice"} ${x.id}</span>${en(x.t)} <small>${frOf(x.t)}</small></h3>
    <div class="intro">${x.stmt}</div>
    <div class="steps">${x.parts.map((p, k) => { const o = (EBO[x.id] || [])[k]; return `<div class="step"><div class="sq"><span>${tr(p.q)}</span></div>${o ? `<div class="sa">${p.a}</div>` : ""}<div class="row"><button class="btn sm ${o ? "ghost" : ""}" data-ebp="${x.id}" data-k="${k}">${o ? "Masquer" : "Voir la correction"}</button></div></div>`; }).join("")}</div>
  </article>`).join("")}`;
}
function bindExbook() {
  $$("[data-ebp]").forEach(b => b.onclick = () => { const a = EBO[b.dataset.ebp] || (EBO[b.dataset.ebp] = []); a[+b.dataset.k] = !a[+b.dataset.k]; const y = window.scrollY; render(); window.scrollTo({ top: y }); });
}

/* ----- examen blanc ----- */
let exTimer = null;
function viewExam() {
  const head = `<header class="chead"><div class="eyebrow">Entraînement</div><h1>Examen blanc</h1></header>`;
  if (!EX) {
    return `${head}<div class="panel setup">
      <p class="muted" style="margin:0">Questions tirées au hasard dans les chapitres choisis, réparties équitablement (et entre niveaux en mode « Tous niveaux »). Aucune correction avant la fin. ${BI ? "Le bouton « Traduire » reste disponible : essaie de t’en passer." : ""}</p>
      <div class="grid">
        <fieldset style="border:0;padding:0;margin:0;display:grid;gap:6px"><legend class="small muted" style="font-weight:600;margin-bottom:6px">Chapitres</legend>${CHAPTERS.map(c => `<label style="display:flex;gap:8px;align-items:center;color:var(--ink);font-weight:400"><input type="checkbox" class="exch" value="${c.id}" checked> Ch. ${c.num} · ${esc(c.title)}</label>`).join("")}</fieldset>
        <label for="exLvl">Niveau<select class="select" id="exLvl">${LEVELS.filter(([v]) => v !== "prog").map(([v, l]) => `<option value="${v}">${l}</option>`).join("")}</select></label>
        <label for="exN">Nombre de QCM<select class="select" id="exN"><option value="20">20 (≈ 20 min)</option><option value="35" selected>35 (≈ 35 min)</option><option value="50">50 (≈ 50 min)</option><option value="70">70 (≈ 1 h 10)</option></select></label>
      </div>
      <div class="row"><button class="btn primary" id="exGo">Commencer l’examen</button></div></div>`;
  }
  if (EX.done) return head + examResult();
  const it = EX.items[EX.i], q = it.q;
  return `${head}
  <div class="row between"><span class="timer" id="exClock">00:00</span><span class="mono small muted">${EX.items.filter(x => x.pick !== null).length} / ${EX.items.length} répondues</span></div>
  <div class="qnav">${EX.items.map((x, k) => `<button data-goto="${k}" class="${x.pick !== null ? "ans" : ""} ${k === EX.i ? "cur" : ""}" aria-label="Question ${k + 1}">${k + 1}</button>`).join("")}</div>
  <div class="qcard"><div class="row between"><span class="row" style="gap:6px"><span class="chip">Ch. ${CH[q.ch].num}</span>${lvChip(q.lv)}</span><span class="mono small muted">Question ${EX.i + 1}</span></div>
    <div class="qtop">${qTitle(q)}${trBtn()}</div>
    <div class="opts">${it.order.map((oi, k) => `<button class="opt ${it.pick === oi ? "picked" : ""}" data-exoi="${oi}"><span class="L">${"ABCD"[k]}</span>${optBody(q.o[oi])}<span></span></button>`).join("")}</div>
    <div class="row between"><button class="btn ghost" id="exPrev" ${EX.i === 0 ? "disabled" : ""}>‹ Précédente</button><div class="row"><button class="btn" id="exNext" ${EX.i === EX.items.length - 1 ? "disabled" : ""}>Suivante ›</button><button class="btn primary" id="exEnd">Terminer</button></div></div>
    <div id="exConfirm"></div>
  </div>`;
}
function clock() { const s = Math.floor(((EX.end || Date.now()) - EX.start) / 1000); return String(Math.floor(s / 60)).padStart(2, "0") + ":" + String(s % 60).padStart(2, "0"); }
function examResult() {
  const n = EX.items.length, good = EX.items.filter(x => x.pick === x.q.a).length, p = pct(good, n);
  const per = EX.chs.map(id => { const its = EX.items.filter(x => x.q.ch === id), g = its.filter(x => x.pick === x.q.a).length; return `<div><span class="small muted">Ch. ${CH[id].num} · ${esc(CH[id].title)}</span><br><b>${g}/${its.length}</b> <span class="muted">(${pct(g, its.length)} %)</span>${meter(g, its.length, pct(g, its.length) >= 70 ? "up" : "amber")}</div>`; }).join("");
  return `<div class="qcard"><div class="result">${ring(p)}<h2 style="font-family:var(--f-display);font-size:24px">${good} / ${n} · ${String(r1(20 * good / n)).replace(".", ",")} / 20</h2><p class="muted" style="margin:0">Temps : ${clock()}</p><div class="bychap">${per}</div>
  <div class="row" style="justify-content:center"><button class="btn primary" id="exRestart">Nouvel examen</button></div></div></div>
  <h3 style="font-size:18px">Sujets de rédaction</h3>
  <p class="muted" style="margin:0">Un sujet par chapitre : rédige${BI ? " en anglais" : ""}, puis ouvre le corrigé.</p>
  ${EX.open.map((o, k) => openItem(o, k + 1)).join("")}
  <h3 style="font-size:18px">Correction détaillée</h3>
  <div class="review">${EX.items.map((x, k) => reviewItem(x, k)).join("")}</div>`;
}
function bindExam() {
  clearInterval(exTimer);
  const gobtn = $("#exGo");
  if (gobtn) {
    gobtn.onclick = () => {
      const chs = $$(".exch").filter(c => c.checked).map(c => c.value); if (!chs.length) return;
      const N = +$("#exN").value, per = Math.floor(N / chs.length), lv = $("#exLvl").value;
      let items = [];
      chs.forEach((id, k) => {
        const n = per + (k < N - per * chs.length ? 1 : 0);
        if (lv === "all") {
          const by = [1, 2, 3, 4].map(l => shuffle(CH[id].qcm.filter(q => q.lv === l))), out = [];
          for (let j = 0; out.length < n && by.some(b => b.length); j = (j + 1) % 4) if (by[j].length) out.push(by[j].shift());
          items = items.concat(out);
        } else items = items.concat(shuffle(CH[id].qcm.filter(q => lvlOk(q, lv))).slice(0, n));
      });
      EX = { chs, items: shuffle(items).map(makeItem), i: 0, done: false, start: Date.now(), end: null, open: chs.map(id => CH[id].open.length ? pickOne(CH[id].open) : null).filter(Boolean) };
      render();
    };
    return;
  }
  if (!EX) return;
  if (EX.done) { $("#exRestart").onclick = () => { EX = null; render(); }; bindOpen(null); return; }
  const tick = () => { const c = $("#exClock"); if (c) c.textContent = clock(); else clearInterval(exTimer); };
  tick(); exTimer = setInterval(tick, 1000);
  $$("[data-exoi]").forEach(b => b.onclick = () => { EX.items[EX.i].pick = +b.dataset.exoi; if (EX.i < EX.items.length - 1) EX.i++; render(); });
  $$("[data-goto]").forEach(b => b.onclick = () => { EX.i = +b.dataset.goto; render(); });
  $("#exPrev").onclick = () => { EX.i--; render(); };
  $("#exNext").onclick = () => { EX.i++; render(); };
  $("#exEnd").onclick = () => {
    const left = EX.items.filter(x => x.pick === null).length;
    if (left && !$("#exConfirm").innerHTML) { $("#exConfirm").innerHTML = `<div class="confirm">${left} question(s) sans réponse. <button class="btn sm down" id="exForce">Terminer quand même</button></div>`; $("#exForce").onclick = finishExam; return; }
    finishExam();
  };
}
function finishExam() {
  EX.done = true; EX.end = Date.now();
  EX.items.forEach(x => { if (x.pick === null) return; const ok = x.pick === x.q.a; S.qok[x.q.id] = ok ? 1 : 0; if (ok) delete S.wrong[x.q.id]; else S.wrong[x.q.id] = 1; });
  save(); render(); window.scrollTo({ top: 0 });
}

/* ----- erreurs ----- */
function viewErrors() {
  const head = `<header class="chead"><div class="eyebrow">Entraînement</div><h1>Mes erreurs</h1></header>`;
  if (QZ && QZ.key === "errors") return `${head}<div id="quiz" style="display:grid;gap:14px">${QZ.done ? quizResult() : quizCard()}</div>`;
  const ids = Object.keys(S.wrong).filter(id => QBYID[id]);
  if (!ids.length) return `${head}<div class="panel empty">Aucune erreur enregistrée. Les questions ratées apparaîtront ici et disparaîtront quand tu les réussiras.</div>`;
  return `${head}<div class="row between"><p class="muted" style="margin:0">${ids.length} question(s) ratée(s). Une question réussie sort de la liste.</p><button class="btn primary" id="errGo">Refaire toutes mes erreurs</button></div>
  ${CHAPTERS.map(ch => { const l = ids.filter(id => QBYID[id].ch === ch.id); return l.length ? `<h3 style="font-size:18px">Ch. ${ch.num} · ${esc(ch.title)} <span class="chip down">${l.length}</span></h3><div class="review">${l.map(id => { const q = QBYID[id]; return `<div class="ritem"><div class="q">${q.q[0]}${q.q[1] ? `<div class="ofr">${q.q[1]}</div>` : ""}</div><div class="a">Bonne réponse : ${q.o[0][0]}</div><div class="muted">${q.e}</div></div>`; }).join("")}</div>` : ""; }).join("")}`;
}
function bindErrors() {
  const b = $("#errGo"); if (b) b.onclick = () => { startErrQuiz(); render(); };
  if (QZ && QZ.key === "errors") {
    bindQuizCommon();
    const ag = $("#qAgain"); if (ag) ag.onclick = () => { if (Object.keys(S.wrong).length) startErrQuiz(); else QZ = null; render(); };
    const rw = $("#qRetryWrong"); if (rw) rw.onclick = () => { const w = QZ.items.filter(x => x.pick !== x.q.a).map(x => x.q); QZ = { key: "errors", ch: null, items: shuffle(w).map(makeItem), i: 0, done: false, label: "Mes erreurs" }; render(); };
    const su = $("#qSetup"); if (su) { su.textContent = "Retour à la liste"; su.onclick = () => { QZ = null; render(); }; }
  }
}

/* ----- mode train (SUBJECT.train) : une carte à la fois, pensé pour le téléphone ----- */
/* Cartes : formules, définitions/théorèmes, questions ouvertes (démonstrations), études de cas (pas à pas), QCM.
   Ordre de priorité : cartes ratées, puis jamais vues, puis sues depuis le plus longtemps. La session en cours est sauvegardée. */
const TRK = { f: "Formule", d: "Définition / théorème", o: "À démontrer", s: "Exercice du cours", q: "QCM" };
const TRMIX = { f: 3, d: 2, o: 2, s: 1, q: 2 };
const TRITEM = {};
CHAPTERS.forEach(ch => {
  [["f", ch.formulas], ["d", ch.defs], ["o", ch.open], ["s", ch.studies], ["q", ch.qcm]].forEach(([k, arr]) => arr.forEach(x => { TRITEM[k + ":" + x.id] = { k, ch, x }; }));
});
const trPrefs = () => S.trp || (S.trp = { chs: CHAPTERS.map(c => c.id), kinds: Object.keys(TRK), n: 20 });
const trainDue = () => Object.keys(S.tr).filter(id => TRITEM[id] && S.tr[id].r === "ko").length;
function trainDeck(p) {
  const now = Date.now();
  const rank = id => { const r = S.tr[id]; return !r ? 1 + Math.random() : r.r === "ko" ? Math.random() : 2 + r.t / now; };
  const by = {};
  p.kinds.forEach(k => { by[k] = Object.keys(TRITEM).filter(id => TRITEM[id].k === k && p.chs.includes(TRITEM[id].ch.id)).sort((a, b) => rank(a) - rank(b)); });
  const pattern = p.kinds.flatMap(k => Array(TRMIX[k]).fill(k)), deck = [];
  while (deck.length < p.n && p.kinds.some(k => by[k].length)) for (const k of shuffle(pattern)) if (deck.length < p.n && by[k].length) deck.push(by[k].shift());
  return deck;
}
function startTrain(deck) { S.trs = { deck, i: 0, open: 0, pick: null, order: null, res: {} }; save(); }
function trainHomePanel() {
  const T = S.trs, live = T && T.i < T.deck.length;
  return `<div class="panel trhome"><div><h3>Mode train</h3><p>Une carte à la fois, au pouce : formules, théorèmes, démonstrations à refaire, exercices du cours pas à pas et quelques QCM. Les cartes ratées reviennent en priorité.</p></div>
    <div class="row">${live ? `<a class="btn primary" href="#train">Reprendre (${T.i + 1} / ${T.deck.length})</a>` : `<a class="btn primary" href="#train">Lancer une session</a>`}${trainDue() ? `<span class="chip down">${trainDue()} carte(s) à revoir</span>` : ""}</div></div>`;
}
function trainSetup() {
  const p = trPrefs(), T = S.trs, live = T && T.i < T.deck.length;
  const pool = Object.keys(TRITEM).filter(id => p.kinds.includes(TRITEM[id].k) && p.chs.includes(TRITEM[id].ch.id));
  const ko = pool.filter(id => S.tr[id] && S.tr[id].r === "ko").length, ok = pool.filter(id => S.tr[id] && S.tr[id].r === "ok").length;
  return `${live ? `<div class="panel row between"><span>Session en cours : carte <b>${T.i + 1} / ${T.deck.length}</b></span><button class="btn primary" id="trResume">Reprendre</button></div>` : ""}
  <div class="panel setup">
    <p class="muted" style="margin:0">Choisis ce que tu veux revoir. Réponds dans ta tête ou sur papier, retourne la carte, puis dis honnêtement si tu savais.</p>
    <div><div class="small muted" style="font-weight:600;margin-bottom:6px">Durée</div><div class="row">${[[10, "Courte · 10 cartes"], [20, "Moyenne · 20 cartes"], [40, "Trajet d’1 h · 40 cartes"]].map(([n, l]) => `<button class="chip ${p.n === n ? "on" : ""}" data-trn="${n}">${l}</button>`).join("")}</div></div>
    <div><div class="small muted" style="font-weight:600;margin-bottom:6px">Types de cartes</div><div class="row">${Object.entries(TRK).map(([k, l]) => `<button class="chip ${p.kinds.includes(k) ? "on" : ""}" data-trk="${k}">${l}</button>`).join("")}</div></div>
    <div><div class="small muted" style="font-weight:600;margin-bottom:6px">Chapitres <button class="btn sm ghost" id="trAll">tous</button> <button class="btn sm ghost" id="trNone">aucun</button></div><div class="row">${CHAPTERS.map(c => `<button class="chip ${p.chs.includes(c.id) ? "on" : ""}" data-trc="${c.id}">${c.num} · ${esc(c.title)}</button>`).join("")}</div></div>
    <div class="row"><span class="chip">${pool.length} cartes</span><span class="chip down">${ko} à revoir</span><span class="chip up">${ok} sues</span><span class="chip">${pool.length - ko - ok} jamais vues</span></div>
    <div class="row"><button class="btn primary" id="trGo" ${pool.length ? "" : "disabled"}>${live ? "Nouvelle session" : "Commencer"}</button>${ko ? `<button class="btn down" id="trKo">Seulement les ${ko} à revoir</button>` : ""}</div>
  </div>`;
}
function trainCard() {
  const T = S.trs, id = T.deck[T.i], it = TRITEM[id], x = it.x, shown = T.open > 0;
  let body = "", bar = "";
  if (it.k === "f") body = `<div class="tr-q">${tr(x.n)}</div>${shown ? `<div class="tr-a">${F("", texWrap(x.f), x.d)}</div>` : `<p class="muted small">Écris la formule de tête, puis vérifie.</p>`}`;
  else if (it.k === "d") body = `<div class="tr-q">${x.t[0]}</div>${shown ? `<div class="tr-a">${x.d[0]}</div>` : `<p class="muted small">Énonce-le précisément (hypothèses comprises).</p>`}`;
  else if (it.k === "o") body = `<div class="tr-q">${x.q[0]}</div>${x.ctx ? `<div class="note">${x.ctx}</div>` : ""}${shown ? `<div class="tr-a"><div class="model"><h4>Corrigé</h4>${x.a.map(a => `<p>${en(a)}</p>`).join("")}</div><div class="kp"><b class="small">Points clés attendus</b><ul>${x.k.map(k => `<li>${en(k)}</li>`).join("")}</ul></div></div>` : `<p class="muted small">Rédige les étapes sur papier, puis compare avec le corrigé.</p>`}`;
  else if (it.k === "s") body = `<div class="tr-q">${en(x.t)}</div><div class="intro">${x.intro}</div><div class="steps">${x.steps.map((sp, k) => `<div class="step"><div class="sq"><span>${en(sp.q)}</span></div>${k < T.open ? `<div class="sa">${sp.a}</div>` : ""}</div>`).join("")}</div>`;
  else {
    if (!T.order || T.order.length !== x.o.length) { T.order = shuffle(x.o.map((_, i) => i)); save(); }
    body = `<div class="tr-q">${x.q[0]}</div><div class="opts">${T.order.map((oi, k) => { let c = ""; if (T.pick !== null) { if (oi === 0) c = "right"; else if (oi === T.pick) c = "wrong"; } return `<button class="opt ${c}" data-tro="${oi}" ${T.pick !== null ? "disabled" : ""}><span class="L">${"ABCD"[k]}</span><span>${x.o[oi][0]}</span><span>${c === "right" ? "✓" : c === "wrong" ? "✗" : ""}</span></button>`; }).join("")}</div>${T.pick !== null ? `<div class="explain ${T.pick === 0 ? "ok" : "ko"}"><b>${T.pick === 0 ? "Bonne réponse" : "Mauvaise réponse"}</b>${x.e}</div>` : ""}`;
  }
  if (it.k === "q") bar = T.pick === null ? `<span class="muted small" style="margin:auto">Touche une réponse</span>` : `<button class="btn primary" data-trnext>Carte suivante ›</button>`;
  else if (it.k === "s" && T.open < x.steps.length) bar = `<button class="btn ghost" data-trshowall>Tout voir</button><button class="btn primary" data-trshow>Voir l’étape ${T.open + 1} / ${x.steps.length}</button>`;
  else if (!shown) bar = `<button class="btn primary" data-trshow>Voir la réponse</button>`;
  else bar = `<button class="btn down" data-trrate="ko">À revoir</button><button class="btn up" data-trrate="ok">Je savais</button>`;
  return `<div class="tr-head"><span class="chip acc">${TRK[it.k]}</span><span class="chip">Ch. ${it.ch.num}</span><span class="mono small muted" style="margin-left:auto">${T.i + 1} / ${T.deck.length}</span></div>
  ${meter(T.i, T.deck.length)}
  <article class="tr-card body">${body}</article>
  <div class="tr-bar">${bar}</div>
  <div class="row between"><button class="btn sm ghost" data-trskip>Passer</button><button class="btn sm ghost" data-trstop>Arrêter la session</button></div>`;
}
function trainEnd() {
  const T = S.trs, ids = Object.keys(T.res), ok = ids.filter(id => T.res[id]).length, ko = ids.filter(id => !T.res[id]);
  return `<div class="qcard"><div class="result">${ring(pct(ok, ids.length))}<h2 style="font-family:var(--f-display);font-size:24px">${ok} / ${ids.length} cartes sues</h2>
    <div class="row" style="justify-content:center">${ko.length ? `<button class="btn down" id="trRetry">Refaire les ${ko.length} ratée(s)</button>` : ""}<button class="btn primary" id="trNew">Nouvelle session</button></div></div></div>
  ${ko.length ? `<h3 style="font-size:18px">À revoir</h3><div class="review">${ko.map(id => { const it = TRITEM[id]; return it ? `<div class="ritem"><div class="q">${TRK[it.k]} · Ch. ${it.ch.num}</div><div>${it.k === "f" ? en(it.x.n) : it.k === "d" ? it.x.t[0] : it.k === "s" ? en(it.x.t) : it.x.q[0]}</div></div>` : ""; }).join("")}</div>` : ""}`;
}
function viewTrain() {
  const T = S.trs, head = `<header class="chead"><div class="eyebrow">Entraînement</div><h1>Mode train</h1></header>`;
  if (T && T.playing && T.i < T.deck.length && TRITEM[T.deck[T.i]]) return `<div class="tr">${trainCard()}</div>`;
  if (T && T.playing && T.i >= T.deck.length) return `${head}${trainEnd()}`;
  return `${head}${trainSetup()}`;
}
function trainMark(id, ok) {
  const it = TRITEM[id], prev = S.tr[id];
  S.tr[id] = { r: ok ? "ok" : "ko", t: Date.now(), n: (prev ? prev.n : 0) + 1 };
  if (it.k === "d") S.cards[it.x.id] = ok ? "known" : "review";
  if (it.k === "o") S.open[it.x.id] = ok ? "ok" : "review";
  if (it.k === "s" && ok) S.study[it.x.id] = "ok";
  if (it.k === "q") { S.qok[it.x.id] = ok ? 1 : 0; if (ok) delete S.wrong[it.x.id]; else S.wrong[it.x.id] = 1; }
  S.trs.res[id] = ok;
}
function trainNext() { const T = S.trs; T.i++; T.open = 0; T.pick = null; T.order = null; save(); render(); window.scrollTo({ top: 0 }); }
function trainAct(a) {
  const T = S.trs; if (!T || !T.playing || T.i >= T.deck.length) return;
  const id = T.deck[T.i], it = TRITEM[id];
  if (a === "show") { T.open++; save(); const y = window.scrollY; render(); window.scrollTo({ top: y }); }
  else if (a === "showall") { T.open = it.x.steps ? it.x.steps.length : 1; save(); render(); }
  else if (a === "ok" || a === "ko") { trainMark(id, a === "ok"); trainNext(); }
  else if (a === "skip") trainNext();
  else if (a === "next" && T.pick !== null) trainNext();
}
function bindTrain() {
  const p = trPrefs(), toggle = (arr, v) => arr.includes(v) ? arr.filter(x => x !== v) : arr.concat(v);
  $$("[data-trn]").forEach(b => b.onclick = () => { p.n = +b.dataset.trn; save(); render(); });
  $$("[data-trk]").forEach(b => b.onclick = () => { p.kinds = toggle(p.kinds, b.dataset.trk); save(); render(); });
  $$("[data-trc]").forEach(b => b.onclick = () => { p.chs = toggle(p.chs, b.dataset.trc); save(); render(); });
  const on = (sel, f) => { const el = $(sel); if (el) el.onclick = f; };
  on("#trAll", () => { p.chs = CHAPTERS.map(c => c.id); save(); render(); });
  on("#trNone", () => { p.chs = []; save(); render(); });
  on("#trGo", () => { startTrain(trainDeck(p)); S.trs.playing = true; save(); render(); });
  on("#trKo", () => { startTrain(shuffle(Object.keys(S.tr).filter(id => TRITEM[id] && S.tr[id].r === "ko" && p.chs.includes(TRITEM[id].ch.id) && p.kinds.includes(TRITEM[id].k))).slice(0, p.n)); S.trs.playing = true; save(); render(); });
  on("#trResume", () => { S.trs.playing = true; save(); render(); });
  on("#trNew", () => { S.trs = null; save(); render(); });
  on("#trRetry", () => { startTrain(shuffle(Object.keys(S.trs.res).filter(id => !S.trs.res[id]))); S.trs.playing = true; save(); render(); });
  $$("[data-trshow]").forEach(b => b.onclick = () => trainAct("show"));
  $$("[data-trshowall]").forEach(b => b.onclick = () => trainAct("showall"));
  $$("[data-trrate]").forEach(b => b.onclick = () => trainAct(b.dataset.trrate));
  $$("[data-trskip]").forEach(b => b.onclick = () => trainAct("skip"));
  $$("[data-trnext]").forEach(b => b.onclick = () => trainAct("next"));
  $$("[data-trstop]").forEach(b => b.onclick = () => { S.trs.playing = false; save(); render(); });
  $$("[data-tro]").forEach(b => b.onclick = () => { const T = S.trs; if (T.pick !== null) return; T.pick = +b.dataset.tro; trainMark(T.deck[T.i], T.pick === 0); save(); render(); });
}

/* ===================== rendu principal ===================== */
let lastRouteKey = "";
const VIEWS = { home: [viewHome, bindHome], cours: [viewCours, bindCours], defs: [viewDefs, bindDefs], qcm: [viewQcm, bindQuiz], open: [viewOpen, bindOpen], etudes: [viewStudies, bindStudies], exos: [viewExos, bindExos], formulas: [viewFormulas, () => {}], english: [viewEnglish, bindEnglish], exbook: [viewExbook, bindExbook], exam: [viewExam, bindExam], errors: [viewErrors, bindErrors], train: [viewTrain, bindTrain] };
function render() {
  const r = parseRoute(), key = r.view + (r.ch ? r.ch.id : ""), [view, bind] = VIEWS[r.view];
  renderSide(r);
  $("#wrap").innerHTML = view(r.ch);
  bind(r.ch);
  if (key !== lastRouteKey) { window.scrollTo({ top: 0 }); lastRouteKey = key; }
  setMenu(false);
  document.title = (r.ch ? `Ch. ${r.ch.num} · ` : "") + "Révisions " + CFG.name;
}
function setMenu(v) { menuOpen = v; $("#app").classList.toggle("menu-open", v); $("#scrim").hidden = !v; }
function toggleQfr() { S.qfr = !S.qfr; save(); const r = parseRoute(); if (r.view === "exos") { $$(".exo").forEach(el => rerenderExo(r.ch, +el.dataset.exo)); } else render(); }

window.addEventListener("hashchange", render);
document.addEventListener("click", e => {
  if (e.target.closest("[data-qfr]")) { toggleQfr(); return; }
  const t = e.target.closest(".t");
  if (t && !e.target.closest(".fr") && !e.target.closest("button, a, summary, label")) t.classList.toggle("on");
});
document.addEventListener("keydown", e => {
  const tag = (e.target.tagName || "").toLowerCase();
  if (tag === "textarea" || tag === "input" || tag === "select") return;
  if (e.target.classList && e.target.classList.contains("t") && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); e.target.classList.toggle("on"); return; }
  const r = parseRoute();
  if (r.view === "train" && S.trs && S.trs.playing && S.trs.i < S.trs.deck.length) {
    const qb = $$("[data-tro]:not([disabled])"), n = { "1": 0, "2": 1, "3": 2, "4": 3 }[e.key];
    if (n !== undefined && qb[n]) { qb[n].click(); return; }
    const b = (e.key === " " || e.key === "Enter") ? $("[data-trshow], [data-trnext]") : e.key === "ArrowRight" ? $('[data-trrate="ok"]') : e.key === "ArrowLeft" ? $('[data-trrate="ko"]') : null;
    if (b) { e.preventDefault(); b.click(); }
    return;
  }
  if (r.view === "defs" && $("#flash")) {
    if (e.key === " ") { e.preventDefault(); $("#flash").click(); }
    else if (e.key === "ArrowRight") fcMark(r.ch, "known");
    else if (e.key === "ArrowLeft") fcMark(r.ch, "review");
    return;
  }
  const inQuiz = (r.view === "qcm" || r.view === "errors") && QZ && !QZ.done && $("#quiz") && $(".qcard .opts");
  if (BI && (inQuiz || (r.view === "exam" && EX && !EX.done)) && e.key.toLowerCase() === "t") { toggleQfr(); return; }
  if (inQuiz) {
    const n = { "1": 0, "2": 1, "3": 2, "4": 3, a: 0, b: 1, c: 2, d: 3 }[e.key.toLowerCase()];
    if (n !== undefined) { const it = QZ.items[QZ.i]; if (it.pick === null && it.order[n] !== undefined) answerQuiz(it.order[n]); }
    else if (e.key === "Enter") { e.preventDefault(); nextQuiz(); }
    return;
  }
  if (r.view === "exam" && EX && !EX.done) {
    const n = { "1": 0, "2": 1, "3": 2, "4": 3 }[e.key];
    if (n !== undefined) { const b = $$("[data-exoi]")[n]; if (b) b.click(); }
    else if (e.key === "ArrowRight" && EX.i < EX.items.length - 1) { EX.i++; render(); }
    else if (e.key === "ArrowLeft" && EX.i > 0) { EX.i--; render(); }
  }
});

/* ===================== notation mathématique ===================== */
/* Les données sont écrites en texte simple (« TestScore^ », « β̂_1 », « V^U », « SEs (0.03) (0.10) »).
   mathify() les met en forme à l’affichage, pour toutes les matières : chapeau large, indices, exposants,
   police mathématique pour les lettres à chapeau, équations estimées avec l’erreur type sous chaque coefficient. */
const MATH_SKIP = "code, pre, script, style, textarea, select, option, svg, .reg, .hatw, .m, sub, sup, .nomath";
const escT = s => s.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" }[c]));
const HAT_WORD = /(^|[^\w>])((?:[A-Za-z]+\([^()<>]*\)|Δ?[A-Za-z][A-Za-z/]*))\^(?=[\s,.;:)\]]|$)/g;
function mathText(raw) {
  let s = escT(raw), o = s;
  // 1. Équation estimée suivie de ses erreurs types : « deny^ = −0.080 + 0.604 P/I (n = 2380), SEs (0.032) (0.098) »
  s = s.replace(/((?:[A-Za-z]+\([^()<>]*\)|Δ?[A-Za-z][A-Za-z/]*)\^) ?= ?([^;]+?)(?: ?(\(n ?= ?[\d,. ]+\)))?, SEs? ((?:\([−-]?\d[\d.,]*\) ?){2,})/g, (m, lhs, expr, nobs, ses) => {
    let extra = "";
    const cut = expr.indexOf(", ");
    if (cut >= 0) { extra = expr.slice(cut); expr = expr.slice(0, cut); }
    const terms = expr.trim().split(/ (?=[+−] )/), se = ses.match(/\([−-]?\d[\d.,]*\)/g);
    if (terms.length !== se.length) return m;
    const cells = terms.map((t, i) => { const op = /^[+−] /.test(t) ? t[0] : ""; return (op ? `<span class="op">${op}</span>` : "") + `<span class="rt"><span>${op ? t.slice(2) : t}</span><small>${se[i]}</small></span>`; }).join("");
    return `<span class="reg"><span class="rt"><span><span class="hatw">${lhs.slice(0, -1)}</span> =</span></span>${cells}</span>${nobs ? " " + nobs : ""}${extra}`;
  });
  // 2. Chapeau large : « TestScore^ », « ln(P)^ »
  s = s.replace(HAT_WORD, (m, pre, w) => `${pre}<span class="hatw">${w}</span>`);
  // 3. Indices : β_1, X_1i, s_YZ, σ²_X, β̂_1,0
  s = s.replace(/(^|[^A-Za-z_]|<\/sub>)([A-Za-zα-ωΑ-Ω][̂̄]?²?)_([0-9]+(?:,[0-9]+)?[a-z]{0,2}(?![a-z0-9])|[a-z]{1,3}(?![A-Za-z0-9])|[A-Z][A-Za-z]{0,3}(?![A-Za-z0-9])|[α-ω](?![A-Za-z0-9]))/g, "$1$2<sub>$3</sub>");
  // 4. Exposants : V^U, e^0.458, 10^−3, β̂_1^TSLS, e^−(β0 + β1X)
  s = s.replace(/([A-Za-z0-9)\]>²])\^([−-]?(?:\([^()<>]{1,40}\)|[A-Za-z0-9.]*[A-Za-z0-9]))/g, "$1<sup>$2</sup>");
  // 5. Lettres à chapeau ou barre (X̂, β̂, X̄) dans la police mathématique, où l’accent est bien placé
  s = s.replace(/([A-Za-zα-ωΑ-Ω][̂̄])/g, '<span class="m">$1</span>');
  return s === o ? null : s;
}
function mathify(root) {
  if (!root || root.nodeType !== 1 || root.closest(MATH_SKIP)) return;
  const doc = root.ownerDocument, walker = doc.createTreeWalker(root, 4 /* SHOW_TEXT */), nodes = [];
  while (walker.nextNode()) { const n = walker.currentNode; if ((/[\^_̂̄]/.test(n.data) || (/-/.test(n.data) && n.parentElement.closest(".formula, td.n, .datatable td"))) && !n.parentElement.closest(MATH_SKIP)) nodes.push(n); }
  nodes.forEach(n => {
    let txt = n.data;
    if (n.parentElement.closest(".formula, td.n, .datatable td")) txt = txt.replace(/ - /g, " − ").replace(/(^|[\s(=×*\/])-(?=[\d$A-Za-z(.])/g, "$1−");
    const html = mathText(txt);
    if (html === null) { if (txt !== n.data) n.data = txt; return; }
    const tpl = doc.createElement("template"); tpl.innerHTML = html; n.replaceWith(tpl.content);
  });
}
/* Matière en LaTeX (SUBJECT.latex) : les formules s’écrivent $…$ (en ligne) ou $$…$$ (centrées) et sont rendues par KaTeX
   (engine/vendor/katex, chargé par l’index.html de la matière) ; mathify() n’est alors pas utilisé. Dans les données,
   écrire \lt et \gt plutôt que < et > (le HTML lirait « <t » comme une balise). */
const KATEX_OPTS = {
  delimiters: [{ left: "$$", right: "$$", display: true }, { left: "\\[", right: "\\]", display: true }, { left: "$", right: "$", display: false }, { left: "\\(", right: "\\)", display: false }],
  ignoredClasses: ["katex", "katex-display", "nomath"], throwOnError: false,
  macros: Object.assign({ "\\E": "\\mathbb{E}", "\\P": "\\mathbb{P}", "\\Q": "\\mathbb{Q}", "\\R": "\\mathbb{R}", "\\N": "\\mathbb{N}", "\\F": "\\mathcal{F}", "\\Var": "\\operatorname{Var}", "\\Cov": "\\operatorname{Cov}", "\\Corr": "\\operatorname{Corr}", "\\1": "\\mathbf{1}", "\\dd": "\\mathrm{d}", "\\indep": "\\perp\\!\\!\\!\\perp", "\\Norm": "\\mathcal{N}", "\\eps": "\\varepsilon" }, CFG.macros)
};
function texify(el) {
  if (!el || el.nodeType !== 1 || typeof renderMathInElement !== "function" || !el.isConnected || el.closest(".katex, textarea, code")) return;
  try { renderMathInElement(el, KATEX_OPTS); } catch (e) { /* rendu impossible : le texte LaTeX brut reste affiché */ }
}
new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(n => (CFG.latex ? texify : mathify)(n.nodeType === 3 ? n.parentElement : n)))).observe(document.documentElement, { childList: true, subtree: true });

function boot() {
  $("#menuBtn").onclick = () => setMenu(!menuOpen);
  $("#scrim").onclick = () => setMenu(false);
  if (!BI) { const sw = $("#frAll"); if (sw) sw.closest("label").hidden = true; $$(".side-foot span").forEach(x => { if (/phrase anglaise/.test(x.textContent)) x.hidden = true; }); }
  const fa = $("#frAll"); if (fa) fa.checked = !!S.frAll; document.body.classList.toggle("fr-all", !!S.frAll);
  if (fa) fa.onchange = () => { S.frAll = fa.checked; save(); document.body.classList.toggle("fr-all", S.frAll); };
  $("#resetBtn").onclick = () => {
    const box = $("#resetBox");
    box.innerHTML = `<div class="confirm">Effacer toute ta progression ? <button class="btn sm down" id="resetYes">Oui, effacer</button><button class="btn sm ghost" id="resetNo">Annuler</button></div>`;
    $("#resetYes").onclick = () => { S = blankState(); save(); QZ = null; EX = null; FC = {}; box.innerHTML = `<span class="chip up">Progression effacée</span>`; render(); };
    $("#resetNo").onclick = () => { box.innerHTML = ""; };
  };
  render();
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
