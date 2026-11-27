---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · KI verstehen · 05"
title: "Vom Chatbot zum Agenten"
description: "Was KI-Agenten von Chatbots unterscheidet: Werkzeuge, eigene Arbeitsschritte, Berechtigungen."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · KI verstehen</div>

# Vom Chatbot zum Agenten

Wenn KI nicht nur antwortet, sondern selbst handelt.

<!--
Willkommen zu diesem Nugget. Bisher haben wir vor allem über Chatbots gesprochen: Sie stellen eine Frage, die KI antwortet. Inzwischen gibt es aber auch KI-Agenten. Sie können selbstständig mehrere Arbeitsschritte ausführen, zum Beispiel Dateien bearbeiten oder Programme starten. In diesem Nugget erfahren Sie, wie Agenten arbeiten und worauf Sie dabei achten sollten.
-->

---

## Der Unterschied

<div class="cols">
<div class="box">

### Chatbot
- antwortet auf **eine** Frage
- Ergebnis: Text
- nächste Schritte: Sie

</div>
<div class="box ok">

### Agent
- nutzt **Werkzeuge**
- arbeitet **mehrere Schritte** ab
- Ergebnis: erledigte Aufgabe

</div>
</div>

<div style="margin-top:24px">

> Dasselbe Sprachmodell – plus **Werkzeuge** und **Arbeitsschleife**.

</div>

<!--
Ein Chatbot beantwortet Ihre Frage mit Text. Was Sie damit machen, liegt bei Ihnen. Ein Agent dagegen kann Werkzeuge benutzen. Er liest und schreibt Dateien, sucht im Web oder startet Programme. So erledigt er eine Aufgabe über mehrere Schritte. Wichtig: Im Kern steckt dasselbe Sprachmodell. Das Modell schlägt einen Werkzeugaufruf vor, die Software führt ihn aus und gibt das Ergebnis an das Modell zurück.
-->

---

## Die Schleife: Planen – Handeln – Prüfen

| Schritt | Was der Agent tut |
|---|---|
| **Planen** | Aufgabe in Teilschritte zerlegen |
| **Handeln** | ein Werkzeug aufrufen, etwa eine Datei anlegen |
| **Prüfen** | Ergebnis ansehen, zum Beispiel einen Test laufen lassen |
| **Wiederholen** | bis die Aufgabe erledigt ist oder eine Rückfrage nötig wird |

<!--
Agenten arbeiten in einer Schleife. Zuerst planen sie und zerlegen die Aufgabe in Teilschritte. Dann handeln sie, indem sie ein Werkzeug aufrufen, etwa um eine Datei anzulegen. Anschließend prüfen sie das Ergebnis, zum Beispiel indem sie einen Test laufen lassen. Ist etwas falsch, korrigieren sie und beginnen von vorn. Das geht so lange weiter, bis die Aufgabe erledigt ist oder der Agent Sie um eine Entscheidung bitten muss.
-->

---

## Beispiel: Übungsaufgaben mit einem Agenten

<div class="term"><span class="p">&gt;</span> Erstelle 5 Übungsaufgaben zu Schleifen in Python mit Musterlösung und Tests.
<span class="d"><span class="step">1</span>Plan: Aufgaben schreiben, Lösungen schreiben, Tests ausführen</span>
<span class="c"><span class="step">2</span>Agent möchte Datei aufgaben.md anlegen. Erlauben? [ja/nein]</span>
<span class="p">ja</span>
<span class="d"><span class="step">3</span>Tests ausgeführt: 4 bestanden, 1 fehlgeschlagen – korrigiere Lösung 3 …</span></div>
<div class="hint">Schematische Darstellung – Bezeichnungen können je nach Werkzeug und Version abweichen</div>

<!--
So kann das aussehen. Sie geben eine Aufgabe ein, hier: Erstelle fünf Übungsaufgaben mit Musterlösung und Tests. Erstens: Der Agent legt einen Plan fest. Zweitens: Bevor er eine Datei anlegt, fragt er um Erlaubnis. Diese Berechtigungen sind zentral, denn ein Agent handelt auf Ihrem Rechner. Drittens: Er führt die Tests aus, bemerkt einen Fehler und korrigiert ihn selbst. Prüfen müssen Sie das Ergebnis am Ende trotzdem.
-->

---

<!-- _class: merke -->

## Merksatz

> Ein Agent ist ein Sprachmodell **mit Werkzeugen und Arbeitsschleife**. Vergeben Sie Berechtigungen bewusst – die Verantwortung bleibt bei Ihnen.

**Weiter:** Bereich „Fortgeschrittene“

<!--
Zum Mitnehmen: Ein Agent ist ein Sprachmodell, das Werkzeuge nutzt und in einer Schleife aus Planen, Handeln und Prüfen arbeitet. Das ist sehr mächtig. Vergeben Sie Berechtigungen deshalb bewusst und prüfen Sie die Ergebnisse. Die Verantwortung bleibt bei Ihnen. Damit endet der Bereich KI verstehen. Wenn Sie Agenten selbst ausprobieren möchten, finden Sie Anleitungen im Bereich Fortgeschrittene.
-->
