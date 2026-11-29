#!/usr/bin/env python3
"""Baut aus den Marp-Quellen der Nuggets: HTML-Folien, PDF, vertonte Videos und die Übersichtsseiten.

Aufruf (aus nuggets/):
    python tools/build.py                 # alles bauen, bereits aktuelle Nuggets überspringen
    python tools/build.py --only 1-einstieg/01
    python tools/build.py --no-video      # nur Folien + Seiten
    python tools/build.py --pages-only    # nur Übersichtsseiten aus vorhandenen JSON-Dateien
    python tools/build.py --force

Voraussetzungen: Node (npx @marp-team/marp-cli), ffmpeg, piper-tts mit deutscher Stimme
(Pfad über PIPER_VOICE, Standard: tools/voices/de-kerstin-low.onnx), Chromium (CHROME_PATH).
"""
import argparse, hashlib, json, os, re, shutil, subprocess, sys, tempfile, urllib.error, urllib.request, wave
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]          # nuggets/
SRC = ROOT / "src"
THEME = ROOT / "theme" / "nugget.css"
TOOLS = ROOT / "tools"
DOCS = ROOT.parent / "docs" / "nuggets"             # docs/nuggets
MEDIA = DOCS / "media"
VOICE = Path(os.environ.get("PIPER_VOICE", TOOLS / "voices" / "de-kerstin-low.onnx"))
if "CHROME_PATH" not in os.environ and Path("/opt/pw-browsers/chromium").exists():
    os.environ["CHROME_PATH"] = "/opt/pw-browsers/chromium"
NPX = shutil.which("npx") or "npx"                  # unter Windows npx.cmd
if sys.platform == "win32" and not sys.flags.utf8_mode:
    # Quellen, Theme und JSON sind UTF-8; ohne UTF-8-Modus liest Windows cp1252 (falsche Hashes, Abbruch)
    sys.exit(subprocess.call([sys.executable, "-X", "utf8", *sys.argv]))

BEREICHE = {
    "1-einstieg": ("Einstieg", "Für alle, die gerade anfangen: Was ist KI, wie fange ich an, was muss ich beachten?"),
    "2-didaktik": ("Didaktische Grundlagen", "Lernziele, Constructive Alignment, Feedback und Prüfen – die Basis für jeden KI-Einsatz."),
    "3-ki-verstehen": ("KI verstehen", "Wie Sprachmodelle funktionieren – und wo ihre Grenzen liegen."),
    "4-fortgeschrittene": ("Fortgeschrittene", "KI-Tutoren, eigene Materialien, Agenten und lokale Modelle."),
    "5-openolat-grundlagen": ("OpenOLAT-Grundlagen", "Oberfläche, Rollen, Kurseditor und Lernressourcen."),
    "6-openolat-kursaufbau": ("Aufbau von OpenOLAT-Kursen", "Vom leeren Kurs zum strukturierten Lernpfad – Klick für Klick."),
    "7-fortgeschrittene-themen": ("Fortgeschrittene Themen", "KI-Regeln, KI-generierte Tests, Analytics, Barrierefreiheit und OER."),
    "8-scorm-und-video": ("SCORM und Video", "Lerneinheiten mit Tests und ausgelosten Werten, Videos über Panopto – Klick für Klick in OpenOLAT."),
    "9-folien": ("Folien erstellen", "LaTeX Beamer oder PowerPoint, Grafiken mit TikZ und ein Beispiel aus der Vorlesung."),
}

