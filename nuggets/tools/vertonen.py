#!/usr/bin/env python3
"""Vertont die Klick-für-Klick-Aufnahmen (docs/media/klick/*.mp4) für die Einbettung auf den Website-Seiten.

Der Sprechertext kommt aus der Nugget-Folie, die den Clip zeigt (<!-- klick: ID -->), also aus demselben
geprüften Text wie im Nugget-Video. Er wird an „Erstens, Zweitens …“ geteilt; jeder Teil beginnt mit seinem
Schritt, bei längerem Text bleibt das Bild am Schrittende stehen (wie in build.py).

Aufruf (aus nuggets/):  python tools/vertonen.py [--only 8-scorm-und-video/05] [--force]
Ergebnis: docs/media/klick/vertont/<bereich>__<clip>.mp4 + .vtt (Untertitel). Die stummen Originale bleiben
unverändert, weil build.py sie für die Nugget-Videos braucht.
"""
import argparse, hashlib, json, subprocess, sys, tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build  # noqa: E402  (setzt unter Windows den UTF-8-Modus)

ZIEL = build.KLICK / "vertont"


def sprechertexte():
    """clip-ID -> Sprechertext; bei mehrfach genutzten Clips gewinnt das Nugget aus demselben Bereich."""
    texte = {}
    for md in sorted(build.SRC.glob("*/*.md")):
        _, notes, klicks, _ = build.parse(md)
        for note, k in zip(notes, klicks):
            if not k:
                continue
            gleich = k.split("/")[0] == md.parent.name
            if k not in texte or (gleich and not texte[k][1]):
                texte[k] = (note, gleich, md.relative_to(build.SRC).as_posix())
    return texte


def vertone(cid, note, force):
    name = build.klick_name(cid)
    clip_json = (build.KLICK / f"{name}.json").read_text(encoding="utf-8")
    digest = hashlib.sha256((note + clip_json + json.dumps(build.AUSSPRACHE)).encode()).hexdigest()[:16]
    mp4, vtt, hashf = ZIEL / f"{name}.mp4", ZIEL / f"{name}.vtt", ZIEL / f"{name}.hash"
    if not force and mp4.exists() and vtt.exists() and hashf.exists() and hashf.read_text().strip() == digest:
        print(f"  aktuell: {cid}")
        return
    with tempfile.TemporaryDirectory() as td:
        td = Path(td)
        segs, zeilen, _ = build.seg_klick(cid, note, td, 0, 0.0)
        lst = td / "list.txt"
        lst.write_text("".join(f"file '{s.as_posix()}'\n" for s in segs), encoding="utf-8")
        build.sh(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst),
                  "-c", "copy", "-movflags", "+faststart", str(mp4)])
    vtt.write_text("\n".join(["WEBVTT", ""] + zeilen), encoding="utf-8")
    hashf.write_text(digest)
    print(f"  ✓ {cid}")


def main():
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    ap = argparse.ArgumentParser()
    ap.add_argument("--only"); ap.add_argument("--force", action="store_true")
    a = ap.parse_args()
    build.stimme_sicherstellen()
    ZIEL.mkdir(parents=True, exist_ok=True)
    texte = sprechertexte()
    for j in sorted(build.KLICK.glob("*.json")):
        cid = json.loads(j.read_text(encoding="utf-8"))["id"]
        if a.only and not cid.startswith(a.only):
            continue
        if cid not in texte:
            print(f"  Hinweis: {cid}: keine Nugget-Folie mit Sprechertext – übersprungen")
            continue
        vertone(cid, texte[cid][0], a.force)


if __name__ == "__main__":
    main()
