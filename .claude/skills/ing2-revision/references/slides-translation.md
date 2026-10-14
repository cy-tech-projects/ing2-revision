# Traduire les slides d'un chapitre en français

Pour les matières dont l'examen est en anglais, chaque chapitre a deux traductions, rangées à côté du cours (hors du dépôt) dans `<dossier du cours>/translation/` :

| Fichier | Contenu |
|---|---|
| `ChN_slides_FR.pdf` | le PDF d'origine, texte anglais remplacé par le français à la même place ; **titres de slides gardés en anglais** (ils servent de repère avec l'examen) ; images, graphiques, tableaux et formules inchangés |
| `ChN_traduction_FR.pdf` | document lisible : titre « Chapitre N — titre FR », sous-titre, puis une carte par slide (« SLIDE n », titre traduit, puces) ; tableaux refaits en HTML, formules en clair |

Dépendances : `pip install pymupdf` ; Edge ou Chrome pour l'impression PDF.

## 1. Slides traduites (ChN_slides_FR.pdf)

1. Lister les blocs de texte avec leur position :
   `python .claude/skills/ing2-revision/scripts/pdf_course.py blocks chN.pdf blocks.txt`
   Chaque ligne : `page.bloc [x0,y0,x1,y1] police taille #couleur :: texte` (les `|` séparent les lignes du bloc).
   Rends aussi les pages en images (`pdf_course.py images`) pour voir la mise en page.
2. Écrire `spec.json` : une entrée par zone à traduire (format détaillé en tête de `scripts/pdf_overlay.py`). Conventions :
   - ne traduis pas : titres de slides (police grasse, la plus grande), numéros de slides, copyright, en-têtes de page, formules (blocs en Times / Symbol), cellules de tableaux, libellés dans les graphiques ;
   - regroupe dans une même entrée les blocs d'une même puce coupée en plusieurs blocs ; garde les puces (`•&nbsp;`, `–`), le gras, l'italique, et le rouge des mots mis en valeur (`<span style='color:#ff0000'>…</span>`) ;
   - sous-puces : `"indent": 11` ; colonne étroite à côté d'un tableau ou d'une image : `"nowiden": true` ;
   - si un bloc mélange une phrase et le numéro de slide, vise seulement la phrase : `"refs": ["11:mot de la phrase"]`.
   - nombres à la française : `20 000 000 $`, `12 %`, `4,80 $`.
3. Générer : `python .claude/skills/ing2-revision/scripts/pdf_overlay.py chN.pdf spec.json translation/ChN_slides_FR.pdf`
4. Contrôler visuellement **chaque page** (rendre en PNG et regarder) : texte coupé, chevauchement, numéro de slide rogné, traduction qui déborde (le script signale les zones réduites de plus de 20 %). Corrige la spec et régénère.

Garde `spec.json` à côté du PDF : il permet de corriger une phrase plus tard.

## 2. Document de traduction (ChN_traduction_FR.pdf)

1. Copie `assets/translation-doc-template.html`, remplace le titre, puis une `<div class="s">` par slide qui contient du texte (sauter les slides purement visuelles ou les décrire en une phrase : « Graphique : … »).
2. Tableaux du cours refaits en `<table>`, formules dans `<span class="f">…</span>`, mots en rouge des slides en `<span class="r">…</span>`.
3. `python .claude/skills/ing2-revision/scripts/html_to_pdf.py traduction.html translation/ChN_traduction_FR.pdf`
4. Ouvre le PDF et vérifie la mise en page (une slide ne doit pas être coupée entre deux pages : c'est géré par `break-inside: avoid`).

## 3. Qualité de la traduction

- Traduction fidèle et naturelle, vocabulaire financier français correct (levier, actualisation, économie d'impôt, détresse financière…), avec le terme anglais entre parenthèses la première fois qu'un concept apparaît : « politique de distribution (*payout policy*) ».
- Quand une slide est un quiz « vrai/faux » ou volontairement piégeuse, traduis littéralement (ne corrige pas l'énoncé) ; la correction va sur le site.
