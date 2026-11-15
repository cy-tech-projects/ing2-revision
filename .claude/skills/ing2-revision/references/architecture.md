# Architecture de la plateforme

## Sommaire
1. Structure du dépôt
2. Une matière : index.html et SUBJECT
3. Schéma d'un fichier chapitre
4. Fonctions d'aide (engine/helpers.js)
5. Exercices générés (js/gen.js)
6. Fichiers optionnels : english.js, exbook.js
7. Fonctionnement du moteur (routes, sauvegarde)

## 1. Structure du dépôt

```
ing2-revision/
├── index.html              page d'accueil : une carte par matière (+ redirection des anciens liens Equity)
├── gate.js                 écran de mot de passe, chargé en premier par toutes les pages (voir collaboration.md)
├── robots.txt              interdit l'indexation
├── engine/                 moteur commun à toutes les matières
│   ├── app.js              vues, navigation, QCM, flashcards, examen, sauvegarde
│   ├── helpers.js          fonctions pour écrire les données (T, P, UL, F…) + outils des générateurs
│   └── style.css           tout le style (clair / sombre)
├── corporate-finance/      matière bilingue (référence à imiter)
│   ├── index.html          config SUBJECT + liste des scripts
│   ├── data/chN.js         un fichier par chapitre ; english.js ; exbook.js
│   └── js/gen.js           générateurs d'exercices de la matière
├── equity/                 ancien site autonome (son propre moteur, contenu en français) — ne pas le migrer sans demande
├── .claude/skills/ing2-revision/   ce skill
├── wrangler.jsonc          déploiement Cloudflare Workers (site statique) à chaque push sur main
└── .assetsignore           fichiers du dépôt à ne pas publier (.claude, .git, CLAUDE.md…)
```

Site 100 % statique : pas de build. Chaque `index.html` s'ouvre en local par double-clic et sur Cloudflare.

## 2. Une matière : index.html et SUBJECT

`index.html` charge, dans cet ordre : `../engine/style.css`, le bloc de config `SUBJECT`, `../engine/helpers.js`, les `data/*.js`, `js/gen.js`, `../engine/app.js`. L'ordre des `data/chN.js` = l'ordre des chapitres dans le menu.

```js
const SUBJECT = {
  key: "cf-revision-v1",      // clé de sauvegarde localStorage, UNIQUE par matière (sinon deux matières mélangent leur progression)
  name: "Corporate Finance",  // titre d'onglet et menu
  bilingual: true,            // true = contenu anglais + traduction au clic ; false = contenu français seul
  eyebrow: "…", h1: "… <em>mot en couleur</em> …", intro: "…",   // bandeau de l'accueil de la matière
  tape: ["V^L = V^U", …],     // formules qui défilent sur l'accueil ([] pour ne rien afficher)
  search: "ex. …",            // exemple dans la barre de recherche
  exbook: { title: "…", sub: "…" }   // titre de la page des corrigés (si data/exbook.js existe)
};
```

Changer `key` efface la progression des utilisateurs : ne le fais que si le contenu change complètement (ex. `-v2`).

## 3. Schéma d'un fichier chapitre

Toutes les chaînes « traduisibles » sont des paires `[texte, traduction]`. En matière française, mets `["texte", ""]`.

