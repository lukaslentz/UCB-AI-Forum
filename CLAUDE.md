# CLAUDE.md – Projektregeln „KI in der Lehre“

## Worum es geht
Informationsplattform für Hochschullehrende zum Einsatz von KI in der Lehre (kein Forum). Statische Website mit MkDocs Material,
veröffentlicht über GitLab Pages auf gitlab.rlp.net (Betreiber ZDV der Uni Mainz): https://lkln2142908072.pages.gitlab.rlp.net/ki-in-der-lehre/ (eindeutige Pages-Domain bewusst abgeschaltet). Die Pipeline
`.gitlab-ci.yml` baut bei jedem Push auf `main` beide Fassungen; `site_url` kommt dort aus `CI_PAGES_URL`
(lokal Standardwert 127.0.0.1). Projekt: https://gitlab.rlp.net/lkln2142908072/ki-in-der-lehre (Remote `origin`). Das frühere GitHub-Repository
(Remote `github`) wird archiviert; sein Branch `gh-pages` zeigt nur noch eine Hinweisseite mit Weiterleitung.

Bereiche: Konzept, Wiki (Glossar, Links), Leitfaden KI in der
Lehre (mit Literatur), OpenOLAT (inkl. SCORM und Videos über Panopto), Folien, Tutorials, Nuggets (43 kurze
Präsentationen mit vertonten Videos und Untertiteln), Hilfe (mit Seitenassistent), Rechtliches (Vorlagen mit Platzhaltern).

## Arbeitsweise (vom Projektverantwortlichen festgelegt)
- **Sprache:** Deutsch. Ehrlich und kritisch, nicht nach dem Mund reden.
- **Alle Ergebnisse werden von unabhängigen Agenten geprüft.** Änderungswünsche selbstständig umsetzen und erneut
  prüfen lassen, bis eine Prüfung ohne Änderungswünsche zurückkommt. Prüfer melden nur substanzielle Mängel
  (fachlich falsch, irreführend, nicht funktionierend, Richtlinienverstoß, Darstellungsfehler), keine Stilfragen.
- Keine erfundenen Studien, Zahlen, Quellen oder Menüpunkte. Literatur und Rechtsaussagen vor Übernahme verifizieren.
- Keine personenbezogenen Daten in Inhalte, Screenshots oder Beispielkurse.

## Verbindliche Fakten
Rechtliche, technische und OpenOLAT-Aussagen müssen zur **Fakten-Referenz** in `nuggets/README.md`
(Abschnitt „Verbindliche Fakten-Referenz“) passen – u. a. AI Act inkl. Änderung durch VO (EU) 2026/1744,
Datenschutz, Urheberrecht, Claude-Code-Bedienung, OpenOLAT-Bezeichnungen. Neue geprüfte Fakten dort ergänzen.

