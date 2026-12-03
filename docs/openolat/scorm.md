# SCORM-Lerneinheiten für OpenOLAT

SCORM ist ein Austauschformat für Lerneinheiten: eine ZIP-Datei mit HTML-Seiten, Skripten, Bildern und
einer Beschreibungsdatei (`imsmanifest.xml`). OpenOLAT spielt das Paket im Kursbaustein **SCORM 1.2** ab und
übernimmt **Punkte** und **bestanden/nicht bestanden** in das Bewertungswerkzeug.

!!! info "Ohne Programmierkenntnisse?"
    Das **Beispielpaket** lässt sich ohne Vorkenntnisse importieren und ausprobieren (Abschnitt 5). Eigene Pakete
    nach diesem Muster brauchen Python ([Quellen als ZIP](../media/downloads/KI-Forum_SCORM-Demo_Quellen.zip):
    `inhalt.py` anpassen, dann `python build.py`) – oder Sie geben die Quellen samt Ihrer Folien einem KI-Agenten
    wie [Claude Code](../tutorials/claude-desktop-schnellstart.md) und lassen ihn das Paket bauen.

!!! warning "Für Übung und Selbstkontrolle, nicht für benotete Prüfungen"
    Aufgaben und Lösungswege stehen im Paket (Seitenquelltext). Für Prüfungen den OpenOLAT-Test-Baustein verwenden.

!!! tip "Wofür sich SCORM lohnt"
    - Nacharbeiten ohne Dozent: ausführliche Erklärungen, durchgerechnete Beispiele, Selbstkontrolle
    - **Rechenaufgaben mit ausgelosten Werten** – jede Person, jeder Versuch bekommt andere Zahlen
    - einheitliches Layout über alle Module, unabhängig vom OpenOLAT-Editor
    - lädt keine externen Inhalte nach (Formeln, Bilder, Videos liegen im Paket)

## Beispielpaket zum Ausprobieren

[:material-download: Beispielpaket herunterladen (SCORM 1.2, ca. 155 KB)](../media/downloads/KI-Forum_SCORM-Demo_SCORM12.zip){ .md-button .md-button--primary }
[:material-play: Im Browser ansehen](../media/scorm-demo/index.html){ .md-button }

Das Paket enthält drei Inhaltsseiten (Text, TikZ-Grafik als SVG, Video) und einen Test mit fünf Aufgaben:
zwei Auswahlfragen aus den Kontrollfragen einer Vorlesung, eine Mehrfachauswahl und zwei **Rechenaufgaben mit
ausgelosten Werten**. Bestanden ist ab 80 Prozent; das Ergebnis geht per SCORM an OpenOLAT. Ein späterer schwächerer Versuch
überschreibt ein besseres Ergebnis nicht. Im Browser
(ohne OpenOLAT) läuft es im Vorschaumodus – die Punkte werden dann nur angezeigt.

Die Quellen liegen im Repository unter `material/scorm-demo/`: `inhalt.py` (nur Daten), `vorlage/`
(Layout und Skripte), `grafik/zugstab.tex` (TikZ standalone) und `build.py`. Zum Bauen genügt Python
(`python build.py`); `python build.py --bilder` erzeugt zusätzlich Grafik und Video neu und braucht dafür
LuaLaTeX, `pdftocairo` und `ffmpeg` (eingestellt auf Windows-Schriften, Segoe UI).

## 1. SCORM erstellen – das Prinzip „Inhalt getrennt vom Layout“

Ein Paket von Hand zusammenzuklicken ist mühsam und sieht jedes Mal anders aus. Bewährt hat sich eine
**Vorlage**, aus der ein Skript das Paket baut:

```text
scorm-demo/
├── inhalt.py        ← nur Inhalte: Seiten, Blöcke, Testaufgaben (ein Python-dict)
├── vorlage/
│   ├── styles.css   ← Layout: Farben, drei Schriftgrößen, Kästen – einmal festgelegt
│   ├── app.js       ← Bedienung: Reiter, Blättern, Auslosen, Auswerten
│   └── scorm.js     ← SCORM-1.2-Anbindung: Punkte, bestanden, Abschluss
├── grafik/*.tex     ← TikZ-Grafiken als standalone-Dokumente → SVG
├── medien/          ← SVG und MP4 für das Paket
└── build.py         ← prüft inhalt.py, baut index.html + imsmanifest.xml, packt die ZIP
```

So bleibt das **Layout reproduzierbar**: Wer ein neues Modul schreibt, ändert nur `inhalt.py` und die
Grafiken. Stylesheet und Skripte sind für alle Pakete dieselben – ändert man dort etwas, sehen nach dem
nächsten Bauen alle Module gleich (neu) aus.

