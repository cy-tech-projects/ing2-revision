/* Chapter {{NUM}} — {{TITLE}}
   Modèle d'un fichier chapitre. Schéma complet et exemples : references/architecture.md et references/content-standards.md.
   Matière bilingue : chaque texte est une paire ["English", "Français"] ou T("English", "Français").
   Matière en français : ["Texte", ""] ou T("Texte"). */
CHAPTERS.push({
  id: "ch{{NUM}}", num: {{NUM}}, title: "{{TITLE}}", fr: "{{FR}}",
  blurb: "Résumé du chapitre en une phrase (affiché sur l’accueil).",
  sections: [
    { id: "s1", t: "Section title", tf: "Titre de section", html: `
${UL(["<b>Term</b>: definition copied from the slides.", "<b>Terme</b> : définition des slides."])}
${FS(F("Formula", "X = Y / Z", ["What it means.", "Ce qu’elle signifie."]))}
${TRAP("Classic exam trap.", "Piège d’examen classique.")}
${VOC(["term", "terme"])}` }
  ],
  defs: [
    { s: "s1", t: ["Term", "Terme"], d: ["Definition from the slides.", "Définition des slides."] }
  ],
  formulas: [
    { n: ["Formula name", "Nom de la formule"], f: "X = Y / Z" }
  ],
  vocab: [["term", "terme"]],
  /* QCM : la 1re option est la bonne (mélangée à l'affichage). lv : 1 facile · 2 moyen · 3 difficile · 4 expert. e : explication en français. */
  qcm: [
    { lv: 2, s: "s1", q: ["Question?", "Question ?"], o: [["Right answer", "Bonne réponse"], ["Plausible wrong answer", "Fausse réponse plausible"], ["Another wrong answer", "Autre fausse réponse"], ["A third wrong answer", "Troisième fausse réponse"]], e: "Pourquoi la bonne réponse est juste et pourquoi chaque piège est faux." }
  ],
  /* type : def · explain · compare · calc · case · discuss. a : corrigé phrase par phrase. k : points clés attendus. */
  open: [
    { lv: 2, s: "s1", type: "explain", q: ["Explain …", "Expliquez …"], a: [["Model answer, sentence 1.", "Corrigé, phrase 1."]], k: [["key point", "point clé"]] }
  ],
  studies: [
    { lv: 2, t: ["Case title", "Titre du cas"], intro: `${P("Data of the case.", "Données du cas.")}`, steps: [{ q: ["Step question?", "Question de l’étape ?"], a: `${F("Result", "…")}` }] }
  ],
  exos: [] /* noms de générateurs définis dans js/gen.js */
});