OpenOLAT-Bezeichnungen wurden bisher gegen die deutschen Sprachdateien des Quellcodes
(`LocalStrings_de.properties` in https://github.com/OpenOLAT/OpenOLAT) geprüft. Mit Zugang zur OpenOLAT-Instanz
der Hochschule gelten die dort sichtbaren Bezeichnungen; Abweichungen zur Fakten-Referenz dort nachtragen.

## Nuggets
- Quellen: `nuggets/src/<bereich>/NN-slug.md` (Marp-Format, Sprechertext als `<!-- … -->` je Folie).
  Autorenrichtlinie: `nuggets/README.md`.
- Bauen (erzeugt HTML, PDF, MP4, WebVTT und die Seiten unter `docs/nuggets/`; läuft unter Windows, macOS, Linux):
  ```bash
  python -m venv .venv                     # eigene Umgebung im Repo-Hauptordner (Windows ohne "python": py -m venv .venv)
  # Für Claude Code: den Interpreter der venv direkt aufrufen statt aktivieren (Aktivierung hält nicht
  # zwischen Befehlen):  Windows (Git Bash): .venv/Scripts/python …   |   macOS/Linux: .venv/bin/python …
  # Manuell im Terminal aktivieren: Windows cmd .venv\Scripts\activate, PowerShell .venv\Scripts\Activate.ps1
  #   (ggf. vorher Set-ExecutionPolicy -Scope CurrentUser RemoteSigned), macOS/Linux source .venv/bin/activate
  .venv/Scripts/python -m pip install -r requirements.txt piper-tts   # macOS/Linux: .venv/bin/python
  cd nuggets
  npm ci --prefix tools                    # Marp CLI (braucht Node.js; nutzt package-lock.json)
  ../.venv/Scripts/python tools/build.py   # macOS/Linux: ../.venv/bin/python; Optionen siehe unten
  ```
  Die deutsche Stimme lädt `build.py` beim ersten Videobau selbst (~60 MB). Außerdem nötig: `ffmpeg` inkl. `ffprobe`
  im Suchpfad und ein Chrome/Chromium/Edge (Marp sucht ihn selbst; sonst `CHROME_PATH` setzen).
- Der Pages-Workflow baut die Nuggets **nicht**. Nach jeder Änderung unter `nuggets/src/` (oder am Theme bzw. an
  `build.py`) lokal bauen und die erzeugten Dateien unter `docs/nuggets/` (Seiten und `media/`) mit committen.
  `docs/nuggets/*.md` nie von Hand bearbeiten – sie werden von `build.py` überschrieben.
- `build.py` baut nur, was sich geändert hat (Hash über Quelle, Theme, Ausspracheliste). Optionen: `--only 3-ki-verstehen/02`,
  `--no-video`, `--pages-only`, `--force`. **`--force` nur zusammen mit `--only` verwenden** – ein Komplettneubau aller
  Videos dauert Stunden und ersetzt alle MP4-Dateien. Nach dem Bau mit `git status` prüfen, dass nur die erwarteten
  Nuggets unter `docs/nuggets/media/` geändert sind. Werden unerwartet alle neu gebaut, nichts committen und die
  Ursache klären (z. B. Zeilenenden, siehe `.gitattributes`).
- Klick-für-Klick-Folien und -Seiten zeigen **echte Bildschirmaufnahmen** (OpenOLAT 20.3 auf olat.vcrp.de, Panopto der
  Hochschule Trier), aufgenommen im Demo-Kurs „KI-Forum Demo – Statistik WiSe 2026/27 (bitte ignorieren)“ (Status
  Vorbereitung). Werkzeuge, Regeln (Anonymisierung über die lokale `nuggets/tools/anonym.json`, nur Demo-Kurse) und
  bekannte OpenOLAT-Eigenheiten: Abschnitt „Klick-für-Klick-Clips“ in `nuggets/README.md`. Name und Profilbild des
  Projektverantwortlichen dürfen sichtbar sein (seine Entscheidung), Daten Dritter nie.
- Die Seiten betten **vertonte** Fassungen der Klick-Clips ein (`docs/media/klick/vertont/`, erzeugt mit
  `tools/vertonen.py` aus dem Sprechertext der zugehörigen Nugget-Folie). Nach Neuaufnahme oder Textänderung neu
  erzeugen; die stummen Originale in `docs/media/klick/` braucht `build.py`.
- Noch offen: Klick-Videos aus der Claude-Desktop-App und dem Terminal (brauchen manuelle Aufnahme bzw. eine
  installierte Claude-Code-Kommandozeile, siehe `tools/desktop_clip.py`, `tools/vhs_clip.py`); Chatbot-Folien
  bleiben schematisch (claude.ai blockiert automatisierte Browser).

## Pfad-Variante
Verspielte Fassung derselben Inhalte mit pfadbasierter Navigation (Startseite „Möchtest du … mehr verstehen /
eine Idee umsetzen / dich inspirieren lassen“), seit Dezember 2026 die **Hauptseite** (Wurzel der Pages-Adresse); die klassische Fassung (`mkdocs.yml`) liegt unter
`/klassisch/`. Konfiguration `mkdocs-pfade.yml`
(erbt von `mkdocs.yml`), Startseite `pfade/start.md`, Pfade/Ziele/Stationen in `pfade/pfade.json`, Hook
`pfade/hooks.py` (prüft beim Bau jede Station samt Anker), Layout und Verhalten in `pfade/theme/assets/pfade/`.
Neue Seiten bei Bedarf als Station in `pfade.json` eintragen. Vorschau:
`.venv/Scripts/python -m mkdocs serve -f mkdocs-pfade.yml -a 127.0.0.1:8001` (Änderungen unter `pfade/` erfordern
einen Neustart). Vor dem Push auch `mkdocs build --strict -f mkdocs-pfade.yml` ausführen.

## Speicherort
Liegt das Repository in einem synchronisierten Ordner (z. B. Seafile, OneDrive), dürfen `.git/`, `.venv/`, `site/`,
`nuggets/tools/node_modules/` und `nuggets/tools/voices/` nicht synchronisiert werden. Bei Seafile:
`seafile-ignore.txt` im **Wurzelordner der Seafile-Bibliothek** anlegen (nicht im Repo-Ordner), mit Pfaden relativ zur
Bibliothek, z. B. `UCB-KI-Forum/.git/`, `UCB-KI-Forum/.venv/`, `UCB-KI-Forum/site/`,
`UCB-KI-Forum/nuggets/tools/node_modules/`, `UCB-KI-Forum/nuggets/tools/voices/` (Syntax in der Seafile-Hilfe prüfen).
Vor dem ersten Klonen anlegen; schon synchronisierte Ordner werden dadurch nicht vom Server entfernt. Gleichzeitiges Arbeiten auf mehreren Rechnern nur über Git (pull/push), nie über die Synchronisation.

## Seite lokal bauen und prüfen
```bash
.venv/Scripts/python -m pip install -r requirements.txt   # macOS/Linux: .venv/bin/python
.venv/Scripts/python -m mkdocs serve          # Vorschau unter http://127.0.0.1:8000
.venv/Scripts/python -m mkdocs build --strict # muss ohne Warnungen durchlaufen; Ausgabe in site/ (per .gitignore ausgeschlossen)
```
Jeder Push auf `main` (nach gitlab.rlp.net) veröffentlicht sofort – vorher `mkdocs build --strict` lokal ausführen. Neue Seiten in `nav`
in `mkdocs.yml` eintragen (fehlende Einträge meldet `--strict` nicht als Fehler). Neue Tutorials nach
`docs/tutorials/_vorlage.md` anlegen.
Keine externen Schriften/Ressourcen einbinden (Datenschutz; der Workflow prüft auf Google Fonts).

## Offene Punkte vor dem Livegang
Siehe Checkliste in `README.md` (u. a. Platzhalter `REDAKTION@HOCHSCHULE.DE`,
`repo_url` nur mit Hinweis in der Datenschutzerklärung, Impressum/Datenschutz/
Barrierefreiheit ausfüllen und mit Justiziariat bzw. Datenschutzbeauftragten abstimmen).
