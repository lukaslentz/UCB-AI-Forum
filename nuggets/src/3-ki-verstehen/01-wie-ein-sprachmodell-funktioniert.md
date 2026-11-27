---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · KI verstehen · 01"
title: "Wie ein Sprachmodell funktioniert"
description: "Vom Training bis zur Antwort: was im Inneren eines Chatbots passiert – ohne Formeln."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · KI verstehen</div>

# Wie ein Sprachmodell funktioniert

Vom Training bis zur Antwort – verständlich und ohne Formeln.

<!--
Willkommen zu diesem Nugget. Chatbots wirken oft, als würden sie wirklich verstehen und nachdenken. Was passiert aber tatsächlich im Inneren? In den nächsten Minuten sehen Sie, wie ein Sprachmodell trainiert wird, wie es eine Antwort Stück für Stück erzeugt und warum es sich im Gespräch so hilfsbereit verhält. Sie brauchen dafür keinerlei Vorwissen aus der Informatik.
-->

---

## Zwei Trainingsphasen, dann die Nutzung

| Phase | Was passiert? |
|---|---|
| **1. Vortraining** | Modell lernt an riesigen Textmengen, das nächste Wortstück vorherzusagen |
| **2. Nachtraining** | Menschen bewerten Antworten, das Modell wird zu hilfreichem Verhalten justiert |
| **3. Nutzung** | Modell erzeugt Antworten – es lernt dabei **nicht** automatisch dazu |

<!--
Ein Sprachmodell entsteht in zwei Trainingsphasen. Im Vortraining verarbeitet es enorme Mengen an Text aus Büchern, Webseiten und anderen Quellen. Die Aufgabe ist immer dieselbe: das nächste Wortstück vorhersagen. Im Nachtraining wird das Modell dann gezielt zu einem hilfreichen Gesprächspartner geformt. Danach wird es genutzt. Wichtig: Während Sie chatten, verändert sich das Modell selbst nicht. Es lernt nicht einfach aus Ihrem Gespräch dazu.
-->

---

## Beispiel: Das nächste Wortstück

> Die Vorlesung beginnt heute um acht Uhr im großen **…**

<div class="cols">
<div class="box">

### Mögliche Fortsetzungen
- **Hörsaal** – sehr wahrscheinlich
- **Saal** – wahrscheinlich
- **Garten** – unwahrscheinlich

</div>
<div class="box ok">

### Dann geht es weiter
- ein Wortstück wird gewählt
- an den Text angehängt
- Vorhersage beginnt von vorn

</div>
</div>

<div class="hint">Vereinfachte Darstellung – echte Modelle rechnen mit Wahrscheinlichkeiten für Zehntausende bis Hunderttausende Wortstücke</div>

<!--
Ein Beispiel. Der Satz lautet: Die Vorlesung beginnt heute um acht Uhr im großen. Das Modell berechnet nun für jedes mögliche Wortstück eine Wahrscheinlichkeit. Hörsaal ist sehr wahrscheinlich, Garten eher nicht. Eines davon wird ausgewählt, oft mit etwas Zufall, und an den Text angehängt. Dann beginnt alles von vorn. So entsteht eine ganze Antwort Stück für Stück. Der Zufall erklärt übrigens, warum dieselbe Frage unterschiedliche Antworten liefern kann.
-->

---

## Nachtraining: Menschen geben Feedback

- Menschen vergleichen und **bewerten Antworten** des Modells
- bevorzugte Antworten werden **verstärkt**, schlechte abgeschwächt
- Ergebnis: höflich, hilfsbereit, lehnt manches ab
- Fachbegriff: *Reinforcement Learning from Human Feedback*

<div class="box warn">

Das Nachtraining formt den **Stil** und das Verhalten – es macht Antworten nicht automatisch **wahr**.

</div>

<!--
Nach dem Vortraining kann ein Modell zwar Texte fortsetzen, ist aber noch kein guter Gesprächspartner. Deshalb folgt das Nachtraining. Menschen vergleichen dabei verschiedene Antworten und bewerten, welche besser ist. Das Modell wird so angepasst, dass es bevorzugte Antworten häufiger erzeugt. Daher kommt der höfliche, hilfsbereite Ton. Beachten Sie aber: Eine Antwort, die gut klingt und Menschen gefällt, ist nicht automatisch richtig.
-->

---

<!-- _class: merke -->

## Merksatz

> Ein Sprachmodell **setzt Text wahrscheinlich fort**. Das Nachtraining macht es hilfsbereit – aber nicht unfehlbar.

**Weiter:** Nugget „Token und Kontextfenster“

<!--
Zum Mitnehmen: Ein Sprachmodell setzt Text Stück für Stück so fort, wie es nach seinem Training wahrscheinlich ist. Das Nachtraining mit menschlichem Feedback macht es zu einem hilfsbereiten Gesprächspartner, aber nicht zu einer unfehlbaren Wissensquelle. Im nächsten Nugget schauen wir genauer auf die Wortstücke selbst, die sogenannten Token, und darauf, wie viel Text ein Modell gleichzeitig im Blick behalten kann.
-->
