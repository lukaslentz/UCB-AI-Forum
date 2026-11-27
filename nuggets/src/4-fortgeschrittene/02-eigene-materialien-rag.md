---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · Fortgeschrittene · 02"
title: "Mit eigenen Materialien arbeiten"
description: "Skript hochladen, Antworten belegen lassen: das Prinzip RAG, seine Grenzen und die rechtlichen Fragen."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · Fortgeschrittene</div>

# Mit eigenen Materialien arbeiten

Wie ein Chatbot in Ihrem Skript nachschlägt – und worauf Sie dabei achten müssen.

<!--
Willkommen zu diesem Nugget. Ein Chatbot kennt Ihr Skript, Ihr Modulhandbuch oder Ihre Folien zunächst nicht. Sie können ihm diese Materialien aber mitgeben. In den nächsten Minuten erfahren Sie, wie das grundsätzlich funktioniert, wie Sie es praktisch nutzen und wo die Grenzen liegen, sowohl technisch als auch rechtlich.
-->

---

## Das Prinzip: RAG

> **R**etrieval-**A**ugmented **G**eneration: erst **nachschlagen**, dann **antworten**.

<span class="step">1</span> Ihre Dokumente werden hochgeladen und durchsuchbar gemacht.

<span class="step">2</span> Zur Frage werden **passende Abschnitte** gesucht.

<span class="step">3</span> Das Modell formuliert die Antwort **auf dieser Grundlage**.

<!--
Das Prinzip dahinter heißt Retrieval Augmented Generation, auf Deutsch etwa: Erzeugung mit vorherigem Nachschlagen. Erstens werden Ihre Dokumente hochgeladen und durchsuchbar gemacht. Zweitens sucht das System zu jeder Frage die passenden Abschnitte heraus. Drittens formuliert das Sprachmodell seine Antwort auf dieser Grundlage. Bei kurzen Dokumenten lesen manche Dienste auch einfach das ganze Dokument mit.
-->

---

## Beispiel: Fragen an das eigene Skript

<div class="ui">
<div class="bar"><span class="dots"></span> Chatbot · Projekt „Statistik I“</div>
<div class="body"><div class="main">

<span class="step">1</span> <span class="btn">Dateien hinzufügen</span> → eigenes Skript als PDF

<span class="step">2</span> Prompt:
<div class="field hl">Antworte nur auf Basis des Skripts. Nenne jeweils den Abschnitt. Steht etwas nicht im Skript, sag das.</div>

<span class="step">3</span> Angegebene Abschnitte **im Original nachlesen**

</div></div>
</div>
<div class="hint">Schematische Darstellung – Bezeichnungen können je nach Anbieter und Version abweichen</div>

<!--
Ein Beispiel. Erstens: Laden Sie in einem Projekt Ihr eigenes Skript als Datei hoch. Zweitens: Geben Sie eine klare Anweisung. Das Modell soll nur auf Basis des Skripts antworten, den Abschnitt nennen und offen sagen, wenn etwas nicht im Skript steht. Drittens: Prüfen Sie die genannten Abschnitte im Original. So erkennen Sie schnell, ob die Antwort wirklich aus Ihrem Material stammt.
-->

---

## Grenzen und Rechtliches

<div class="cols">
<div class="box warn">

### Grenzen
- weniger Halluzinationen, aber **nicht null**
- falscher Abschnitt gefunden → falsche Antwort
- Tabellen, Formeln, Scans oft fehleranfällig

</div>
<div class="box">

### Recht
- **Urheberrecht:** nur eigene oder frei lizenzierte Werke, keine fremden Lehrbuchkapitel
- **Datenschutz:** keine personenbezogenen Daten

</div>
</div>

<!--
Zu den Grenzen. Das Nachschlagen reduziert Halluzinationen, beseitigt sie aber nicht. Findet die Suche den falschen Abschnitt, wird auch die Antwort falsch. Tabellen, Formeln und eingescannte Seiten werden oft fehlerhaft gelesen. Rechtlich gilt: Laden Sie nur eigene oder frei lizenzierte Materialien hoch. Fremde Lehrbuchkapitel können problematisch sein. Und keine personenbezogenen Daten, also keine Namen, Noten oder Studierendentexte, in Dienste ohne Vertrag Ihrer Hochschule.
-->

---

<!-- _class: merke -->

## Merksatz

> Eigene Materialien machen Antworten **belegbar**, nicht **fehlerfrei**. Laden Sie nur hoch, was Sie hochladen dürfen.

**Weiter:** Nugget „Claude Code in zehn Minuten installieren“

<!--
Zum Mitnehmen: Eigene Materialien machen Antworten belegbar, aber nicht fehlerfrei. Lassen Sie sich immer die Fundstelle nennen und prüfen Sie diese. Und laden Sie nur hoch, was Sie rechtlich hochladen dürfen. Im nächsten Nugget wird es praktisch und etwas technischer: Claude Code in zehn Minuten installieren.
-->
