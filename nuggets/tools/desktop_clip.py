#!/usr/bin/env python3
"""
Klick-für-Klick-Clips von Desktop-Programmen (z. B. Claude-Desktop-App) aufnehmen – Windows, ffmpeg gdigrab.

Ablauf: Fenster öffnen und vorbereiten, Skript starten, die Schritte klicken; bei jedem neuen Schritt
im Terminal Enter drücken (setzt die Zeitmarke), am Ende „q“ + Enter. Danach werden Bereiche mit
persönlichen Daten (Konto, Sitzungsliste) verpixelt und Schrittbeschriftungen eingeblendet.

  python tools/desktop_clip.py <bereich>/<name> --fenster "Claude" \
      --schritte "Ordner wählen" "Modus Manual" "Aufgabe eingeben" \
      --verpixeln 0,60,260,700  --verpixeln 1000,0,280,48

  --verpixeln x,y,b,h   Rechteck relativ zur linken oberen Fensterecke (mehrfach möglich)
Ergebnis wie bei record.mjs: docs/media/klick/<bereich>__<name>.mp4/.png/.json
"""
import argparse, datetime, json, subprocess, sys, tempfile, threading, time
from pathlib import Path

if sys.platform == "win32" and not sys.flags.utf8_mode:
    sys.exit(subprocess.call([sys.executable, "-X", "utf8", *sys.argv]))

OUT = Path(__file__).resolve().parent.parent.parent / "docs" / "media" / "klick"
FONT = "C\\:/Windows/Fonts/segoeui.ttf"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("id")
    ap.add_argument("--fenster", required=True, help="Fenstertitel (genau, wie in der Taskleiste)")
    ap.add_argument("--schritte", nargs="+", required=True)
    ap.add_argument("--verpixeln", action="append", default=[])
    ap.add_argument("--titel", default="")
    a = ap.parse_args()
    name = a.id.replace("/", "__")
    with tempfile.TemporaryDirectory() as td:
        roh = Path(td) / "roh.mkv"
        ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "gdigrab", "-framerate", "25",
                               "-i", f"title={a.fenster}", "-c:v", "libx264", "-preset", "ultrafast", "-crf", "18",
                               str(roh)], stdin=subprocess.PIPE)
        t0, marks = time.time(), []
        print("Aufnahme läuft. Enter = nächster Schritt, q + Enter = Ende.")
        for i, s in enumerate(a.schritte, 1):
            input(f"  [{i}] {s} – Enter, wenn dieser Schritt beginnt … ")
            marks.append({"n": i, "text": s, "t": round(time.time() - t0, 2)})
        while input("  q + Enter zum Beenden: ").strip().lower() != "q":
            pass
        dauer = time.time() - t0
        ff.communicate(b"q")
        # ffmpeg startet verzögert: Zeitmarken um die Differenz Wanduhr – Videolänge verschieben
        roh_dauer = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                                   "-of", "csv=p=0", str(roh)], text=True).strip() or dauer)
        versatz = max(0.0, dauer - roh_dauer)
        for m in marks:
            m["t"] = round(max(0.0, m["t"] - versatz), 2)
        dauer = roh_dauer
        # Filter: verpixeln, auf 1280x720, Schrittbeschriftungen
        f, label = [], "[0:v]"
        for k, r in enumerate(a.verpixeln):
            x, y, w, h = map(int, r.split(","))
            f.append(f"{label}split[a{k}][b{k}];[b{k}]crop={w}:{h}:{x}:{y},boxblur=18:2[p{k}];[a{k}][p{k}]overlay={x}:{y}[v{k}]")
            label = f"[v{k}]"
        f.append(f"{label}scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2:white[s]")
        last = "[s]"
        ends = [m["t"] for m in marks[1:]] + [dauer]
        for k, (m, e) in enumerate(zip(marks, ends)):
            txt = (f"{m['n']}   {m['text']}".replace("\\", "\\\\").replace(":", "\\:")
                   .replace("'", "’").replace("%", "\\%"))
            f.append(f"{last}drawtext=fontfile='{FONT}':text='{txt}':fontsize=22:fontcolor=white:box=1:boxcolor=0x1d1d1f@0.86:"
                     f"boxborderw=14:x=(w-text_w)/2:y=h-text_h-34:enable='between(t,{m['t']},{e})'[d{k}]")
            last = f"[d{k}]"
        OUT.mkdir(parents=True, exist_ok=True)
        mp4 = OUT / f"{name}.mp4"
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(roh), "-filter_complex", ";".join(f),
                        "-map", last, "-an", "-c:v", "libx264", "-crf", "26", "-r", "25", "-pix_fmt", "yuv420p",
                        "-movflags", "+faststart", str(mp4)], check=True)
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-sseof", "-0.6", "-i", str(mp4), "-frames:v", "1",
                        "-update", "1", str(OUT / f"{name}.png")], check=True)
        (OUT / f"{name}.json").write_text(json.dumps({"id": a.id, "titel": a.titel or a.id, "url": None,
            "dauer": round(dauer, 2), "schritte": marks, "aufgenommen": datetime.date.today().isoformat(),
            "quelle": f"Bildschirmaufnahme ({a.fenster})"}, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"✓ docs/media/klick/{name}.mp4 ({dauer:.1f} s) – bitte Bild für Bild auf persönliche Daten prüfen!")


if __name__ == "__main__":
    main()
