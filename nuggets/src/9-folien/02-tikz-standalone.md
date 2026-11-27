---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · Folien erstellen · 02"
title: "Grafiken mit TikZ als standalone"
description: "Eine Datei je Grafik: einmal zeichnen, als PDF, SVG und PNG in Folien, Skript, PowerPoint und SCORM verwenden."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · Folien</div>

# Grafiken mit TikZ als standalone

Einmal zeichnen, überall verwenden.

<!--
TikZ zeichnet Grafiken direkt in LaTeX, mit Koordinaten und in derselben Schrift wie der Text. In diesem Nugget lernen Sie das standalone-Prinzip kennen: Jede Grafik ist eine eigene kleine Datei, die Sie in Folien, Skript, PowerPoint und SCORM-Lerneinheiten wiederverwenden. Das spart doppelte Arbeit und sorgt für ein einheitliches Bild.
-->

---

## Eine Datei je Grafik

```latex
\documentclass[tikz,border=4pt]{standalone}
\usetikzlibrary{arrows.meta,patterns}
\begin{document}
\begin{tikzpicture}[>={Stealth[length=3mm]}]
  \fill[pattern=north east lines] (-0.4,-1) rectangle (0,1);
  \filldraw[fill=gray!25,thick] (0,-0.35) rectangle (7,0.35);
  \draw[->,red!70!black,line width=1.6pt] (7,0) -- (8.6,0) node[right] {$F$};
\end{tikzpicture}
\end{document}
```

<!--
Die Dokumentklasse standalone macht die Seite genau so groß wie die Grafik plus einem kleinen Rand. Darin steht ein TikZ-Bild, hier ein eingespannter Stab mit einer Zugkraft. Mehr braucht die Datei nicht. Jede Grafik bekommt ihre eigene Datei, und ein Fehler betrifft nur diese eine Grafik.
-->

---

## Übersetzen und umwandeln

<div class="term"><span class="p">$</span> <span class="c">lualatex zugstab.tex</span>                  <span class="d"># PDF für Beamer und Skript</span>
<span class="p">$</span> <span class="c">pdftocairo -svg zugstab.pdf zugstab.svg</span>   <span class="d"># SVG für Web und SCORM</span>
<span class="p">$</span> <span class="c">pdftocairo -png -r 300 zugstab.pdf zugstab</span> <span class="d"># PNG für PowerPoint</span></div>

![w:520](../../../media/folien/tikz-schnittprinzip.png)

<!--
Übersetzen Sie die Datei mit LuaLaTeX, dann haben Sie ein PDF für Beamer und Skript. Mit dem Poppler-Werkzeug pdftocairo wird daraus ein SVG für Webseiten und SCORM oder ein PNG für PowerPoint. Darunter sehen Sie eine Grafik aus der Vorlesung Technische Mechanik zwei, gezeichnet mit einem eigenen Paket für Mechanik-Elemente.
-->

---

## Gemeinsame Stile

- Farben und Zeichenelemente in **ein Paket**, nicht in jede Datei
- **Farbe trägt Bedeutung:** Kräfte rot, Bemaßung grau
- höchstens **zwei Schriftgrößen** im Bild
- jede Grafik **ansehen**, nicht nur übersetzen

<!--
Damit alle Grafiken gleich aussehen, gehören Farben und Zeichenelemente in ein gemeinsames Paket. Farbe trägt Bedeutung, zum Beispiel Kräfte immer rot und Bemaßungen grau. Zwei Schriftgrößen im Bild genügen. Und schauen Sie sich jede Grafik nach dem Übersetzen an: Überlappen Beschriftungen, zeigen die Pfeile richtig?
-->

---

<!-- _class: merke -->

## Merksatz

> Eine Grafik, eine Datei: **standalone** übersetzen, als PDF, SVG oder PNG überall wiederverwenden.

**Weiter:** Nugget „Beispiel: Vorlesungsfolien in Beamer“

<!--
Zum Mitnehmen: Jede Grafik ist eine eigene standalone-Datei. Einmal übersetzt, verwenden Sie sie als PDF, SVG oder PNG in Folien, Skript, PowerPoint und Lerneinheit. KI-Agenten schreiben solchen TikZ-Code übrigens gut, wenn Sie ihnen Ihr Stilpaket und Ihre Regeln mitgeben. Im nächsten Nugget sehen Sie ein Beispiel aus der Vorlesung.
-->
