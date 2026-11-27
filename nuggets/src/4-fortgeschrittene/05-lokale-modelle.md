---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · Fortgeschrittene · 05"
title: "Lokale Modelle für sensible Daten"
description: "Wann ein Sprachmodell auf dem eigenen Rechner sinnvoll ist – Prinzip, Vor- und Nachteile, Hardwarebedarf."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · Fortgeschrittene</div>

# Lokale Modelle für sensible Daten

Wenn Daten den eigenen Rechner nicht verlassen sollen.

<!--
Willkommen zum letzten Nugget dieses Bereichs. Manche Daten gehören nicht in einen externen KI-Dienst, etwa Studierendentexte mit Personenbezug oder unveröffentlichte Forschungsergebnisse. Eine Alternative sind lokale Modelle. Sie erfahren, wie das Prinzip funktioniert, welche Vor- und Nachteile es gibt, welche Hardware Sie ungefähr brauchen und wie der Einstieg grundsätzlich aussieht.
-->

---

## Das Prinzip

<div class="cols">
<div class="box">

### Cloud-Dienst
- Eingaben gehen an **Server des Anbieters**
- dort wird die Antwort berechnet
- Datenschutz hängt am **Vertrag**

</div>
<div class="box ok">

### Lokales Modell
- Modell wird **einmal heruntergeladen**
- läuft auf **eigener Hardware**
- Eingaben **verlassen den Rechner nicht**

</div>
</div>

<!--
Bei einem Cloud-Dienst gehen Ihre Eingaben an die Server des Anbieters. Dort wird die Antwort berechnet und zurückgeschickt. Ob das datenschutzrechtlich in Ordnung ist, hängt vom Vertrag ab. Bei einem lokalen Modell laden Sie das Sprachmodell einmal herunter. Danach läuft es auf Ihrem eigenen Rechner oder auf einem Server Ihrer Hochschule. Ihre Eingaben verlassen diesen Rechner dann nicht.
-->

---

## Vor- und Nachteile

| | Lokales Modell |
|---|---|
| **Vorteile** | Datenkontrolle, offline nutzbar, keine laufenden Kosten pro Anfrage |
| **Nachteile** | meist weniger leistungsfähig, Einrichtung und Pflege, langsamer |
| **Hardware** | je größer das Modell, desto mehr **Arbeits- bzw. Grafikspeicher** |
| **Faustregel** | kleine Modelle: aktueller Laptop · große: starker Rechner oder Server |

<!--
Der größte Vorteil ist die Kontrolle über Ihre Daten. Lokale Modelle funktionieren auch ohne Internet, und es fallen keine Kosten pro Anfrage an. Dafür sind sie meist weniger leistungsfähig als große Cloud-Modelle, Sie müssen sie selbst einrichten, und auf schwacher Hardware sind sie langsam. Grob gilt: Je größer das Modell, desto mehr Arbeitsspeicher oder Grafikspeicher braucht es. Kleine Modelle laufen auf aktuellen Laptops, große brauchen leistungsstarke Rechner oder Server.
-->

---

## Beispiel: Einstieg mit Ollama (Prinzip)

<span class="step">1</span> Programm **Ollama** installieren (kostenlos, Windows, macOS, Linux)

<span class="step">2</span> Ein **lokales Modell** laden (keine Cloud-Modelle) – oft mehrere Gigabyte

<span class="step">3</span> Lokal **chatten** – im Terminal oder über eine Oberfläche

<div class="box warn">

Vorher klären: **Lizenz**, Freigabe, Angebot des **Rechenzentrums**

</div>

<!--
Ein verbreitetes Werkzeug für den Einstieg ist Ollama. Erstens: Sie installieren das kostenlose Programm. Zweitens: Sie wählen ein Modell aus einer Liste und laden es herunter. Das sind oft mehrere Gigabyte. Achten Sie darauf, ein lokales Modell zu wählen. Ollama bietet inzwischen auch Cloud-Modelle an, und bei diesen verlassen Ihre Eingaben den Rechner. Drittens: Sie chatten lokal, im Terminal oder über eine grafische Oberfläche. Klären Sie vorher die Lizenz des Modells und ob Ihre Hochschule den Einsatz erlaubt. Fragen Sie auch Ihr Rechenzentrum, manche Hochschulen betreiben bereits eigene Modelle.
-->

---

<!-- _class: merke -->

## Merksatz

> Sensible Daten gehören nur in von Ihrer Hochschule **freigegebene** Dienste – oder auf **eigene, freigegebene Hardware**. Lokale Modelle machen das möglich, um den Preis von **weniger Leistung**.

**Weiter:** Bereich „OpenOLAT-Grundlagen“

<!--
Zum Mitnehmen: Sensible Daten gehören nur in Dienste, die Ihre Hochschule freigegeben hat, oder auf eigene Hardware, deren Einsatz geklärt ist. Lokale Modelle machen das möglich, allerdings meist um den Preis von weniger Leistung. Prüfen Sie also für jede Aufgabe, ob ein von Ihrer Hochschule freigegebener Cloud-Dienst genügt oder ob ein lokales Modell nötig ist. Damit endet der Bereich für Fortgeschrittene. Weiter geht es mit dem Bereich OpenOLAT-Grundlagen.
-->
