# Folien erstellen: LaTeX Beamer oder PowerPoint?

Beide Werkzeuge führen zu guten Folien – sie passen nur zu unterschiedlichen Arbeitsweisen. Entscheidend ist
weniger das Werkzeug als die Frage: **Wie viele Formeln und technische Zeichnungen haben Sie, und wie oft
überarbeiten Sie dieselben Folien?**

## Dieselbe Folie in beiden Werkzeugen

<div class="grid" markdown>

![Folie in LaTeX Beamer](../media/folien/vergleich-beamer.png)

![Folie in PowerPoint](../media/folien/vergleich-powerpoint.png)

</div>

Links Beamer, rechts PowerPoint – gleicher Inhalt, gleiche Grafik (eine TikZ-Zeichnung, in Beamer als PDF, in
PowerPoint als PNG eingefügt). Zum Ausprobieren:
[Beamer-Quelle (.tex)](../media/downloads/beispiel-beamer.tex) ·
[Beamer-PDF](../media/downloads/beispiel-beamer.pdf) ·
[PowerPoint (.pptx)](../media/downloads/beispiel-powerpoint.pptx) ·
[Grafik (TikZ standalone)](../media/downloads/zugstab.tex) – zuerst `zugstab.tex`, dann `beispiel-beamer.tex`
im selben Ordner mit LuaLaTeX übersetzen; die Schrift Segoe UI gibt es nur unter Windows (sonst die Zeile
`\setsansfont`/`\setmainfont` entfernen).

## Vergleich

| | **LaTeX Beamer** | **PowerPoint** |
|---|---|---|
| **Formeln** | Formelsatz in Druckqualität, schnell getippt (`\sigma=\frac{N}{A}`) | Formeleditor, langsamer; LaTeX-Eingabe möglich, Ergebnis weniger einheitlich |
| **Technische Zeichnungen** | TikZ: maßstäblich, parametrisch, in Folien, Skript und Lerneinheit dieselbe Datei | Zeichnen per Maus; schnell für Skizzen, schwer exakt reproduzierbar |
| **Einheitliches Layout** | erzwungen durch Vorlage (`.sty`) – Kästen, Farben, Abstände sind überall gleich | Folienmaster hilft, aber Abweichungen schleichen sich ein |
| **Änderungen über Semester** | Textdatei: Versionsverwaltung (Git), Suchen/Ersetzen über alle Foliensätze, Diff | Binärdatei: Änderungen schwer nachvollziehbar |
| **Animationen, Medien** | einfache Aufdeckschritte (`\pause`, `\only`); Videos umständlich | stark: Übergänge, Videos, Audio, Live-Zeichnen |
| **Zusammenarbeit** | Overleaf oder Git; Mitwirkende brauchen LaTeX-Kenntnis | jede:r kann mitarbeiten, Kommentare, gleichzeitiges Bearbeiten in Microsoft 365 |
| **Einstieg** | steile Lernkurve, Kompilieren, Fehlermeldungen | sofort produktiv |
| **Barrierefreiheit** | PDF-Tagging aufwendig (neuere LaTeX-Versionen verbessern das) | Prüffunktion eingebaut, Alternativtexte direkt am Bild |
| **KI-Unterstützung** | sehr gut: KI-Agenten schreiben und ändern `.tex`-Dateien zuverlässig, Ergebnis prüfbar | KI-Funktionen in Office (Copilot) für Entwürfe; Feinlayout bleibt Handarbeit |

## Wann was?

!!! tip "Beamer, wenn …"
    - viele Formeln und technische Skizzen vorkommen (Mechanik, Mathematik, Physik, Regelungstechnik),
    - dieselben Inhalte in **Folien, Skript, Übungsblatt und SCORM-Lerneinheit** erscheinen sollen,
    - Sie mit einem KI-Agenten an Quelltexten arbeiten wollen – Text ist für Agenten das ideale Format.

!!! tip "PowerPoint, wenn …"
    - Bilder, Fotos, Videos und Animationen im Vordergrund stehen,
    - mehrere Personen ohne LaTeX-Kenntnis mitarbeiten,
    - es schnell gehen muss: Infotag, Gremium, einmaliger Vortrag.

**Mischformen** funktionieren gut: TikZ-Grafiken als standalone-Dokument erzeugen und als PDF/SVG/PNG in
PowerPoint verwenden ([TikZ standalone](tikz-standalone.md)), oder Beamer-Folien als PDF in PowerPoint
einbinden.

## Weiter

- [Beispiel: Vorlesungsfolien TM2 in Beamer](beispiel-tm2.md) – Aufbau, Kästen, Workflow mit Handout
- [Grafiken mit TikZ als standalone](tikz-standalone.md)
- [SCORM-Lerneinheiten aus denselben Quellen](../openolat/scorm.md)
