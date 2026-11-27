# Grafiken mit TikZ als standalone

**TikZ** zeichnet Grafiken direkt in LaTeX – mit Koordinaten, Stilen und Formeln in derselben Schrift wie der
Text. Als **standalone-Dokument** ist jede Grafik eine eigene kleine Datei, die zu PDF, SVG oder PNG übersetzt
wird und sich überall wiederverwenden lässt: in Beamer-Folien, im Skript, in PowerPoint, auf Webseiten und in
SCORM-Lerneinheiten.

## Grundgerüst

```latex
\documentclass[tikz,border=4pt]{standalone}   % Seite = Grafik + 4 pt Rand
\usetikzlibrary{arrows.meta,patterns}
\begin{document}
\begin{tikzpicture}[>={Stealth[length=3mm]}]
  \fill[pattern=north east lines] (-0.4,-1) rectangle (0,1);   % Einspannung
  \draw[thick] (0,-1) -- (0,1);
  \filldraw[fill=gray!25,thick] (0,-0.35) rectangle (7,0.35);   % Stab
  \draw[->,red!70!black,line width=1.6pt] (7,0) -- (8.6,0) node[right] {$F$};
\end{tikzpicture}
\end{document}
```

Vollständiges Beispiel: [zugstab.tex](../media/downloads/zugstab.tex) – daraus entsteht die Grafik im
[Folienvergleich](index.md) und im [SCORM-Beispielpaket](../openolat/scorm.md).

## Übersetzen und umwandeln

```bash
lualatex zugstab.tex                     # → zugstab.pdf  (für Beamer, Skript)
pdftocairo -svg zugstab.pdf zugstab.svg  # → SVG          (für Webseiten, SCORM)
pdftocairo -png -r 300 zugstab.pdf zugstab  # → PNG       (für PowerPoint, Word)
```

`pdftocairo` gehört zu den Poppler-Werkzeugen: in MiKTeX (Windows) enthalten; unter Linux Paket `poppler-utils`, unter macOS `brew install poppler` (TeX Live bringt es nicht mit). Alternative für SVG: `dvisvgm --pdf zugstab.pdf`.

In Beamer genügt dann `\includegraphics[width=.6\textwidth]{zugstab.pdf}` – die Grafik wird nicht bei jedem
Foliensatz neu gezeichnet, das Übersetzen geht schneller, und Fehler in einer Grafik betreffen nur diese Datei.

## Gemeinsame Stile statt Kopieren

Damit alle Grafiken gleich aussehen, gehören Farben und Zeichenelemente in ein eigenes Paket statt in jede
Datei. In den TM2-Folien übernimmt das ein Paket `mechlib` (Lager, Lasten, Schnittlinien, Bemaßung) zusammen mit
einem Corporate-Design-Paket. Beide Pakete sind hauseigen und nicht Teil der Downloads – das Beispiel zeigt nur
das Prinzip:

```latex
\documentclass[tikz,border=2pt]{standalone}
\usepackage{ucbcorp}   % Schrift, Hausfarben, Zahlenformat
\usepackage{mechlib}   % Zeichenelemente der Mechanik
\begin{document}
\begin{tikzpicture}
  \draw[mech/part] (0,-0.42) rectangle (6,0.42);
  \draw[mech/load] (0,0) -- (-1.3,0) node[above,font=\small] {$F$};
  \draw[mech/load] (6,0) -- ( 7.3,0) node[above,font=\small] {$F$};
  \draw[mech/section-line] (3.4,-0.95) -- (3.4,0.95);
  \node[ucbgrey,font=\small] at (3.4,1.2) {Schnitt};
\end{tikzpicture}
\end{document}
```

![Schnittprinzip aus TM2 1.1](../media/folien/tikz-schnittprinzip.svg){ width="520" }

Regeln, die sich bewährt haben:

- **Farbe trägt Bedeutung:** Kräfte, Momente und Spannungen rot, Bemaßung grau, Ergebnisse blau.
- **Zwei Schriftgrößen** im Bild genügen (Beschriftung normal, Notizen `\scriptsize`).
- **Aufgabenskizzen ohne Zahlen**, wenn die Werte im Test ausgelost werden – nur Formelzeichen.
- **Jede Grafik ansehen**, nicht nur übersetzen: überlappen Beschriftungen, zeigen Pfeile richtig?

## TikZ mit KI

KI-Agenten schreiben TikZ-Code erstaunlich gut, wenn man Stilpaket und Regeln mitgibt. Ein typischer Auftrag:
*„Zeichne mit mechlib einen Kragträger mit Streckenlast q und Einzelkraft F am Ende, ohne Zahlen, als
standalone-Datei. Übersetze sie, wandle in PNG und prüfe das Bild auf Überlappungen.“* – Ergebnis immer selbst
ansehen.
