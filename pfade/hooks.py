"""MkDocs-Hook für die Pfad-Variante (mkdocs-pfade.yml).

- Startseite: ersetzt docs/index.md durch pfade/start.md und setzt dort die drei Türen mit Zielen und Stationen
  aus pfade/pfade.json ein (funktioniert auch ohne JavaScript; pfade.js macht daraus die verspielte Ansicht).
- Alle Seiten: Seitennavigation links ausblenden, die Navigation läuft über die Pfade.
- Nach dem Bau: prüft, dass jede Station (Seite und Anker) existiert, und schreibt die Daten nach
  assets/pfade/pfade-daten.js für die Pfadleiste auf den Inhaltsseiten.
"""
import html
import json
from pathlib import Path

from mkdocs.exceptions import PluginError

HIER = Path(__file__).resolve().parent


def _daten():
    return json.loads((HIER / "pfade.json").read_text(encoding="utf-8"))


def _href(pid, zid, i, st):
    anker = f"#{st['anker']}" if st.get("anker") else ""
    return f"{st['url']}?pfad={pid}.{zid}&amp;s={i}{anker}"


def _startseite(d):
    e = html.escape
    t = ['<div class="pf-start">', '<section class="pf-held" aria-labelledby="pf-frage">',
         '<p class="pf-dachzeile">KI in der Lehre – Austauschforum</p>',
         '<h1 id="pf-frage" class="pf-frage">Möchtest du …</h1>', '<div class="pf-tueren">']
    for p in d["pfade"]:
        n = sum(len(z["stationen"]) for z in p["ziele"])
        t.append(f'<a class="pf-tuer pf-c-{p["id"]}" href="#{p["id"]}" data-pfad="{p["id"]}">'
                 f'<span class="pf-bild">{p["bild"]}</span>'
                 f'<span class="pf-tuer-titel">… {e(p["frage"])}</span>'
                 f'<span class="pf-tuer-text">{e(p["text"])}</span>'
                 f'<span class="pf-tuer-info" data-pfad-info="{p["id"]}">{len(p["ziele"])} Ziele · {n} Stationen</span>'
                 '</a>')
    t += ["</div>", "</section>"]
    for p in d["pfade"]:
        t.append(f'<section class="pf-pfad pf-c-{p["id"]}" id="{p["id"]}" data-pfad="{p["id"]}" '
                 f'aria-labelledby="pf-h-{p["id"]}">')
        t.append(f'<div class="pf-pfad-kopf"><span class="pf-bild pf-bild--klein">{p["bild"]}</span>'
                 f'<div><h2 id="pf-h-{p["id"]}">{e(p["titel"])}</h2><p class="pf-wohin">Wohin genau?</p></div></div>')
        t.append('<div class="pf-ziele">')
        for z in p["ziele"]:
            zid = f'{p["id"]}.{z["id"]}'
            t.append(f'<article class="pf-ziel" id="{p["id"]}-{z["id"]}" data-ziel="{zid}">')
            t.append(f'<h3>{e(z["titel"])}</h3><p>{e(z["text"])}</p>')
            t.append(f'<p class="pf-ziel-info"><span data-ziel-info="{zid}">{len(z["stationen"])} Stationen</span></p>')
            t.append(f'<ol class="pf-stationen" id="pf-st-{p["id"]}-{z["id"]}">')
            for i, st in enumerate(z["stationen"]):
                t.append(f'<li data-i="{i}"><a href="{_href(p["id"], z["id"], i, st)}">'
                         f'<span class="pf-art">{e(st["art"])}</span> <span class="pf-st-titel">{e(st["titel"])}</span></a></li>')
            t.append("</ol>")
            t.append(f'<a class="pf-los" data-los="{zid}" href="{_href(p["id"], z["id"], 0, z["stationen"][0])}">'
                     "Los geht’s</a>")
            t.append("</article>")
        t += ["</div>", "</section>"]
    # Alle Bereiche auf einen Blick (für alle, die gezielt etwas suchen)
    t.append('<section class="pf-bereiche" id="alle-bereiche" aria-labelledby="pf-h-bereiche">')
    t.append('<h2 id="pf-h-bereiche">Lieber direkt hin? Alle Bereiche</h2><ul class="pf-bereiche-liste">')
    for b in d.get("bereiche", []):
        t.append(f'<li><a href="{b["url"]}"><strong>{e(b["titel"])}</strong> <span>{e(b["text"])}</span></a></li>')
    t.append("</ul></section>")
    t.append("</div>")
    return "\n".join(t)