```js
CHAPTERS.push({
  id: "ch14", num: 14,                 // id unique dans la matière, utilisé dans les URL (#ch14-qcm)
  title: "Capital Structure in a Perfect Market", fr: "La structure du capital en marché parfait",  // fr : "" en matière française
  blurb: "Résumé en français, une phrase.",
  sections: [ { id: "mm1", t: "Titre EN", tf: "Titre FR", html: `…HTML construit avec les fonctions d'aide…` } ],
  defs:     [ { s: "mm1", t: ["Term", "Terme"], d: ["Definition", "Définition"] } ],          // s = id de section
  formulas: [ { n: ["Name", "Nom"], f: "HTML de la formule", d: ["note", "note"] /* optionnel */ } ],
  vocab:    [ ["english term", "terme français"] ],                                         // page Exam English
  qcm:      [ { lv: 1-4, s: "mm1", q: ["Q", "Q FR"], o: [[bonne], [faux], [faux], [faux]], e: "explication FR" } ],
  open:     [ { lv, s, type: "def|explain|compare|calc|case|discuss", q: [..], a: [[phrase EN, FR], …], k: [[point clé EN, FR], …], ctx: "HTML optionnel" } ],
  studies:  [ { lv, t: ["Titre", "Titre FR"], intro: `HTML`, steps: [ { q: ["Question", "FR"], a: `HTML de la réponse` } ] } ],
  exos:     ["levret", "mm2"]          // noms de générateurs de js/gen.js
});
```

Règles qui comptent pour le moteur :
- QCM : **la 1re option est toujours la bonne** (le moteur mélange à l'affichage) ; exactement 4 options ; `e` explique la bonne réponse ET pourquoi les pièges sont faux.
- `s` doit exister dans `sections` (sinon le filtre par section casse) ; le contrôle le vérifie.
- Pas de backtick non échappé dans les chaînes entre backticks ; utilise l'apostrophe typographique `’` dans le texte pour éviter les soucis de guillemets.

## 4. Fonctions d'aide (engine/helpers.js)

| Fonction | Rendu |
|---|---|
| `T(en, fr)` | phrase ; en bilingue, la traduction s'affiche au clic. `T(texte)` en matière française |
| `P(en, fr)` | paragraphe `<p>` traduisible |
| `UL([en, fr], [en, fr, [[sous-puce], …]], "html brut")` / `OL(…)` | listes (3e élément = sous-liste) |
| `F(label, formule, [noteEN, noteFR])` / `FS(F(…), F(…))` | encadré de formule / groupe de formules |
| `FRAC(num, den)` | fraction verticale dans une formule ; indices et exposants : `<sub>`, `<sup>` |
| `TBL(entêtes, lignes, colNum)` | tableau ; colonnes à partir de `colNum` alignées à droite en chasse fixe (`9` = aucune) |
| `NOTE(titreFR, html, "" \| "up" \| "down" \| "amber")` | encadré (exemple du cours, définition clé…) |
| `KEY(en, fr)` / `TRAP(en, fr)` | « À retenir » / « Piège d'examen » |
| `VOC([en, fr], …)` | bloc vocabulaire en bas de section |
| `OFF` | badge « hors slides » à placer à côté d'un ajout qui ne vient pas du cours |

Notation mathématique : le moteur met en forme le texte à l’affichage (`mathify` dans `engine/app.js`), dans toutes les vues (fiche, QCM, corrigés, exercices). On peut donc écrire en texte simple :
- `TestScore^`, `ln(P)^` → chapeau large sur le mot (valeur prédite) ;
- `β_1`, `X_1i`, `s_YZ`, `σ²_X`, `β_1,0` → indices ; `V^U`, `e^0.5`, `10^−3`, `β̂_1^TSLS` → exposants ;
- `deny^ = −0.080 + 0.604 P/I, SEs (0.032) (0.098)` → équation estimée avec l’erreur type sous chaque coefficient (autant d’erreurs types que de termes, sinon rien n’est changé) ;
- dans un encadré `F(...)` ou une cellule numérique, ` - ` devient un vrai signe moins.
Les lettres à chapeau (`β̂`, `X̂`) et les formules utilisent la police mathématique Noto Sans Math, et les chiffres ne sont plus barrés. Le texte dans `<code>` n’est jamais modifié (noms de variables STATA comme `expn_stu`).

Des schémas simples peuvent être dessinés en SVG inline (voir la figure 15.1 de `corporate-finance/data/ch15.js`) avec les classes `ax`, `gl`, `lbl`, `lblk`, `c1`, `c2`, `c3`, `dash`, `bA`…`bD`, qui suivent le thème clair/sombre.

### Matières mathématiques : LaTeX et mode train (exemple : `calcul-stochastique/`)

- `SUBJECT.latex: true` : tout le texte mathématique s’écrit en LaTeX, `$…$` en ligne et `$$…$$` centré, rendu par KaTeX (`engine/vendor/katex/`, chargé dans l’`index.html` de la matière avant `helpers.js`). `mathify` n’est alors pas utilisé. Macros communes : `\E \P \Q \R \N \F \Var \Cov \Corr \1 \dd \indep \Norm \eps` ; macros propres à la matière dans `SUBJECT.macros`.
- Dans les fichiers de données, écrire le contenu avec `const R = String.raw;` et des gabarits ``R`…` `` (les `\` restent intacts). Jamais de `<` brut dans une formule : `\lt`, `\le` (le HTML lirait `<t` comme une balise). Ne pas commencer une formule par `{` juste après `$` (`${` est une interpolation JS).
- Encadrés : `DEF / THM / PROP / LEM / REM / METH(titre, html)` et `PROOF(html[, titre])` (démonstration repliée).
- Dans le formulaire et le mode train, une formule `$$A,\quad B$$` est coupée aux `\quad` de premier niveau pour passer à la ligne sur téléphone.
- Vérifier que toutes les formules compilent : un script qui passe chaque `$…$` dans `katex.renderToString(…, { throwOnError: true })` (voir l’historique de `calcul-stochastique`).
- `SUBJECT.train: true` : vue `#train` (« Mode train ») : sessions de 10, 20 ou 40 cartes, une à la fois, boutons en bas d’écran ; cartes = formules, définitions/théorèmes, questions ouvertes (démonstrations), études de cas pas à pas, QCM. Les cartes ratées reviennent d’abord, puis les jamais vues, puis les plus anciennes ; la session en cours est sauvegardée (`S.trs`), les résultats alimentent la progression des autres onglets.
- Hors connexion : `calcul-stochastique/sw.js` (service worker, réseau d’abord puis cache) + `manifest.json` (ajout à l’écran d’accueil). Ajouter tout nouveau fichier de données dans la liste `PRECACHE` de `sw.js` et changer `VERSION`.
- `SUBJECT.exbook.nav` : libellé du lien de la page des corrigés (ex. « Annales corrigées »).

## 5. Exercices générés (js/gen.js)

```js
Object.assign(GEN, {
  monExo() {
    const r = pick([0.04, 0.05]), C = rint(100, 900), pv = C / (1 + r);   // tirer des données réalistes
    return {
      title: ["Present value", "Valeur actuelle"],
      html: S2("You receive … What is it worth today?", "Vous recevez … Combien cela vaut-il aujourd’hui ?"),
      kind: "num", answer: pv, unit: "$",                  // ou kind: "choice", choices: [[en, fr], …], answer: index
      sol: F("PV", `${fmt0(C)} / ${fmtN(1 + r)} = <b>${dl(pv)}</b>`, ["Why.", "Pourquoi."])
    };
  }
});
```

- Réponse numérique acceptée à 1 % près (virgule ou point).
- Outils : `fmtN(x, d)`, `fmt0`, `pctS(0.05)` → « 5% », `rndf`, `rint`, `pick`, `rnd2`, `dl(x)` → « $1,250 », `dm(x)` → « $12.5 million », `S2(en, fr)` paragraphe, `tab(entêtes, lignes)` tableau de données.
- Choisis les tirages pour que l'exercice ait toujours un sens (ex. dette sans risque : montant dû < pire flux) ; `check_data.js` tire 300 fois chaque générateur et refuse NaN/undefined.
- Un exercice reproduit un calcul du cours ; la solution suit la méthode du cours, étape par étape.

## 6. Fichiers optionnels

- `data/english.js` (matières bilingues) : `const ENGLISH = { tips: "HTML", phrases: [ { g: "Groupe", items: [[en, fr], …] } ] }` → page « Exam English » (méthode de rédaction, tournures, vocabulaire de tous les chapitres). Copie celle de Corporate Finance et adapte les exemples.
- `data/exbook.js` : corrigés de TD / exercise books → page dédiée. `EXBOOK.push({ id: "14.1", ch: "ch14", t: [..], stmt: "HTML (énoncé résumé)", parts: [ { q: [..], a: "HTML" } ] })`.

## 7. Fonctionnement du moteur

- Routes (hash) : `#home`, `#<chapitre>-cours|defs|qcm|open|etudes|exos`, `#formulas`, `#english`, `#exbook`, `#exam`, `#errors`.
- Sauvegarde : `localStorage[SUBJECT.key]` (QCM réussis, flashcards, brouillons, erreurs…). Rien n'est envoyé nulle part.
- Les identifiants de QCM sont leur position (`ch14q12`) : insérer un QCM au milieu décale la progression enregistrée des suivants. Ajoute plutôt les nouveaux QCM **à la fin** de la liste du chapitre.
