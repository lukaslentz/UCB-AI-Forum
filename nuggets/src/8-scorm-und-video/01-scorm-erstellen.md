---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · SCORM und Video · 01"
title: "SCORM-Lerneinheiten erstellen"
description: "Was SCORM ist, warum Inhalt und Layout getrennt gehören und wie ein Paket in OpenOLAT Punkte überträgt."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · SCORM</div>

# SCORM-Lerneinheiten erstellen

Eine Vorlage, viele Pakete – und die Punkte landen in OpenOLAT.

<!--
In diesem Nugget lernen Sie SCORM kennen, ein Austauschformat für Lerneinheiten. Sie sehen, wie Sie mit einer Vorlage viele Pakete im gleichen Layout bauen, und wie Sie ein Paket in Ihren OpenOLAT-Kurs einbinden. Am Ende überträgt das Paket Punkte und den Status bestanden direkt in das Bewertungswerkzeug.
-->

---

## Was ist SCORM?

- **ZIP-Datei** mit HTML-Seiten, Skripten, Bildern, Videos
- Beschreibungsdatei `imsmanifest.xml`
- OpenOLAT spielt das Paket im Baustein **SCORM 1.2** ab
- Paket meldet **Punkte** und **bestanden** zurück
- lädt **keine externen Inhalte** nach

<!--
SCORM ist im Kern eine gepackte Datei mit Webseiten, Skripten, Bildern und Videos. Eine Beschreibungsdatei sagt dem Lernmanagementsystem, was darin steckt. OpenOLAT spielt das Paket im Kursbaustein SCORM eins Punkt zwei ab. Das Paket meldet zurück, wie viele Punkte jemand erreicht hat und ob die Lerneinheit bestanden ist. Weil alles im Paket liegt, braucht es keine externen Quellen.
-->

---

## Inhalt getrennt vom Layout

<div class="cols">
<div class="box">

### Je Modul geschrieben
- `inhalt.py` – nur Daten
- Grafiken (TikZ → SVG)

</div>
<div class="box ok">

### Einmal festgelegt
- `styles.css` – Layout
- `app.js`, `scorm.js` – Technik
- `build.py` – prüft und baut

</div>
</div>

<!--
Der wichtigste Trick ist die Trennung von Inhalt und Layout. Für jedes Modul schreiben Sie nur die Inhalte als Daten und die Grafiken. Stylesheet, Bedienung und SCORM-Anbindung liegen einmal in einer Vorlage. Ein Skript prüft die Inhalte und baut daraus das Paket. So sieht jedes Paket gleich aus, und eine Änderung am Layout wirkt beim nächsten Bauen auf alle Module.
-->

---

## Klick für Klick: Paket in OpenOLAT einbinden

<!-- klick: 8-scorm-und-video/01-scorm-importieren -->

<!--
So binden Sie das Paket ein. Erstens: Fügen Sie im Kurseditor einen Kursbaustein vom Typ SCORM eins Punkt zwei ein. Zweitens: Wählen Sie im Reiter Lerninhalt Auswählen oder importieren, dann Datei importieren, und laden Sie die ZIP-Datei hoch. Drittens: Stellen Sie unter Bewertung Score übertragen ein, hier fünf Punkte maximal und bestanden ab vier. Viertens: Publizieren Sie den Kurs und gehen Sie mit Weiter durch die ersten Schritte des Assistenten. Anschließend wählen Sie beim Katalogeintrag Nein. Zum Schluss klicken Sie auf Fertigstellen, und OpenOLAT bestätigt, dass die Änderungen publiziert sind.
-->

---

<!-- _class: merke -->

## Merksatz

> Inhalte als Daten, Layout als Vorlage – dann ist jedes SCORM-Paket **reproduzierbar** und die Punkte landen automatisch in OpenOLAT.

**Weiter:** Nugget „Tests mit ausgelosten Werten“

<!--
Zum Mitnehmen: Schreiben Sie Inhalte als Daten und legen Sie das Layout einmal in einer Vorlage fest. Dann ist jedes Paket reproduzierbar, und Punkte sowie der Status bestanden landen automatisch in OpenOLAT. Ein Beispielpaket mit allen Quellen finden Sie auf der Seite SCORM-Lerneinheiten. Im nächsten Nugget geht es um Tests mit ausgelosten Zahlenwerten.
-->
