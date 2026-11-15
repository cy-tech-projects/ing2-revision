# ing2-revision

Plateforme de révision des matières de l'ING2 Maths-Finance (CY Tech), publiée sur Cloudflare Workers (https://ing2-revision.simon-hamelin11.workers.dev) à chaque push sur `main` ; config dans `wrangler.jsonc`, fichiers non publiés dans `.assetsignore`.

Pour toute tâche dans ce dépôt (nouvelle matière, chapitre, QCM, traduction de slides, correction du site, publication), utilise le skill **ing2-revision** (`.claude/skills/ing2-revision/SKILL.md`) : il décrit l'architecture, le niveau attendu (master 1, pas trop facile), les contrôles à lancer et la façon de travailler à plusieurs.

- Matières : `corporate-finance/`, `econometrics/`, `calcul-stochastique/` (moteur commun `engine/` ; calcul stochastique = tout en LaTeX + mode train + hors connexion), `equity/` (ancien moteur autonome).
- Contrôles avant de conclure : `node .claude/skills/ing2-revision/scripts/check_data.js <matière>` et `node .claude/skills/ing2-revision/scripts/ui_test.js <matière>`.
- Les cours PDF ne vont pas dans le dépôt.
- Réponses à l'utilisateur en français.
