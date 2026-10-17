/* Moteur ING2 — aides partagées par toutes les matières.
   Chargé AVANT les fichiers data/*.js et js/gen.js de la matière.
   Matière bilingue (examen en anglais) : T(en, fr) affiche l'anglais, la traduction apparaît au clic.
   Matière en français : T(texte) ou T(texte, "") affiche juste le texte. */
const CHAPTERS = [];
const EXBOOK = [];
const GEN = {};

/* ===================== contenu des fiches ===================== */
const T = (en, fr) => fr ? `<span class="t" tabindex="0">${en}<span class="fr" lang="fr">${fr}</span></span>` : en;
const P = (en, fr) => `<p>${T(en, fr)}</p>`;
/* UL([en, fr], [en, fr, [[en, fr], …]]) : liste à puces, sous-liste en 3e élément ; une simple chaîne marche aussi */
const LI = it => `<li>${Array.isArray(it) ? T(it[0], it[1]) + (it[2] ? UL(...it[2]) : "") : it}</li>`;
const UL = (...items) => `<ul>${items.map(LI).join("")}</ul>`;
const OL = (...items) => `<ol>${items.map(LI).join("")}</ol>`;
const FRAC = (n, d) => `<span class="frac"><span>${n}</span><span>${d}</span></span>`;
/* F(label, formule, [noteEN, noteFR] | "note") */
const F = (label, body, note) => `<div class="formula">${label ? `<span>${label}</span>` : ""}${body}${note ? `<small>${Array.isArray(note) ? T(note[0], note[1]) : note}</small>` : ""}</div>`;
const FS = (...f) => `<div class="formulas">${f.join("")}</div>`;
/* NOTE(titre, contenu, classe "" | "up" | "down" | "amber") — titre en français */
const NOTE = (title, body, cls = "") => `<div class="note ${cls}">${title ? `<b>${title}</b>` : ""}${body}</div>`;
const TRAP = (en, fr) => NOTE("Piège d’examen", T(en, fr), "down");
const KEY = (en, fr) => NOTE("À retenir", T(en, fr), "up");
const VOC = (...pairs) => `<div class="voc">${pairs.map(([e, f]) => `<div><b>${e}</b><span>${f}</span></div>`).join("")}</div>`;
const OFF = `<span class="offslide" title="Complément absent des slides (manuel ou connaissance générale)">hors slides</span>`;
/* Encadrés mathématiques (matières en LaTeX) : DEF / THM / PROP / LEM / REM / METH(titre, contenu) ;
   PROOF(contenu[, titre]) = démonstration repliée, à déplier au clic. */
const BOX = (kind, label) => (title, body) => `<div class="mbox ${kind}"><div class="mbox-h">${label}${title ? " — " + title : ""}</div>${body}</div>`;
const DEF = BOX("def", "Définition"), THM = BOX("thm", "Théorème"), PROP = BOX("prop", "Proposition"), LEM = BOX("prop", "Lemme"), REM = BOX("rem", "Remarque"), METH = BOX("meth", "Méthode");
const PROOF = (body, title = "Démonstration") => `<details class="proof"><summary>${title}</summary><div>${body}</div></details>`;
/* TBL(entêtes, lignes, indice de la 1re colonne numérique ; 9 = aucune) */
const TBL = (head, rows, numFrom = 1) => `<div class="tablewrap"><table><tr>${head.map((h, i) => `<th class="${i >= numFrom ? "n" : ""}">${h}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map((c, i) => `<td class="${i >= numFrom ? "n" : ""}">${c}</td>`).join("")}</tr>`).join("")}</table></div>`;

/* ===================== outils pour les exercices générés (js/gen.js) ===================== */
const fmtN = (x, d = 2) => Number(x).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const fmt0 = x => fmtN(x, 0);
const pctS = (x, d = 1) => fmtN(x * 100, x * 100 % 1 ? d : 0) + "%";
const rndf = (a, b) => a + Math.random() * (b - a);
const rint = (a, b) => Math.floor(rndf(a, b + 1));
const pick = arr => arr[Math.floor(Math.random() * arr.length)];
const rnd2 = (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d;
const nd = x => (Math.abs(x - Math.round(x)) < 1e-9 ? 0 : 2);
const dl = x => "$" + fmtN(x, nd(x));
const dm = (x, d) => "$" + fmtN(x, d === undefined ? nd(x) : d) + " million";
const S2 = (en, fr) => `<p>${T(en, fr)}</p>`;
const tab = (head, rows) => `<div class="tablewrap"><table class="datatable"><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</table></div>`;
