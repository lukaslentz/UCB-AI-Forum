---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · Fortgeschrittene · 01"
title: "Einen KI-Tutor mit Leitplanken bauen"
description: "Wie Sie mit einem Systemprompt aus einem Chatbot einen Tutor machen, der Lernen fördert statt ersetzt."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · Fortgeschrittene</div>

# Einen KI-Tutor mit Leitplanken bauen

Ein Chatbot, der Rückfragen stellt und Hinweise gibt – statt fertige Lösungen zu liefern.

<!--
Willkommen zu diesem Nugget. Ein Chatbot beantwortet jede Frage sofort und vollständig. Für das Lernen ist das nicht immer gut. In den nächsten Minuten sehen Sie, wie Sie einem Chatbot feste Regeln mitgeben, sodass er wie ein geduldiger Tutor arbeitet. Er stellt Rückfragen, gibt Hinweise in Stufen und verrät die Lösung nicht einfach. Am Ende wissen Sie, wie Sie so einen Tutor selbst einrichten.
-->

---

## Warum Leitplanken?

> Freier KI-Zugang verbesserte Übungsleistungen, **verschlechterte** aber spätere Prüfungsleistungen ohne KI. Ein Tutor mit Leitplanken milderte das weitgehend ab.

- Feldexperiment, Mathematik, rund 1000 Schüler:innen
- Bastani et al., 2025, *PNAS*
- Lehre: Wer nur Lösungen abholt, lernt wenig

<!--
Warum dieser Aufwand? Eine Studie von Bastani und Kollegen aus dem Jahr 2025 liefert einen deutlichen Hinweis. In einem Feldexperiment mit rund tausend Schülerinnen und Schülern im Fach Mathematik verbesserte freier Zugang zu einem Sprachmodell zwar die Leistungen in den Übungen. In der späteren Prüfung ohne KI schnitten diese Lernenden aber schlechter ab. Eine Variante mit didaktischen Leitplanken milderte diesen Effekt weitgehend ab. Die Regeln machen also den Unterschied.
-->

---

## Beispiel: Der Systemprompt

<div class="box">

<span class="small">Du bist Tutor:in für Statistik im 1. Semester.</span><br>
<span class="small">**Regeln:** 1. Gib nie die fertige Lösung. 2. Frage zuerst, wie die Person bisher vorgegangen ist. 3. Hilf in Stufen: erst Denkanstoß, dann Hinweis, dann Teilschritt. 4. Lass jeden Schritt selbst rechnen und prüfe ihn. 5. Antworte kurz, auf Deutsch, in der Sie-Form.</span>

</div>

- **Rolle** + **Regeln** + **Stufen** + **Ton**
- Vorher selbst testen: Bettelt man lange genug, gibt er nach?

<!--
Das Herzstück ist der Systemprompt, also eine dauerhafte Anweisung, die vor jedem Gespräch gilt. Er beschreibt zuerst die Rolle, hier ein Tutor für Statistik. Dann folgen klare Regeln: keine fertige Lösung, erst nachfragen, in Stufen helfen, Rechenschritte selbst machen lassen. Testen Sie Ihren Tutor gründlich, bevor Studierende ihn nutzen. Versuchen Sie ruhig, ihm die Lösung zu entlocken. Ganz dicht sind solche Regeln nie.
-->

---

## Klick für Klick: Eigenen Assistenten anlegen

<div class="ui">
<div class="bar"><span class="dots"></span> Chatbot · Projekte / Assistenten</div>
<div class="body"><div class="main">

<span class="step">1</span> Seitenleiste: <span class="btn">+ Neues Projekt</span> bzw. „Assistent erstellen“

<span class="step">2</span> Name: <div class="field">Statistik-Tutor 1. Semester</div>

<span class="step">3</span> Feld „Anweisungen“: <div class="field hl">Du bist Tutor:in für Statistik … Regeln: 1. Gib nie …</div>

<span class="step">4</span> <span class="btn">Speichern</span> und mit einer Übungsaufgabe testen

</div></div>
</div>
<div class="hint">Schematische Darstellung – Bezeichnungen können je nach Anbieter und Version abweichen</div>

<!--
So richten Sie den Tutor ein. Viele Chatbots bieten dafür Projekte oder eigene Assistenten an. Erstens: Klicken Sie in der Seitenleiste auf Neues Projekt oder Assistent erstellen. Zweitens: Vergeben Sie einen Namen. Drittens: Fügen Sie Ihren Systemprompt in das Feld für Anweisungen ein. Viertens: Speichern Sie und testen Sie mit einer echten Übungsaufgabe. Nutzen Sie für Studierende bevorzugt einen Zugang, den Ihre Hochschule freigegeben hat.
-->

---

<!-- _class: merke -->

## Merksatz

> Ein guter KI-Tutor **fragt mehr, als er verrät**. Die Leitplanken legen Sie im Systemprompt fest – und testen sie selbst.

**Weiter:** Nugget „Mit eigenen Materialien arbeiten“

<!--
Zum Mitnehmen: Ein guter KI-Tutor fragt mehr, als er verrät. Die Leitplanken legen Sie im Systemprompt fest, mit Rolle, Regeln und gestuften Hinweisen. Und bevor Studierende den Tutor nutzen, probieren Sie ihn selbst aus. Im nächsten Nugget geht es darum, wie Sie einem Chatbot Ihre eigenen Materialien mitgeben: Mit eigenen Materialien arbeiten.
-->
