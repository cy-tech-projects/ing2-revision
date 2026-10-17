// Test d'interface d'une matière dans un navigateur simulé (jsdom) : toutes les vues s'affichent sans
// undefined/NaN, traduction au clic, QCM complet, flashcards, questions ouvertes, études, exercices (bonne réponse acceptée),
// examen blanc, exercise books.
// Installation (une fois) : npm install --prefix <ce dossier scripts>
// Usage : node ui_test.js <dossier-de-la-matière>
const { JSDOM } = require("jsdom");
const path = require("path");
const root = path.resolve(process.argv[2] || ".");
const errors = [];
(async () => {
  const dom = await JSDOM.fromFile(path.join(root, "index.html"), {
    runScripts: "dangerously", resources: "usable", pretendToBeVisual: true,
    url: "file:///" + root.replace(/\\/g, "/") + "/index.html",
    beforeParse(w) { w.scrollTo = () => {}; w.Element.prototype.scrollIntoView = () => {}; w.addEventListener("error", e => errors.push("erreur JS : " + e.message)); }
  });
  const w = dom.window, d = w.document;
  w.console.error = (...a) => errors.push("console : " + a.join(" "));
  await new Promise(r => w.addEventListener("load", r));
  const $ = s => d.querySelector(s), $$ = s => [...d.querySelectorAll(s)];
  const go = h => { w.location.hash = h; w.dispatchEvent(new w.HashChangeEvent("hashchange")); };
  const ok = (c, m) => { if (!c) errors.push("ÉCHEC " + m); };
  const chs = w.eval("CHAPTERS.map(c => c.id)");
  ok(chs.length > 0, "aucun chapitre chargé");
  const tabs = ["cours", "defs", "qcm", "open", "etudes", "exos"];
  for (const id of chs) for (const tab of tabs) {
    go(`${id}-${tab}`);
    ok($("#wrap").innerHTML.length > 400, `vue ${id}-${tab} vide`);
    ok(!/undefined|NaN/.test($("#wrap").textContent), `undefined/NaN affiché dans ${id}-${tab}`);
  }
  const extra = ["home", "formulas", "exam"].concat(w.eval("typeof ENGLISH !== 'undefined'") ? ["english"] : []).concat(w.eval("EXBOOK.length") ? ["exbook"] : []);
  for (const v of extra) { go(v); ok($("#wrap").innerHTML.length > 300, "vue " + v + " vide"); ok(!/undefined|NaN/.test($("#wrap").textContent), "undefined/NaN dans " + v); }
  const BI = w.eval("BI");
  if (BI) { go(chs[0] + "-cours"); const t = $(".t"); ok(t, "aucune phrase traduisible"); if (t) { t.click(); ok(t.classList.contains("on"), "clic traduction"); } }
  // QCM complet sur le chapitre le plus fourni
  const big = w.eval("CHAPTERS.slice().sort((a, b) => b.qcm.length - a.qcm.length)[0].id");
  go(big + "-qcm");
  if ($("#qStart")) {
    $("#qStart").click(); let n = 0;
    while ($(".opt[data-oi]:not([disabled])") && n < 40) { if (n === 0 && $("[data-qfr]")) $("[data-qfr]").click(); $(".opt[data-oi]:not([disabled])").click(); ok($(".explain"), "explication après réponse"); $("#qNext").click(); n++; }
    ok($(".result"), "résultat du QCM");
  }
  const withDefs = w.eval("(CHAPTERS.find(c => c.defs.length) || {}).id");
  if (withDefs) { go(withDefs + "-defs"); $("#flash").click(); ok($("#flash").classList.contains("flipped"), "flashcard retournée"); $("#fcKnow").click(); }
  const withOpen = w.eval("(CHAPTERS.find(c => c.open.length) || {}).id");
  if (withOpen) { go(withOpen + "-open"); $("[data-reveal]").click(); ok(!$(".reveal").hidden, "corrigé de question ouverte"); }
  const withSt = w.eval("(CHAPTERS.find(c => c.studies.length) || {}).id");
  if (withSt) { go(withSt + "-etudes"); $("[data-stall]").click(); ok($$(".sa").length > 0, "étude de cas dépliée"); }
  for (const id of chs) {
    go(id + "-exos");
    $$(".exo").forEach((_, i) => {
      const g = w.eval(`EXI["${id}${i}"].g`);
      if (g.kind === "num") { const inp = $(`#ex-${id}-${i}`); inp.value = String(g.answer); inp.dispatchEvent(new w.Event("input")); $(`[data-excheck="${i}"]`).click(); ok($(`.exo[data-exo="${i}"] .fb.ok`), `exercice ${id} #${i} : la bonne réponse est refusée`); }
      else { $(`[data-exch="${i}"][data-ci="${g.answer}"]`).click(); ok($(`.exo[data-exo="${i}"] .opt.right`), `exercice à choix ${id} #${i}`); }
    });
  }
  go("exam"); $("#exGo").click(); let k = 0;
  while ($("[data-exoi]") && k < 80) { $("[data-exoi]").click(); k++; if (w.eval("EX.items.every(x => x.pick !== null)")) break; }
  $("#exEnd").click(); ok($(".result"), "résultat de l’examen blanc");
  if (w.eval("CFG.train")) {   // mode train : une session complète, carte par carte
    go("train"); ok($("#trGo"), "réglages du mode train"); $("#trGo").click(); let c = 0;
    while (!$(".result") && c < 400) {
      ok(!/undefined|NaN/.test($("#wrap").textContent), "undefined/NaN dans une carte du mode train");
      const b = $("[data-tro]:not([disabled])") || $("[data-trnext]") || $("[data-trshowall]") || $("[data-trshow]") || $('[data-trrate="ok"]');
      if (!b) { ok(false, "carte du mode train sans bouton"); break; }
      b.click(); c++;
    }
    ok($(".result"), "fin de session du mode train");
  }
  if (w.eval("EXBOOK.length")) { go("exbook"); $("[data-ebp]").click(); ok($$(".sa").length >= 1, "corrigé d’exercise book"); }
  console.log(errors.length ? errors.join("\n") : `UI OK — ${chs.length} chapitres, toutes les vues et interactions fonctionnent`);
  process.exitCode = errors.length ? 1 : 0;
  w.close();
})().catch(e => { console.log("CRASH", e.stack); process.exitCode = 1; });
