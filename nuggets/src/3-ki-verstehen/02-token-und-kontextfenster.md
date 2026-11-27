---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · KI verstehen · 02"
title: "Token und Kontextfenster"
description: "Warum Sprachmodelle in Wortstücken rechnen und lange Chats scheinbar vergessen."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · KI verstehen</div>

# Token und Kontextfenster

Warum lange Chats „vergessen“ – und was Sie dagegen tun können.

<!--
Willkommen zu diesem Nugget. Vielleicht haben Sie es schon erlebt: In einem langen Chat ignoriert die KI plötzlich eine Vorgabe, die Sie am Anfang gemacht haben. Das hat einen technischen Grund. In diesem Nugget erfahren Sie, was ein Token ist, was das Kontextfenster bedeutet und wie Sie im Alltag klug damit umgehen.
-->

---

## Token: die Wortstücke des Modells

- Modelle verarbeiten keine ganzen Wörter, sondern **Token**
- häufige Wörter: oft **ein** Token
- seltene oder lange Wörter: **mehrere** Token
- Deutsch braucht meist **mehr Token** als Englisch
- Kosten und Grenzen werden in Token gemessen

<div class="ui">
<div class="bar"><span class="dots"></span> Zerlegung in Token</div>
<div class="body"><div class="main">

<div class="field">Die | Hoch | schul | lehr | enden | planen | ein | Seminar</div>

</div></div>
</div>
<div class="hint">Schematische Darstellung – die tatsächliche Zerlegung hängt vom Modell ab</div>

<!--
Ein Sprachmodell zerlegt jeden Text zunächst in sogenannte Token. Das sind Wortstücke. Häufige, kurze Wörter sind oft ein einziges Token. Lange oder seltene Wörter werden in mehrere Teile zerlegt, wie hier das Wort Hochschullehrenden. Weil die meisten Modelle überwiegend mit englischen Texten trainiert wurden, braucht deutscher Text meist etwas mehr Token. Wichtig ist das, weil sowohl Kosten als auch Grenzen in Token gemessen werden.
-->

---

## Das Kontextfenster: der Arbeitsspeicher

<div class="cols">
<div class="box">

### Was hineinpasst
- Ihre Fragen **und** die Antworten
- hochgeladene Dokumente
- Vorgaben im Hintergrund

</div>
<div class="box warn">

### Grenzen
- wird es voll: ältere Teile fallen heraus oder werden gekürzt
- Details aus der Mitte gehen eher unter
- kein Gedächtnis **zwischen** Chats, außer mit Zusatzfunktionen

</div>
</div>

<!--
Das Kontextfenster ist so etwas wie der Arbeitsspeicher des Modells. Hinein gehört alles, was im Gespräch steht: Ihre Fragen, die Antworten, hochgeladene Dokumente und Vorgaben des Anbieters im Hintergrund. Das Fenster ist begrenzt. Wird es voll, fallen ältere Teile heraus oder werden zusammengefasst, je nach Anwendung. Auch in sehr langen Texten werden Details leichter übersehen. Einen neuen Chat beginnt das Modell grundsätzlich ohne Erinnerung, außer eine Gedächtnisfunktion ist eingeschaltet.
-->

---

## Beispiel: Ein langer Chat zur Klausur

<div class="ui">
<div class="bar"><span class="dots"></span> Chatbot</div>
<div class="body"><div class="main">

<span class="step">1</span> Zu Beginn: <div class="field">Alle Aufgaben bitte auf Bachelor-Niveau, ohne Lösungen.</div>
<span class="step">2</span> Nach vielen Runden und einem langen Skript: Antworten enthalten plötzlich Lösungen.
<span class="step">3</span> <strong>Abhilfe:</strong> Vorgaben wiederholen oder neuen Chat mit kurzer Zusammenfassung starten.

</div></div>
</div>
<div class="hint">Schematische Darstellung</div>

<!--
Ein typisches Beispiel. Erstens: Zu Beginn legen Sie fest, dass alle Aufgaben auf Bachelorniveau und ohne Lösungen erstellt werden sollen. Zweitens: Nach vielen Runden und einem langen hochgeladenen Skript tauchen plötzlich doch Lösungen auf. Die frühe Vorgabe ist untergegangen. Drittens, die Abhilfe: Wiederholen Sie wichtige Vorgaben. Oder lassen Sie sich den Stand zusammenfassen und starten Sie damit einen neuen Chat. Ein Thema pro Chat ist eine gute Faustregel.
-->

---

<!-- _class: merke -->

## Merksatz

> Was aus Ihrem Gespräch nicht (mehr) im **Kontextfenster** steht, kennt das Modell nicht. Ein Thema pro Chat, wichtige Vorgaben wiederholen.

**Weiter:** Nugget „Halluzinationen erkennen und vermeiden“

<!--
Zum Mitnehmen: Von Ihrem Gespräch sieht das Modell nur, was gerade in seinem Kontextfenster steht. Was dort nicht mehr steht, kennt es nicht. Deshalb gilt: ein Thema pro Chat, wichtige Vorgaben bei Bedarf wiederholen und bei langen Arbeiten lieber mit einer Zusammenfassung neu beginnen. Im nächsten Nugget geht es um ein Phänomen, das Sie unbedingt kennen sollten: Halluzinationen, also überzeugend klingende, aber falsche Antworten.
-->
