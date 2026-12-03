#!/usr/bin/env python3
"""
Baut das Beispiel-SCORM-Paket (SCORM 1.2) aus inhalt.py + vorlage/.

  python build.py            # Paket bauen
  python build.py --bilder   # zusätzlich TikZ-Grafik (grafik/*.tex → SVG) und Video neu erzeugen

Ergebnis:
  ../../docs/media/downloads/KI-Forum_SCORM-Demo_SCORM12.zip   (zum Import in OpenOLAT)
  ../../docs/media/scorm-demo/                                (ausgepackt, als Vorschau auf der Website)

Prinzip „Vorlage“: Inhalte sind reine Daten (inhalt.py). Layout (styles.css), Bedienung (app.js) und
SCORM-Anbindung (scorm.js) liegen einmal in vorlage/ – jedes Paket sieht dadurch gleich aus.
"""
import ast, html, json, os, random, re, shutil, subprocess, sys, zipfile
from pathlib import Path

HIER = Path(__file__).resolve().parent
DOCS = HIER.parent.parent / "docs" / "media"
ZIP = DOCS / "downloads" / "KI-Forum_SCORM-Demo_SCORM12.zip"
VORSCHAU = DOCS / "scorm-demo"

MANIFEST = """<?xml version="1.0" encoding="UTF-8"?>
<manifest identifier="KI-Forum-SCORM-Demo" version="1.0"
  xmlns="http://www.imsproject.org/xsd/imscp_rootv1p1p2"
  xmlns:adlcp="http://www.adlnet.org/xsd/adlcp_rootv1p2"
  xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
  xsi:schemaLocation="http://www.imsproject.org/xsd/imscp_rootv1p1p2 imscp_rootv1p1p2.xsd
                      http://www.adlnet.org/xsd/adlcp_rootv1p2 adlcp_rootv1p2.xsd">
  <metadata><schema>ADL SCORM</schema><schemaversion>1.2</schemaversion></metadata>
  <organizations default="org">
    <organization identifier="org">
      <title>{titel}</title>
      <item identifier="item1" identifierref="res1">
        <title>{titel}</title>
      </item>
    </organization>
  </organizations>
  <resources>
    <resource identifier="res1" type="webcontent" adlcp:scormtype="sco" href="index.html">
{dateien}
    </resource>
  </resources>
</manifest>
"""


def block(b):
    art = b[0]
    if art == "p":
        return f"<p>{b[1]}</p>"
    if art == "formel":
        return f'<div class="formel">{b[1]}</div>'
    if art == "bild":
        return f'<figure><img src="medien/{b[1]}" alt="{html.escape(b[2])}"><figcaption>{b[2]}</figcaption></figure>'
    if art == "video":
        return (f'<figure><video controls preload="metadata" src="medien/{b[1]}"></video>'
                f"<figcaption>{b[2]}</figcaption></figure>")
    if art == "box":
        return f'<div class="box {b[1]}"><b>{b[2]}</b>{b[3]}</div>'
    raise ValueError(f"unbekannter Block {art}")


def pruefe_test(test):
    """Wie im Paket: Werte auslosen und prüfen, dass die Bedingung erfüllbar ist (Python-Gegenstück zu app.js)."""
    erlaubt = {"pi": 3.141592653589793, "sqrt": __import__("math").sqrt, "abs": abs, "min": min, "max": max}
    for i, a in enumerate(test, 1):
        assert a["typ"] in ("mc", "mca", "num"), f"Aufgabe {i}: Typ"
        assert a.get("fb"), f"Aufgabe {i}: Rückmeldung fehlt"
        if a["typ"] != "num":
            continue
        treffer = 0
        for _ in range(2000):
            w = {n: random.choice(l) for n, l in a["werte"].items()}
            for n, e in a.get("abgeleitet", {}).items():
                w[n] = eval(e, {"__builtins__": {}}, {**erlaubt, **w})
            if eval(a.get("bedingung", "True").replace("&&", " and ").replace("||", " or "), {"__builtins__": {}}, {**erlaubt, **w}):
                treffer += 1
        assert treffer > 50, f"Aufgabe {i}: Bedingung fast nie erfüllt ({treffer}/2000)"
        assert a["tol"] <= 0.1, f"Aufgabe {i}: Toleranz zu groß"


