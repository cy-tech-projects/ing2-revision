# Niveau et qualité du contenu

Public : étudiants d'ING2 Maths-Finance (CY Tech, alternance) — niveau master 1. Ils connaissent les maths (probas, actualisation, optimisation) ; ce qui leur manque, c'est le cours précis et l'entraînement au format examen. Un contenu trop facile ne sert à rien : ils l'ont déjà lu.

## 1. Fidélité au cours

- Les définitions, énoncés de théorèmes et phrases clés reprennent **la formulation des slides** (c'est ce que l'examen attend). En bilingue, l'anglais est celui des slides ; la traduction est naturelle, pas mot à mot.
- Chaque exemple chiffré des slides est refait (fiche + étude de cas) avec les mêmes chiffres, et ses résultats sont vérifiés par le calcul.
- Ce qui ne vient pas des slides (manuel, connaissance générale) est marqué `${OFF}` dans la fiche et signalé dans l'explication. N'invente jamais un chiffre « du cours ».
- Concis : une idée par puce, pas de remplissage, pas de phrases « IA » creuses (« Il est essentiel de noter que… »). La fiche doit s'apprendre.

## 2. Les 4 niveaux de QCM

| Niveau | Ce que la question teste | Exemple (Corporate Finance) |
|---|---|---|
| 1 Facile | restituer une définition ou un énoncé du cours | « Which statement is MM Proposition I? » |
| 2 Moyen | appliquer une notion, distinguer deux notions proches, calcul en une étape | « r_U = 15 %, r_D = 5 %, D = E. What is r_E? » |
| 3 Difficile | raisonner en plusieurs étapes, calcul en 2–3 étapes, déjouer un piège classique | « Borrows $700: what is the equity worth? » (piège 1000 − 735) |
| 4 Expert | combiner plusieurs notions ou chapitres, calcul complet, nuance fine | « Gladstone with 25 % bankruptcy costs: value of the debt? » |

Répartition visée par chapitre : environ 20 % / 35 % / 25 % / 20 %. En dessous de 20 % d'Expert, le chapitre est trop facile.

## 3. Écrire un bon QCM

- **Distracteurs plausibles** : chacun correspond à une erreur réelle d'étudiant — mauvaise formule (D/V au lieu de D/E), oubli d'une étape (pas d'actualisation, intérêts oubliés), confusion de deux notions proches (coût direct / indirect, Chapter 7 / 11, ex-date / record date), inversion du sens. Pas de réponse absurde qui s'élimine toute seule.
- **Longueurs équilibrées** : la bonne réponse ne doit pas être la plus longue ni la plus nuancée. Écris d'abord les 4 options, puis allonge un ou deux distracteurs avec une précision plausible (« …, as long as the debt remains risk free »). `check_data.js --long` liste les cas à corriger ; viser ≤ 25 % de QCM où la bonne réponse est la plus longue.
- Évite « all of the above », « none of the above », les doubles négations et les formulations ambiguës.
- Pour un calcul, les distracteurs sont les résultats des erreurs classiques (calculés, pas inventés).
- **Explication `e`, en français** : pourquoi la bonne réponse est juste, avec le calcul, puis ce qui piège dans les autres options. Cite la phrase du cours quand c'est une définition.

Exemple de bon QCM (niveau 3) :
```js
{ lv: 3, s: "debt", q: ["In perfect capital markets, what price should the levered equity (D = $500) sell for?", "En marchés parfaits, à quel prix les actions endettées (D = 500 $) doivent-elles se vendre ?"],
  o: [["$500", "500 $"], ["$543.48", "543,48 $"], ["$595.24", "595,24 $"], ["$625.00", "625,00 $"]],
  e: "E = V − D = 1 000 − 500 = 500 $. 543,48 = 625/1,15 : on actualise le flux espéré au mauvais taux (les actions endettées exigent 25 %). 595,24 = 625/1,05." }
```

## 4. Questions ouvertes

- Priorité aux questions de synthèse et « discussion » des slides : ce sont les sujets probables.
- Types : `def`, `explain`, `compare`, `calc`, `case`, `discuss`. Varier les niveaux.
- Corrigé `a` : 2 à 4 paragraphes courts, rédigés **comme l'étudiant doit les écrire à l'examen** (définition du cours → mécanisme → chiffres → conclusion). En bilingue, le corrigé est en anglais avec traduction.
- Points clés `k` : 3 à 5 éléments vérifiables que le correcteur attend.

## 5. Études de cas et exercices

- Une étude de cas reprend un exemple du cours ou d'un TD et le découpe en 2 à 6 étapes ; chaque réponse montre le calcul (`F(...)`, `TBL(...)`) et une phrase d'interprétation.
- Les générateurs d'exercices couvrent chaque type de calcul du chapitre (au moins 2 par chapitre calculatoire) ; énoncé réaliste, solution en étapes, rappel de la phrase clé du cours.

## 6. Volume indicatif par chapitre

| Taille du chapitre | Définitions | QCM | Questions ouvertes | Études | Générateurs |
|---|---|---|---|---|---|
| court (≤ 20 slides) | 6–12 | 15–25 | 3–4 | 2 | 1–2 |
| moyen | 10–18 | 30–45 | 6–9 | 3 | 2–4 |
| long (≥ 50 slides) | 15–25 | 45–60 | 8–12 | 4–5 | 3–5 |

La qualité prime sur le volume : mieux vaut 30 QCM justes et durs que 60 faciles.

## 7. Interface et langue

- Interface (boutons, consignes, explications) en français.
- Matière bilingue : tout le contenu de cours en anglais + traduction au clic (pas un site entièrement traduit), explications de QCM en français, termes anglais en italique dans le français quand c'est utile.
- Matière française : tout en français, paires `["texte", ""]`.
