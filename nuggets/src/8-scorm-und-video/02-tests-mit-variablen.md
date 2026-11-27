---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · SCORM und Video · 02"
title: "Tests mit ausgelosten Werten"
description: "Rechenaufgaben, bei denen jede Person andere Zahlen bekommt – mit Toleranz, Rechenweg und Punkteschwelle in OpenOLAT."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · SCORM</div>

# Tests mit ausgelosten Werten

Jede Person, jeder Versuch: andere Zahlen.

<!--
Abschreiben lohnt sich nicht, wenn jede Person andere Zahlen bekommt. In diesem Nugget sehen Sie, wie Rechenaufgaben mit ausgelosten Werten aufgebaut sind, wie die Toleranz Rundungen auffängt und wie das Ergebnis mit einer Punkteschwelle in OpenOLAT ankommt. Das Beispiel stammt aus der Festigkeitslehre, das Prinzip passt aber zu jedem Fach mit Rechenaufgaben.
-->

---

## Eine Aufgabe als Daten

```python
{'typ': 'num',
 'werte':      {'F': [20, 30, 40, 50], 'b': [20, 25, 30], 't': [5, 8, 10]},
 'abgeleitet': {'A': 'b*t', 'sig': 'F*1000/A'},
 'bedingung':  'sig>=60 && sig<=400',
 'f':  'Flachstab b = {b} mm, t = {t} mm, F = {F} kN. Spannung?',
 'a': 'sig', 'tol': 0.01, 'e': 'MPa',
 'fb': 'A = {A:0} mm², σ = {sig:1} MPa'}
```

<!--
Eine Zahlenaufgabe besteht aus Auswahllisten für die Eingangswerte, Formeln für die abgeleiteten Größen und einer Bedingung. Die Bedingung verwirft technisch unsinnige Kombinationen. In den Aufgabentext werden die gezogenen Werte eingesetzt. Die Toleranz von einem Prozent fängt Rundungen ab. Nach dem Abgeben zeigt die Rückmeldung den Rechenweg mit genau den Zahlen, die diese Person bekommen hat.
-->

---

## Gute Zahlen, gute Rückmeldung

<div class="cols">
<div class="box ok">

### Werte
- Normmaße, runde Kräfte
- übliche Werkstoffwerte
- Bedingung prüft Plausibilität

</div>
<div class="box warn">

### Rückmeldung
- Rechenweg mit **eigenen** Zahlen
- typischer Fehler und sein Ergebnis
- keine Bezüge zwischen Aufgaben

</div>
</div>

<!--
Wählen Sie nur sinnvolle technische Zahlen, also Normmaße, runde Kräfte und übliche Werkstoffwerte. Die Bedingung sorgt dafür, dass keine Spannung über der Bruchfestigkeit herauskommt. Die Rückmeldung zeigt den Rechenweg mit den eigenen Zahlen und benennt den typischen Fehler. Aufgaben dürfen sich nicht aufeinander beziehen, denn die Werte sind ja jedes Mal andere.
-->

---

## Klick für Klick: Test bearbeiten, Punkte in OpenOLAT

<!-- klick: 8-scorm-und-video/02-scorm-test-punkte -->

<!--
So sieht es für Studierende aus. Erstens: Als Lehrende wechseln Sie oben über Rolle in die Ansicht als Teilnehmerin. Zweitens: Öffnen Sie den SCORM-Baustein und starten Sie das Lernmodul. Drittens: Bearbeiten Sie den Test, die Zahlenwerte sind ausgelost, und geben Sie ab. Viertens: Zurück im Kurs zeigt OpenOLAT fünf von fünf Punkten und den Status bestanden.
-->

---

<!-- _class: merke -->

## Merksatz

> Ausgeloste Werte, eine sinnvolle Toleranz und ein Rechenweg mit den eigenen Zahlen – so wird der Test zur **Übung**, nicht zum Abschreiben.

**Weiter:** Nugget „Multiple Choice aus Folien“

<!--
Zum Mitnehmen: Ausgeloste Werte, eine sinnvolle Toleranz und ein Rechenweg mit den eigenen Zahlen machen aus dem Test eine echte Übung. Abschreiben bringt nichts, Nachrechnen schon. Die Punkteschwelle stellen Sie im SCORM-Baustein ein. Ein Beispielpaket mit solchen Aufgaben können Sie herunterladen und in Ihrem Testkurs ausprobieren. Im nächsten Nugget erstellen Sie Auswahlfragen aus Ihren Folien.
-->
