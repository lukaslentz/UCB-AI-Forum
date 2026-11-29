# Kursvorlage „Lehrveranstaltung mit KI“

Eine Musterstruktur für einen Lernpfadkurs, in dem KI ausdrücklich Teil der Lehre ist.
Kann 1:1 nachgebaut und angepasst werden.

## Struktur

| Nr. | Baustein | Typ | Durchführung | Erledigungskriterium |
|---|---|---|---|---|
| 0 | Willkommen | Seite | Obligatorisch | Kursbaustein öffnen |
| 0.1 | KI-Regeln dieser Veranstaltung | Seite | Obligatorisch | Bestätigung durch Benutzer:in |
| 0.2 | Einstiegsumfrage: Erfahrungen mit KI | Umfrage | Freiwillig | – |
| 1 | Woche 1 – Thema | Struktur | – | – |
| 1.1 | Lernziele & Überblick | Seite | Obligatorisch | Kursbaustein öffnen |
| 1.2 | Input | Video/Dokument | Obligatorisch | Kursbaustein öffnen |
| 1.3 | KI-Übung: Antwort kritisch prüfen | Aufgabe | Obligatorisch | Durchführung erledigt (bzw. Bestanden, falls bewertet) |
| 1.4 | Selbsttest | Selbsttest | Freiwillig | – |
| 1.5 | Fragen & Diskussion | Forum | Freiwillig | – |
| … | weitere Wochen analog | | | |
| P | Prüfungsvorbereitung | Struktur | – | – |
| P.1 | Probeklausur | Selbsttest | Freiwillig | – |
| E | Abschlussreflexion: Was hat KI mir gebracht? | Aufgabe oder Blog | Obligatorisch | Aufgabe: Durchführung erledigt (bzw. Bestanden, falls bewertet); Blog: Bestätigung durch Benutzer:in |

*„Seite“ ist der Baustein des neuen Editors (bzw. älter: **HTML-Seite**, früher „Einzelne Seite“).*

## Textbaustein: KI-Regeln dieser Veranstaltung

Kopieren Sie den Text auf die Seite *0.1* und passen Sie ihn an.

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/7-fortgeschrittene-themen__01-ki-regeln-seite.png" src="../../media/klick/vertont/7-fortgeschrittene-themen__01-ki-regeln-seite.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/7-fortgeschrittene-themen__01-ki-regeln-seite.vtt"></video>
  <figcaption>Seite „KI-Regeln“ anlegen, im Lernpfad als obligatorisch markieren und publizieren – Originalaufnahme in OpenOLAT 20.3 (olat.vcrp.de), Stand November 2026</figcaption>
</figure>

```markdown
## Nutzung von KI-Werkzeugen in dieser Veranstaltung

**Warum gibt es diese Regeln?** KI kann Ihr Lernen unterstützen – oder es ersetzen. Ziel ist, dass Sie
die Kompetenzen dieser Veranstaltung selbst erwerben *und* lernen, KI verantwortungsvoll zu nutzen.

| Phase | KI erlaubt? | Bedingungen |
|---|---|---|
| Vor- und Nachbereitung | ✅ ja | als Erklärhilfe und Sparringspartner; Ergebnisse immer prüfen |
| Übungsaufgaben | ⚠️ eingeschränkt | erst selbst versuchen, dann KI zum Vergleich; Nutzung im Lerntagebuch notieren |
| Hausarbeit / Projekt | ⚠️ mit Kennzeichnung | erlaubte Nutzung: Gliederung, Sprachkorrektur, Code-Review. Prompts und Werkzeuge im Anhang dokumentieren |
| Klausur | ❌ nein | – |

**Datenschutz:** Geben Sie keine personenbezogenen Daten (eigene oder fremde) in KI-Dienste ein.
Sie sind nicht verpflichtet, ein Konto bei einem kommerziellen Anbieter anzulegen; nutzen Sie
die von der Hochschule bereitgestellten Zugänge.

**Verantwortung:** Sie sind für alle Inhalte Ihrer Arbeit verantwortlich – auch für Fehler, die eine KI gemacht hat.

**Fragen?** Im Forum dieses Kurses oder in der Sprechstunde.
```

## Textbaustein: Aufgabe „KI-Antwort kritisch prüfen“

```markdown
1. Stellen Sie einer KI die folgende Frage: „[Fachfrage der Woche]“.
2. Kopieren Sie die Antwort (mit Angabe des Werkzeugs und Datums).
3. Prüfen Sie die Antwort anhand des Skripts und mindestens einer Fachquelle:
   - Was ist korrekt? Was ist ungenau oder falsch? Was fehlt?
4. Schreiben Sie eine verbesserte Antwort (max. 300 Wörter) in eigenen Worten.

Bewertet wird Ihre Analyse (Schritt 3) und Ihre Antwort (Schritt 4), nicht die KI-Antwort.
```