# Aussprachehilfen für die Sprachsynthese (nur Vertonung, nicht Folientext)
AUSSPRACHE = [
    (r"\bz\. ?B\.", "zum Beispiel"), (r"\bd\. ?h\.", "das heißt"), (r"\bu\. ?a\.", "unter anderem"),
    (r"\bbzw\.", "beziehungsweise"), (r"\bca\.", "circa"), (r"\bggf\.", "gegebenenfalls"), (r"\bvgl\.", "vergleiche"),
    (r"\bOpenOLAT\b", "Open Olat"), (r"\bOLAT\b", "Olat"), (r"\bClaude Code\b", "Klohd Kohd"), (r"\bClaude\b", "Klohd"),
    (r"\bCLAUDE\.md\b", "Klohd Punkt M D"), (r"\bSCORM\b", "Skorm"), (r"\bTikZ\b", "Tickz"),
    (r"\bLaTeX\b", "Latech"), (r"\bBeamer\b", "Biemer"), (r"\biframe\b", "Ei-Frehm"), (r"\bChatGPT\b", "Tschätt G P T"), (r"\bLLMs?\b", "L L M"),
    (r"\bRAG\b", "Rack"), (r"\bQTI\b", "Q T I"), (r"\bHTML\b", "H T M L"), (r"\bScore\b", "Skohr"), (r"\bZIP\b", "Zipp"),
    (r"\bCode\b", "Koud"), (r"\bSeiteninhalt\b", "Seiten-Inhalt"),
    (r"\bKurseditor\b", "Kurs-Editor"), (r"\bKI-", "K I "), (r"\bKI\b", "K I"),
    (r"\bChatbots\b", "Tschätt-Bots"), (r"\bChatbot\b", "Tschätt-Bot"), (r"\bchatten\b", "tschätten"),
    (r"\bUrheber", "Uhrheber"), (r"\bFeed-up\b", "Fied app"), (r"\bFeed-forward\b", "Fied forwört"),
    (r"\bExcelimport\b", "Exel-Import"), (r"\bVerb(en|s)?\b", r"Wärb\1"), (r"\bStück", "Stühck"),
    (r"(?<=[a-zäöüß])stück", "stühck"), (r"\bMac\b", "Mäck"), (r"\bdrücken\b", "drüken"),
    (r"\bAlternativtext", "Alternativ-Text"), (r"\bFragenpool", "Fragen-Puhl"), (r"\bRückmeldung", "Rühckmeldung"),
    (r"\bLernressource", "Lern-Ressource"), (r"\bE-Mail-Adresse", "E-Mail Adresse"), (r"\bLerninhalt", "Lern-Inhalt"),
    (r"\bQuelltext", "Quell-Text"), (r"\b([Ee])inbettungscode\b", r"\1in-Bettungs-Koud"),
    (r"\b([Ee])inbett", r"\1in-Bett"), (r"\bgebettet", "ge-bettet"), (r"\bLMS\b", "L M S"), (r"\bDSGVO\b", "D S G V O"),
    (r"\bPrompts\b", "Prommpts"), (r"\bPrompt\b", "Prommpt"), (r"\bOER\b", "O E R"), (r"\bAI Act\b", "A I Äckt"),
    (r"\bLearning Analytics\b", "Lörning Änalitiks"), (r"\bFeedback\b", "Fiedbäck"), (r"\bTerminal\b", "Törminal"),
    (r"\bTutor\b", "Tutor"), (r"\bOllama\b", "Ollama"), (r"\bToken\b", "Tohken"), (r"\bMoodle\b", "Muhdl"),
    (r"\bBlended Learning\b", "Blendet Lörning"), (r"\bFlipped Classroom\b", "Flippt Klassruhm"),
]

# Marp-Direktiven (werden nicht als Sprechertext gewertet)
DIREKTIVEN = (r"(?:theme|style|headingDivider|size|math|title|description|author|image|keywords|url|marp|lang|"
              r"paginate|header|footer|class|backgroundColor|backgroundImage|backgroundPosition|"
              r"backgroundRepeat|backgroundSize|color|transition)")

VOICE_URL = "https://huggingface.co/rhasspy/piper-voices/resolve/main/de/de_DE/kerstin/low/de_DE-kerstin-low.onnx"

