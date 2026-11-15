---
name: ing2-revision
description: Construire et améliorer la plateforme de révision ING2 (dépôt ing2-revision, Cloudflare Workers) — ajouter une matière ou un chapitre à partir des cours PDF, écrire fiches, flashcards, QCM sur 4 niveaux, questions ouvertes, études de cas et exercices générés, traduire les slides en français (ChX_slides_FR.pdf), vérifier et publier. Utilise ce skill dès qu'on travaille dans le dépôt ing2-revision ou qu'on parle de réviser une matière de l'ING2 / CY Tech Maths-Finance, de « faire le site de révision », d'ajouter un cours, des QCM, des questions d'examen, de traduire un chapitre, de préparer un partiel, même si le mot « skill » ou « plateforme » n'est pas prononcé.
---

# Plateforme de révision ING2

Une plateforme web statique (https://ing2-revision.simon-hamelin11.workers.dev) où chaque matière de l'ING2 Maths-Finance (CY Tech, FISA) a son site de révision : fiche de cours, flashcards, QCM, questions ouvertes, études de cas, exercices chiffrés générés à l'infini, examen blanc. Plusieurs étudiants y contribuent, chacun avec Claude Code : ce skill garantit que tout le monde produit la même qualité et le même format.

Le but est de **préparer le partiel**, pas de faire joli : le contenu doit coller au cours (formulations des slides), être concis, et être **difficile** — niveau ING2, c'est-à-dire master 1. Un étudiant qui réussit les QCM « Difficile » et « Expert » doit être prêt pour l'examen.

## Avant tout

1. Travaille depuis la racine du dépôt `ing2-revision`. Sous Windows, git refuse parfois le dossier (« dubious ownership ») : utilise `git -c safe.directory=<chemin> …` plutôt que de modifier la config globale.
2. Lis `references/architecture.md` avant de toucher au code ou de créer des fichiers de données : il donne la structure du dépôt, le schéma exact des données et les fonctions disponibles.
3. Lis `references/content-standards.md` avant d'écrire du contenu (fiches, QCM, questions) : c'est là qu'est défini le niveau attendu.
4. Les cours PDF restent **hors du dépôt** (droits d'auteur, taille) : demande où ils sont sur la machine (ex. `D:\ECOLE\<matière>\`).
5. Réponds à l'utilisateur en français, phrases simples ; il n'est pas développeur de métier.
6. Le site est protégé par un mot de passe (`gate.js`) : toute nouvelle page doit charger `gate.js`, et le mot de passe en clair ne doit jamais apparaître dans le dépôt (détails dans `references/collaboration.md`).

## Choisir le bon flux

| Demande | Flux |
|---|---|
| « Ajoute la matière X », « fais le site pour X » | A. Nouvelle matière |
| « Ajoute le chapitre N », « complète », « plus de QCM », « c'est trop facile » | B. Chapitre ou contenu |
| « Traduis le chapitre N », « slides en français » | C. Traduction des slides → `references/slides-translation.md` |
| Bug, nouvelle fonction du site, design | D. Moteur commun |
| « On travaille à plusieurs », « publie », « mets en ligne » | E. Collaboration et publication → `references/collaboration.md` |

## A. Nouvelle matière

1. **Lire tout le cours avant d'écrire.** Pour chaque PDF :
   `python .claude/skills/ing2-revision/scripts/pdf_course.py text cours.pdf cours.txt` puis `… images cours.pdf pages/` et regarde les pages (tableaux, graphiques et exemples chiffrés sont souvent des images). Note les définitions mot pour mot, les formules, les exemples chiffrés, les tableaux, les « quiz » et questions de synthèse des slides : ce sont les sujets d'examen probables. Lis aussi les TD / exercise books s'il y en a.
2. **Langue de l'examen.** Si l'examen est en anglais → matière **bilingue** : contenu en anglais (formulations des slides), traduction française au clic phrase par phrase, explications de QCM en français, page « Exam English ». Si l'examen est en français → option `--fr` : contenu en français, sans traduction. Demande-le si tu ne le sais pas : ça change tout le contenu.
3. **Créer le squelette :**
   `python .claude/skills/ing2-revision/scripts/new_subject.py new <slug> --name "Nom affiché" --sub "Révisions · CODE" [--fr] --chapters 1 2 3`
   Ça crée `<slug>/index.html` (config `SUBJECT`), `<slug>/js/gen.js`, un `data/chN.js` modèle par chapitre et une carte sur la page d'accueil. Complète ensuite dans `index.html` : `eyebrow`, `h1`, `intro`, `tape` (formules clés qui défilent), `search`.
4. **Écrire chaque chapitre** (flux B), un chapitre à la fois, en vérifiant après chacun.
5. **Vérifier et prévisualiser** (voir « Contrôles ») puis publier (flux E).

## B. Écrire ou enrichir un chapitre

Un chapitre = un fichier `data/chN.js` (schéma dans `references/architecture.md`). Pour l'ajouter à une matière existante :
`python .claude/skills/ing2-revision/scripts/new_subject.py chapter <slug> N --title "Titre" [--fr "Titre FR"]`

Ordre de rédaction recommandé, parce que chaque étape réutilise la précédente :
1. **sections** (la fiche) : une section par grande partie des slides, définitions et formules reprises du cours, exemples chiffrés du cours refaits en tableau, un `TRAP` (piège d'examen) quand il y en a un, un `VOC` (vocabulaire) par section en bilingue. Tout ajout absent des slides est marqué `${OFF}`.
2. **defs** : chaque terme défini dans les slides (formulation du cours).
3. **formulas** et **vocab**.
4. **qcm** : voir les règles de difficulté et d'équilibre dans `references/content-standards.md`. Volume visé : 25 à 60 par chapitre selon sa taille, répartis sur les 4 niveaux, au moins 20 % de Difficile + Expert chacun.
5. **open** : les questions de synthèse des slides en priorité, corrigé rédigé phrase par phrase, 3 à 5 points clés.
6. **studies** : chaque exemple chiffré du cours devient une étude de cas en étapes.
7. **exos** : un générateur dans `js/gen.js` par type de calcul du cours (voir le contrat dans `references/architecture.md`).

Si l'utilisateur dit « c'est trop facile » : relis les questions de niveau 1–2, transforme-en en questions à plusieurs étapes (calcul + interprétation, deux notions combinées, piège du cours), ajoute des distracteurs issus des erreurs classiques, et monte la part Difficile/Expert.

## C. Traduction des slides

Pour chaque chapitre d'une matière dont l'examen est en anglais, deux fichiers dans `<dossier du cours>/translation/` :
- `ChN_slides_FR.pdf` : les slides d'origine, le texte remplacé par le français, titres gardés en anglais ;
- `ChN_traduction_FR.pdf` : un document propre, slide par slide.

La méthode et les outils (`pdf_course.py blocks`, `pdf_overlay.py`, `html_to_pdf.py`) sont dans `references/slides-translation.md`. Ces PDF restent hors du dépôt.

## D. Moteur commun

Toutes les matières (sauf `equity/`, ancien moteur autonome) partagent `engine/app.js`, `engine/helpers.js` et `engine/style.css`. Une modification du moteur touche **toutes** les matières : après un changement, lance les contrôles sur chaque dossier de matière. Garde le site statique (pas de build, pas de framework) : il doit s'ouvrir en double-cliquant sur `index.html` et être servi tel quel par Cloudflare (aucune commande de build).

## Contrôles (obligatoires avant de dire « c'est fini »)

```bash
node .claude/skills/ing2-revision/scripts/check_data.js <slug>          # structure, générateurs, équilibre des QCM
node .claude/skills/ing2-revision/scripts/check_data.js <slug> --long   # liste les QCM où la bonne réponse est la plus longue
npm install --prefix .claude/skills/ing2-revision/scripts               # une seule fois (jsdom)
node .claude/skills/ing2-revision/scripts/ui_test.js <slug>             # clique partout dans un navigateur simulé
```

`check_data.js` échoue si la bonne réponse est la plus longue dans plus de 30 % des QCM : c'est le défaut que les étudiants repèrent tout de suite (« quand je ne sais pas, je prends la plus longue »). Corrige en **allongeant un distracteur plausible**, pas en appauvrissant la bonne réponse. Regarde aussi une capture de la page (Edge/Chrome headless `--screenshot`) pour vérifier le rendu.

## Pour finir une tâche

Dis à l'utilisateur, en quelques lignes : ce qui a été ajouté (chapitres, nombre de QCM par niveau, questions, études, exercices), le résultat des contrôles, ce qui reste à faire ou à vérifier (ex. une slide illisible, un point du cours ambigu), et si c'est publié ou non. Si tu as ajouté du contenu hors slides, dis-le.
