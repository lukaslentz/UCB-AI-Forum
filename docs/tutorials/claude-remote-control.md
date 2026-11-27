# Remote Control: Claude Code vom Handy aus weitersteuern

| Für wen? | Dauer | Voraussetzungen | Stand |
|---|---|---|---|
| Lehrende, die Claude Code schon nutzen ([Terminal](claude-code-schnellstart.md) oder [Desktop-App](claude-desktop-schnellstart.md)) | ca. 15 min | Claude-Abo (Pro, Max, Team oder Enterprise), Anmeldung über claude.ai, Smartphone mit Claude-App oder zweiter Browser | November 2026 |

!!! success "Am Ende haben Sie …"
    eine Claude-Code-Sitzung am Arbeitsrechner gestartet und sie vom Smartphone aus weitergeführt: Nachrichten
    geschickt, eine Erlaubnisfrage beantwortet und die Änderungen angesehen – während der Agent weiter auf Ihrem
    Rechner arbeitet.

---

## Worum geht es? (2 Minuten)

Ein Agent braucht für größere Aufgaben oft eine Weile – etwa um aus einem Foliensatz eine Lerneinheit mit Test zu
erstellen. **Remote Control** verbindet die Sitzung auf Ihrem Rechner mit [claude.ai/code](https://claude.ai/code)
oder der **Claude-App** (iOS/Android). Sie können vom Büro in die Vorlesung gehen und unterwegs sehen, was der
Agent tut, Rückfragen beantworten und Erlaubnisse erteilen.

**Was wo läuft:**

- Der Agent arbeitet **weiter auf Ihrem Rechner**: Dateien, Werkzeuge und Einstellungen bleiben dort. Der Rechner
  muss eingeschaltet und die Sitzung geöffnet bleiben.
- Ihr Rechner baut nur **ausgehende, verschlüsselte Verbindungen** zu Anthropic auf; es werden keine Ports geöffnet.
- **Aber:** Solange Remote Control verbunden ist, wird der **Gesprächsverlauf** (Ihre Nachrichten, die Antworten,
  die Werkzeugaktivität) auf Servern von Anthropic gespeichert, damit die Geräte synchron bleiben.

!!! danger "Datenschutz"
    Gleiche Regeln wie sonst: Übungsordner, eigene Materialien, **keine Studierendendaten**. Prüfen Sie für
    Team- oder Enterprise-Zugänge der Hochschule, ob Remote Control freigeschaltet ist – dort schaltet es die
    Administration frei (standardmäßig aus).

## Schritt 1 – Voraussetzungen prüfen (3 Minuten)

1. Sie nutzen ein **Claude-Abo** und sind über **claude.ai** angemeldet (nicht mit einem API-Schlüssel).
   Im Terminal prüfen: `claude --version` und bei Bedarf `claude update`.
2. Auf dem Smartphone die **Claude-App** installieren und mit **demselben Konto** anmelden.
   Tipp: In Claude Code zeigt `/mobile` einen QR-Code zum App-Download.

## Schritt 2 – Remote Control einschalten (2 Minuten)

=== "Desktop-App (Bereich Code)"

    In der laufenden Sitzung ins Eingabefeld tippen:

    ```text
    /remote-control Übungsblatt Statik
    ```

    Der Name hinter dem Befehl ist frei wählbar – unter diesem Namen finden Sie die Sitzung auf dem Handy wieder.

=== "Terminal"

    Neue Sitzung direkt mit Remote Control starten:

    ```bash
    claude --remote-control "Übungsblatt Statik"
    ```

    Oder in einer laufenden Sitzung `/remote-control` (kurz `/rc`) eingeben – der bisherige Verlauf wird
    mitgenommen. Im Terminal erscheint ein Link zu claude.ai/code; mit der **Leertaste** zeigen Sie einen
    **QR-Code** an.

Beim ersten Mal fragt Claude Code, ob Sie Remote Control aktivieren möchten – mit `y` bestätigen.

## Schritt 3 – Vom Handy verbinden (2 Minuten)

- **QR-Code** (nur im Terminal) mit der Claude-App scannen, **oder**
- Claude-App bzw. [claude.ai/code](https://claude.ai/code) öffnen → **Code** → Sitzung nach Namen wählen.
  Ein Computersymbol mit **grünem Punkt** heißt: Ihr Rechner ist online.

## Schritt 4 – Unterwegs weiterarbeiten (5 Minuten)

Schicken Sie vom Handy eine Aufgabe, zum Beispiel:

!!! example "Prompt"
    *Erstelle aus notizen.md ein Übungsblatt mit fünf Aufgaben steigender Schwierigkeit und eine getrennte
    Musterlösung. Frag mich, bevor du Dateien anlegst.*

Was vom Handy aus geht:

- **Nachrichten schicken** – der Verlauf ist auf Rechner, Browser und Handy gleich.
- **Erlaubnisfragen beantworten** – Fragen des Agenten bleiben offen, bis Sie auf einem Gerät antworten.
- **Änderungen ansehen** (Diff), Modell und Erlaubnismodus wählen, laufende Aufgaben stoppen.
- **Fotos und Dateien anhängen**, z. B. ein Foto einer Tafelskizze.
- **Push-Benachrichtigungen**, wenn eine Aufgabe fertig ist oder eine Entscheidung braucht – einschalten in
  Claude Code unter `/config`.

!!! tip "Erlaubnismodus bewusst wählen"
    Vom Handy aus stehen *Manual*, *Accept edits*, *Plan* und *Auto* zur Wahl. Für den Anfang: **Manual** –
    dann sehen Sie jede Änderung, bevor sie passiert.

## Schritt 5 – Beenden (1 Minute)

- In der Sitzung erneut `/remote-control` eingeben → Verbindung trennen, die Sitzung am Rechner läuft weiter.
- Sitzung schließen (Terminal beenden bzw. Sitzung in der Desktop-App schließen) → auch die Fernsteuerung endet.
- Schläft der Rechner ein oder bricht das Netz ab, verbindet sich die Sitzung von selbst neu, sobald er wieder
  online ist.

## Stolpersteine { #stolpersteine }

| Meldung / Problem | Lösung |
|---|---|
| „Remote Control requires a claude.ai subscription“ | Mit `claude auth login` über claude.ai anmelden; einen gesetzten API-Schlüssel entfernen. |
| „Remote Control is disabled by your organization's policy“ | Team/Enterprise: Administration muss Remote Control freischalten. |
| Sitzung erscheint auf dem Handy nicht | Gleiches Konto? Rechner wach und Sitzung geöffnet? Läuft die Sitzung mit Remote Control (Statusanzeige)? |
| Keine Push-Nachrichten | Claude-App öffnen und anmelden; in `/config` Benachrichtigungen einschalten; Fokus-/Akkuspar-Modus prüfen. |
| Über SSH auf einem Server | Sitzung in `tmux` oder `screen` laufen lassen, sonst endet sie mit der Verbindung. |

## Merksatz

> Remote Control ist eine **Fernbedienung**, kein Umzug: Der Agent arbeitet auf Ihrem Rechner weiter, Sie steuern
> ihn nur von unterwegs. Der Gesprächsverlauf liegt dabei auch bei Anthropic.

## Weiter geht's

- Offizielle Dokumentation: [Remote Control](https://code.claude.com/docs/en/remote-control) ·
  [Fehlermeldungen](https://code.claude.com/docs/en/errors)
- [Schnellstart Desktop-App](claude-desktop-schnellstart.md) · [Schnellstart Terminal](claude-code-schnellstart.md)
