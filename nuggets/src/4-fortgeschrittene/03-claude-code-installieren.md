---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · Fortgeschrittene · 03"
title: "Claude Code in zehn Minuten installieren"
description: "Schritt für Schritt vom Terminal zum laufenden KI-Agenten – ohne Programmierkenntnisse."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · Fortgeschrittene</div>

# Claude Code in zehn Minuten installieren

Vom ersten Terminalfenster zum laufenden KI-Agenten – Schritt für Schritt.

<!--
Willkommen zu diesem Nugget. Claude Code ist ein KI-Agent von Anthropic. Er beantwortet nicht nur Fragen, sondern erledigt Aufgaben in einem Ordner auf Ihrem Rechner. In diesem Nugget installieren wir Claude Code gemeinsam. Sie brauchen dafür keine Programmierkenntnisse, nur ein Terminal und etwa zehn Minuten Zeit. Am Ende läuft der Agent in einem eigenen Übungsordner.
-->

---

## Vorbereitung: Zugang und Terminal

<div class="cols">
<div class="box">

### Zugang (eines davon)
- Claude-Abo **Pro oder höher**
- **oder** API-Konto in der Anthropic Console

</div>
<div class="box">

### Terminal öffnen
- **Windows:** Start → *PowerShell*
- **macOS:** `Cmd + Leertaste` → *Terminal*
- **Linux:** `Strg + Alt + T`

</div>
</div>

<div class="box warn" style="margin-top:24px">

Nur **eigene Übungsmaterialien** – keine Studierendendaten.

</div>

<!--
Zwei Dinge vorab. Sie brauchen einen Zugang, entweder ein kostenpflichtiges Claude-Abo, Pro oder höher, oder ein Konto mit Abrechnung nach Verbrauch. Dann öffnen Sie das Terminal. Unter Windows suchen Sie im Startmenü nach PowerShell. Auf dem Mac drücken Sie Command und Leertaste und tippen Terminal. Unter Linux hilft meist Steuerung, Alt und T. Und wichtig: Arbeiten Sie nur mit eigenen Übungsmaterialien, nie mit Studierendendaten.
-->

---

## Klick für Klick: Installieren und prüfen

<span class="step">1</span> Befehl für Ihr System einfügen, Enter drücken:

<div class="term"><span class="d"># Windows (PowerShell)</span>
<span class="p">&gt;</span> <span class="c">irm https://claude.ai/install.ps1 | iex</span>
<span class="d"># macOS / Linux</span>
<span class="p">$</span> <span class="c">curl -fsSL https://claude.ai/install.sh | bash</span></div>

<span class="step">2</span> Terminal **neu öffnen** – Versionsnummer erscheint?

<div class="term"><span class="p">$</span> <span class="c">claude --version</span></div>

<!--
Jetzt die Installation. Erstens: Kopieren Sie den Installationsbefehl für Ihr Betriebssystem aus der offiziellen Anleitung, fügen Sie ihn ins Terminal ein und drücken Sie Enter. Für Windows gibt es einen eigenen Befehl, für Mac und Linux einen gemeinsamen. Zweitens: Schließen Sie das Terminal und öffnen Sie es neu. Tippen Sie dann den Befehl claude mit dem Zusatz version. Erscheint eine Versionsnummer, hat alles geklappt.
-->

---

## Klick für Klick: Ordner anlegen und starten

<div class="term"><span class="p">$</span> <span class="c">mkdir ki-uebung</span>   <span class="d"># Übungsordner anlegen</span>
<span class="p">$</span> <span class="c">cd ki-uebung</span>      <span class="d"># hineinwechseln</span>
<span class="p">$</span> <span class="c">claude</span>            <span class="d"># Claude Code starten</span></div>

<span class="step">3</span> Darstellung, Anmeldeart wählen → im Browser **anmelden**

<span class="step">4</span> Frage „Ordner vertrauen?“ → **bestätigen**

<span class="step">5</span> **Kontrollpunkt:** Sie sehen ein Eingabefeld.

<div class="hint">Schematische Darstellung – Bezeichnungen können je nach Version abweichen</div>

<!--
Nun tippen Sie drei kurze Befehle, wie auf der Folie gezeigt. Der erste legt einen Übungsordner an, der zweite wechselt in diesen Ordner, der dritte startet Claude Code. Beim ersten Start fragt Claude Code im Terminal nach der Darstellung und der Anmeldeart, also Claude-Abo oder Anthropic Console. Danach öffnet sich der Browser, dort melden Sie sich an. Danach fragt Claude Code, ob Sie diesem Ordner vertrauen. Bestätigen Sie das, es ist ja Ihr leerer Übungsordner. Sehen Sie ein Eingabefeld, sind Sie startklar.
-->

---

<!-- _class: merke -->

## Merksatz

> Installieren, Terminal neu öffnen, Version prüfen, im **eigenen Übungsordner** starten – mehr braucht es nicht.

**Weiter:** Nugget „Agentisch arbeiten: Ziel, Plan, Prüfung“

<!--
Zum Mitnehmen: Installieren, Terminal neu öffnen, Version prüfen und im eigenen Übungsordner starten. Mehr braucht es nicht. Falls der Befehl claude nicht gefunden wird, öffnen Sie das Terminal noch einmal neu oder schauen Sie in die offizielle Anleitung. Im nächsten Nugget geben wir dem Agenten seine erste echte Aufgabe: Agentisch arbeiten, also Ziel beschreiben, Plan prüfen, Ergebnis prüfen.
-->