def stimme_sicherstellen():
    """Lädt die deutsche Piper-Stimme (kerstin, low), falls sie fehlt – auch unter Windows."""
    if VOICE.exists():
        return
    if "PIPER_VOICE" in os.environ:
        sys.exit(f"Stimme {VOICE} (PIPER_VOICE) nicht gefunden")
    VOICE.parent.mkdir(parents=True, exist_ok=True)
    print("Lade deutsche Stimme (~60 MB) …")
    with tempfile.TemporaryDirectory() as td:
        try:
            for url, ziel in ((VOICE_URL + ".json", VOICE.name + ".json"), (VOICE_URL, VOICE.name)):
                urllib.request.urlretrieve(url, Path(td) / ziel)
        except urllib.error.URLError as e:
            sys.exit(f"Download der Stimme fehlgeschlagen ({e}). macOS mit python.org-Python: "
                     f"'Install Certificates.command' ausführen; sonst bash tools/get_voice.sh.")
        # erst nach vollständigem Download verschieben (keine halben Dateien), .onnx zuletzt
        for f in sorted(Path(td).iterdir(), key=lambda f: f.suffix == ".onnx"):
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
    notes, klicks = [], []
    for s in slides:
        cs = [c.strip() for c in re.findall(r"<!--(.*?)-->", s, re.S)]
        klicks.append(next((c.split(":", 1)[1].strip() for c in cs if c.startswith("klick:")), None))
        cs = [c for c in cs if not c.startswith("klick:")
              and not re.fullmatch(rf"(?:\s*_?{DIREKTIVEN}\s*:[^\n]*\n?)+", c)]
        notes.append(" ".join(cs))
    return meta, notes, klicks, text

# ---------- Echte Klick-für-Klick-Aufnahmen (tools/record.mjs → docs/media/klick/) ----------
KLICK = ROOT.parent / "docs" / "media" / "klick"
ORDINAL = r"\b(?:Erstens|Zweitens|Drittens|Viertens|Fünftens|Sechstens|Siebtens|Achtens|Neuntens|Zehntens)\b"

def klick_name(cid):
    return cid.replace("/", "__")

def klick_info(cid):
    p = KLICK / f"{klick_name(cid)}.json"
    if not p.exists() or not (KLICK / f"{klick_name(cid)}.mp4").exists():
        sys.exit(f"Aufnahme fehlt: {p.with_suffix('.mp4')}\n  → erst aufnehmen: node tools/record.mjs {cid}")
    return json.loads(p.read_text(encoding="utf-8"))

def marp_quelle(text, out: Path):
    """Ersetzt <!-- klick: ID --> durch das Vorschaubild der Aufnahme (Pfad relativ zum Ausgabeordner)."""
    def rep(m):
        cid = m.group(1)
        info = klick_info(cid)
        rel = os.path.relpath(KLICK / f"{klick_name(cid)}.png", out).replace("\\", "/")
        return (f'<div class="klick"><img src="{rel}" alt="Bildschirmaufnahme: {info.get("titel") or cid}"></div>\n\n'
                f'<div class="klick-hint">Originalaufnahme · im Video Klick für Klick · Stand {info.get("aufgenommen", "")}</div>')
    return re.sub(r"<!--\s*klick:\s*(\S+?)\s*-->", rep, text)

def tts(text, wav):
    # Text als UTF-8-Bytes übergeben und Piper UTF-8 lesen lassen (sonst unter Windows cp1252 → Umlaute als Zeichensalat)
    env = {**os.environ, "PYTHONIOENCODING": "utf-8", "PYTHONUTF8": "1"}
    subprocess.run([sys.executable, "-m", "piper", "-m", str(VOICE), "-f", str(wav), "--sentence-silence", "0.35"],
                   input=sprechtext(text).encode("utf-8"), capture_output=True, check=True, env=env)
    return wav_len(wav)

AUDIO = ["-c:a", "aac", "-b:a", "64k", "-ar", "44100", "-ac", "1"]

