# Révisions ING2

Plateforme web de révision des matières de l'ING2 Maths-Finance (FISA) de CY Tech, avec un site par matière.
Elle est publiée sur Cloudflare Workers à chaque push sur `main`, derrière un mot de passe donné aux étudiants de la promo.

## Matières

| Matière | Contenu |
|---|---|
| Equity Markets & Trading Strategies | Marchés actions, valorisation, analyse technique et fondamentale, stratégies de trading. En français et en anglais. |
| Corporate Finance | Structure du capital, Modigliani-Miller, dette et impôts, détresse financière, politique de distribution. Cours en anglais, avec la traduction de chaque phrase au clic. |
| Econometrics | Régression simple et multiple, tests F, données de panel, probit/logit, variables instrumentales. Cours en anglais, avec la traduction au clic. |
| Calcul stochastique | Mouvement brownien, martingales, intégrale d'Itô, Black-Scholes, Girsanov. Formules en LaTeX (KaTeX), mode train et utilisation hors connexion. |

Chaque matière propose une fiche de cours, des flashcards, des QCM sur 4 niveaux, des questions ouvertes, des études de cas, des exercices chiffrés générés à l'infini et un examen blanc. La progression est enregistrée dans le navigateur.

## Lancer en local

Le site est entièrement statique, sans build : ouvrir `index.html` dans un navigateur suffit.

## Structure

```
index.html            accueil : une carte par matière
gate.js               écran de mot de passe chargé par toutes les pages
engine/               moteur commun (vues, QCM, flashcards, examen, sauvegarde, style)
corporate-finance/    une matière = index.html (config) + data/chN.js (un fichier par chapitre) + js/gen.js (exercices générés)
econometrics/
calcul-stochastique/
equity/               ancien site autonome, avec son propre moteur
```

## Contribuer

Le format des chapitres, le niveau attendu et les scripts (nouvelle matière, nouveau chapitre, extraction des PDF de cours) sont décrits dans le skill Claude Code `.claude/skills/ing2-revision/`. Avant de pousser, lancer les contrôles :

```bash
npm install --prefix .claude/skills/ing2-revision/scripts   # une seule fois (jsdom)
node .claude/skills/ing2-revision/scripts/check_data.js <matière>
node .claude/skills/ing2-revision/scripts/ui_test.js <matière>
```

Les cours PDF des professeurs ne sont pas dans le dépôt.
