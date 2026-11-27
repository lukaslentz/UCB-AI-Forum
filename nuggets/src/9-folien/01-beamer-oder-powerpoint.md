---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · Folien erstellen · 01"
title: "LaTeX Beamer oder PowerPoint?"
description: "Stärken beider Werkzeuge im Vergleich – mit derselben Folie in Beamer und PowerPoint."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · Folien</div>

# LaTeX Beamer oder PowerPoint?

Zwei gute Werkzeuge für unterschiedliche Arbeitsweisen.

<!--
Beamer oder PowerPoint, darüber wird gern gestritten. Dabei sind beide Werkzeuge gut, sie passen nur zu unterschiedlichen Arbeitsweisen. In diesem Nugget sehen Sie dieselbe Folie in beiden Werkzeugen und eine einfache Entscheidungshilfe. Am Ende können Sie für Ihre eigene Veranstaltung begründet entscheiden, welches Werkzeug besser passt.
-->

---

## Dieselbe Folie, zwei Werkzeuge

<div class="cols">
<div>

![w:540](../../../media/folien/vergleich-beamer.png)

<span class="small">LaTeX Beamer</span>

</div>
<div>

![w:540](../../../media/folien/vergleich-powerpoint.png)

<span class="small">PowerPoint</span>

</div>
</div>

<!--
Links sehen Sie eine Folie aus LaTeX Beamer, rechts dieselbe Folie in PowerPoint. Der Inhalt ist gleich: ein Definitionskasten mit der Formel für die Normalspannung und eine Skizze. Die Skizze ist in beiden Fällen dieselbe TikZ-Grafik. Der Unterschied liegt vor allem im Formelsatz und darin, wie man zu diesem Ergebnis kommt.
-->

---

## Stärken im Vergleich

<div class="cols">
<div class="box ok">

### Beamer
- Formeln in Druckqualität
- TikZ-Zeichnungen, maßstäblich
- Layout durch Vorlage erzwungen
- Textdatei: Git, Suchen, KI-Agenten

</div>
<div class="box">

### PowerPoint
- sofort produktiv
- Bilder, Videos, Animationen
- gemeinsames Bearbeiten
- Barrierefreiheitsprüfung eingebaut

</div>
</div>

<!--
Beamer punktet mit Formeln in Druckqualität, maßstäblichen Zeichnungen und einem Layout, das die Vorlage erzwingt. Weil die Quelle eine Textdatei ist, lassen sich Änderungen verfolgen und KI-Agenten können zuverlässig daran arbeiten. PowerPoint ist sofort produktiv, stark bei Bildern, Videos und Animationen, erlaubt gemeinsames Bearbeiten und prüft die Barrierefreiheit gleich mit.
-->

---

## Wann was?

- **Viele Formeln und Skizzen**, Inhalte auch in Skript und SCORM → **Beamer**
- **Bilder, Videos, Animationen**, viele Mitwirkende → **PowerPoint**
- **Mischform:** TikZ-Grafiken als PNG oder SVG in PowerPoint

<!--
Haben Sie viele Formeln und technische Skizzen und sollen dieselben Inhalte auch in Skript, Übungsblatt und Lerneinheit erscheinen, nehmen Sie Beamer. Stehen Bilder, Videos und Animationen im Vordergrund oder arbeiten viele Personen mit, nehmen Sie PowerPoint. Und Mischformen funktionieren gut, zum Beispiel TikZ-Grafiken als Bild in PowerPoint.
-->

---

<!-- _class: merke -->

## Merksatz

> Nicht das Werkzeug entscheidet, sondern der Inhalt: **Formeln und Zeichnungen → Beamer, Medien und Zusammenarbeit → PowerPoint.**

**Weiter:** Nugget „Grafiken mit TikZ als standalone“

<!--
Zum Mitnehmen: Nicht das Werkzeug entscheidet, sondern Ihr Inhalt. Für Formeln und Zeichnungen spielt Beamer seine Stärken aus, für Medien und Zusammenarbeit PowerPoint. Beide Beispieldateien finden Sie zum Herunterladen auf der Seite Folien erstellen. Mischformen sind ausdrücklich erlaubt. Im nächsten Nugget geht es um Grafiken mit TikZ.
-->
