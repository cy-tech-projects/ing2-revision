# Travailler à plusieurs et publier

## Rejoindre le projet (une fois par personne)

1. Être ajouté comme collaborateur du dépôt GitHub `Simonhamel1/ing2-revision` (le propriétaire le fait dans Settings → Collaborators).
2. Cloner : `git clone git@github.com:Simonhamel1/ing2-revision.git` puis ouvrir Claude Code **dans ce dossier** (`cd ing2-revision` puis `claude`). Le skill est dans `.claude/skills/ing2-revision/` : Claude Code le charge automatiquement pour toute session lancée dans le dépôt, rien à installer.
3. Prérequis machine : Node.js (tests), Python 3 + `pip install pymupdf` (lecture et traduction des PDF), Edge ou Chrome (captures, PDF). Puis `npm install --prefix .claude/skills/ing2-revision/scripts`.
4. Windows, disque externe ou réseau : si git répond « dubious ownership », lancer les commandes avec `git -c safe.directory=<chemin du dépôt> …`.

## Se répartir le travail sans conflits

- **Une personne = une matière ou un chapitre à la fois.** Un chapitre est un seul fichier (`<matière>/data/chN.js`) : deux personnes sur deux chapitres différents ne se gênent jamais.
- Les fichiers partagés (`engine/*`, `index.html` de l'accueil, `index.html` d'une matière) se modifient en petites étapes, et on prévient les autres.
- Avant de commencer : `git pull` sur `main`.

## Proposer une contribution

1. Créer une branche : `git checkout -b <matière>-<sujet>` (ex. `econometrie-ch3`, `cf-plus-de-qcm-ch16`).
2. Faire le travail, puis lancer les contrôles (`check_data.js`, `ui_test.js`) : ils doivent passer.
3. Commit avec un message clair en français ou en anglais (« Ajoute le chapitre 3 d'économétrie : 32 QCM, 6 questions ouvertes »).
4. `git push -u origin <branche>` puis ouvrir une pull request : `gh pr create --fill`. Dans la description : ce qui est ajouté, le résultat des contrôles, ce qui reste à relire.
5. Un autre membre relit : exactitude par rapport au cours, difficulté (les QCM « Expert » sont-ils vraiment durs ?), fautes. Puis « Merge ».

Claude ne pousse sur `main`, ne merge et ne publie que si l'utilisateur le demande explicitement.

## Publication

- Le site est publié par GitHub Actions (`.github/workflows/jekyll-gh-pages.yml`) à chaque push sur `main` ; compter 1 à 2 minutes. Suivi : `gh run list --limit 3` puis `gh run watch <id>`.
- Le site publié est **public**, même si le dépôt est privé : n'importe qui avec le lien peut le lire.
- Ne pas versionner les cours PDF, les slides traduites ni les captures de slides : ils restent sur la machine de chacun (droits d'auteur, taille du dépôt). Les corrigés de TD dont l'énoncé porte une mention « ne pas diffuser » ne sont publiés que si le propriétaire du dépôt l'a décidé (c'est le cas pour les exercise books de Corporate Finance).

## Ajouter une nouvelle personne à une discussion Claude Code

Chacun travaille dans sa propre session Claude Code sur son clone du dépôt. Pour reprendre le travail de quelqu'un : `git pull`, puis demander à Claude « lis le skill ing2-revision et continue le chapitre N de <matière> » ; le contexte utile est dans le dépôt (données, skill), pas dans l'historique de discussion.
