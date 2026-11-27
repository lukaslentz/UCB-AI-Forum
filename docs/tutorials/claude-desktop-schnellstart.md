# Schnellstart mit der Desktop-App: Claude Code ohne Terminal

| Für wen? | Dauer | Voraussetzungen | Stand |
|---|---|---|---|
| Lehrende ohne Programmier- und Terminal-Erfahrung | ca. 30 min | Windows- oder macOS-Rechner, Internet, kostenpflichtiges Claude-Abo (z. B. Pro) | November 2026 |

!!! success "Am Ende haben Sie …"
    die Claude-Desktop-App installiert und im Bereich **Code** einen **KI-Agenten** eine echte Lehraufgabe
    erledigen lassen: Aus Vorlesungsnotizen entsteht ein Übungsblatt mit Musterlösung – ganz ohne Terminal.

!!! tip "Desktop-App oder Terminal?"
    Dieses Tutorial ist die **Variante mit grafischer Oberfläche**. Sie arbeiten mit Fenstern und Schaltflächen
    statt mit Befehlen. Wer lieber im Terminal arbeitet: [Schnellstart: Claude Code im Terminal](claude-code-schnellstart.md).
    Beide Wege nutzen denselben Agenten.

---

## Worum geht es? (2 Minuten)

Ein Chatbot **antwortet**. Ein [Agent](../wiki/glossar.md#ki-agent) **handelt**: Er liest Dateien, legt neue an
und prüft sein eigenes Ergebnis – Schritt für Schritt, bis die Aufgabe erledigt ist. Die Claude-Desktop-App enthält
dafür den Bereich **Code**. Sie wählen einen Ordner auf Ihrem Rechner, beschreiben das Ziel in normaler Sprache, und
der Agent arbeitet in diesem Ordner. Im Modus **Manual** fragt er vor jeder Änderung um Erlaubnis.

!!! danger "Bevor Sie anfangen: Datenschutz"
    Arbeiten Sie in einem eigenen **Übungsordner** mit **eigenen** Materialien. Keine Studierendendaten, keine Noten,
    keine personenbezogenen Daten. Klären Sie für den produktiven Einsatz, ob Ihre Hochschule einen freigegebenen
    Zugang anbietet.

## Schritt 1 – Zugang klären (2 Minuten)

Sie brauchen ein **kostenpflichtiges Claude-Abo** (z. B. Pro; auch Max, Ultra, Team oder Enterprise). Mit dem kostenlosen
Tarif steht der Bereich **Code** nicht zur Verfügung.

## Schritt 2 – Desktop-App installieren (5 Minuten)

1. Öffnen Sie im Browser [claude.com/download](https://claude.com/download).
2. Laden Sie die Version für Ihr System herunter:

    === "Windows"
        **Windows x64** (die meisten Rechner) bzw. **Windows ARM64** (z. B. Geräte mit Snapdragon-Prozessor);
        alternativ über den Microsoft Store. Installationsdatei öffnen und den Anweisungen folgen.

    === "macOS"
        Die **DMG-Datei** öffnen und **Claude** in den Ordner *Programme* ziehen.

    === "Linux (Beta)"
        Installation über das Paketverwaltungssystem (Ubuntu 22.04+ / Debian 12+); die Befehle stehen in der
        [Anleitung für Linux](https://code.claude.com/docs/en/desktop-linux). Für Einsteiger:innen empfehlen wir Windows oder macOS.

3. Starten Sie die App und **melden Sie sich mit Ihrem Claude-Konto an** (bzw. über die Anmeldung Ihrer Hochschule,
   falls diese einen Organisationszugang eingerichtet hat).

Node.js, Git oder das Terminal-Programm von Claude Code müssen Sie für dieses Tutorial **nicht** installieren – der
Bereich **Code** ist in der App enthalten.

**Kontrollpunkt:** Sie sind angemeldet und sehen links die Seitenleiste. ✅

## Schritt 3 – Übungsordner anlegen und öffnen (3 Minuten)

1. Legen Sie im Datei-Explorer (Windows) bzw. Finder (macOS) einen **leeren Ordner** an, z. B. `ki-uebung` in
   *Dokumente*.
2. Klicken Sie in der App links oben in der Seitenleiste auf **Code**.
3. Unter dem Eingabefeld finden Sie eine Zeile mit Auswahlfeldern. Öffnen Sie die **Umgebungsauswahl** und wählen
   Sie den obersten Eintrag unter **Local** – damit arbeitet der Agent auf **Ihrem Rechner**.
4. Öffnen Sie daneben die **Ordnerauswahl**, wählen Sie **Open folder…** und dann Ihren Ordner `ki-uebung`.

!!! warning "Local, nicht Cloud"
    Neben **Local** gibt es u. a. **Cloud**: Dann läuft der Agent auf Servern von Anthropic und arbeitet mit
    Online-Repositorys statt mit Ihrem Ordner. Für dieses Tutorial wählen Sie **Local**.

**Kontrollpunkt:** Unter dem Eingabefeld ist **Local** und Ihr Ordner `ki-uebung` ausgewählt. ✅

## Schritt 4 – Sicheren Modus wählen (1 Minute)

Ebenfalls unter dem Eingabefeld gibt es die **Modusauswahl**. Wählen Sie **Manual**.

| Modus | Was passiert |
|---|---|
| **Manual** | Der Agent fragt **vor jeder** Dateiänderung und jedem Befehl – Sie bestätigen oder lehnen ab. **Empfohlen für den Einstieg.** |
| **Accept edits** | Dateiänderungen und einfache Befehle laufen ohne Rückfrage; andere Befehle fragen weiter. |
| **Plan** | Der Agent plant nur und ändert nichts – Sie sehen erst den Plan. |
| **Auto** / **Bypass permissions** | Weitgehend oder ganz ohne Rückfragen – **nicht** für Einsteiger:innen. |

!!! note "Bezeichnungen"
    Ältere Versionen der App nennen die Modi „Ask permissions“, „Auto accept edits“ und „Plan mode“.

## Schritt 5 – Erste Aufgabe: Material erzeugen (4 Minuten)

Tippen Sie (oder kopieren Sie) in das Eingabefeld und drücken Sie **Enter**:

```text
Lege eine Datei notizen.md an mit stichpunktartigen Vorlesungsnotizen
zum Thema "Ohmsches Gesetz und Reihen-/Parallelschaltung" (ca. 15 Stichpunkte,
Niveau 1. Semester Ingenieurwesen).
```

*(Ersetzen Sie das Thema gerne durch eines aus Ihrem Fach.)*

Der Agent zeigt an, was er tun möchte, und fragt um Erlaubnis. Bestätigen Sie.

**Kontrollpunkt:** Im Ordner `ki-uebung` liegt die Datei `notizen.md`. ✅

## Schritt 6 – Agentisch arbeiten: erst planen, dann handeln (7 Minuten)

1. Stellen Sie die **Modusauswahl** auf **Plan** – **bevor** Sie die Aufgabe absenden.
2. Senden Sie:

    ```text
    Erstelle auf Basis von notizen.md:
    1. ein Übungsblatt uebungsblatt.md mit 5 Aufgaben steigender Schwierigkeit,
    2. eine separate Datei musterloesung.md mit vollständigen Lösungswegen,
    3. prüfe anschließend jede Musterlösung durch unabhängiges Nachrechnen
       und berichte, ob alle Ergebnisse stimmen. Installiere nichts ohne Rückfrage.
    ```

3. Der Agent **zeigt seinen Plan**, ohne etwas zu ändern. Lesen Sie ihn: Stimmt die Richtung?
4. Passt der Plan, **geben Sie ihn frei**. Werden dabei mehrere Optionen angeboten, wählen Sie die Option,
   **jede Änderung einzeln zu bestätigen** (z. B. „Yes, manually approve edits“) – **nicht** „auto mode“ oder
   „auto-accept edits“. Passt der Plan nicht, wählen Sie „No, keep planning“ bzw. schreiben Sie, was sich
   ändern soll.
5. Prüfen Sie danach die **Modusauswahl**: Steht dort nicht **Manual**, stellen Sie sie auf **Manual**.
   Bestätigen Sie dann die einzelnen Schritte.

**Kontrollpunkt:** Übungsblatt und Musterlösung liegen im Ordner, der Agent meldet das Prüfergebnis. ✅

!!! warning "Ihre Verantwortung bleibt"
    Lesen Sie Aufgaben und Lösungen **fachlich gegen**, bevor Sie sie einsetzen.

## Schritt 7 – Änderungen ansehen (2 Minuten)

Die App zeigt alle Änderungen übersichtlich an:

- Die Karte **Changes** finden Sie neben dem Chat im Seitenbereich mit den Sitzungsdetails. Dort sehen Sie,
  welche Dateien geändert wurden, z. B. `+12 -1` (Zeilen hinzugefügt/entfernt). Fehlt dieser Seitenbereich, ist das Fenster
  zu schmal oder der Bereich ausgeblendet. Vergrößern Sie das App-Fenster oder klicken Sie in der Titelleiste der
  Sitzung auf **Show session rail** bzw. **Activity panel**. Alternativ öffnen Sie die Vergleichsansicht direkt:
  Klicken Sie oben in der Sitzung auf die Schaltfläche **Changes**. Fehlt sie, finden Sie **Changes** im Menü **⋮**
  daneben.
- Ein Klick auf diese Zahl öffnet die **Vergleichsansicht** (Diff): Neues ist hervorgehoben.
- Fahren Sie in der Vergleichsansicht mit der Maus über eine Zeile und klicken Sie auf das **+** neben der
  Zeilennummer. Tippen Sie Ihren Kommentar und drücken Sie **Enter**. Mehrere Kommentare senden Sie gesammelt mit
  **Strg+Enter** (Windows) bzw. **Cmd+Enter** (macOS) ab. Der Agent überarbeitet die Stellen und zeigt die neuen
  Änderungen an.

## Schritt 8 – Dem Agenten Ihre Spielregeln beibringen (2 Minuten)

Bitten Sie den Agenten:

```text
Lege eine Datei CLAUDE.md mit diesen Regeln an:
- Sprache: Deutsch, Sie-Form
- Zielgruppe: 1. Semester Ingenieurwesen
- Formeln immer in LaTeX-Notation
- Jede Aufgabe mit Angabe des Lernziels
```

Die Datei `CLAUDE.md` liest der Agent bei **jeder** Sitzung in diesem Ordner. So wird aus einem allgemeinen Agenten
**Ihr** Assistent.

## Die wichtigsten Bedienelemente

| Element | Wirkung |
|---|---|
| **Code** (Seitenleiste) | Bereich für Claude Code öffnen |
| Umgebungsauswahl → **Local** | Auf dem eigenen Rechner arbeiten |
| Ordnerauswahl → **Open folder…** | Arbeitsordner wählen |
| Modusauswahl | **Manual**, **Accept edits**, **Plan** usw. |
| Seitenleiste | Frühere Sitzungen wieder öffnen; mehrere Sitzungen laufen parallel |
| `/` im Eingabefeld | Liste der verfügbaren Befehle |

## Stolpersteine { #stolpersteine }

- **Der Bereich „Code“ fehlt oder meldet einen Fehler** → Prüfen Sie, ob Ihr Konto ein kostenpflichtiges Abo hat.
  Abmelden, App vollständig beenden, neu starten und wieder anmelden.
- **Hochschulnetz blockiert** → Proxy/Firewall; im Zweifel zuerst im privaten Netz testen oder das Rechenzentrum fragen.
- **Der Agent tut zu viel auf einmal** → Modus **Plan** wählen, *bevor* Sie die Aufgabe absenden.
- **Ergebnis passt nicht** → Nicht neu anfangen, sondern nachsteuern: „Aufgabe 3 ist zu leicht, mach sie anspruchsvoller.“
- **Versehentlich „Cloud“ gewählt** → Neue Sitzung starten und **Local** auswählen.
- **Die App verlangt Git (Windows)** → Die App ist veraltet: *Help → Check for Updates…* ausführen. Git brauchen
  Sie nur, wenn Sie die Option **Worktree** einschalten.
- **Unter dem Eingabefeld ist keine Umgebungsauswahl zu sehen** → Ältere App-Version: aktualisieren
  (macOS: *Claude → Check for Updates…*, Windows: *Help → Check for Updates…*).

## Merksatz

> **Ordner wählen, Modus „Manual“, Ziel beschreiben – und das Ergebnis prüfen.**

## Weiter geht's

- Dieselben Schritte im Terminal: [Schnellstart: Claude Code](claude-code-schnellstart.md)
- Nuggets im Bereich [Fortgeschrittene](../nuggets/4-fortgeschrittene.md)
- [Leitfaden KI in der Lehre](../leitfaden/index.md) – bevor Sie Material in der Lehre einsetzen
- Offizielle Dokumentation: [Claude Code in der Desktop-App](https://code.claude.com/docs/en/desktop)