Eine Inhaltsseite besteht aus Blöcken:

```python
{'titel': 'Normalspannung', 'bloecke': [
  ('p', r'Wirkt die Schnittkraft senkrecht auf die Schnittfläche …'),
  ('formel', r'<var>&sigma;</var> = <var>N</var> / <var>A</var>'),
  ('bild', 'zugstab.svg', r'Zugstab mit Normalkraft N und Querschnittsfläche A …'),
  ('video', 'zugstab.mp4', r'Kurze Animation: …'),
  ('box', 'merk', 'Einheit', r'1 N/mm<sup>2</sup> = 1 MPa.'),
]}
```

!!! example "Aus der Praxis: TM2-Lerneinheiten am Umwelt-Campus"
    In der Vorlesung *Technische Mechanik II* entsteht zu jedem Foliensatz eine Lerneinheit mit drei Reitern
    (Inhalte, Selbstkontrolle, Test mit 10 Aufgaben, bestanden ab 8 von 10). Grundlage ist eine schriftliche
    **Anweisung** mit festen Regeln (Ordnerstruktur, Blöcke, drei Schriftgrößen, Farblogik wie auf den Folien,
    mindestens fünf Zahlenaufgaben mit ausgelosten Werten) und ein `build.py`, das beim Bauen prüft:
    Anzahl der Aufgaben, Auslosbereiche, verbotene Makros, Rechtschreibung, fehlende Grafiken. Ein zweites
    Skript spielt das fertige Paket im Browser einmal richtig und einmal falsch durch.
    Die Anweisung eignet sich auch als Auftrag an einen KI-Agenten – der schreibt dann nur `inhalte/<code>.py`
    und die Grafiken.

    ![TM2-Lerneinheit 1.1 Spannung](../media/scorm/tm2-lerneinheit-inhalt.png)

## 2. Tests mit variablen Werten in Rechnungen

Eine Zahlenaufgabe nennt **Auswahllisten** für die Eingangswerte, **abgeleitete Größen** als Formel und eine
**Bedingung**, die technisch unsinnige Kombinationen verwirft. Bei jedem Versuch wird neu gezogen.

```python
{'typ': 'num',
 'werte':      {'F': [20, 30, 40, 50, 60], 'b': [20, 25, 30], 't': [5, 6, 8, 10]},
 'abgeleitet': {'A': 'b*t', 'sig': 'F*1000/A'},
 'bedingung':  'sig>=60 && sig<=400',
 'f':  r'Ein Flachstab (Breite <var>b</var> = {b} mm, Dicke <var>t</var> = {t} mm) wird mit '
       r'<var>F</var> = {F} kN gezogen. Wie groß ist die Normalspannung?',
 'a': 'sig', 'tol': 0.01, 'e': 'MPa',
 'fb': r'<var>A</var> = {b}&middot;{t} = {A:0} mm<sup>2</sup>, &sigma; = {sig:1} MPa.'}
```

- `{b}` setzt den gezogenen Wert ein, `{sig:1}` mit einer Nachkommastelle (Dezimalkomma).
- `tol` ist die relative Toleranz (hier 1 %) – Rundungen der Studierenden werden akzeptiert.
- `fb` zeigt nach dem Abgeben den Rechenweg **mit den gezogenen Zahlen**.
- `build.py` lost beim Bauen 2000-mal und bricht ab, wenn die Bedingung kaum erfüllbar ist.

!!! warning "Nur sinnvolle technische Zahlen"
    Normmaße, runde Kräfte, übliche Werkstoffwerte. Die Bedingung sorgt dafür, dass Ergebnisse plausibel
    bleiben (z. B. keine Spannung über der Bruchfestigkeit, keine Wandstärke unter 1 mm).

## 3. Multiple Choice aus den Folien

Die besten Auswahlfragen stehen oft schon auf den Folien: **Kontrollfragen**, typische Fehler, Merksätze.
Mit KI geht die Umwandlung schnell – die fachliche Prüfung bleibt Ihre Aufgabe.

!!! example "Prompt (mit eigenem Foliensatz als PDF oder LaTeX-Quelle)"
    *Hier ist mein Foliensatz „1.1 Spannung“. Erstelle aus den Kontrollfragen fünf Auswahlfragen mit je vier
    Antworten. Die falschen Antworten sollen **typische Fehlvorstellungen** abbilden, nicht offensichtlichen
    Unsinn. Gib zu jeder Frage eine kurze Begründung. Ausgabe als Python-Liste im Format
    `{'typ':'mc','f':…,'o':[…],'r':Index,'fb':…}`.*

