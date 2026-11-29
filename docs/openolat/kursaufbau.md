# Kursaufbau Schritt für Schritt

## 1. Planen, bevor man klickt

Erst auf Papier (oder mit KI-Unterstützung) klären:

- **Lernziele** der Veranstaltung (3–6, mit Verben wie *erklären, anwenden, bewerten*)
- **Zeitplan:** Wochen oder Themenblöcke
- **Aktivitäten** je Einheit: Lesen, Video, Übung, Test, Diskussion, Abgabe
- **Prüfungsform** und wie der Kurs darauf vorbereitet ([Constructive Alignment](../wiki/glossar.md#constructive-alignment))
- **KI-Regeln** für Lern- und Prüfungsphase ([Leitfaden](../leitfaden/index.md#transparenz))

!!! tip "KI als Planungshilfe"
    Ein Prompt wie *„Ich unterrichte [Fach], [Semester], [Teilnehmerzahl], 14 Wochen, Prüfung: [Form].
    Schlage eine Wochenstruktur mit Lernzielen, Aktivitäten und formativen Tests vor. Gib das Ergebnis als
    Tabelle aus.“* liefert einen brauchbaren Entwurf – den Sie fachlich prüfen und anpassen.

## 2. Kurs anlegen und Kurstyp wählen

OpenOLAT kennt zwei grundlegende Kurstypen: **Lernpfadkurs** und **Herkömmlicher Kurs**. Beim Anlegen
heißt die Auswahl **Kursdesign**: *Mit Lernpfad* (Lernpfadkurs mit fester Reihenfolge), *Mit Lernfortschritt*
(Lernpfadkurs ohne feste Reihenfolge) oder *Klassisch* (= herkömmlicher Kurs).

| Kurstyp | Geeignet für | Merkmale |
|---|---|---|
| **Lernpfadkurs** | Selbstlernkurse, Blended Learning, Einsteiger:innen | feste oder freie Reihenfolge, Lernfortschrittsanzeige, Erledigungskriterien je Baustein (z. B. „Bestanden“, „Kursbaustein öffnen“), Termine je Baustein |
| **Herkömmlicher Kurs** | Klassische Vorlesungsbegleitung, komplexe Regeln | frei navigierbar, Sichtbarkeit/Zugang über Regeln und Bedingungen |

**Empfehlung:** Für neue Kurse den **Lernpfadkurs** verwenden – er ist für Studierende übersichtlicher und
erfordert weniger Regel-Konfiguration.

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/5-openolat-grundlagen__03-kurs-anlegen.png" src="../../media/klick/vertont/5-openolat-grundlagen__03-kurs-anlegen.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/5-openolat-grundlagen__03-kurs-anlegen.vtt"></video>
  <figcaption>Kurs anlegen: Autorenbereich → Erstellen → Kurs → Titel → Kursdesign – Originalaufnahme in OpenOLAT 20.3 (olat.vcrp.de), Stand November 2026</figcaption>
</figure>

## 3. Struktur im Kurseditor anlegen

Typischer Aufbau: pro Woche/Thema ein **Struktur-Baustein**, darunter die Inhalte.

```text
Kurs
├── Start: Willkommen & Orientierung   (Seite)
├── Organisatorisches                  (Struktur)
│   ├── Ablauf & Termine               (Seite)
│   ├── KI-Regeln dieser Veranstaltung (Seite)
│   └── Mitteilungen                   (Mitteilungen)
├── Woche 1: Thema                     (Struktur)
│   ├── Lernziele & Überblick          (Seite)
│   ├── Input                          (Video / Dokument)
│   ├── Übung                          (Aufgabe oder Selbsttest)
│   └── Diskussion                     (Forum)
├── Woche 2 … 
├── Prüfungsvorbereitung               (Struktur)
│   ├── Probeklausur                   (Test/Selbsttest)
│   └── Fragen zur Prüfung             (Forum)
└── Material-Archiv                    (Ordner)
```

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/6-openolat-kursaufbau__02-woche-anlegen.png" src="../../media/klick/vertont/6-openolat-kursaufbau__02-woche-anlegen.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/6-openolat-kursaufbau__02-woche-anlegen.vtt"></video>
  <figcaption>Woche als Struktur-Baustein anlegen und Inhalte darunter einfügen – Originalaufnahme in OpenOLAT 20.3 (olat.vcrp.de), Stand November 2026</figcaption>
</figure>

## 4. Die wichtigsten Kursbausteine

| Baustein | Einsatz | Tipp |
|---|---|---|
| **Seite** (bzw. älter: **HTML-Seite**, früher „Einzelne Seite“) | Texte, Einleitungen, eingebettete Medien | Jede Einheit mit einer kurzen Seite „Darum geht es“ beginnen |
| **Struktur** | Gliederung (Woche/Thema) | Übersicht automatisch anzeigen lassen |
| **Ordner** | Dateisammlung | sparsam nutzen; Dateien lieber direkt in der Einheit verlinken |
| **Dokument / Video** | Einzelne Datei bzw. Video prominent anzeigen | Videos über die Video-/Medienplattform der Hochschule einbinden |
| **Forum** | Fragen, Diskussion, Peer-Austausch | Ein Forum pro Kurs reicht oft; Moderation festlegen |
| **Aufgabe / Gruppenaufgabe** | Abgaben mit Bewertung und Feedback | Bewertungskriterien und KI-Regel direkt in die Aufgabenstellung |
| **Test / Selbsttest** | Prüfung bzw. Übung (QTI) | Selbsttests für formatives Feedback, beliebig oft wiederholbar |
| **Umfrage / Formular** | Evaluation, Umfragen (Umfrage = anonym, Formular = personenbezogen) | z. B. Kurzevaluation zur KI-Nutzung |
| **Wiki / Blog** | Gemeinsames Schreiben, Lerntagebuch | Lerntagebuch eignet sich gut zur Reflexion von KI-Nutzung |
| **Liste der Teilnehmer:innen / Mitteilungen / Kalender** | Organisation | Mitteilungen statt Massen-E-Mails |
| **Externe Seite / LTI-Seite** | Einbinden externer Werkzeuge | Datenschutz des externen Dienstes prüfen |

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/6-openolat-kursaufbau__03-seite-befuellen.png" src="../../media/klick/vertont/6-openolat-kursaufbau__03-seite-befuellen.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/6-openolat-kursaufbau__03-seite-befuellen.vtt"></video>
  <figcaption>Seite einfügen, benennen und mit Text befüllen – Originalaufnahme in OpenOLAT 20.3 (olat.vcrp.de), Stand November 2026</figcaption>
</figure>

## 5. Lernpfad konfigurieren

Je Baustein lassen sich typischerweise festlegen:

- **Durchführung:** *Obligatorisch* oder *Freiwillig*
- **Erledigungskriterium**, z. B. *Kursbaustein öffnen*, *Bestätigung durch Benutzer:in*, *Bestanden*,
  *Punkte* bzw. bausteinabhängig *Durchführung erledigt*
- **Termine:** *Freigabedatum* und *Zu bearbeiten bis* (Achtung: Letzteres sperrt den Zugriff nicht)
- **Abfolge der Lernschritte** (am Struktur-Baustein bzw. Kurs): *Sequenziell* oder *Ohne Reihenfolge*

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/6-openolat-kursaufbau__04-erledigungskriterium.png" src="../../media/klick/vertont/6-openolat-kursaufbau__04-erledigungskriterium.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/6-openolat-kursaufbau__04-erledigungskriterium.vtt"></video>
  <figcaption>Lernpfad: Durchführung, Erledigungskriterium und Termin festlegen – Originalaufnahme in OpenOLAT 20.3 (olat.vcrp.de), Stand November 2026</figcaption>
</figure>

!!! tip "Nicht übersteuern"
    Strikt sequenzielle Pfade mit vielen obligatorischen Bausteinen frustrieren. Bewährt: Struktur empfohlen,
    nur prüfungsrelevante Elemente obligatorisch.

## 6. Mitglieder, Gruppen, Zugang

- **Kursstatus:** Teilnehmende haben nur im Status **Veröffentlicht** (oder *Beendet*) Zugriff – nicht in
  *Vorbereitung*, *Review* oder *Freigabe Betreuer:innen*. Der Kursstatus ist unabhängig vom **Publizieren**
  im Editor.
- **Zugang:** *Einstellungen → Reiter „Freigabe“ → „Zugang für Teilnehmer:innen“* auf *Buchbare und offene
  Angebote* stellen (bei *Privat* sind keine Angebote möglich), dann *Angebot hinzufügen* und eine
  Angebotsart wählen, z. B. *Zugangscode* oder *Frei verfügbar* (ältere Versionen: „Buchungsmethode“).
- **Feste Teilnehmerlisten** direkt über die **Mitgliederverwaltung** eintragen.
- **Gruppen** für Übungsgruppen oder Gruppenaufgaben anlegen; Betreuende als Coaches eintragen.
- **Rollen:** Besitzer:in (Lehrende), Betreuer:in/Coach (Tutor:innen), Teilnehmende.

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/5-openolat-grundlagen__02-mitglied-hinzufuegen.png" src="../../media/klick/vertont/5-openolat-grundlagen__02-mitglied-hinzufuegen.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/5-openolat-grundlagen__02-mitglied-hinzufuegen.vtt"></video>
  <figcaption>Mitglied hinzufügen: Mitgliederverwaltung → Person suchen → Rolle wählen – Originalaufnahme in OpenOLAT 20.3 (olat.vcrp.de), Stand November 2026</figcaption>
</figure>

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/6-openolat-kursaufbau__05-freigabe.png" src="../../media/klick/vertont/6-openolat-kursaufbau__05-freigabe.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/6-openolat-kursaufbau__05-freigabe.vtt"></video>
  <figcaption>Freigabe: Zugang, Angebot und Kursstatus – Originalaufnahme in OpenOLAT 20.3 (olat.vcrp.de), Stand November 2026</figcaption>
</figure>

## 7. Testen und veröffentlichen

1. **Kursvorschau** im Kurseditor nutzen bzw. mit einem Testkonto als Teilnehmende:r durchklicken.
2. Änderungen **publizieren** (im Editor gemachte Änderungen sind erst danach sichtbar).
3. Kursstatus (neben „Administration“) auf **Veröffentlicht** setzen, unter *Einstellungen → Freigabe* das
   Angebot prüfen (z. B. Angebotsart *Zugangscode*; ältere Versionen: Buchungsmethode) und Zugangsdaten
   kommunizieren. In den Status *Vorbereitung*, *Review* und *Freigabe Betreuer:innen* haben Teilnehmende
   keinen Zugriff.
4. Nach 2–3 Wochen kurz nachsteuern: Wo hängen Studierende? (Fortschrittsanzeige/Bewertungswerkzeug)

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/7-fortgeschrittene-themen__03-bewertungswerkzeug.png" src="../../media/klick/vertont/7-fortgeschrittene-themen__03-bewertungswerkzeug.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/7-fortgeschrittene-themen__03-bewertungswerkzeug.vtt"></video>
  <figcaption>Bewertungswerkzeug öffnen – Originalaufnahme in OpenOLAT 20.3 (olat.vcrp.de), Stand November 2026</figcaption>
</figure>

## 8. Wiederverwenden

- Kurs **kopieren** für das nächste Semester (Inhalte bleiben, Teilnehmende nicht).
- Kurs **exportieren** (ZIP) zum Teilen mit Kolleg:innen → gerne im Bereich [Dateien & Material](../community/dateien.md)
  (ohne personenbezogene Daten).
- **Tests** als Lernressourcen pflegen und in mehreren Kursen nutzen (Test-Baustein: *Test-Lernressource
  auswählen*). Einzelne **Fragen** im **Fragenpool** sammeln – einem eigenen Bereich (keine Lernressource),
  klassifiziert nach *Fachbereich* und *Schlagworten*; daraus lassen sich Tests erstellen.

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/7-fortgeschrittene-themen__05-kurs-kopieren.png" src="../../media/klick/vertont/7-fortgeschrittene-themen__05-kurs-kopieren.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/7-fortgeschrittene-themen__05-kurs-kopieren.vtt"></video>
  <figcaption>Kurs exportieren oder für das nächste Semester kopieren – Originalaufnahme in OpenOLAT 20.3 (olat.vcrp.de), Stand November 2026</figcaption>
</figure>

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/5-openolat-grundlagen__05-test-einbinden.png" src="../../media/klick/vertont/5-openolat-grundlagen__05-test-einbinden.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/5-openolat-grundlagen__05-test-einbinden.vtt"></video>
  <figcaption>Test-Baustein einfügen und Test-Lernressource auswählen – Originalaufnahme in OpenOLAT 20.3 (olat.vcrp.de), Stand November 2026</figcaption>
</figure>
