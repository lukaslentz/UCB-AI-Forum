# Nuggets – Autorenrichtlinie und Technik

Nuggets sind kurze, leicht verdauliche Info-Häppchen: **5 Folien + vertontes Video (ca. 1,5–3 min)**.
Quelle ist jeweils **eine Markdown-Datei** im [Marp](https://marp.app/)-Format unter `src/<bereich>/NN-slug.md`.
Aus ihr erzeugt `tools/build.py` HTML-Folien, PDF, ein MP4-Video (Sprachsynthese) und die Seiten unter `docs/nuggets/`.

Referenzbeispiel: `src/1-einstieg/01-was-ist-generative-ki.md`

## Aufbau eines Nuggets (verbindlich)

| Folie | Inhalt |
|---|---|
| 1 | Titelfolie (`_class: lead`) mit Kicker „Nugget · Bereich“, Titel, ein Satz Nutzenversprechen |
| 2–4 | Inhalt. **Mindestens eine Folie ist ein Beispiel**, bei Praxisthemen eine **Klick-für-Klick-Anleitung** (schematische Oberfläche `.ui` oder Terminal `.term`, mit `.step`-Nummern) |
| 5 | Merksatz (`_class: merke`) + Verweis auf das nächste Nugget |

## Front Matter

```yaml
---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · <Bereichsname> · NN"
title: "<Titel>"
description: "<ein Satz, max. 110 Zeichen>"
---
```

## Folientext

- Max. **5 Aufzählungspunkte**, max. ca. 45 Wörter pro Folie. Lieber knapp – die Erklärung steckt im Sprechertext.
- Bausteine: `.cols` (zwei Spalten), `.box` / `.box ok` / `.box warn`, `blockquote` (Kernaussage), Tabellen (max. 4 Zeilen).
- Markdown in HTML-Blöcken braucht **Leerzeilen** nach `<div …>` und vor `</div>`.
- Unter schematischen Oberflächen: `<div class="hint">Schematische Darstellung – Bezeichnungen können je nach Version abweichen</div>`.

## Sprechertext (Vertonung)

- Steht als HTML-Kommentar `<!-- … -->` unter **jeder** Folie (genau ein Kommentar pro Folie, Direktiven wie `<!-- _class: lead -->` zählen nicht).
- **45–90 Wörter pro Folie**, gesprochene Sprache, Sie-Form, kurze Sätze.
- Erklärt die Folie, liest sie **nicht** vor. Bei Klick-Anleitungen: „Erstens … Zweitens … Klicken Sie auf …“.
- Für die Sprachsynthese: **keine Abkürzungen** (statt „z. B.“ → „zum Beispiel“), keine Sonderzeichen, Klammern, Pfeile, Emojis, URLs oder Formeln; Zahlen als Ziffern sind ok. Englische Begriffe sparsam.

## Inhaltliche Qualität

- Fachlich korrekt, nüchtern, keine Werbesprache. Keine erfundenen Studien oder Zahlen. Literatur nur, wenn sicher (siehe `docs/leitfaden/literatur.md`).
- OpenOLAT: nur etablierte Begriffe (Autorenbereich, Kurseditor, Kursbaustein, Publizieren, Lernpfad, Mitgliederverwaltung, Einstellungen, Lernressource, Test, Fragenpool). Klickpfade als *typischer Weg* formulieren und einmal pro Nugget auf mögliche Versionsunterschiede hinweisen.
- Datenschutz-Hinweis, wo relevant (keine Studierendendaten in externe KI-Dienste).

## Bauen

Funktioniert unter Windows, macOS und Linux. Voraussetzungen: Python 3, Node.js, `ffmpeg` (inkl. `ffprobe`) und ein
Chrome/Chromium/Edge. Empfohlen ist eine virtuelle Python-Umgebung im Repo-Hauptordner (siehe `CLAUDE.md`).

```bash
python -m pip install piper-tts             # einmalig: Sprachsynthese (Windows ggf. py, macOS/Linux ggf. python3)
cd nuggets
npm ci --prefix tools                       # einmalig: Marp CLI
python tools/build.py                       # alles bauen (unveränderte Nuggets werden übersprungen)
python tools/build.py --only 3-ki-verstehen/02 --force
python tools/build.py --no-video            # nur Folien/PDF/Seiten
```
Die deutsche Stimme lädt `build.py` beim ersten Videobau selbst (~60 MB; alternativ `bash tools/get_voice.sh`).

Vorschau einzelner Folien als Bilder: `npx --prefix tools marp --no-stdin --html --theme theme/nugget.css --images png src/…/datei.md -o /tmp/x.png`

Stimme: Piper `de_DE-kerstin-low` (`tools/voices/de-kerstin-low.onnx`, von
[rhasspy/piper-voices](https://huggingface.co/rhasspy/piper-voices/tree/main/de/de_DE/kerstin/low)); andere Stimme per
Umgebungsvariable `PIPER_VOICE`.

## Klick-für-Klick-Clips (echte Aufnahmen)

Statt schematischer Oberflächen zeigen Nuggets und Seiten kurze **Originalaufnahmen**. Eine Folie mit
`<!-- klick: <bereich>/<name> -->` zeigt im PDF/HTML das letzte Bild des Clips, im Video läuft der Clip; der
Sprechertext wird an „Erstens, Zweitens …“ an den Schritten des Clips ausgerichtet.

| Werkzeug | Wofür | Clip-Quelle |
|---|---|---|
| `tools/record.mjs` | Browser (OpenOLAT, Panopto) mit Playwright + Edge | `clips/<bereich>/<name>.mjs` |
| `tools/vhs_clip.py` | Terminal-Sitzungen (VHS + ttyd) | `clips/<bereich>/<name>.vhs/` |
| `tools/desktop_clip.py` | Desktop-Programme (Fensteraufnahme, Bereiche verpixeln) | Aufruf mit Schrittliste |

```bash
node tools/record.mjs --login https://olat.vcrp.de/   # einmalig selbst anmelden (Profil bleibt lokal)
node tools/record.mjs --serve                         # Edge im Hintergrund offen halten (Sitzung bleibt wach)
#   Achtung: --serve öffnet den angemeldeten Browser auf 127.0.0.1:9333 ohne Passwort – nur auf dem eigenen
#   Rechner nutzen und nach den Aufnahmen beenden (Strg+C).
node tools/record.mjs 5-openolat-grundlagen/03-kurs-anlegen
```

Regeln: nur in **Demo-Kursen** klicken (Titel mit „bitte ignorieren“, Status Vorbereitung); Namen Dritter und
eigene E-Mail-Adressen über die lokale, nicht eingecheckte Datei `tools/anonym.json` ersetzen
(`{"Echter Name": "N. N."}`); jeden Clip Bild für Bild prüfen, bevor er veröffentlicht wird.
Bekannte Eigenheiten von OpenOLAT 20.3: Der Kurseditor bleibt nach einer Aufnahme für die Sitzung gesperrt
(Editor-Clips melden sich deshalb vorher per SSO neu an); nach Eingabe im Dialog „Kopieren“ meldet Abbrechen
fälschlich „abgemeldet“.

**Vertonte Fassungen für die Website-Seiten:** `python tools/vertonen.py` legt unter
`docs/media/klick/vertont/` je Clip ein vertontes MP4 mit Untertiteln (`.vtt`) an. Der Sprechertext stammt aus der
Nugget-Folie, die den Clip zeigt; bei längerem Text bleibt das Bild am Schrittende stehen. Die stummen Originale
bleiben unverändert, weil `build.py` sie für die Nugget-Videos braucht. Nach einer Neuaufnahme oder einer Änderung des
Sprechertexts erneut ausführen (unveränderte Clips werden übersprungen) und die Dateien mit committen.
Läuft ein Schritt im Bild deutlich länger als sein Text, lässt sich ein **Teilschritt** setzen: in der Clip-JSON
`{"n": 3, "t": 60.0, "teil": true}` ergänzen und den zugehörigen Satz im Sprechertext mit „Anschließend“ oder „Zum Schluss“ beginnen
(Beispiel: `7-fortgeschrittene-themen__01-ki-regeln-seite.json`; bei einer Neuaufnahme erneut eintragen).
Sprechertexte beschreiben nur, was im Clip zu sehen ist; nicht Gezeigtes ausdrücklich so benennen.

## Verbindliche Fakten-Referenz (Stand November 2026)

Alle Seiten und Nuggets verwenden für diese Punkte dieselben, geprüften Aussagen:

- **KI-Verordnung (AI Act), Verordnung (EU) 2024/1689**, geändert durch die **Verordnung (EU) 2026/1744** („Digital Omnibus on AI“, Amtsblatt 24.07.2026, in Kraft seit 27.07.2026).
- **Art. 4 KI-Kompetenz:** gilt seit 2. Februar 2025. Seit der Änderung im Juli 2026 müssen Einrichtungen, die KI-Systeme beruflich einsetzen, **Maßnahmen zur Förderung der KI-Kompetenz** ihres Personals ergreifen; ein bestimmtes Niveau muss nicht garantiert werden. Die Pflicht besteht weiter.
- **Art. 5 Abs. 1 lit. f:** Seit 2. Februar 2025 ist **Emotionserkennung** mit KI in Bildungseinrichtungen verboten, d. h. Ableiten von Emotionen/Absichten aus **biometrischen Daten** wie Mimik, Stimme, Körpersignalen (Ausnahmen nur aus medizinischen oder Sicherheitsgründen). Textbasierte Stimmungsanalyse fällt nicht darunter.
- **Anhang III Nr. 3 (Hochrisiko, Bildung):** Systeme, die über Zugang/Zulassung entscheiden oder Personen Bildungseinrichtungen zuweisen, Lernergebnisse bewerten (auch zur Steuerung von Lernprozessen), das angemessene Bildungsniveau bestimmen oder Prüfungen auf unzulässiges Verhalten überwachen. Die Pflichten (u. a. menschliche Aufsicht) gelten nach dem Omnibus **ab 2. Dezember 2027**. Der AI Act verbietet KI-gestützte Bewertung nicht, knüpft aber Pflichten daran; Empfehlung: nur von der Hochschule freigegebene Systeme, Bewertungsentscheidung verantworten Prüfende.
- **Datenschutz:** Personenbezogene Daten nur in von der Hochschule geprüfte und freigegebene Dienste (Auftragsverarbeitungsvertrag, Rechtsgrundlage, ggf. Regeln für Übermittlung außerhalb der EU).
- **Urheberrecht:** Rein KI-generierte Ergebnisse sind mangels persönlicher geistiger Schöpfung (§ 2 Abs. 2 UrhG) in der Regel nicht geschützt. Hochladen geschützter Werke – auch Studierendenarbeiten – in externe KI-Dienste ist durch § 60a UrhG nicht ohne Weiteres gedeckt. Offenlegen von KI-Nutzung ist **gute Praxis**, keine urheberrechtliche Pflicht.
- **AI Assessment Scale** (Perkins et al., 2024, Originalfassung): Stufen „No AI“, „AI-Assisted Idea Generation and Structuring“, „AI-Assisted Editing“, „AI Task Completion, Human Evaluation“, „Full AI“. Die überarbeitete Fassung (Perkins, Roe & Furze, 2024) nennt die höchste Stufe „AI Exploration“.
- **Claude Code:** `Shift + Tab` schaltet reihum durch die Modi *Standard → Änderungen automatisch annehmen → Planungsmodus*; der **Planungsmodus** ist also erst nach **zweimaligem** Drücken aktiv (Anzeige unter dem Eingabefeld; unter Windows ggf. `Alt + M`) und muss **vor dem Absenden** der Aufgabe aktiv sein. Bei der **Freigabe des Plans** wechselt Claude Code in den Modus der gewählten Option: Die erste Option („Yes, and use auto mode“ bzw. „Yes, auto-accept edits“) nimmt Änderungen danach ohne Rückfrage an; wer jede Änderung bestätigen will, wählt „Yes, manually approve edits“. Beenden: `/exit` oder zweimal `Strg + C`. Beim ersten Start fragt Claude Code im Terminal nach Darstellung und Anmeldeart (Claude-Abo oder Anthropic Console), danach Anmeldung im Browser.
- **OpenOLAT (Bezeichnungen laut aktuellem Quellcode, ältere Versionen können abweichen):** Kurstypen „Lernpfadkurs“ und „Herkömmlicher Kurs“. Baustein „Seite“ (neuer Editor) ≠ „HTML-Seite“ (früher „Einzelne Seite“). Umfragen: Baustein „Umfrage“ (anonym) bzw. „Formular“ (personenbezogen); „Fragebogen“ ist der alte Baustein. Lernpfad je Baustein: *Durchführung* „Obligatorisch“/„Freiwillig“; *Erledigungskriterium* z. B. „Kursbaustein öffnen“, „Bestätigung durch Benutzer:in“, „Bestanden“, „Punkte“, „Durchführung erledigt“; Termine „Freigabedatum“ und „Zu bearbeiten bis“ (sperrt nicht). Reihenfolge am Struktur-Baustein/Kurs: „Abfolge der Lernschritte“ – „Sequenziell“ oder „Ohne Reihenfolge“. **Publizieren** (Editor-Änderungen sichtbar machen) ist getrennt vom **Kursstatus**: Teilnehmende haben nur im Status „Veröffentlicht“ (oder „Beendet“) Zugriff, nicht in „Vorbereitung“, „Review“, „Freigabe Betreuer:innen“; Zugang: Einstellungen → Reiter „Freigabe“ → „Zugang für Teilnehmer:innen“ auf „Buchbare und offene Angebote“ (bei „Privat“ keine Angebote möglich), dann „Angebot hinzufügen“ (Angebotsart z. B. Zugangscode, „Frei verfügbar“; ältere Versionen: „Buchungsmethode“). Feste Teilnehmerlisten: direkt über die Mitgliederverwaltung. Beim Anlegen heißt die Kurstyp-Auswahl „Kursdesign“: „Mit Lernpfad“ (feste Reihenfolge), „Mit Lernfortschritt“ (Lernpfadkurs ohne feste Reihenfolge), „Klassisch“ (= herkömmlicher Kurs). Kurseditor: Button „Kursvorschau“; Baustein Seite: Reiter „Seiteninhalt“, Button „Seite editieren“. Test-Baustein: „Test-Lernressource auswählen“, Reiter „Test-Konfiguration“. Fragenpool ist ein eigener Bereich (keine Lernressource); Klassifikation „Fachbereich“ und „Schlagworte“; aus ihm werden Tests erstellt. Der Begriff „Abschlusskriterium“ existiert nicht (→ „Erledigungskriterium“); ein Kriterium „Aufgabe abgegeben“ gibt es nicht. Prüfquelle: Sprachdateien LocalStrings_de.properties im OpenOLAT-Quellcode (https://github.com/OpenOLAT/OpenOLAT).
- **OpenOLAT 20.3.13 auf olat.vcrp.de (selbst gesehen, November 2026):** Kurseditor-Button „Kursbausteine einfügen“; Dialog „Kurs erstellen“ mit Titel, Kennzeichen, Verwendungszweck, Durchführungszeitraum, Durchführungsformat, Kursdesign; Menü „Administration“: Einstellungen, Mitgliederverwaltung, Kurseditor, Dateien, Bewertungswerkzeug, To-dos, Erinnerung, Prüfungsverwaltung, Lernbereich, Kursstatistiken, Archivierung & Reporting, Kopieren, Kopieren mit Wizard, Als Template speichern, Inhalt exportieren, Löschen. Kursstatus-Menü: Review, Freigabe Betreuer*innen, Veröffentlicht, Beendet. „Mitglied hinzufügen“: Schritte Personensuche, Überprüfen, Berechtigungen, E-Mail-Benachrichtigung; Rollen Besitzer*in, Betreuer*in, Teilnehmer*in. Publizieren-Assistent: „Publizieren der Änderungen von Kursbausteinen“, „Änderung des Kurszugriffs“, „Katalogeintrag erstellen“ („Kurs in Katalog hinzufügen“ Ja/Nein), „Hinweise“; „Fertigstellen“ erst im letzten Schritt aktiv. Baustein „SCORM 1.2“: Reiter „Lerninhalt“ → „Auswählen oder importieren“ → „Datei importieren“; „Konfiguration Bewertung“ → „Resultat aus SCORM übertragen“: Nicht übertragen / Score übertragen / Passed übertragen / Completed übertragen, „Maximal erreichbare Punkte“, „Notwendige Punktzahl für 'bestanden'“; Teilnehmende: „Lernmodul starten“. Test-Baustein: Reiter „Test-Konfiguration“, Buttons „Auswählen“, „Erstellen“, „Import“. HTML-Seite: Reiter „Seiteninhalt“ → „Erstellen“ (Dateiname), Editor-Button „Quelltext“, „Speichern und schliessen“. Baustein „Seite“: „Seite editieren“ → „Inhalt hinzufügen“ (Text, Titel, Tabelle, …, „HTML-Textcode“) – `<iframe>` wird dort beim Speichern entfernt, Einbettungen daher über „HTML-Seite“. Fragenpool: „Meine Fragen“, „Frage erstellen“, „KI Frage (beta)“, „Import“ (ZIP-Datei von lokalem Computer, Test aus Autorenbereich, QTI 2.1 Excelimport über Copy&Paste). Rollenwechsel in der Kursansicht über „Rolle“.
- **Claude Code Remote Control (Doku https://code.claude.com/docs/en/remote-control, geprüft November 2026):** verbindet eine lokal laufende Claude-Code-Sitzung mit claude.ai/code oder der Claude-App (iOS/Android); Ausführung und Dateizugriff bleiben auf dem eigenen Rechner (nur ausgehende HTTPS-Verbindungen), der **Gesprächsverlauf** wird während der Verbindung bei Anthropic gespeichert. Voraussetzung: Abo Pro, Max, Team oder Enterprise mit Anmeldung über claude.ai (kein API-Schlüssel); bei Team/Enterprise schaltet die Administration es frei (standardmäßig aus). Start: `claude --remote-control "Name"` (kurz `--rc`), in laufender Sitzung `/remote-control` bzw. `/rc` (auch in der Desktop-App), `claude remote-control` (Servermodus, Leertaste zeigt QR-Code). Verbinden: Link/QR-Code oder claude.ai/code bzw. App → Code → Sitzung wählen. Vom Gerät aus: Nachrichten, Erlaubnisfragen, Diff, Modell und Erlaubnismodus (Manual, Accept edits, Plan, Auto). Trennen: erneut `/remote-control`; Sitzung beenden beendet auch die Fernsteuerung.
- **Panopto (video.hochschule-trier.de):** „Mein Ordner“, „Erstellen“ → „Medien hochladen“; Teilen-Dialog: „Wer darf auf dieses Video zugreifen“ – Nur bestimmte Personen und Gruppen / Ihre Organisation (nicht aufgeführt) / Ihre Organisation / Öffentlich (nicht aufgeführt) / Öffentlich im Internet; Reiter „Einbetten“, Button „Einbettungscode kopieren“.
