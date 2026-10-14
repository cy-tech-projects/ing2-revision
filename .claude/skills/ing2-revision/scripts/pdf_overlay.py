"""Remplace le texte anglais des slides par sa traduction française, directement dans le PDF (titres gardés en anglais).

  python pdf_overlay.py cours.pdf spec.json ChX_slides_FR.pdf

spec.json = liste d'entrées, une par zone de texte à traduire :
  {"page": 2, "refs": ["4", "5"], "html": "•&nbsp; Texte français avec <i>italique</i> et <span style='color:#ff0000'>rouge</span>",
   "size": 9.1, "indent": 0, "nowiden": false, "center": false, "pad": 0}
- page : index de page à partir de 0 ; refs : numéros de blocs de cette page (sortie de « pdf_course.py blocks »).
  Une ref « 11:mot » ne vise que les spans du bloc 11 contenant « mot » (utile quand un bloc mélange texte et numéro de slide).
- size : taille de police d'origine (la colonne taille de la liste des blocs) ; le texte est réduit automatiquement s'il déborde.
- indent : retrait en points pour les sous-puces « – » (11 conseillé) ; nowiden : ne pas élargir la zone jusqu'au bord de la slide
  (colonnes étroites, légendes, étiquettes) ; center : centrer ; pad : marge horizontale ajoutée ;
  xmax : limite droite de la zone élargie, si le texte touche le bord de la slide (ex. 535 pour les slides de droite en A4).
Les entrées dont la réduction dépasse 20 % sont signalées : relis ces pages.

Dépendance : pip install pymupdf
"""
import json, re, sys
import pymupdf

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")
if len(sys.argv) != 4:
    sys.exit(__doc__)
SRC, SPEC, OUT = sys.argv[1:4]
spec = json.load(open(SPEC, encoding="utf-8"))
doc = pymupdf.open(SRC)
blocks = {i: doc[i].get_text("dict")["blocks"] for i in range(doc.page_count)}
mid = doc[0].rect.width / 2

def rects_for(pi, ref):
    if ":" in ref:
        bi, needle = ref.split(":", 1)
        b = blocks[pi][int(bi)]
        return [pymupdf.Rect(s["bbox"]) for l in b["lines"] for s in l["spans"] if needle in s["text"]]
    return [pymupdf.Rect(blocks[pi][int(ref)]["bbox"])]

jobs = []
for e in spec:
    pi = e["page"]
    rs = [r for ref in e["refs"] for r in rects_for(pi, str(ref))]
    if not rs:
        sys.exit(f"Aucune zone trouvée pour {e}")
    for r in rs:
        doc[pi].add_redact_annot(r)
    u = pymupdf.Rect(rs[0])
    for r in rs[1:]:
        u |= r
    if not e.get("nowiden"):   # élargit jusqu'au bord droit de la slide (gauche ou droite de la page)
        u.x1 = max(u.x1, (mid - 22) if u.x0 < mid else (doc[pi].rect.width - 48))
        if "xmax" in e:   # bord droit de la slide plus proche que la valeur par défaut
            u.x1 = max(min(u.x1, e["xmax"]), u.x0 + 20)
    pad = e.get("pad", 0)
    jobs.append((pi, pymupdf.Rect(u.x0 - pad, u.y0, u.x1 + pad, u.y1 + 1), e))

for p in doc:   # enlève seulement le texte : images et dessins restent
    p.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE, text=pymupdf.PDF_REDACT_TEXT_REMOVE)

for pi, u, e in jobs:
    ind = e.get("indent", 0)
    css = (f"* {{font-family: sans-serif; font-size: {e.get('size', 9)}px; line-height: 1.2; margin: 0; padding: 0; color: #000;}}"
           f" body {{ {'text-align:center;' if e.get('center') else ''} padding-left:{ind}px; text-indent:-{ind}px; }}"
           " div { margin-bottom: 1.5px; } div.s { padding-left: 11px; font-size: 0.92em; }")
    html = re.sub(r"(\d) (?=\d|%|\$|M\$|millions?)", r"\1&nbsp;", e["html"])   # pas de coupure dans « 20 000 » ou « 12 % »
    spare, scale = doc[pi].insert_htmlbox(u, html, css=css)
    if spare < 0 or scale < 0.8:
        print(f"⚠ page {pi + 1} : texte réduit à {scale:.0%} — {e['html'][:60]}")

doc.save(OUT, garbage=3, deflate=True)
print("OK →", OUT)
