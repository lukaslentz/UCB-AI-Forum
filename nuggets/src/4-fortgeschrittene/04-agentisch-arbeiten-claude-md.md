---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · Fortgeschrittene · 04"
title: "Agentisch arbeiten: Ziel, Plan, Prüfung"
description: "Einem KI-Agenten Aufgaben übertragen, den Plan kontrollieren und mit CLAUDE.md eigene Spielregeln festlegen."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · Fortgeschrittene</div>

# Agentisch arbeiten: Ziel, Plan, Prüfung

Sie beschreiben das Ziel, der Agent erledigt die Arbeit – und Sie behalten die Kontrolle.

<!--
Willkommen zu diesem Nugget. Claude Code ist installiert, jetzt geht es ans Arbeiten. Ein Agent unterscheidet sich von einem Chatbot: Er liest Dateien, legt neue an und prüft sein eigenes Ergebnis, Schritt für Schritt. Sie erfahren, wie Sie ihm eine Aufgabe übertragen, wie Sie seinen Plan kontrollieren und wie Sie ihm dauerhafte Spielregeln für Ihre Lehre mitgeben.
-->

---

## Drei Schritte, die immer gelten

<span class="step">1</span> **Ziel beschreiben** – was soll am Ende im Ordner liegen?

<span class="step">2</span> **Plan prüfen** – vor dem Absenden `Shift + Tab` so oft drücken, bis unten der Planungsmodus angezeigt wird: erst Plan, dann Freigabe

<span class="step">3</span> **Ergebnis prüfen** – Dateien öffnen und fachlich gegenlesen

<span class="small">Bei der Freigabe „manually approve edits“ wählen – dann **fragt der Agent vor jeder Änderung** · `Esc` bricht ab</span>

<!--
Agentisches Arbeiten folgt drei Schritten. Erstens: Beschreiben Sie das Ziel, also was am Ende im Ordner liegen soll. Zweitens: Prüfen Sie den Plan. Drücken Sie vor dem Absenden Shift und Tab so oft, bis unten der Planungsmodus angezeigt wird. Dann zeigt der Agent erst seinen Plan. Wählen Sie bei der Freigabe die Option, Änderungen einzeln zu bestätigen, auf Englisch manually approve edits. Sonst arbeitet er ohne weitere Nachfrage. Drittens: Prüfen Sie das Ergebnis fachlich. Mit der Escape-Taste brechen Sie jederzeit ab.
-->

---

## Beispiel: Übungsblatt plus Musterlösung

<span class="small">Vorher: eigene Notizen als notizen.md in den Ordner legen – oder anlegen lassen: „Lege eine Datei notizen.md mit Vorlesungsnotizen zum Thema … an“.</span>

<div class="term"><span class="p">&gt;</span> <span class="c">Erstelle auf Basis von notizen.md:
  1. ein Übungsblatt uebungsblatt.md mit 5 Aufgaben
     steigender Schwierigkeit,
  2. eine Datei musterloesung.md mit Lösungswegen,
  3. prüfe jede Lösung durch Nachrechnen und berichte.</span>
<span class="d">● Lese notizen.md … plane 5 Aufgaben …
● Datei uebungsblatt.md anlegen?  [Erlauben]</span></div>

<div class="hint">Schematische Darstellung – Bezeichnungen können je nach Version abweichen</div>

<!--
Ein Beispiel aus der Lehre. Legen Sie zuerst Ihre Vorlesungsnotizen als Datei notizen Punkt M D in den Übungsordner, oder lassen Sie den Agenten eine solche Datei zu einem Thema anlegen. Sie bitten den Agenten, daraus ein Übungsblatt mit fünf Aufgaben steigender Schwierigkeit zu erstellen, dazu eine getrennte Musterlösung. Außerdem soll er jede Lösung nachrechnen und berichten. Der Agent liest die Notizen, plant, schreibt beide Dateien und fragt jeweils um Erlaubnis. Auch wenn er nachgerechnet hat: Lesen Sie Aufgaben und Lösungen fachlich gegen.
-->

---

## Eigene Spielregeln: CLAUDE.md

<div class="term"><span class="p">&gt;</span> <span class="c">/init</span>
<span class="d">● CLAUDE.md angelegt</span></div>

Darin ergänzen – am einfachsten per Bitte an Claude: „Füge in CLAUDE.md diese Regeln hinzu: …“, zum Beispiel:

<div class="term"><span class="d">- Sprache: Deutsch, Sie-Form
- Zielgruppe: 1. Semester Ingenieurwesen
- Formeln immer in LaTeX-Notation
- Jede Aufgabe mit Angabe des Lernziels</span></div>

<span class="small">Gilt für **jede Sitzung** in diesem Ordner.</span>

<!--
Damit Sie nicht jedes Mal alles neu erklären müssen, gibt es die Datei Claude Punkt M D. Tippen Sie Schrägstrich init, dann legt Claude Code diese Datei an. Ergänzen Sie darin Ihre Spielregeln. Am einfachsten bitten Sie Claude Code direkt darum, etwa mit dem Satz: Füge in Claude Punkt M D diese Regeln hinzu. Typische Regeln sind Sprache und Anrede, Zielgruppe, Formelschreibweise oder dass jede Aufgabe ein Lernziel nennt. Der Agent berücksichtigt diese Hinweise in jeder Sitzung in diesem Ordner. So wird aus einem allgemeinen Agenten Ihr persönlicher Assistent.
-->

---

<!-- _class: merke -->

## Merksatz

> Chatbot: Sie fragen, er antwortet. **Agent:** Sie beschreiben das Ziel, er erledigt die Arbeit – und **Sie prüfen das Ergebnis**.

**Weiter:** Nugget „Lokale Modelle für sensible Daten“

<!--
Zum Mitnehmen: Beim Chatbot fragen Sie, und er antwortet. Beim Agenten beschreiben Sie das Ziel, er erledigt die Arbeit, und Sie prüfen das Ergebnis. Die fachliche Verantwortung bleibt immer bei Ihnen. Im nächsten Nugget geht es um eine Frage, die bei sensiblen Daten wichtig wird: Lokale Modelle für sensible Daten.
-->
