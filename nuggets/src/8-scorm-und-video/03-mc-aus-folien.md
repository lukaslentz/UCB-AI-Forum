---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · SCORM und Video · 03"
title: "Multiple Choice aus Folien"
description: "Aus Kontrollfragen und typischen Fehlern auf den eigenen Folien mit KI-Unterstützung gute Auswahlfragen machen."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · Tests</div>

# Multiple Choice aus Folien

Die besten Fragen stehen schon auf Ihren Folien.

<!--
Gute Auswahlfragen zu schreiben kostet Zeit. Oft stehen die besten Fragen aber schon auf Ihren Folien, nämlich in den Kontrollfragen und bei den typischen Fehlern. In diesem Nugget machen Sie daraus mit KI-Unterstützung Auswahlfragen und prüfen sie anschließend selbst. Das spart Zeit und sorgt dafür, dass der Test genau zu Ihrer Vorlesung passt.
-->

---

## Woher die Fragen kommen

- **Kontrollfragen** am Ende des Foliensatzes
- **Warnkästen:** typische Fehler werden zu Distraktoren
- **Merksätze** und Definitionen
- Gültigkeitsgrenzen: *Wann gilt die Formel nicht?*

<!--
Schauen Sie zuerst auf Ihre eigenen Folien. Die Kontrollfragen am Ende eines Foliensatzes sind ideale Ausgangspunkte. Warnkästen mit typischen Fehlern liefern die falschen Antworten, die Distraktoren. Dazu kommen Merksätze, Definitionen und Gültigkeitsgrenzen, also die Frage, wann eine Formel nicht gilt. So prüft der Test, was Sie in der Vorlesung tatsächlich betont haben.
-->

---

## Der Prompt

> Hier ist mein Foliensatz „1.1 Spannung“. Erstelle aus den Kontrollfragen fünf Auswahlfragen mit je vier Antworten. Die falschen Antworten sollen **typische Fehlvorstellungen** abbilden. Gib zu jeder Frage eine kurze Begründung. Ausgabe im Format `{'typ':'mc','f':…,'o':[…],'r':…,'fb':…}`.

<span class="small">Nur eigene Materialien hochladen – keine geschützten Lehrbuchkapitel.</span>

<!--
Ein guter Prompt nennt den Foliensatz, die Zahl der Fragen und das Format. Entscheidend ist der Hinweis, dass die falschen Antworten typische Fehlvorstellungen abbilden sollen. Sonst entstehen Antworten, die offensichtlich falsch sind. Bitten Sie um eine Begründung zu jeder Frage. Und laden Sie nur eigene Materialien hoch, keine geschützten Lehrbuchkapitel.
-->

---

## Prüfen, bevor es in den Test geht

<div class="cols">
<div class="box ok">

### Fachlich
- Ist genau eine Antwort richtig?
- Sind Distraktoren plausibel?
- Stimmt die Begründung?

</div>
<div class="box warn">

### Formal
- Gleich lange Antworten
- Keine Verneinungsfallen
- Reihenfolge wird gemischt

</div>
</div>

<!--
Prüfen Sie jede Frage, bevor sie in den Test geht. Fachlich: Ist genau eine Antwort richtig, sind die falschen plausibel, stimmt die Begründung? Formal: Sind die Antworten etwa gleich lang, gibt es keine Fallen mit doppelter Verneinung? Die Reihenfolge der Antworten mischt das Paket beim Start selbst.
-->

---

<!-- _class: merke -->

## Merksatz

> Kontrollfragen und typische Fehler von den eigenen Folien, von der KI in Form gebracht – und von Ihnen **fachlich geprüft**.

**Weiter:** Nugget „Videos über Panopto einbinden“

<!--
Zum Mitnehmen: Nutzen Sie Kontrollfragen und typische Fehler von Ihren eigenen Folien, lassen Sie die KI daraus Auswahlfragen im passenden Format machen und prüfen Sie jede Frage fachlich. Das Ergebnis passt direkt in eine SCORM-Lerneinheit oder in den Fragenpool von OpenOLAT. Im nächsten Nugget geht es um Videos über Panopto.
-->
