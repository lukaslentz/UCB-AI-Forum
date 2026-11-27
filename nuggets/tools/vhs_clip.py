#!/usr/bin/env python3
"""
Terminal-Clips aufnehmen: echte Terminal-Sitzungen mit VHS (charmbracelet/vhs, benötigt ttyd und ffmpeg).

Ein Clip ist ein Ordner nuggets/clips/<bereich>/<name>.vhs/ mit
  clip.json         {"titel": "...", "schritte": ["Text Schritt 1", "Text Schritt 2", ...]}
  01.tape, 02.tape  je Schritt eine VHS-Datei (ohne Output/Set-Zeilen – die setzt dieses Skript)
Jede Datei startet eine neue Shell (z. B. „Terminal neu öffnen“). Die Teile werden zusammengefügt,
mit der gleichen Schritt-Beschriftung wie die Browser-Clips versehen und als
docs/media/klick/<bereich>__<name>.mp4/.png/.json abgelegt (Format wie record.mjs).

Aufruf:  python tools/vhs_clip.py 4-fortgeschrittene/03-installieren [...]
"""
import json, shutil, subprocess, sys, tempfile, datetime
from pathlib import Path

if sys.platform == "win32" and not sys.flags.utf8_mode:
    sys.exit(subprocess.call([sys.executable, "-X", "utf8", *sys.argv]))

ROOT = Path(__file__).resolve().parent.parent
CLIPS, OUT = ROOT / "clips", ROOT.parent / "docs" / "media" / "klick"
W, H = 1280, 720
KOPF = f"""Set Shell "powershell"
Set FontSize 24
Set Width {W}
Set Height {H}
Set Padding 40
Set Theme {{"name":"UCB","black":"#1d1d1f","red":"#ff6b6b","green":"#7ed58a","yellow":"#f5c26b","blue":"#8ab4f8","magenta":"#d7a6ff","cyan":"#7fd6d0","white":"#f5f5f7","brightBlack":"#a1a1a6","brightRed":"#ff8a8a","brightGreen":"#9be3a5","brightYellow":"#ffd88a","brightBlue":"#a8c7fa","brightMagenta":"#e2c0ff","brightCyan":"#a0e6e0","brightWhite":"#ffffff","background":"#1d1d1f","foreground":"#f5f5f7","selection":"#3a3a3c","cursor":"#7ed58a"}}
Set TypingSpeed 45ms
"""
FONT = "C\\:/Windows/Fonts/segoeui.ttf"


def sh(cmd, **kw):
    subprocess.run(cmd, check=True, **kw)


def dauer(p):
    return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                          "-of", "csv=p=0", str(p)], text=True).strip())


def esc(t):  # Text für ffmpeg drawtext
    return t.replace("\\", "\\\\").replace(":", "\\:").replace("'", "’").replace("%", "\\%")


def clip(cid):
    src = CLIPS / f"{cid}.vhs"
    meta = json.loads((src / "clip.json").read_text(encoding="utf-8"))
    tapes = sorted(src.glob("[0-9][0-9].tape"))
    assert len(tapes) == len(meta["schritte"]), "je Schritt eine .tape-Datei"
    vhs = shutil.which("vhs") or sys.exit("vhs nicht gefunden (winget install charmbracelet.vhs)")
    name = cid.replace("/", "__")
    with tempfile.TemporaryDirectory() as td:
        td = Path(td)
        teile, marks, t = [], [], 0.0
        for i, (tape, text) in enumerate(zip(tapes, meta["schritte"]), 1):
            body = tape.read_text(encoding="utf-8-sig")
            part = td / f"p{i:02}.mp4"
            (td / f"p{i:02}.tape").write_text(f"Output {part.as_posix()}\n{KOPF}\n{body}\n", encoding="utf-8")
            sh([vhs, str(td / f"p{i:02}.tape")], cwd=src)
            # Schritt-Beschriftung unten mittig (wie in record.mjs)
            lab = td / f"l{i:02}.mp4"
            cap = esc(f"{i}   {text}")
            sh(["ffmpeg", "-y", "-loglevel", "error", "-i", str(part), "-vf",
                f"fps=25,scale={W}:{H},drawtext=fontfile='{FONT}':text='{cap}':fontsize=22:fontcolor=white:"
                f"box=1:boxcolor=0x298836@0.95:boxborderw=14:x=(w-text_w)/2:y=h-text_h-34,format=yuv420p",
                "-an", "-c:v", "libx264", "-crf", "24", "-r", "25", str(lab)])
            marks.append({"n": i, "text": text, "t": round(t, 2)})
            t += dauer(lab)
            teile.append(lab)
        liste = td / "liste.txt"
        liste.write_text("".join(f"file '{p.as_posix()}'\n" for p in teile), encoding="utf-8")
        OUT.mkdir(parents=True, exist_ok=True)
        mp4 = OUT / f"{name}.mp4"
        sh(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(liste),
            "-c:v", "libx264", "-preset", "slow", "-crf", "26", "-r", "25", "-movflags", "+faststart", str(mp4)])
        sh(["ffmpeg", "-y", "-loglevel", "error", "-sseof", "-0.6", "-i", str(mp4), "-frames:v", "1",
            "-update", "1", str(OUT / f"{name}.png")])
        info = {"id": cid, "titel": meta["titel"], "url": None, "dauer": round(dauer(mp4), 2), "schritte": marks,
                "aufgenommen": datetime.date.today().isoformat(), "quelle": "Terminal (VHS)"}
        (OUT / f"{name}.json").write_text(json.dumps(info, ensure_ascii=False, indent=1), encoding="utf-8")
        print(f"✓ {cid} ({info['dauer']} s, {len(marks)} Schritte) → docs/media/klick/{name}.mp4")


if __name__ == "__main__":
    for c in sys.argv[1:] or sys.exit(__doc__):
        clip(c)
