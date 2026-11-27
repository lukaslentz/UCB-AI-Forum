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

<div class="ui">
<div class="bar"><span class="dots"></span> Fragenpool</div>
<div class="body"><div class="side">
<div class="hl">Meine Fragen</div>
<div>Meine Listen</div>
</div><div class="main">

<div style="margin:6px 0"><span class="step">1</span> Fragenpool öffnen, <strong>Meine Fragen</strong> wählen</div>
<div style="margin:6px 0"><span class="step">2</span> <span class="btn">Import</span> – „ZIP-Datei von lokalem Computer“ (QTI)<br><span style="margin-left:46px">oder „QTI 2.1 Excelimport über Copy&amp;Paste“</span></div>
<div style="margin:6px 0"><span class="step">3</span> alternativ: <span class="btn">Frage erstellen</span>, Text einfügen</div>
<div style="margin:6px 0"><span class="step">4</span> Fragen zu einem <strong>Test</strong> zusammenstellen</div>

</div></div>
</div>
<div class="hint">Schematische Darstellung – Bezeichnungen können je nach Version abweichen</div>

<!--
So kommen die Fragen nach OpenOLAT. Erstens: Öffnen Sie den Fragenpool und dort Meine Fragen. Zweitens: Klicken Sie auf Import. Typische Wege sind eine gepackte Archivdatei im Austauschformat QTI oder der Excelimport per Kopieren und Einfügen nach einer Vorlage. Lassen Sie die KI die Fragen gleich als Tabelle nach dieser Vorlage ausgeben. Drittens: Bei wenigen Fragen klicken Sie auf Frage erstellen und fügen den geprüften Text ein. Viertens: Stellen Sie die Fragen zu einem Test oder Selbsttest zusammen. Die Bezeichnungen können je nach Version abweichen.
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
