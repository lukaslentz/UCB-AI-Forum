#!/usr/bin/env python3
"""Baut aus den Marp-Quellen der Nuggets: HTML-Folien, PDF, vertonte Videos und die Übersichtsseiten.

Aufruf (aus nuggets/):
    python tools/build.py                 # alles bauen, bereits aktuelle Nuggets überspringen
    python tools/build.py --only 1-einstieg/01
    python tools/build.py --no-video      # nur Folien + Seiten
    python tools/build.py --pages-only    # nur Übersichtsseiten aus vorhandenen JSON-Dateien
    python tools/build.py --force

Voraussetzungen: Node (npx @marp-team/marp-cli), ffmpeg, piper-tts mit deutscher Stimme
(Pfad über PIPER_VOICE, Standard: tools/voices/de-thorsten-low.onnx), Chromium (CHROME_PATH).
"""
import argparse, hashlib, json, os, re, shutil, subprocess, sys, tarfile, tempfile, urllib.error, urllib.request, wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]          # nuggets/
SRC = ROOT / "src"
THEME = ROOT / "theme" / "nugget.css"
TOOLS = ROOT / "tools"
DOCS = ROOT.parent / "docs" / "nuggets"             # docs/nuggets
MEDIA = DOCS / "media"
VOICE = Path(os.environ.get("PIPER_VOICE", TOOLS / "voices" / "de-thorsten-low.onnx"))
if "CHROME_PATH" not in os.environ and Path("/opt/pw-browsers/chromium").exists():
    os.environ["CHROME_PATH"] = "/opt/pw-browsers/chromium"

BEREICHE = {
    "1-einstieg": ("Einstieg", "Für alle, die gerade anfangen: Was ist KI, wie fange ich an, was muss ich beachten?"),
    "2-didaktik": ("Didaktische Grundlagen", "Lernziele, Constructive Alignment, Feedback und Prüfen – die Basis für jeden KI-Einsatz."),
    "3-ki-verstehen": ("KI verstehen", "Wie Sprachmodelle funktionieren – und wo ihre Grenzen liegen."),
    "4-fortgeschrittene": ("Fortgeschrittene", "KI-Tutoren, eigene Materialien, Agenten und lokale Modelle."),
    "5-openolat-grundlagen": ("OpenOLAT-Grundlagen", "Oberfläche, Rollen, Kurseditor und Lernressourcen."),
    "6-openolat-kursaufbau": ("Aufbau von OpenOLAT-Kursen", "Vom leeren Kurs zum strukturierten Lernpfad – Klick für Klick."),
    "7-fortgeschrittene-themen": ("Fortgeschrittene Themen", "KI-Regeln, KI-generierte Tests, Analytics, Barrierefreiheit und OER."),
}

# Aussprachehilfen für die Sprachsynthese (nur Vertonung, nicht Folientext)
AUSSPRACHE = [
    (r"\bz\. ?B\.", "zum Beispiel"), (r"\bd\. ?h\.", "das heißt"), (r"\bu\. ?a\.", "unter anderem"),
    (r"\bbzw\.", "beziehungsweise"), (r"\bca\.", "circa"), (r"\bggf\.", "gegebenenfalls"), (r"\bvgl\.", "vergleiche"),
    (r"\bOpenOLAT\b", "Open Olat"), (r"\bOLAT\b", "Olat"), (r"\bClaude Code\b", "Klohd Kohd"), (r"\bClaude\b", "Klohd"),
    (r"\bCLAUDE\.md\b", "Klohd Punkt M D"), (r"\bChatGPT\b", "Tschätt G P T"), (r"\bLLMs?\b", "L L M"),
    (r"\bRAG\b", "Rack"), (r"\bQTI\b", "Q T I"), (r"\bLMS\b", "L M S"), (r"\bDSGVO\b", "D S G V O"),
    (r"\bPrompts\b", "Prommpts"), (r"\bPrompt\b", "Prommpt"), (r"\bOER\b", "O E R"), (r"\bAI Act\b", "A I Äckt"),
    (r"\bLearning Analytics\b", "Lörning Änalitiks"), (r"\bFeedback\b", "Fiedbäck"), (r"\bTerminal\b", "Törminal"),
    (r"\bTutor\b", "Tutor"), (r"\bOllama\b", "Ollama"), (r"\bToken\b", "Tohken"), (r"\bMoodle\b", "Muhdl"),
    (r"\bBlended Learning\b", "Blendet Lörning"), (r"\bFlipped Classroom\b", "Flippt Klassruhm"),
]

