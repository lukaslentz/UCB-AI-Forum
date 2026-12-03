# KI in der Lehre

Quelltext der Webseite „KI in der Lehre“ (MkDocs Material).

## Lokal ansehen

```bash
pip install -r requirements.txt
mkdocs serve          # http://127.0.0.1:8000
```

## Veröffentlichen

- **GitLab Pages (gitlab.rlp.net):** Die Pipeline `.gitlab-ci.yml` baut bei jedem Push auf `main` beide Fassungen
  (Pfad-Ansicht als Hauptseite, klassische Ansicht unter `/klassisch/`) und veröffentlicht sie über GitLab Pages.
  Adresse: siehe *Deploy → Pages* im Projekt (`site_url` wird in der Pipeline aus `CI_PAGES_URL` gesetzt).
- **Frühere Adresse:** Bis Dezember 2026 lag die Seite auf GitHub Pages (`lukaslentz.github.io/UCB-AI-Forum`);
  dort steht nur noch eine Hinweisseite mit Weiterleitung auf die neue Adresse. Das GitHub-Repository wird
  danach archiviert (schreibgeschützt).
- **Checkliste vor dem Livegang:**
    - [ ] Platzhalter `REDAKTION@HOCHSCHULE.DE` (u. a. in `docs/index.md`, `docs/hilfe.md`, `docs/wiki/`) ersetzen.
    - [ ] Optional `repo_url` (und `edit_uri`) in `mkdocs.yml` einkommentieren. Achtung: Material lädt dann
      Projektkennzahlen über die GitLab-Schnittstelle im Browser – in der Datenschutzerklärung aufnehmen oder weglassen.
    - [ ] [Impressum](docs/impressum.md), [Datenschutz](docs/datenschutz.md) und
      [Barrierefreiheit](docs/barrierefreiheit.md) ausfüllen und mit
      Justiziariat bzw. Datenschutzbeauftragten abstimmen (u. a. Rolle des ZDV Mainz als Betreiber von gitlab.rlp.net).
    - [ ] Projekt-Sichtbarkeit „Öffentlich“ und *Settings → General → Visibility → Pages* „Everyone“ prüfen.
- **Anderer Webserver:** `mkdocs build` und den Ordner `site/` auf den Webserver kopieren.

## Struktur

```text
docs/
├── index.md, konzept.md
├── wiki/        Glossar digitale Lehre, Links
├── leitfaden/   Leitfaden KI in der Lehre + Literatur
├── openolat/    Kursaufbau, Vorlage, Checkliste
├── nuggets/     Lern-Nuggets (von nuggets/tools/build.py erzeugt, Videos in media/)
└── tutorials/   Kurz-Tutorials (+ Vorlage)
material/             Beispielmaterial (Folien, SCORM-Demo)
nuggets/              Nugget-Quellen (src/), Theme, Build-Werkzeuge (tools/, siehe nuggets/README.md)
pfade/, mkdocs-pfade.yml  Pfad-Variante (siehe CLAUDE.md)
.gitlab-ci.yml        Pipeline für GitLab Pages
```