def seg_folie(png, wav, d, seg):
    sh(["ffmpeg", "-y", "-loglevel", "error", "-loop", "1", "-framerate", "25", "-i", str(png),
        "-i", str(wav), "-af", "adelay=500|500,apad", "-t", f"{d:.2f}",
        "-vf", "scale=1280:720,format=yuv420p", "-c:v", "libx264", "-tune", "stillimage",
        "-crf", "28", "-r", "25", *AUDIO, str(seg)])

def seg_klick(cid, note, td: Path, i, t0):
    """Clip + Sprechertext synchron: Text wird an „Erstens, Zweitens …“ geteilt, jeder Teil beginnt mit seinem Schritt."""
    info, clip = klick_info(cid), KLICK / f"{klick_name(cid)}.mp4"
    # Teilschritte: Eintrag {"n": <Schritt>, "t": <s>, "teil": true} in der Clip-JSON, im Text eingeleitet mit
    # „Anschließend“ oder „Zum Schluss“ (nur bei Clips mit Teilschritten als Trenner gewertet)
    trenner = ORDINAL + (r"|\bAnschließend\b|\bZum Schluss\b" if any(m.get("teil") for m in info["schritte"]) else "")
    teile = [x.strip() for x in re.split(rf"(?={trenner})", note) if x.strip()]
    marken = sorted(m["t"] for m in info["schritte"] if isinstance(m.get("n"), int))
    starts = [0.0] + marken
    if len(teile) == len(marken) and marken and re.match(ORDINAL, teile[0]):
        starts = [0.0] + marken[1:]   # Text beginnt direkt mit „Erstens“: erster Teil ab Clipbeginn
    if len(teile) != len(starts) or any(b <= a for a, b in zip(starts, starts[1:])):
        print(f"  Hinweis: {cid}: {len(teile)} Textteile, {len(marken)} Schritte – Clip läuft ohne Feinabstimmung")
        teile, starts = [note], [0.0]
    ends = starts[1:] + [info["dauer"]]
    segs, vtt, t = [], [], t0
    for j, (txt, a, b) in enumerate(zip(teile, starts, ends)):
        wav, seg = td / f"k{i:02}_{j:02}.wav", td / f"k{i:02}_{j:02}.mp4"
        # vor der nächsten Schrittmarke einfrieren: sonst zeigt das Standbild schon die Einblendung des Folgeschritts
        ad, vd = tts(txt, wav), b - a - (0.3 if j < len(teile) - 1 and b - a > 1.0 else 0)
        d = max(ad + 0.9, vd + (0.6 if j == len(teile) - 1 else 0))
        sh(["ffmpeg", "-y", "-loglevel", "error", "-ss", f"{a:.3f}", "-t", f"{vd:.3f}", "-i", str(clip), "-i", str(wav),
            "-filter_complex", f"[0:v]fps=25,scale=1280:720,tpad=stop_mode=clone:stop_duration={d:.2f},format=yuv420p[v];"
                               f"[1:a]adelay=300|300,apad[a]",
            "-map", "[v]", "-map", "[a]", "-t", f"{d:.2f}", "-c:v", "libx264", "-crf", "26", "-r", "25", *AUDIO, str(seg)])
        vtt += untertitel(txt, t + 0.3, t + ad + 0.3)
        segs.append(seg)
        t += d
    return segs, vtt, t

def sprechtext(t):
    for pat, rep in AUSSPRACHE:
        t = re.sub(pat, rep, t)
    return re.sub(r"\s+", " ", t).strip()

def wav_len(p):
    with wave.open(str(p)) as w:
        return w.getnframes() / w.getframerate()

