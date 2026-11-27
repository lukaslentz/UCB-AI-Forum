---
marp: true
theme: nugget
paginate: true
footer: "Nuggets · KI verstehen · 03"
title: "Halluzinationen erkennen und vermeiden"
description: "Warum KI überzeugend Falsches sagt – und wie Sie Antworten wirksam prüfen."
---

<!-- _class: lead -->
<!-- _paginate: false -->

<div class="kicker">Nugget · KI verstehen</div>

# Halluzinationen erkennen und vermeiden

Wenn die KI überzeugend Falsches sagt – und wie Sie es merken.

<!--
Willkommen zu diesem Nugget. Sprachmodelle formulieren fast immer flüssig und selbstbewusst, auch dann, wenn der Inhalt schlicht falsch ist. Man spricht dann von Halluzinationen. In diesem Nugget sehen Sie, woher sie kommen, an welchem typischen Beispiel man sie erkennt und mit welchen einfachen Strategien Sie sich im Lehralltag davor schützen.
-->

---

## Warum Modelle halluzinieren

- Modell erzeugt **plausiblen** Text, nicht geprüfte Fakten
- keine eingebaute Unterscheidung zwischen „weiß ich“ und „klingt gut“
- Wissen endet am **Stichtag** der Trainingsdaten
- besonders anfällig: Zahlen, Zitate, Namen, Nischenthemen

> Halluzination = **plausibel klingend, aber falsch**

<!--
Warum passiert das? Ein Sprachmodell erzeugt Text, der wahrscheinlich und plausibel klingt. Ob er stimmt, prüft es dabei nicht automatisch. Es hat auch keinen eingebauten Schalter, der sicheres Wissen von bloß gut klingenden Formulierungen trennt. Hinzu kommt: Das Wissen aus dem Training endet an einem Stichtag. Besonders anfällig sind genaue Zahlen, wörtliche Zitate, Personennamen und Themen, über die es wenig Text gibt.
-->

---

## Beispiel: die erfundene Quelle

<div class="ui">
<div class="bar"><span class="dots"></span> Chatbot</div>
<div class="body"><div class="main">

<span class="step">1</span> Frage: <div class="field">Nenne drei Studien zu KI-Feedback in Mathematik-Vorlesungen.</div>
<span class="step">2</span> Antwort (Muster): <div class="field hl">Müller, A. &amp; Schmidt, B. (2021). KI-Feedback im Grundstudium. Zeitschrift für …, 14(2), 45–61.</div>
<span class="step">3</span> Prüfung: Autoren, Zeitschrift, Seiten wirken echt – der Artikel existiert nicht.

</div></div>
</div>
<div class="hint">Schematische Darstellung – die Angabe ist zur Illustration frei erfunden</div>

<!--
Das bekannteste Beispiel sind erfundene Quellen. Erstens: Sie bitten um Studien zu einem Fachthema. Zweitens: Sie erhalten Angaben mit Autorennamen, Jahr, Zeitschrift, Heft und Seitenzahlen. Alles sieht korrekt aus. Drittens: Bei der Suche im Bibliothekskatalog stellt sich heraus, dass der Artikel nicht existiert. Manchmal gibt es die Autoren oder die Zeitschrift wirklich, nur der Artikel ist erfunden. Gerade diese Mischung macht solche Fehler so schwer erkennbar.
-->

---

## Prüfstrategien für den Alltag

<div class="cols">
<div class="box ok">

### Prüfen
- Quellen **am Original** suchen
- Zahlen, Zitate abgleichen
- eigenes Fachwissen einsetzen

</div>
<div class="box">

### Vorbeugen
- Websuche, eigene Dokumente
- Unsicherheit benennen lassen
- nach Belegen fragen

</div>
</div>

<div class="box warn" style="margin-top:24px">

Auch mit Websuche gilt: **reduziert** das Risiko, beseitigt es nicht.

</div>

<!--
Was hilft? Prüfen Sie Quellen immer am Original, also im Katalog oder über die Verlagsseite. Gleichen Sie Zahlen und Zitate ab, und nutzen Sie Ihr eigenes Fachwissen. Vorbeugend hilft es, wenn das Modell im Web suchen oder in Ihren eigenen Dokumenten nachschlagen kann. Bitten Sie es außerdem, Unsicherheit offen zu benennen. Aber Vorsicht: Auch mit Websuche können Inhalte falsch wiedergegeben werden. Das Risiko sinkt, verschwindet aber nicht.
-->

---

<!-- _class: merke -->

## Merksatz

> Je **überzeugender** eine Angabe klingt, desto wichtiger ist die Prüfung **am Original**.

**Weiter:** Nugget „Bias und Fairness“

<!--
Zum Mitnehmen: Flüssige Formulierungen sind kein Beleg für Richtigkeit. Je überzeugender eine Angabe klingt und je wichtiger sie für Sie ist, desto sorgfältiger sollten Sie sie am Original prüfen. Das ist übrigens auch eine wertvolle Kompetenz für Ihre Studierenden. Im nächsten Nugget geht es um eine weitere Schwäche von Sprachmodellen, die weniger offensichtlich ist: Verzerrungen, also Bias, und die Frage nach Fairness.
-->
