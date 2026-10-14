"""Crée une matière ou ajoute un chapitre sur la plateforme ING2.

Exemples (depuis la racine du dépôt ing2-revision) :
  python .claude/skills/ing2-revision/scripts/new_subject.py new econometrie --name "Économétrie" --sub "Révisions · ING2" --fr --chapters 1 2 3
  python .claude/skills/ing2-revision/scripts/new_subject.py new fixed-income --name "Fixed Income Markets" --sub "Révisions · ING2" --chapters 1 2
  python .claude/skills/ing2-revision/scripts/new_subject.py chapter econometrie 4 --title "Hétéroscédasticité"

« new » crée <slug>/index.html, <slug>/js/gen.js, <slug>/data/chN.js et ajoute une carte sur la page d'accueil.
--fr = matière dont l'examen est en français (pas de traduction) ; sinon bilingue anglais → français.
« chapter » ajoute data/chN.js et sa balise <script> dans l'ordre des numéros.
"""
import argparse, io, os, re, sys
if hasattr(sys.stdout, "reconfigure"): sys.stdout.reconfigure(encoding="utf-8")

HERE = os.path.dirname(os.path.abspath(__file__))
ASSETS = os.path.join(HERE, "..", "assets")
REPO = os.path.abspath(os.path.join(HERE, "..", "..", "..", ".."))

def read(p): return io.open(p, encoding="utf-8").read()
def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    io.open(p, "w", encoding="utf-8", newline="\n").write(s)

def chapter_file(slug, num, title, fr):
    p = os.path.join(REPO, slug, "data", f"ch{num}.js")
    if os.path.exists(p):
        sys.exit(f"{p} existe déjà : on ne l'écrase pas.")
    s = read(os.path.join(ASSETS, "chapter-template.js")).replace("{{NUM}}", str(num)).replace("{{TITLE}}", title).replace("{{FR}}", fr)
    write(p, s)
    return p

def insert_script(slug, num):
    p = os.path.join(REPO, slug, "index.html")
    s = read(p)
    tag = f'<script src="data/ch{num}.js"></script>'
    if tag in s:
        return
    tags = list(re.finditer(r'<script src="data/ch(\d+)\.js"></script>\n', s))
    after = [m for m in tags if int(m.group(1)) < num]
    pos = after[-1].end() if after else (tags[0].start() if tags else s.index('<script src="js/gen.js"></script>'))
    s = s[:pos] + tag + "\n" + s[pos:]
    write(p, s)

def add_card(slug, name, intro):
    p = os.path.join(REPO, "index.html")
    s = read(p)
    if f'href="{slug}/index.html"' in s:
        return
    n = len(re.findall(r'<a class="card ', s)) + 1
    card = f'''<a class="card cf" href="{slug}/index.html">
      <div class="tag">Matière {n}</div>
      <h2>{name}</h2>
      <p>{intro}</p>
      <span class="go">Réviser {name} →</span>
    </a>
    '''
    anchor = '<div class="card soon">'
    if anchor not in s:
        sys.exit("Carte « Bientôt » introuvable dans index.html : ajoute la carte à la main.")
    write(p, s.replace(anchor, card + anchor, 1))

def cmd_new(a):
    root = os.path.join(REPO, a.slug)
    if os.path.exists(os.path.join(root, "index.html")):
        sys.exit(f"La matière {a.slug} existe déjà.")
    intro = a.intro or ("Fiches de cours, flashcards, QCM sur 4 niveaux, questions ouvertes, études de cas et exercices générés à l’infini." if a.fr else
                        "Tout est rédigé en anglais, comme l’examen ; clique sur une phrase pour voir sa traduction. Fiches, flashcards, QCM sur 4 niveaux, questions ouvertes, études de cas et exercices générés à l’infini.")
    html = (read(os.path.join(ASSETS, "subject-index.html"))
            .replace("{{NAME}}", a.name).replace("{{SUB}}", a.sub).replace("{{KEY}}", f"{a.slug}-v1")
            .replace("{{BILINGUAL}}", "false" if a.fr else "true").replace("{{INTRO}}", intro.replace('"', "\\\""))
            .replace("{{CHAPTER_SCRIPTS}}", "\n".join(f'<script src="data/ch{n}.js"></script>' for n in sorted(a.chapters))))
    write(os.path.join(root, "index.html"), html)
    write(os.path.join(root, "js", "gen.js"), f'"use strict";\n/* {a.name} — exercices générés. Ajoute ici les générateurs : Object.assign(GEN, {{ nom() {{ return {{ title, html, kind, answer, unit, sol }}; }} }}).\n   Outils disponibles (engine/helpers.js) : fmtN, fmt0, pctS, rndf, rint, pick, rnd2, dl, dm, S2, tab, F, T. */\nObject.assign(GEN, {{\n}});\n')
    for n in sorted(a.chapters):
        chapter_file(a.slug, n, f"Chapter {n}", "")
    add_card(a.slug, a.name, intro)
    print(f"Matière créée : {a.slug}/ ({len(a.chapters)} chapitres) + carte sur l'accueil.")

def cmd_chapter(a):
    p = chapter_file(a.slug, a.num, a.title, a.fr or "")
    insert_script(a.slug, a.num)
    print(f"Chapitre ajouté : {os.path.relpath(p, REPO)}")

ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
sub = ap.add_subparsers(dest="cmd", required=True)
n = sub.add_parser("new"); n.add_argument("slug"); n.add_argument("--name", required=True); n.add_argument("--sub", default="Révisions · ING2")
n.add_argument("--fr", action="store_true", help="examen en français : pas de traduction"); n.add_argument("--chapters", type=int, nargs="+", default=[1]); n.add_argument("--intro")
c = sub.add_parser("chapter"); c.add_argument("slug"); c.add_argument("num", type=int); c.add_argument("--title", required=True); c.add_argument("--fr")
a = ap.parse_args()
cmd_new(a) if a.cmd == "new" else cmd_chapter(a)