Das Ergebnis lässt sich direkt in `inhalt.py` übernehmen. Für Tests im OpenOLAT-Fragenpool funktioniert
derselbe Weg mit dem Excelimport (siehe Nugget *Quizfragen mit KI*).

## 4. Videos in SCORM

| Variante | Vorteil | Nachteil |
|---|---|---|
| **MP4 im Paket** (`('video', 'datei.mp4', …)`) | läuft offline, keine Abhängigkeit | Paket wird groß; Upload-Grenze von OpenOLAT beachten |
| **Einbetten aus Panopto** (`<iframe>`) | kleines Paket, Statistik und Untertitel in Panopto | braucht Internet und Freigabe des Videos |

Kurze Clips (unter 20 MB) gehören ins Paket, Vorlesungsaufzeichnungen in die Medienplattform
([Videos über Panopto einbinden](video-panopto.md)).

## 5. In OpenOLAT einbinden: Punkte übertragen, Schwelle setzen

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/8-scorm-und-video__01-scorm-importieren.png" src="../../media/klick/vertont/8-scorm-und-video__01-scorm-importieren.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/8-scorm-und-video__01-scorm-importieren.vtt"></video>
  <figcaption>SCORM-Baustein einfügen, Paket importieren, „Score übertragen“, bestanden ab 4 von 5 Punkten, publizieren – Originalaufnahme in OpenOLAT 20.3 (olat.vcrp.de), Stand November 2026</figcaption>
</figure>

1. Im Kurseditor **Kursbausteine einfügen → SCORM 1.2**.
2. Reiter **Lerninhalt → Auswählen oder importieren → Datei importieren**, ZIP wählen, Titel vergeben,
   **Importieren**.
3. Im selben Reiter weiter unten unter **Konfiguration Bewertung**: *Score übertragen*, **Maximal erreichbare Punkte** (hier 5) und
   **Notwendige Punktzahl für „bestanden“** (hier 4). Alternativ *Passed übertragen* – dann übernimmt OpenOLAT
   den Status, den das Paket selbst meldet (im Beispiel: bestanden ab 80 %).
4. **Speichern**, dann **Publizieren**: Der Assistent führt mit *Weiter* durch die Schritte (beim Katalogeintrag
   *Nein* wählen, wenn der Kurs nicht im Katalog erscheinen soll) und endet mit **Fertigstellen**. Für Studierende
   sichtbar wird der Kurs erst mit dem Status *Veröffentlicht* (oben in der Werkzeugleiste unter **Status**,
   z. B. *Vorbereitung ▾ → Veröffentlicht*). Zum Selbsttesten muss der Kurs nicht veröffentlicht sein: Als
   Besitzer*in funktioniert der Rollenwechsel auch im Status *Vorbereitung* (so in den Videos).
5. In Lernpfadkursen im Reiter **Lernpfad** als Erledigungskriterium *Bestanden* wählen – sonst können
   Teilnehmende den Baustein auch ohne Bestehen „als erledigt markieren“.

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/8-scorm-und-video__02-scorm-test-punkte.png" src="../../media/klick/vertont/8-scorm-und-video__02-scorm-test-punkte.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/8-scorm-und-video__02-scorm-test-punkte.vtt"></video>
  <figcaption>Als Teilnehmer*in: Lernmodul starten, Test mit ausgelosten Werten bearbeiten, abgeben – OpenOLAT zeigt danach Punkte und „Bestanden“ – Originalaufnahme, Stand November 2026</figcaption>
</figure>

Für Studierende: **Lernmodul starten**, Test bearbeiten (Dezimalzahlen mit Komma), **Abgeben und auswerten**, dann
oben links **Zurück** – nicht einfach den Browser-Tab schließen. Danach stehen Punkte und Status im Baustein.

!!! tip "Selbst testen"
    Als Besitzer*in sehen Sie im SCORM-Baustein die Übersicht der Teilnehmenden. Um den Test wie Studierende zu
    erleben, tragen Sie sich im Demo- oder Testkurs zusätzlich als **Teilnehmer*in** ein (*Administration →
    Mitgliederverwaltung → Mitglied hinzufügen*, siehe [Video im Kursaufbau](kursaufbau.md#6-mitglieder-gruppen-zugang)) und wechseln oben über
    **Rolle** die Ansicht. Bei Lernpfadkursen mit fester Reihenfolge ist der Baustein erst nach den vorherigen
    erreichbar.

!!! warning "Nach Änderungen neu importieren"
    Ein Paket in OpenOLAT ändert sich nicht, wenn Sie lokal neu bauen. Neue ZIP importieren (oder in der
    Lernressource ersetzen) und den Kurs neu publizieren.
