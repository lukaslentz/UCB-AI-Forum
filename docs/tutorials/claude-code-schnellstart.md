# Schnellstart: In 30 Minuten zu Claude Code und agentischem Arbeiten

| Für wen? | Dauer | Voraussetzungen | Stand |
|---|---|---|---|
| Lehrende ohne Programmiererfahrung | ca. 30 min | Laptop (Windows, macOS oder Linux), Internet, kostenpflichtiges Claude-Abo (Pro oder höher) **oder** API-Zugang | November 2026 |

!!! success "Am Ende haben Sie …"
    Claude Code installiert und einen **KI-Agenten** eine echte Lehraufgabe erledigen lassen:
    Aus einem Ordner mit Notizen entsteht ein Übungsblatt mit Musterlösung.

---

## Worum geht es? (2 Minuten)

Ein Chatbot **antwortet**. Ein [Agent](../wiki/glossar.md#ki-agent) **handelt**: Er liest Dateien,
legt neue an, führt Programme aus und prüft sein eigenes Ergebnis – Schritt für Schritt, bis die Aufgabe
erledigt ist. Claude Code ist ein solcher Agent von Anthropic. Sie beschreiben das Ziel in normaler Sprache,
der Agent erledigt die Arbeit in einem Ordner auf Ihrem Rechner und **fragt vor jeder Änderung um Erlaubnis**.

!!! tip "Lieber ohne Terminal?"
    Dieselbe Übung mit Fenstern und Schaltflächen: [Schnellstart mit der Desktop-App](claude-desktop-schnellstart.md).

!!! danger "Bevor Sie anfangen: Datenschutz"
    Arbeiten Sie in einem eigenen **Übungsordner** mit **eigenen** Materialien.
    Keine Studierendendaten, keine Noten, keine personenbezogenen Daten.
    Klären Sie für den produktiven Einsatz, ob Ihre Hochschule einen freigegebenen Zugang anbietet.

## Schritt 1 – Zugang klären (3 Minuten)

Sie brauchen **eines** davon:

- ein **Claude-Abo** (Pro, Max, Team oder Enterprise) über [claude.ai](https://claude.ai), oder
- ein **API-Konto** in der Anthropic Console (Abrechnung nach Verbrauch).

Für den Einstieg ist das Abo am einfachsten – die Kosten sind fix und planbar.

!!! tip "Ganz ohne Installation?"
    Claude Code gibt es auch im Browser unter [claude.ai/code](https://claude.ai/code) und in der
    Claude-Desktop-App. Für dieses Tutorial nutzen wir das Terminal, weil man dort am besten versteht,
    was der Agent tut. Wer das Terminal scheut, kann mit der Desktop-App starten.

## Schritt 2 – Terminal öffnen (2 Minuten)

=== "Windows"
    Start-Menü → **PowerShell** eingeben → öffnen.

=== "macOS"
    `Cmd + Leertaste` → **Terminal** eingeben → öffnen.

=== "Linux"
    `Strg + Alt + T` (bei den meisten Distributionen).

Das Terminal ist nur ein Fenster, in das man Befehle tippt. Nichts geht kaputt, solange Sie nur die Befehle aus diesem Tutorial verwenden.

## Schritt 3 – Claude Code installieren (5 Minuten)

Kopieren Sie den passenden Befehl (Symbol rechts im Kasten), fügen Sie ihn ins Terminal ein und drücken Sie Enter:

=== "Windows (PowerShell)"
    ```powershell
    irm https://claude.ai/install.ps1 | iex
    ```

=== "macOS / Linux"
    ```bash
    curl -fsSL https://claude.ai/install.sh | bash
    ```

Danach das Terminal **schließen und neu öffnen** und prüfen:

```bash
claude --version
```

**Kontrollpunkt:** Es erscheint eine Versionsnummer. ✅
Falls `claude` nicht gefunden wird: siehe [Stolpersteine](#stolpersteine).

!!! info "Quelle"
    Offizielle Installationsanleitung: [code.claude.com/docs/en/setup](https://code.claude.com/docs/en/setup).
    Installationswege ändern sich gelegentlich – im Zweifel gilt die offizielle Seite.

## Schritt 4 – Übungsordner anlegen und starten (3 Minuten)

```bash
mkdir ki-uebung
cd ki-uebung
claude
```

Beim ersten Start fragt Claude Code im Terminal nach der Farbdarstellung und der Anmeldeart. Wählen Sie mit
den Pfeiltasten Ihr **Claude-Konto (Abo)** bzw. bei API-Zugang die **Anthropic Console** und bestätigen Sie
mit Enter. Danach öffnet sich der Browser zur Anmeldung; anschließend zurück ins Terminal wechseln.
Danach fragt Claude Code, ob Sie dem Ordner vertrauen – bestätigen Sie das (es ist Ihr leerer Übungsordner).

**Kontrollpunkt:** Sie sehen ein Eingabefeld. ✅

## Schritt 5 – Erste Aufgabe: Material erzeugen (5 Minuten)

Tippen Sie (oder kopieren Sie) folgende Anweisung und drücken Sie Enter:

```text
Lege eine Datei notizen.md an mit stichpunktartigen Vorlesungsnotizen
zum Thema "Ohmsches Gesetz und Reihen-/Parallelschaltung" (ca. 15 Stichpunkte,
Niveau 1. Semester Ingenieurwesen).
```

*(Ersetzen Sie das Thema gerne durch eines aus Ihrem Fach.)*

Beobachten Sie: Claude Code **zeigt an, was es tun will**, und fragt um Erlaubnis, die Datei anzulegen.
Bestätigen Sie.

## Schritt 6 – Agentisch arbeiten: mehrschrittige Aufgabe (8 Minuten)

Jetzt die eigentliche Agenten-Aufgabe – mehrere Schritte, die der Agent selbst plant:

```text
Erstelle auf Basis von notizen.md:
1. ein Übungsblatt uebungsblatt.md mit 5 Aufgaben steigender Schwierigkeit,
2. eine separate Datei musterloesung.md mit vollständigen Lösungswegen,
3. prüfe anschließend jede Musterlösung durch unabhängiges Nachrechnen (z. B. mit
   einem kleinen Skript, falls auf diesem Rechner Python o. Ä. verfügbar ist;
   installiere nichts ohne Rückfrage) und berichte, ob alle Ergebnisse stimmen.
```

Was jetzt passiert, ist der Kern agentischen Arbeitens:

1. Der Agent **liest** die Notizen,
2. **plant** die Aufgaben,
3. **schreibt** zwei Dateien,
4. **rechnet nach** – je nach Rechner mit einem selbst geschriebenen Prüfskript oder schrittweise ohne Skript,
5. **korrigiert** sich ggf. selbst und berichtet.

Sie bestätigen jeden Schritt. Öffnen Sie danach den Ordner `ki-uebung` im Dateimanager und schauen Sie sich
die Dateien an – er liegt in Ihrem Benutzerordner, unter Windows z. B. `C:\Users\<Name>\ki-uebung`; Sie
können auch Claude fragen: „Wo liegt dieser Ordner?“

**Kontrollpunkt:** Übungsblatt und Musterlösung liegen im Ordner, der Agent meldet das Prüfergebnis. ✅

!!! warning "Ihre Verantwortung bleibt"
    Auch wenn der Agent nachgerechnet hat: Lesen Sie Aufgaben und Lösungen **fachlich gegen**,
    bevor Sie sie einsetzen. Agenten machen weniger Rechenfehler als Chatbots, aber nicht keine.

## Schritt 7 – Dem Agenten Ihre Spielregeln beibringen (2 Minuten)

```text
/init
```

Claude Code legt eine Datei `CLAUDE.md` an. Darin stehen Hinweise, die der Agent bei **jeder** Sitzung in
diesem Ordner berücksichtigt. Ergänzen Sie dort z. B. Folgendes – am einfachsten, indem Sie Claude bitten:
„Füge in CLAUDE.md diese Regeln hinzu: …“ (oder öffnen Sie die Datei mit einem Texteditor wie Notepad/TextEdit):

```markdown
- Sprache: Deutsch, Sie-Form
- Zielgruppe: 1. Semester Ingenieurwesen
- Formeln immer in LaTeX-Notation
- Jede Aufgabe mit Angabe des Lernziels
```

Das ist der einfachste Weg, aus einem allgemeinen Agenten **Ihren** Assistenten zu machen.

## Die wichtigsten Bedienelemente

| Eingabe | Wirkung |
|---|---|
| `Esc` | aktuellen Schritt abbrechen |
| `Shift + Tab` | Berechtigungsmodus wechseln. 1× = Änderungen ohne Rückfrage annehmen, 2× = Planungsmodus (erst Plan zeigen, dann handeln; vor dem Absenden der Aufgabe einschalten). Der aktive Modus steht unter dem Eingabefeld. (Windows: ggf. `Alt + M`). Bei der Planfreigabe „Yes, manually approve edits“ wählen, wenn Sie jede Änderung bestätigen wollen. |
| `/help` | Hilfe anzeigen |
| `/clear` | neues Gespräch beginnen (Dateien bleiben erhalten) |
| `/init` | `CLAUDE.md` anlegen |
| `/exit` oder `Strg + C` (zweimal) | Claude Code beenden |

## Stolpersteine { #stolpersteine }

- **`claude` wird nicht gefunden** → Terminal neu öffnen. Hilft das nicht, ist der Installationsordner nicht
  im Suchpfad; die [offizielle Anleitung](https://code.claude.com/docs/en/setup) beschreibt die Lösung je Betriebssystem.
- **Anmeldung schlägt fehl** → Prüfen, ob das Konto ein bezahltes Abo bzw. API-Guthaben hat.
- **Hochschulnetz blockiert** → Proxy/Firewall; im Zweifel zuerst im privaten Netz testen oder das Rechenzentrum fragen.
- **Der Agent tut zu viel auf einmal** → `Shift + Tab` **zweimal** drücken, bis unter dem Eingabefeld der Planungsmodus angezeigt wird – und zwar **vor dem Absenden** der Aufgabe: Er zeigt erst den Plan, Sie geben frei.
  Wählen Sie bei der Freigabe **„Yes, manually approve edits“**. Die erste Option („Yes, and use auto mode“ bzw.
  „Yes, auto-accept edits“) führt dazu, dass Claude Code Änderungen danach **ohne Rückfrage** annimmt.
- **Python fehlt (v. a. Windows)** → Der Agent kann auch ohne Skript nachrechnen. Wer Python möchte: python.org bzw. Microsoft Store, danach Terminal neu öffnen.
- **Ergebnis passt nicht** → Nicht neu anfangen, sondern nachsteuern: „Aufgabe 3 ist zu leicht, mach sie anspruchsvoller.“

## Merksatz

> **Chatbot: Sie fragen, er antwortet. Agent: Sie beschreiben das Ziel, er erledigt die Arbeit – und Sie prüfen das Ergebnis.**

## Weiter geht's

- Glossar: [Agent](../wiki/glossar.md#ki-agent), [Prompt](../wiki/glossar.md#prompt), [MCP](../wiki/glossar.md#mcp)
- [Leitfaden KI in der Lehre](../leitfaden/index.md) – bevor Sie Material in der Lehre einsetzen
- Erfahrungen teilen im [Forum](../community/diskussion.md)
- Offizielle Dokumentation: [code.claude.com/docs](https://code.claude.com/docs)