def build_deck(md: Path, args):
    bereich, slug = md.parent.name, md.stem
    meta, notes, klicks, text = parse(md)
    out = MEDIA / bereich
    out.mkdir(parents=True, exist_ok=True)
    clips = "".join((KLICK / f"{klick_name(k)}.json").read_text(encoding="utf-8")
                    for k in klicks if k and (KLICK / f"{klick_name(k)}.json").exists())
    digest = hashlib.sha1((text + THEME.read_text(encoding="utf-8").replace("\r\n", "\n") + json.dumps(AUSSPRACHE) + clips).encode()).hexdigest()[:12]
    info_p = out / f"{slug}.json"
    info = json.loads(info_p.read_text(encoding="utf-8")) if info_p.exists() else {}
    marp = [NPX, "--prefix", str(TOOLS), "marp", "--no-stdin", "--html", "--allow-local-files", "--theme", str(THEME)]
    # Marp-Quelle mit eingesetzten Vorschaubildern neben die Ausgabe legen (relative Bildpfade passen dann online)
    quelle = out / f".{slug}.src.md"
    quelle.write_text(marp_quelle(text, out), encoding="utf-8")
    try:
        if args.force or info.get("hash") != digest or not (out / f"{slug}.html").exists():
            sh(marp + [str(quelle), "-o", str(out / f"{slug}.html")])
            sh(marp + ["--pdf", str(quelle), "-o", str(out / f"{slug}.pdf")])
            info["video"] = info["vtt"] = info["dauer"] = None
            # veraltete Videos nicht weiter ausliefern
            (out / f"{slug}.mp4").unlink(missing_ok=True)
            (out / f"{slug}.vtt").unlink(missing_ok=True)
        dauer = info.get("dauer")
        if not args.no_video and (args.force or info.get("hash") != digest or not info.get("video")
                                  or not info.get("vtt")):
            dauer = build_video(md, quelle, notes, klicks, out, slug, marp)
            info["video"], info["vtt"] = f"{slug}.mp4", f"{slug}.vtt"
    finally:
        quelle.unlink(missing_ok=True)
    info.update(hash=digest, titel=meta.get("title", slug), beschreibung=meta.get("description", ""),
                folien=len(notes), dauer=dauer, skript=notes, klick=[k for k in klicks if k])
    info_p.write_text(json.dumps(info, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"✓ {bereich}/{slug}" + (f" ({dauer:.0f} s)" if dauer else ""))

def build_video(md, quelle, notes, klicks, out, slug, marp):
    stimme_sicherstellen()
    with tempfile.TemporaryDirectory() as td:
        td = Path(td)
        sh(marp + ["--images", "png", str(quelle), "-o", str(td / "s.png")])
        pngs = sorted(td.glob("s.*.png"))
        if len(pngs) != len(notes):
            sys.exit(f"{md}: {len(pngs)} Folien, aber {len(notes)} Notizblöcke")
        segs, vtt, t0 = [], ["WEBVTT", ""], 0.0
        for i, (png, note, klick) in enumerate(zip(pngs, notes, klicks)):
            if not note:
                sys.exit(f"{md}: Folie {i+1} hat keinen Sprechertext")
            if klick:
                s, v, t0 = seg_klick(klick, note, td, i, t0)
                segs += s
                vtt += v
                continue
            wav = td / f"a{i:02}.wav"
            d = tts(note, wav) + 1.2
            vtt += untertitel(note, t0 + 0.5, t0 + d - 0.6)
            t0 += d
            seg = td / f"v{i:02}.mp4"
            seg_folie(png, wav, d, seg)
            segs.append(seg)
        lst = td / "list.txt"
        lst.write_text("".join(f"file '{s.as_posix()}'\n" for s in segs), encoding="utf-8")
        sh(["ffmpeg", "-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", str(lst),
            "-c", "copy", "-movflags", "+faststart", str(out / f"{slug}.mp4")])
        dauer = float(sh(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of",
                          "csv=p=0", str(out / f"{slug}.mp4")]))
        (out / f"{slug}.vtt").write_text("\n".join(vtt), encoding="utf-8")
        return dauer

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
                "    Klick-für-Klick-Folien zeigen, wo vorhanden, **echte Bildschirmaufnahmen** (OpenOLAT 20.3 und Panopto, Stand November 2026), sonst schematische Darstellungen. Menübezeichnungen können je nach Version abweichen.", ""]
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