# Marp-Direktiven (werden nicht als Sprechertext gewertet)
DIREKTIVEN = (r"(?:theme|style|headingDivider|size|math|title|description|author|image|keywords|url|marp|lang|"
              r"paginate|header|footer|class|backgroundColor|backgroundImage|backgroundPosition|"
              r"backgroundRepeat|backgroundSize|color|transition)")

# npx unter Windows ist "npx.cmd": vollen Pfad ermitteln, damit subprocess ihn ohne Shell findet
NPX = shutil.which("npx") or "npx"
VOICE_URL = "https://github.com/rhasspy/piper/releases/download/v0.0.2/voice-de-thorsten-low.tar.gz"

def stimme_sicherstellen():
    """Lädt die deutsche Piper-Stimme, falls sie fehlt (ersetzt tools/get_voice.sh, auch unter Windows)."""
    if VOICE.exists():
        return
    if "PIPER_VOICE" in os.environ:
        sys.exit(f"Stimme {VOICE} (PIPER_VOICE) nicht gefunden")
    VOICE.parent.mkdir(parents=True, exist_ok=True)
    print("Lade deutsche Stimme (~60 MB) …")
    with tempfile.TemporaryDirectory() as td:
        arch = Path(td) / "voice.tar.gz"
        try:
            urllib.request.urlretrieve(VOICE_URL, arch)
        except urllib.error.URLError as e:
            sys.exit(f"Download der Stimme fehlgeschlagen ({e}). macOS mit python.org-Python: "
                     f"'Install Certificates.command' ausführen; sonst Stimme manuell nach {VOICE.parent} "
                     f"entpacken (bash tools/get_voice.sh).")
        ziel = Path(td) / "x"
        with tarfile.open(arch) as t:
            for m in t.getmembers():
                if m.isfile() and m.name.endswith((".onnx", ".onnx.json")):
                    m.name = Path(m.name).name
                    try:
                        t.extract(m, ziel, filter="data")
                    except TypeError:  # ältere Python-Versionen ohne filter-Argument
                        t.extract(m, ziel)
        # erst nach vollständigem Entpacken an den Zielort verschieben (keine halben Dateien)
        for f in sorted(ziel.iterdir(), key=lambda f: f.suffix == ".onnx"):
            shutil.move(str(f), str(VOICE.parent / f.name))

def sh(cmd, **kw):
    r = subprocess.run(cmd, capture_output=True, text=True, encoding="utf-8", errors="replace",
                       stdin=subprocess.DEVNULL, **kw)
    if r.returncode:
        sys.exit(f"Fehler bei {' '.join(map(str, cmd))}:\n{r.stdout}\n{r.stderr}")
    return r.stdout

def parse(md: Path):
    text = md.read_text(encoding="utf-8").replace("\r\n", "\n")
    fm = re.match(r"^---\n(.*?)\n---\n", text, re.S)
    if not fm:
        sys.exit(f"{md}: kein Front Matter (--- … ---) gefunden")
    meta = {}
    for line in fm.group(1).splitlines():
        if ":" in line:
            k, v = line.split(":", 1)
            meta[k.strip()] = v.strip().strip('"')
    body = text[fm.end():]
    slides = re.split(r"\n---\n", body)
    notes = []
    for s in slides:
        cs = re.findall(r"<!--(.*?)-->", s, re.S)
        cs = [c.strip() for c in cs if not re.fullmatch(rf"(?:\s*_?{DIREKTIVEN}\s*:[^\n]*\n?)+", c.strip())]
        notes.append(" ".join(cs))
    return meta, notes, text

def sprechtext(t):
    for pat, rep in AUSSPRACHE:
        t = re.sub(pat, rep, t)
    return re.sub(r"\s+", " ", t).strip()

def wav_len(p):
    with wave.open(str(p)) as w:
        return w.getnframes() / w.getframerate()

