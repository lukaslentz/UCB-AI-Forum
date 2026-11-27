---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · SCORM und Video · 05"
title: "Videos in SCORM"
description: "Kurze Clips als MP4 ins Paket oder Vorlesungsvideos aus Panopto einbetten – Vor- und Nachteile."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · SCORM</div>

# Videos in SCORM

Ins Paket packen oder aus Panopto einbetten?

<!--
Videos machen Lerneinheiten anschaulich. In diesem Nugget vergleichen Sie zwei Wege: kurze Clips direkt als Datei ins SCORM-Paket legen oder Videos aus Panopto einbetten. Sie erfahren, wann welcher Weg passt. Beide Wege lassen sich in derselben Vorlage verwenden, das Layout der Lerneinheit bleibt dabei gleich. Am Ende wissen Sie, worauf Sie bei Größe, Freigabe und Untertiteln achten müssen.
-->

---

## Zwei Wege

| | **MP4 im Paket** | **Aus Panopto einbetten** |
|---|---|---|
| Internet | nicht nötig | nötig |
| Paketgröße | wächst | bleibt klein |
| Untertitel, Statistik | selbst bauen | in Panopto |
| geeignet für | kurze Clips | Vorlesungsvideos |

<!--
Der erste Weg: Das Video liegt als MP4-Datei im Paket. Es läuft ohne Internet, aber das Paket wird größer. Der zweite Weg: Sie betten das Video aus Panopto ein. Das Paket bleibt klein, Untertitel und Statistik liefert Panopto, aber es braucht eine Internetverbindung. Kurze Clips gehören ins Paket, Vorlesungsvideos auf die Plattform.
-->

---

## So steht es in der Vorlage

```python
# kurzer Clip im Paket
('video', 'zugstab.mp4', 'Kurze Animation: Zugkraft und Spannung'),

# Vorlesungsvideo aus Panopto (Absatz mit HTML)
('p', '<iframe src="https://video.hochschule-trier.de/Panopto/'
      'Pages/Embed.aspx?id=…" width="720" height="405"></iframe>'),
```

<!--
In der Vorlage ist ein Video nur eine Zeile. Für einen kurzen Clip nennen Sie die Datei und eine Bildunterschrift. Das Skript kopiert die Datei ins Paket. Für ein Video aus Panopto setzen Sie den Einbettungscode als HTML in einen Absatz. Das Layout bleibt in beiden Fällen gleich.
-->

---

## Worauf achten?

- **Größe:** Clips unter etwa 20 MB, Format H.264 (MP4)
- **Freigabe** in Panopto für alle Kursteilnehmenden
- **Barrierefreiheit:** Untertitel oder Transkript
- kein Autostart

<!--
Achten Sie auf die Größe. Clips sollten unter etwa zwanzig Megabyte bleiben und im Format H zweihundertvierundsechzig vorliegen. Bei Panopto muss die Freigabe für alle Kursteilnehmenden passen, sonst sehen Studierende nur eine Fehlermeldung. Denken Sie an Untertitel oder ein Transkript und verzichten Sie auf automatisches Abspielen.
-->

---

<!-- _class: merke -->

## Merksatz

> **Kurze Clips ins Paket, lange Videos nach Panopto** – und immer mit Untertitel oder Transkript.

**Weiter:** Bereich „Folien erstellen“

<!--
Zum Mitnehmen: Kurze Clips legen Sie direkt ins Paket, lange Videos gehören nach Panopto und werden eingebettet. In beiden Fällen sorgen Untertitel oder ein Transkript dafür, dass alle Studierenden folgen können. Prüfen Sie die Videos einmal in der Ansicht als Teilnehmerin, bevor Sie den Kurs freigeben. Weiter geht es im Bereich Folien erstellen.
-->
