# Beispiel: Vorlesungsfolien „Technische Mechanik II“ in Beamer

Die Folien zur Festigkeitslehre (Umwelt-Campus Birkenfeld, Wintersemester 2026/27, Prof. Dr.-Ing. Lukas Lentz)
sind vollständig in **LaTeX Beamer** geschrieben – 30 Foliensätze, gemeinsame Vorlage, alle Grafiken in TikZ.
Hier ein Ausschnitt aus Foliensatz **1.1 Spannung**.

<div class="grid" markdown>

![Titelfolie](../media/folien/tm2-1.1-folie-01.png)

![Lernziele und Voraussetzungen](../media/folien/tm2-1.1-folie-02.png)

![Definition mit Grafik](../media/folien/tm2-1.1-folie-05.png)

![Formelkasten: Festigkeitsnachweis und Dimensionierung](../media/folien/tm2-1.1-folie-16.png)

![Beispiel: Flachstab mit Bohrung](../media/folien/tm2-1.1-folie-17.png)

![Kontrollfragen](../media/folien/tm2-1.1-folie-20.png)

</div>

## Eine Quelle, eine Farblogik

Jeder Foliensatz ist **eine** `.tex`-Datei. Sie enthält nur die Folien selbst: Frametitel, Kästen, Skizzen,
Aufgabenstellungen. Präambel, Farben und Kästen kommen aus gemeinsamen Dateien (`support/packages.tex`,
`support/styles.tex`) – so sieht jeder Foliensatz gleich aus.

```latex
\documentclass[fleqn,aspectratio=1610]{beamer}
\input{../support/packages.tex}
\input{../support/styles.tex}
\newcommand{\curtitle}{1. Zug und Druck in Stäben}
\newcommand{\cursubtitle}{1.1 Spannung}
\graphicspath{{../bilder/tikz/1.1/}}

\begin{document}
\begin{frame}[t]{Von der Belastung zur Beanspruchung}
  \begin{tcolorbox}[defbox,title={Normalspannung}]
    Wirkt die Schnittkraft senkrecht auf die Schnittfläche und ist sie
    \bg{gleichmäßig} über diese verteilt, so ist die \bg{Normalspannung}
    der Quotient aus Normalkraft und Querschnittsfläche:
    \[ \sigma = \frac{N}{A} \]
  \end{tcolorbox}
  \fig[.8]{01_schnittprinzip.pdf}
\end{frame}
\end{document}
```

Die Kästen folgen einer festen **Farblogik** – Studierende erkennen auf einen Blick, was wofür steht:

| Kasten | Farbe | Inhalt |
|---|---|---|
| `formelbox` | grün | Formeln – *„Gehört das in die Formelsammlung?“* Höchstens einer pro Folie. |
| `defbox` | orange | Begriffe, Modellannahmen, Rechenrezepte, Grenzen |
| `warnbox` | rot | typische Fehler und Warnungen |
| `pbox` | blau | Aufgabenstellung, Rechenweg |
| `lzbox` / `vorbox` | blau / dunkelgrün | Lernziele / Was Sie mitbringen sollten |
| `kfbox` | umrandet | Kontrollfragen |

## Handout mit Platz zum Mitschreiben

Aus der Quelle entsteht ein **Handout**, das vor der Vorlesung verteilt wird. Die Folien sind oben ausgerichtet
(`[t]`), der Rest der Seite bleibt frei – dort wird in der Vorlesung hergeleitet und gerechnet. Herleitungen und
Zahlenwege stehen bewusst *nicht* auf den Folien; sie stehen ausführlich in der zugehörigen
[SCORM-Lerneinheit](../openolat/scorm.md) zum Nacharbeiten.

## Workflow

```bash
./build_all.sh          # alle Grafiken und alle Foliensätze (LuaLaTeX)
./build_all.sh 1.1 1.2  # nur einzelne Module
```

- Grafiken liegen als **eigenständige TikZ-Dateien** unter `bilder/tikz/<Modul>/` und werden einzeln übersetzt
  ([TikZ standalone](tikz-standalone.md)).
- Eine `structure.json` hält Nummern und Titel aller Foliensätze – daraus entstehen Kursstruktur in OpenOLAT,
  Titel der Lerneinheiten und Dateinamen.
- Eine schriftliche **Anweisung** beschreibt Aufbau und Regeln. Sie dient zugleich als Auftrag für einen
  KI-Agenten (z. B. Claude Code), der Folien, Grafiken oder Lerneinheiten nach diesen Regeln ergänzt – die
  fachliche Kontrolle bleibt beim Dozenten.

!!! note "Abbildungen aus Fremdquellen"
    Auszüge aus Tabellenbüchern oder Normen tragen auf den Folien eine Quellenangabe. Auf dieser öffentlichen
    Seite sind nur Folien ohne Fremdmaterial abgebildet.
