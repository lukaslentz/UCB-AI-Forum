# KI in der Lehre – Austauschforum

Quelltext der Forum-Webseite (MkDocs Material).

## Lokal ansehen

```bash
pip install -r requirements.txt
mkdocs serve          # http://127.0.0.1:8000
```

## Veröffentlichen

- **GitHub Pages:** Workflow `.github/workflows/pages.yml` baut bei jedem Push auf `main` und veröffentlicht
  die Seite auf dem Branch `gh-pages` (inkl. `.nojekyll`). Voraussetzung: GitHub Pages ist einmalig unter
  *Settings → Pages* auf Branch `gh-pages` / `(root)` eingestellt (siehe Checkliste).
  Adresse: <https://lukaslentz.github.io/UCB-AI-Forum/>.
- **Checkliste vor dem Livegang:**
    - [x] Repository-Adresse eingetragen (`lukaslentz/UCB-AI-Forum`), `site_url` gesetzt.
    - [ ] Platzhalter `REDAKTION@HOCHSCHULE.DE` (in `docs/community/mitglieder.md`, `wuensche.md`) ersetzen.
    - [ ] Optional `repo_url` (und `edit_uri`) in `mkdocs.yml` einkommentieren. Achtung: `repo_url` löst einen
      Abruf von api.github.com im Browser aus – in der Datenschutzerklärung aufnehmen oder `repo_url` weglassen.
    - [ ] Unter *Issues → Labels* die Labels `wunsch`, `angenommen`, `in Arbeit`, `erledigt`, `abgelehnt` anlegen.
    - [ ] [Impressum](docs/impressum.md), [Datenschutz](docs/datenschutz.md) und
      [Barrierefreiheit](docs/barrierefreiheit.md) ausfüllen und mit
      Justiziariat bzw. Datenschutzbeauftragten abstimmen.
    - [ ] **Einmalig nötig:** *Settings → Pages*: Source „Deploy from a branch“, Branch `gh-pages`, Ordner `/ (root)` wählen und speichern; danach den Workflow unter *Actions* per „Run workflow“ erneut starten. (Ein Push mit `GITHUB_TOKEN` aktiviert Pages nicht zuverlässig von selbst.)
    - [ ] *Settings → General → Features*: *Discussions* aktivieren.
- **Hochschulserver:** `mkdocs build` und den Ordner `site/` auf den Webserver kopieren.

## Struktur

```text
docs/
├── index.md, konzept.md
├── community/   Diskussion, Dateien, Wünsche, Links, Mitglieder
├── wiki/        Glossar digitale Lehre
├── leitfaden/   Leitfaden KI in der Lehre + Literatur
├── openolat/    Kursaufbau, Vorlage, Checkliste
├── nuggets/     Lern-Nuggets (von nuggets/tools/build.py erzeugt, Videos in media/)
└── tutorials/   Kurz-Tutorials (+ Vorlage)
data/mitglieder.yml   Mitgliederliste (nur mit Einwilligung)
material/             geteilte Dateien
nuggets/              Nugget-Quellen (src/), Theme, Build-Werkzeuge (tools/, siehe nuggets/README.md)
.github/              Pages-Workflow, Issue-Vorlagen
```
