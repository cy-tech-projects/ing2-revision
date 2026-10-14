"""Prépare la lecture d'un cours PDF (slides 4 par page, polycopié…).

  python pdf_course.py text   cours.pdf sortie.txt        → texte page par page, blocs triés par quart de page
  python pdf_course.py images cours.pdf dossier/ [--dpi 90] → une image PNG par page (pour lire tableaux et graphiques)
  python pdf_course.py blocks cours.pdf sortie.txt         → liste des blocs de texte « page.bloc [x0,y0,x1,y1] police taille :: texte »,
                                                             à utiliser pour écrire la spec de pdf_overlay.py

Dépendance : pip install pymupdf
"""
import sys
import pymupdf

if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

def text(src, out):
    d, lines = pymupdf.open(src), []
    for i, p in enumerate(d):
        lines.append(f"\n######## PAGE {i + 1}\n")
        W, H = p.rect.width, p.rect.height
        bl = [b for b in p.get_text("blocks") if b[6] == 0]
        bl.sort(key=lambda b: (b[1] > H * 0.5, b[0] > W * 0.5, b[1], b[0]))   # slides 4 par page : haut-gauche, haut-droite, bas…
        lines += [b[4].strip().replace("\n", " ") for b in bl if b[4].strip() and "Copyright" not in b[4]]
    open(out, "w", encoding="utf-8").write("\n".join(lines))
    print(f"{d.page_count} pages → {out}")

def images(src, outdir, dpi):
    import os
    os.makedirs(outdir, exist_ok=True)
    d = pymupdf.open(src)
    for i, p in enumerate(d):
        p.get_pixmap(dpi=dpi).save(os.path.join(outdir, f"page-{i + 1:02d}.png"))
    print(f"{d.page_count} images → {outdir}")

def blocks(src, out):
    d, rows = pymupdf.open(src), []
    for pi, p in enumerate(d):
        for bi, b in enumerate(p.get_text("dict")["blocks"]):
            if b["type"] != 0:
                continue
            spans = [s for l in b["lines"] for s in l["spans"] if s["text"].strip()]
            if not spans:
                continue
            f = max(spans, key=lambda s: len(s["text"]))
            txt = " | ".join(" ".join(s["text"] for s in l["spans"]) for l in b["lines"])
            x0, y0, x1, y1 = b["bbox"]
            rows.append(f"{pi}.{bi} [{x0:.0f},{y0:.0f},{x1:.0f},{y1:.0f}] {f['font']} {f['size']:.1f} #{f['color']:06x} :: {txt[:400]}")
    open(out, "w", encoding="utf-8").write("\n".join(rows))
    print(f"{len(rows)} blocs → {out}")

if __name__ == "__main__":
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    cmd, src, out = sys.argv[1:4]
    if cmd == "text":
        text(src, out)
    elif cmd == "images":
        images(src, out, int(sys.argv[sys.argv.index("--dpi") + 1]) if "--dpi" in sys.argv else 90)
    elif cmd == "blocks":
        blocks(src, out)
    else:
        sys.exit(__doc__)
