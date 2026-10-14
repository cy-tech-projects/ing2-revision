"""Imprime une page HTML en PDF avec Edge ou Chrome en mode headless (pour ChX_traduction_FR.pdf).

  python html_to_pdf.py traduction.html ChX_traduction_FR.pdf
"""
import os, shutil, subprocess, sys
if hasattr(sys.stdout, "reconfigure"):
    sys.stdout.reconfigure(encoding="utf-8")

if len(sys.argv) != 3:
    sys.exit(__doc__)
src, out = (os.path.abspath(p) for p in sys.argv[1:3])
candidates = [
    r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", r"C:\Program Files\Microsoft\Edge\Application\msedge.exe",
    r"C:\Program Files\Google\Chrome\Application\chrome.exe", r"C:\Program Files (x86)\Google\Chrome\Application\chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
] + [shutil.which(n) or "" for n in ("msedge", "google-chrome", "chromium", "chromium-browser", "chrome")]
browser = next((c for c in candidates if c and os.path.exists(c)), None)
if not browser:
    sys.exit("Ni Edge ni Chrome trouvé : imprime la page en PDF depuis ton navigateur (Ctrl+P).")
subprocess.run([browser, "--headless=new", "--disable-gpu", "--no-pdf-header-footer", f"--print-to-pdf={out}", "file:///" + src.replace("\\", "/")], check=True, capture_output=True)
print("OK →", out)
