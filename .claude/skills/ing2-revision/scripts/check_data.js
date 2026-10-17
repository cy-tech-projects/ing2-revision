// Vérifie les données d'une matière : structure (QCM, définitions, questions ouvertes, études de cas, exercice books),
// générateurs d'exercices (300 tirages chacun : pas de NaN / undefined), et équilibre des QCM.
// Usage : node check_data.js <dossier-de-la-matière> [--long]
//   --long : liste les QCM où la bonne réponse (1re option) est plus longue que toutes les autres de plus de 4 caractères.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.resolve(process.argv[2] || ".");
const showLong = process.argv.includes("--long");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
let code = "";
for (const m of html.matchAll(/<script(?: src="([^"]+)")?>([\s\S]*?)<\/script>/g)) {
  if (m[1]) { if (m[1].includes("app.js") || m[1].includes("gate.js")) continue; const p = path.join(root, m[1]); if (fs.existsSync(p)) code += "\n" + fs.readFileSync(p, "utf8"); else console.log("FICHIER MANQUANT :", m[1]); }
  else code += "\n" + m[2];
}
code += "\n;globalThis.__C = CHAPTERS; globalThis.__G = GEN; globalThis.__E = EXBOOK; globalThis.__S = (typeof SUBJECT !== 'undefined' ? SUBJECT : {});";
const ctx = { console, Math, Number, String, Array, Object, JSON };
vm.createContext(ctx);
vm.runInContext(code, ctx);
const C = ctx.__C, G = ctx.__G, BI = !!ctx.__S.bilingual;
let errs = 0;
const bad = (...a) => { errs++; console.log("✗", ...a); };
// une paire [texte, traduction] ; en matière française la traduction peut être vide
const isPair = p => Array.isArray(p) && p.length === 2 && typeof p[0] === "string" && typeof p[1] === "string" && p[0] && (!BI || p[1]);
let totLong = 0, totQ = 0, totStrict = 0;
for (const ch of C) {
  const secs = new Set(ch.sections.map(s => s.id));
  if (!ch.id || ch.num == null || !ch.title) bad(ch.id, "id / num / title manquant");
  ch.sections.forEach(s => { if (/undefined|NaN/.test(s.html)) bad(ch.id, "section", s.id, "contient undefined/NaN"); });
  (ch.defs || []).forEach((d, i) => { if (!isPair(d.t) || !isPair(d.d)) bad(ch.id, "définition", i); if (!secs.has(d.s)) bad(ch.id, "définition", i, "section inconnue", d.s); });
  let longN = 0;
  (ch.qcm || []).forEach((q, i) => {
    const tag = `${ch.id} QCM #${i} « ${(q.q && q.q[0] || "").slice(0, 60)} »`;
    if (!isPair(q.q)) bad(tag, "question");
    if (!Array.isArray(q.o) || q.o.length !== 4 || !q.o.every(isPair)) { bad(tag, "il faut 4 options [texte, traduction]"); return; }
    if (!q.e) bad(tag, "explication manquante");
    if (!secs.has(q.s)) bad(tag, "section inconnue", q.s);
    if (![1, 2, 3, 4].includes(q.lv)) bad(tag, "niveau lv doit valoir 1 à 4");
    if (new Set(q.o.map(o => o[0])).size !== 4) bad(tag, "options en double");
    const L = q.o.map(o => o[0].length), mx = Math.max(...L.slice(1));
    if (L[0] > mx) totStrict++;
    if (L[0] > mx + 4) { longN++; if (showLong) console.log(`  plus longue : ${ch.id} #${i} (${L[0]} vs ${L.slice(1).join("/")}) ${q.q[0].slice(0, 70)}`); }
  });
  (ch.open || []).forEach((o, i) => { if (!isPair(o.q) || !o.a.every(isPair) || !o.k.every(isPair)) bad(ch.id, "question ouverte", i); if (!secs.has(o.s)) bad(ch.id, "question ouverte", i, "section inconnue"); });
  (ch.studies || []).forEach((t, i) => { if (!isPair(t.t) || !t.steps || !t.steps.length) bad(ch.id, "étude de cas", i); (t.steps || []).forEach((s, k) => { if (/undefined|NaN/.test(s.a)) bad(ch.id, "étude", i, "étape", k); }); });
  (ch.exos || []).forEach(k => { if (!G[k]) bad(ch.id, "générateur introuvable dans js/gen.js :", k); });
  const lv = [1, 2, 3, 4].map(l => (ch.qcm || []).filter(q => q.lv === l).length);
  totLong += longN; totQ += (ch.qcm || []).length;
  console.log(`${ch.id} : ${ch.sections.length} sections · ${(ch.defs || []).length} déf · ${(ch.qcm || []).length} QCM [facile ${lv[0]}, moyen ${lv[1]}, difficile ${lv[2]}, expert ${lv[3]}] · bonne réponse nettement la plus longue : ${longN} · ${(ch.open || []).length} ouvertes · ${(ch.studies || []).length} études · ${(ch.exos || []).length} exos`);
}
for (const [k, f] of Object.entries(G)) {
  for (let n = 0; n < 300; n++) {
    let g; try { g = f(); } catch (e) { bad("générateur", k, "plante :", e.message); break; }
    const s = JSON.stringify(g);
    if (/undefined|NaN|Infinity/.test(s) || (g.kind === "num" && !isFinite(g.answer)) || (g.kind === "choice" && (g.answer < 0 || g.answer >= g.choices.length))) { bad("générateur", k, s.slice(0, 300)); break; }
  }
}
ctx.__E.forEach((x, i) => { if (!isPair(x.t) || !x.parts.every(p => isPair(p.q) && p.a)) bad("exercise book", i); });
if (totQ) console.log(`Bonne réponse strictement la plus longue : ${Math.round(100 * totStrict / totQ)} % des QCM (cible ≤ 25 %).`);
if (totQ && totStrict / totQ > 0.3) bad("trop de QCM où la bonne réponse est la plus longue : relance avec --long et allonge des distracteurs");
console.log(errs ? `${errs} problème(s)` : "OK — aucun problème");
process.exitCode = errs ? 1 : 0;