def build_deck(md: Path, args):
    bereich, slug = md.parent.name, md.stem
    meta, notes, text = parse(md)
    out = MEDIA / bereich
    out.mkdir(parents=True, exist_ok=True)
    digest = hashlib.sha1((text + THEME.read_text(encoding="utf-8").replace("\r\n", "\n") + json.dumps(AUSSPRACHE)).encode()).hexdigest()[:12]
    info_p = out / f"{slug}.json"
    info = json.loads(info_p.read_text(encoding="utf-8")) if info_p.exists() else {}
    marp = [NPX, "--prefix", str(TOOLS), "marp", "--no-stdin", "--html", "--allow-local-files", "--theme", str(THEME)]

    if args.force or info.get("hash") != digest or not (out / f"{slug}.html").exists():
        sh(marp + [str(md), "-o", str(out / f"{slug}.html")])
        sh(marp + ["--pdf", str(md), "-o", str(out / f"{slug}.pdf")])
        info["video"] = info["vtt"] = info["dauer"] = None
        # veraltete Videos nicht weiter ausliefern
        (out / f"{slug}.mp4").unlink(missing_ok=True)
        (out / f"{slug}.vtt").unlink(missing_ok=True)
    dauer = info.get("dauer")
    if not args.no_video and (args.force or info.get("hash") != digest or not info.get("video")
                              or not info.get("vtt")):
        stimme_sicherstellen()
        with tempfile.TemporaryDirectory() as td:
            td = Path(td)
            sh(marp + ["--images", "png", str(md), "-o", str(td / "s.png")])
            pngs = sorted(td.glob("s.*.png"))
            if len(pngs) != len(notes):
                sys.exit(f"{md}: {len(pngs)} Folien, aber {len(notes)} Notizblöcke")
            segs, vtt, t0 = [], ["WEBVTT", ""], 0.0
            for i, (png, note) in enumerate(zip(pngs, notes)):
                wav = td / f"a{i:02}.wav"
                if not note:
                    sys.exit(f"{md}: Folie {i+1} hat keinen Sprechertext")
                r = subprocess.run([sys.executable, "-m", "piper", "-m", str(VOICE), "-f", str(wav),
                                    "--sentence-silence", "0.35"], input=sprechtext(note), text=True,
                                   encoding="utf-8", capture_output=True)
                if r.returncode:
                    sys.exit(f"{md}: piper-Fehler bei Folie {i+1}:\n{r.stderr}")
                d = wav_len(wav) + 1.2
                vtt += untertitel(note, t0 + 0.5, t0 + d - 0.6)
                t0 += d
                seg = td / f"v{i:02}.mp4"
                sh(["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-framerate", "2", "-i", str(png),
                    "-i", str(wav), "-af", "adelay=500|500,apad", "-t", f"{d:.2f}",
                    "-vf", "scale=1280:720,format=yuv420p", "-c:v", "libx264", "-tune", "stillimage",
                    "-crf", "28", "-r", "2", "-c:a", "aac", "-b:a", "64k", "-ar", "44100", "-ac", "1", str(seg)])
                segs.append(seg)
            lst = td / "list.txt"
            lst.write_text("".join(f"file '{s.as_posix()}'\n" for s in segs), encoding="utf-8")
            sh(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst),
                "-c", "copy", "-movflags", "+faststart", str(out / f"{slug}.mp4")])
            dauer = float(sh(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of",
                              "csv=p=0", str(out / f"{slug}.mp4")]))
            (out / f"{slug}.vtt").write_text("\n".join(vtt), encoding="utf-8")
        info["video"], info["vtt"] = f"{slug}.mp4", f"{slug}.vtt"
    info.update(hash=digest, titel=meta.get("title", slug), beschreibung=meta.get("description", ""),
                folien=len(notes), dauer=dauer, skript=notes)
    info_p.write_text(json.dumps(info, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"✓ {bereich}/{slug}" + (f" ({dauer:.0f} s)" if dauer else ""))

def vtt_zeit(s):
    return f"{int(s // 3600):02}:{int(s % 3600 // 60):02}:{s % 60:06.3f}"

def untertitel(text, start, ende):
    """Teilt den Sprechertext einer Folie in Sätze und verteilt die Zeit proportional zur Textlänge."""
    saetze = [x for x in re.split(r"(?<=[.!?:])\s+", text.strip()) if x]
    gesamt = sum(len(x) for x in saetze) or 1
    zeilen, t = [], start
    for x in saetze:
        dt = (ende - start) * len(x) / gesamt
        zeilen += [f"{vtt_zeit(t)} --> {vtt_zeit(t + dt)}", x, ""]
        t += dt
    return zeilen

def fmt(sek):
    return f"{int(sek // 60)}:{int(sek % 60):02d} min" if sek else "–"

def build_pages():
    DOCS.mkdir(parents=True, exist_ok=True)
    idx = ["# Nuggets", "",
           "Nuggets sind **kurze, leicht verdauliche Info-Häppchen**: je etwa fünf Folien und ein vertontes",
           "Video von wenigen Minuten. Sie bauen innerhalb eines Bereichs aufeinander auf, lassen sich aber auch einzeln nutzen.", "",
           "| Bereich | Worum geht es? | Nuggets |", "|---|---|---|"]
    for key, (name, desc) in BEREICHE.items():
        decks = sorted((SRC / key).glob("*.md")) if (SRC / key).exists() else []
        decks = [d for d in decks if (MEDIA / key / f"{d.stem}.json").exists()]
        idx.append(f"| [{name}]({key}.md) | {desc} | {len(decks) or 'in Vorbereitung'} |")
        page = [f"# {name}", "", desc, "",
                '!!! info "Hinweis zu den Videos"',
                "    Die Videos werden automatisch aus den Folien erzeugt und mit einer synthetischen Stimme vertont.",
                "    Oberflächen in Klick-für-Klick-Anleitungen sind **schematisch** dargestellt; Menübezeichnungen können je nach Version abweichen.", ""]
        for md in decks:
            ip = MEDIA / key / f"{md.stem}.json"
            if not ip.exists():
                continue
            i = json.loads(ip.read_text(encoding="utf-8"))
            page += [f"## {i['titel']}", "", f"*{i['beschreibung']}* · {i['folien']} Folien · {fmt(i.get('dauer'))}", ""]
            if i.get("video"):
                track = (f'<track kind="captions" srclang="de" label="Deutsch" src="../media/{key}/{i["vtt"]}" default>'
                         if i.get("vtt") else "")
                page += [f'<video controls preload="none" width="100%" src="../media/{key}/{i["video"]}">{track}</video>', ""]
            page += [f"[:material-presentation: Folien ansehen](media/{key}/{md.stem}.html){{ .md-button }} "
                     f"[:material-file-pdf-box: PDF](media/{key}/{md.stem}.pdf){{ .md-button }}", "",
                     '??? note "Sprechertext (Transkript)"']
            for n, s in enumerate(i["skript"], 1):
                page.append(f"    **Folie {n}:** {s}\n")
            page.append("")
        (DOCS / f"{key}.md").write_text("\n".join(page), encoding="utf-8")
    idx += ["", "## Selbst ein Nugget erstellen", "",
            "Nuggets sind Markdown-Dateien (Marp-Format) unter `nuggets/src/`. Der Sprechertext steht als",
            "Kommentar `<!-- … -->` unter jeder Folie. `python tools/build.py` erzeugt daraus Folien, PDF und Video.",
            "Details: `nuggets/README.md`."]
    (DOCS / "index.md").write_text("\n".join(idx), encoding="utf-8")

def main():
    # Windows: Ausgabe und Kindprozesse in UTF-8 (sonst cp1252-Fehler bei „✓“ oder Sonderzeichen)
    if hasattr(sys.stdout, "reconfigure"):
        sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    os.environ.setdefault("PYTHONIOENCODING", "utf-8")
    ap = argparse.ArgumentParser()
    ap.add_argument("--only"); ap.add_argument("--force", action="store_true"); ap.add_argument("--no-video", action="store_true")
    ap.add_argument("--pages-only", action="store_true")
    args = ap.parse_args()
    if not args.pages_only:
        treffer = 0
        for md in sorted(SRC.glob("*/*.md")):
            if args.only and not md.relative_to(SRC).as_posix().startswith(args.only.replace("\\", "/")):
                continue
            treffer += 1
            build_deck(md, args)
        if args.only and not treffer:
            sys.exit(f"--only {args.only}: kein Nugget gefunden")
    build_pages()

if __name__ == "__main__":
    main()
