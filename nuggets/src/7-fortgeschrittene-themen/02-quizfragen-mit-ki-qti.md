---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · Fortgeschrittene Themen · 02"
title: "Quizfragen mit KI erstellen und nach OpenOLAT bringen"
description: "Fragen mit Distraktoren per KI entwerfen, fachlich prüfen und in den Fragenpool übernehmen."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · Fortgeschritten</div>

# Quizfragen mit KI erstellen

Vom Prompt über die fachliche Prüfung bis in den Fragenpool von OpenOLAT.

<!--
Willkommen zu diesem Nugget. Gute Quizfragen zu schreiben kostet Zeit, besonders die falschen Antwortoptionen, die sogenannten Distraktoren. Hier kann KI viel Vorarbeit leisten. Sie sehen, wie ein guter Prompt aussieht, worauf Sie bei der fachlichen Prüfung achten und wie die Fragen anschließend in OpenOLAT landen.
-->

---

## Beispiel: Prompt für Fragen mit Distraktoren

<div class="term"><span class="c">Rolle:</span> Du bist Prüfungsdidaktiker:in für Thermodynamik, 2. Semester.
<span class="c">Aufgabe:</span> Erstelle 5 Single-Choice-Fragen zum 1. Hauptsatz.
<span class="c">Format:</span> je 1 richtige und 3 plausible falsche Antworten.
Distraktoren sollen typische <span class="p">Fehlvorstellungen</span> abbilden.
Gib zu jeder Antwort eine kurze <span class="p">Begründung</span> an.
<span class="d">Kennzeichne Unsicherheiten ausdrücklich.</span></div>

<div class="hint">Beispielprompt – Fach und Niveau anpassen</div>

<!--
Ein guter Prompt nennt Rolle, Fach und Niveau, die Aufgabe und das gewünschte Format. Entscheidend ist der Hinweis, dass die falschen Antworten typische Fehlvorstellungen abbilden sollen. Sonst entstehen Distraktoren, die offensichtlich falsch sind. Lassen Sie sich zu jeder Antwort eine Begründung geben. Das erleichtert die Prüfung und liefert gleich Feedbacktexte für Studierende. Verwenden Sie nur eigene Materialien, keine geschützten Lehrbuchkapitel.
-->

---

## Fachlich prüfen – jede Frage

- Ist die richtige Antwort **eindeutig richtig**?
- Sind Distraktoren **eindeutig falsch**, aber plausibel?
- Passt die Frage zum **Lernziel** und zum Niveau?
- Keine Hinweise durch Länge oder Formulierung
- Mit Kolleg:innen oder in einem **Probelauf** testen

<!--
Jetzt kommt der wichtigste Schritt. Prüfen Sie jede einzelne Frage. Ist die richtige Antwort wirklich eindeutig richtig, und sind die falschen Antworten wirklich falsch? KI erzeugt hier gern Grenzfälle. Passt die Frage zu Ihrem Lernziel? Verrät sich die richtige Antwort, weil sie länger oder genauer formuliert ist? Am besten testen Sie die Fragen zuerst als Selbsttest, bevor sie in eine bewertete Prüfung gehen.
-->

---

## Klick für Klick: in den Fragenpool übernehmen

<!-- klick: 7-fortgeschrittene-themen/02-fragenpool -->

<!--
So kommen die Fragen nach OpenOLAT. Erstens: Öffnen Sie den Fragenpool und dort Meine Fragen. Zweitens: Unter Import laden Sie eine gepackte Archivdatei im Austauschformat QTI hoch oder nutzen den Excelimport per Kopieren und Einfügen. Lassen Sie die KI die Fragen gleich als Tabelle nach dieser Vorlage ausgeben. Drittens: Bei wenigen Fragen klicken Sie auf Frage erstellen, vergeben einen Titel und wählen den Fragetyp. Viertens: OpenOLAT bietet zudem KI Frage in einer Testphase. Sie erzeugt Vorschläge aus Ihrem eigenen Text, die Sie immer fachlich prüfen.
-->

---

<!-- _class: merke -->

## Merksatz

> KI liefert **Fragenentwürfe** in Minuten – **Qualität** entsteht erst durch Ihre fachliche Prüfung.

<div class="small">Neuere Versionen bieten im Fragenpool auch <strong>KI Fragen</strong>, sofern Ihre Hochschule die Funktion eingerichtet hat – auch diese Fragen fachlich prüfen.</div>

**Weiter:** Nugget „Bewertungswerkzeug und Lernfortschritt nutzen“

<!--
Zum Mitnehmen: KI liefert in wenigen Minuten brauchbare Entwürfe für Quizfragen samt Distraktoren und Feedback. Neuere OpenOLAT-Versionen bieten im Fragenpool auch die Funktion KI Fragen, sofern Ihre Hochschule sie eingerichtet hat. Auch diese Fragen prüfen Sie fachlich, denn die Qualität entsteht erst durch Ihre Prüfung. Im nächsten Nugget geht es darum, was Sie aus den Ergebnissen lernen: Bewertungswerkzeug und Lernfortschritt nutzen.
-->
