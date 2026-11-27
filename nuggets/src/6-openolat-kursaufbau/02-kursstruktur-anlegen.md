---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · OpenOLAT-Kursaufbau · 02"
title: "Kursstruktur Woche für Woche anlegen"
description: "Mit Struktur-Bausteinen und einem festen Muster je Einheit einen übersichtlichen Kurs bauen."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · Kursaufbau</div>

# Kursstruktur Woche für Woche anlegen

Ein klares Gerüst, in dem sich Studierende jede Woche sofort zurechtfinden.

<!--
Willkommen zum zweiten Nugget im Bereich OpenOLAT-Kursaufbau. Ihr Kurs ist angelegt, nun braucht er ein Gerüst. Sie erfahren, wie Sie mit Struktur-Bausteinen Wochen oder Themen gliedern, warum ein immer gleiches Muster pro Einheit so hilfreich ist und wie Sie die Struktur im Kurseditor Schritt für Schritt aufbauen.
-->

---

## Ein Muster für jede Einheit

<div class="cols">
<div>

1. **Ziel** – Lernziele und Überblick
2. **Input** – Video, Text, Dokument
3. **Aktivität** – Übung, Aufgabe, Diskussion
4. **Feedback** – Selbsttest, Rückmeldung

</div>
<div class="box ok">

### Warum gleich?
- Studierende wissen, was kommt
- weniger Suchen, mehr Lernen
- Sie bauen neue Wochen schneller

</div>
</div>

<!--
Bewährt hat sich ein festes Muster für jede Einheit. Zuerst das Ziel, also eine kurze Seite mit Lernzielen und Überblick. Dann der Input, etwa ein Video oder ein Text. Danach eine Aktivität, zum Beispiel eine Übung oder eine Diskussion. Zum Schluss Feedback, etwa über einen Selbsttest. Wenn jede Woche gleich aufgebaut ist, finden sich Studierende sofort zurecht, und Sie selbst bauen neue Wochen deutlich schneller.
-->

---

## So sieht das als Kursbaum aus

<pre><code>Kurs
├── Willkommen &amp; Orientierung         (Seite)
├── Organisatorisches                 (Struktur)
│   └── KI-Regeln                     (Seite)
├── Woche 1: Thema                    (Struktur)
│   ├── Lernziele &amp; Überblick         (Seite)
│   ├── Input                         (Video)
│   ├── Übung                         (Aufgabe)
│   └── Selbsttest                    (Selbsttest)
├── Woche 2 …                         (Struktur)
└── Prüfungsvorbereitung              (Struktur)</code></pre>

<!--
So sieht das Ergebnis im Kursbaum aus. Ganz oben steht eine Willkommensseite. Darunter ein Bereich Organisatorisches, in dem auch die KI-Regeln Ihrer Veranstaltung stehen. Dann folgt für jede Woche ein Struktur-Baustein, und darunter immer dieselben vier Elemente. Am Ende steht ein Bereich zur Prüfungsvorbereitung. Benennen Sie jeden Baustein klar und sprechend, nicht etwa Neue Seite oder Ordner 1.
-->

---

## Klick für Klick: Woche anlegen

<div class="ui">
<div class="bar"><span class="dots"></span> Kurseditor <span class="btn">Kursbaustein einfügen</span> <span class="btn">Publizieren</span></div>
<div class="body">
<div class="side">
<div>Kurs</div>
<div>&nbsp;├ Willkommen</div>
<div class="hl">&nbsp;├ Woche 1: Thema</div>
<div>&nbsp;│ &nbsp;└ Lernziele</div>
</div>
<div class="main">

<span class="step">1</span> Position im Baum wählen
<span class="step">2</span> Baustein **Struktur** einfügen
<span class="step">3</span> Titel:
<div class="field hl">Woche 1: Thema</div>

<span class="step">4</span> Darunter Seite, Video, Aufgabe, Selbsttest einfügen

</div></div>
</div>
<div class="hint">Schematische Darstellung – Bezeichnungen können je nach Version abweichen</div>

<!--
Im Kurseditor gehen Sie typischerweise so vor. Erstens: Markieren Sie im Kursbaum die Stelle, an der die Woche stehen soll. Zweitens: Klicken Sie auf Kursbaustein einfügen und wählen Sie Struktur. Drittens: Geben Sie einen klaren Titel ein. Viertens: Fügen Sie darunter die Inhalte nach Ihrem Muster ein. Die Bezeichnungen können je nach Version und Hochschule leicht abweichen. Änderungen werden erst nach dem Publizieren sichtbar.
-->

---

<!-- _class: merke -->

## Merksatz

> **Eine Woche, ein Muster:** Ziel, Input, Aktivität, Feedback. Wer die Struktur einmal sauber anlegt, spart jede Woche Zeit.

**Weiter:** Nugget „Die wichtigsten Kursbausteine“

<!--
Zum Mitnehmen: Eine Woche, ein Muster, nämlich Ziel, Input, Aktivität und Feedback. Wer die Struktur einmal sauber anlegt, spart jede Woche Zeit und gibt den Studierenden Orientierung. Im nächsten Nugget schauen wir genauer auf die Inhalte: Welche Kursbausteine gibt es, und wofür setzen Sie welchen ein?
-->
