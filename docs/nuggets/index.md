# Nuggets

Nuggets sind **kurze, leicht verdauliche Info-Häppchen**: je etwa fünf Folien und ein vertontes
Video von wenigen Minuten. Sie bauen innerhalb eines Bereichs aufeinander auf, lassen sich aber auch einzeln nutzen.

| Bereich | Worum geht es? | Nuggets |
|---|---|---|
| [Einstieg](1-einstieg.md) | Für alle, die gerade anfangen: Was ist KI, wie fange ich an, was muss ich beachten? | 5 |
| [Didaktische Grundlagen](2-didaktik.md) | Lernziele, Constructive Alignment, Feedback und Prüfen – die Basis für jeden KI-Einsatz. | 5 |
| [KI verstehen](3-ki-verstehen.md) | Wie Sprachmodelle funktionieren – und wo ihre Grenzen liegen. | 5 |
| [Fortgeschrittene](4-fortgeschrittene.md) | KI-Tutoren, eigene Materialien, Agenten und lokale Modelle. | 5 |
| [OpenOLAT-Grundlagen](5-openolat-grundlagen.md) | Oberfläche, Rollen, Kurseditor und Lernressourcen. | 5 |
| [Aufbau von OpenOLAT-Kursen](6-openolat-kursaufbau.md) | Vom leeren Kurs zum strukturierten Lernpfad – Klick für Klick. | 5 |
| [Fortgeschrittene Themen](7-fortgeschrittene-themen.md) | KI-Regeln, KI-generierte Tests, Analytics, Barrierefreiheit und OER. | 5 |
| [SCORM und Video](8-scorm-und-video.md) | Lerneinheiten mit Tests und ausgelosten Werten, Videos über Panopto – Klick für Klick in OpenOLAT. | 5 |
| [Folien erstellen](9-folien.md) | LaTeX Beamer oder PowerPoint, Grafiken mit TikZ und ein Beispiel aus der Vorlesung. | 3 |

## Selbst ein Nugget erstellen

Nuggets sind Markdown-Dateien (Marp-Format) unter `nuggets/src/`. Der Sprechertext steht als
Kommentar `<!-- … -->` unter jeder Folie. `python3 tools/build.py` erzeugt daraus Folien, PDF und Video.
Details: `nuggets/README.md`.