def on_page_markdown(markdown, page, config, files, **kwargs):
    hide = list(page.meta.get("hide") or [])
    if "navigation" not in hide:
        hide.append("navigation")
    if page.file.src_uri == "index.md":
        start = (HIER / "start.md").read_text(encoding="utf-8")
        start = start.split("---", 2)[2] if start.startswith("---") else start
        page.meta["title"] = "Start"
        page.meta["hide"] = ["navigation", "toc", "footer"]
        return start.replace("<!-- PFADE -->", _startseite(_daten()))
    page.meta["hide"] = hide
    if page.file.src_uri == "hilfe.md":
        alt = ("Oben wechseln Sie zwischen den Bereichen, links sehen Sie die Seiten des Bereichs, rechts das "
               "Inhaltsverzeichnis\nder aktuellen Seite. Auf dem Smartphone öffnet das Menüsymbol (☰) die Navigation.")
        if alt not in markdown:
            raise PluginError("Pfade: Absatz zur Navigation in docs/hilfe.md geändert – Ersatz in pfade/hooks.py anpassen.")
        markdown = markdown.replace(alt, (
            "In dieser Fassung navigieren Sie über **Pfade**: Auf der Startseite wählen Sie eine der drei Fragen "
            "(mehr verstehen, eine Idee umsetzen, sich inspirieren lassen) und darin ein Ziel. Jedes Ziel führt "
            "Station für Station durch passende Seiten und Abschnitte. Unten am Bildschirm zeigt die Pfadleiste, "
            "wo Sie stehen; mit den Pfeilen gehen Sie weiter oder zurück, „Übersicht“ führt zu den Stationen "
            "des Ziels, mit × verlassen Sie den Pfad (direkt danach lässt sich das rückgängig machen). Kommen "
            "Sie ohne Pfad auf eine Seite, die zu einem Pfad gehört, bietet ein Hinweis unten den Einstieg an. "
            "Wer lieber direkt zu einem Bereich springt, nutzt „Alle Bereiche“ oben in der Kopfleiste. Auf großen "
            "Bildschirmen steht rechts das Inhaltsverzeichnis der aktuellen Seite. Besuchte Stationen merkt sich nur Ihr eigener "
            "Browser. Impressum, Datenschutz und Barrierefreiheit sind unten auf jeder Seite verlinkt; die "
            "[klassische Ansicht](https://lukaslentz.github.io/UCB-AI-Forum/) zeigt alle Bereiche als Menü."))
    return markdown


def on_post_build(config, **kwargs):
    d = _daten()
    site = Path(config["site_dir"])
    fehler = []
    for p in d["pfade"]:
        for z in p["ziele"]:
            for st in z["stationen"]:
                f = site / st["url"] / "index.html"
                if not f.exists():
                    fehler.append(f"{p['id']}.{z['id']}: Seite fehlt: {st['url']}")
                elif st.get("anker") and f'id="{st["anker"]}"' not in f.read_text(encoding="utf-8"):
                    fehler.append(f"{p['id']}.{z['id']}: Anker fehlt: {st['url']}#{st['anker']}")
    for b in d.get("bereiche", []):
        if not (site / b["url"] / "index.html").exists():
            fehler.append(f"bereiche: Seite fehlt: {b['url']}")
    if fehler:
        raise PluginError("Pfade: ungültige Stationen in pfade/pfade.json:\n  " + "\n  ".join(fehler))
    ziel = site / "assets" / "pfade" / "pfade-daten.js"
    ziel.parent.mkdir(parents=True, exist_ok=True)
    ziel.write_text("window.PFADE = " + json.dumps(d, ensure_ascii=False) + ";\n", encoding="utf-8")