def bilder():
    g = HIER / "grafik"
    for tex in g.glob("*.tex"):
        subprocess.run(["lualatex", "-interaction=nonstopmode", "-halt-on-error", tex.name], cwd=g, check=True,
                       stdout=subprocess.DEVNULL)
        subprocess.run(["pdftocairo", "-svg", tex.with_suffix(".pdf").name, tex.with_suffix(".svg").name], cwd=g, check=True)
        for ext in (".aux", ".log", ".pdf"):
            tex.with_suffix(ext).unlink(missing_ok=True)
    # kurze vertonte Animation als Video-Beispiel (ffmpeg + Piper-Stimme aus nuggets/tools/voices, ohne Fremdmaterial)
    m = HIER / "medien"
    stimme = HIER.parent.parent / "nuggets" / "tools" / "voices" / "de-kerstin-low.onnx"
    text = ("Der Stab wird mit einer wachsenden Zugkraft F belastet. Die Normalspannung Sigma gleich N durch A "
            "steigt dabei linear mit, hier von zwanzig auf zweihundert Megapascal.")
    subprocess.run([sys.executable, "-m", "piper", "-m", str(stimme), "-f", str(m / "ton.wav")],
                   input=text.encode("utf-8"), check=True, capture_output=True,
                   env={**os.environ, "PYTHONIOENCODING": "utf-8", "PYTHONUTF8": "1"})
    ton = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0",
                                str(m / "ton.wav")], capture_output=True, text=True, check=True).stdout)
    d = round(ton + 1.0, 1)                # Bild läuft bis kurz nach dem Ende des Sprechtexts
    k = 180 / d                            # Spannung von 20 auf 200 MPa über die ganze Dauer
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-f", "lavfi", "-i", f"color=c=white:s=960x400:d={d}:r=25",
        "-i", str(m / "ton.wav"), "-vf",
        "drawbox=x=180:y=170:w=520:h=60:color=0x9fa6ad:t=fill,"
        "drawbox=x=150:y=120:w=30:h=160:color=0x5f5f64:t=fill,"
        # Segoe UI Symbol enthält den Pfeil (Segoe UI Bold zeigt dafür ein Ersatzkästchen)
        f"drawtext=fontfile='C\:/Windows/Fonts/seguisym.ttf':text='→ F':x=705+t*{90 / d:.2f}:y=178:"
        f"fontsize=40+t*{30 / d:.2f}:fontcolor=0xc0392b,"
        f"drawtext=fontfile='C\:/Windows/Fonts/segoeui.ttf':text='σ = N/A = %{{eif\:20+t*{k:.4f}\:d}} MPa':"
        "x=330:y=290:fontsize=40:fontcolor=0x22742e",
        "-af", "adelay=400|400,apad", "-t", str(d),
        "-c:v", "libx264", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "64k", "-ac", "1",
        "-movflags", "+faststart", str(m / "zugstab.mp4")], check=True)
    (m / "ton.wav").unlink()


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    if "--bilder" in sys.argv:
        (HIER / "medien").mkdir(exist_ok=True)
        bilder()
        shutil.copy(HIER / "grafik" / "zugstab.svg", HIER / "medien" / "zugstab.svg")
    d = ast.literal_eval((HIER / "inhalt.py").read_text(encoding="utf-8"))
    pruefe_test(d["test"])
    seiten = "\n".join(
        f'<section class="seite"><h2>{s["titel"]}</h2>{"".join(block(b) for b in s["bloecke"])}</section>' for s in d["seiten"])
    for s in d["seiten"]:
        for b in s["bloecke"]:
            if b[0] in ("bild", "video"):
                assert (HIER / "medien" / b[1]).exists(), f"fehlt: medien/{b[1]} (python build.py --bilder)"
    seite = f"""<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{d["titel"]}</title><link rel="stylesheet" href="styles.css"></head>
<body>
<header><h1>{d["titel"]}</h1><p>{d["kurz"]}</p>
<div class="reiter" role="tablist"><button data-ziel="inhalte" aria-selected="true">Inhalte</button><button data-ziel="test" aria-selected="false">Test</button></div></header>
<main>
<div id="inhalte" class="panel">{seiten}
<div class="nav"><button class="knopf" id="zurueck">Zurück</button><span id="seitennr"></span><button class="knopf" id="weiter">Weiter</button></div></div>
<div id="test" class="panel" hidden><h2>Test</h2>
<p>{len(d["test"])} Aufgaben, je ein Punkt. Bestanden ab {round(d["bestehen"] * 100)} %. Die Zahlenwerte werden bei jedem Versuch neu ausgelost. Dezimalzahlen mit Komma eingeben.</p>
<div id="aufgaben"></div>
<div class="nav"><button class="knopf" id="neu">Neuer Versuch</button><button class="knopf voll" id="abgeben">Abgeben und auswerten</button></div>
<div id="ergebnis" hidden></div></div>
</main>
<footer><span id="lms"></span> · Beispielpaket von „KI in der Lehre“</footer>
<script>window.TEST = {json.dumps(d["test"], ensure_ascii=False)}; window.BESTEHEN = {d["bestehen"]};</script>
<script src="scorm.js"></script><script src="app.js"></script>
</body></html>"""
    if VORSCHAU.exists():
        shutil.rmtree(VORSCHAU)
    (VORSCHAU / "medien").mkdir(parents=True)
    (VORSCHAU / "index.html").write_text(seite, encoding="utf-8")
    for f in ("styles.css", "app.js", "scorm.js"):
        shutil.copy(HIER / "vorlage" / f, VORSCHAU / f)
    for f in (HIER / "medien").iterdir():
        shutil.copy(f, VORSCHAU / "medien" / f.name)
    dateien = sorted(p.relative_to(VORSCHAU).as_posix() for p in VORSCHAU.rglob("*") if p.is_file())
    (VORSCHAU / "imsmanifest.xml").write_text(MANIFEST.format(
        titel=html.escape(d["titel"]), schwelle=round(d["bestehen"] * 100),
        dateien="\n".join(f'      <file href="{f}"/>' for f in dateien)), encoding="utf-8")
    ZIP.parent.mkdir(parents=True, exist_ok=True)
    with zipfile.ZipFile(ZIP, "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(VORSCHAU.rglob("*")):
            if p.is_file():
                z.write(p, p.relative_to(VORSCHAU).as_posix())
    quellen = ZIP.parent / "KI-Forum_SCORM-Demo_Quellen.zip"
    with zipfile.ZipFile(quellen, "w", zipfile.ZIP_DEFLATED) as z:
        for p in sorted(HIER.rglob("*")):
            if p.is_file() and "__pycache__" not in p.parts:
                z.write(p, "scorm-demo/" + p.relative_to(HIER).as_posix())
    print(f"✓ {ZIP.name} ({ZIP.stat().st_size // 1024} KB), Vorschau: docs/media/scorm-demo/index.html")


if __name__ == "__main__":
    main()
