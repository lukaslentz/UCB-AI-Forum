# Dateien & Material

Material kann in jeder Form geteilt werden – Folien, Prompt-Sammlungen, Aufgabenstellungen,
Bewertungsraster, OpenOLAT-Kursexporte, Videos.

## Wo liegt was?

| Art | Ablage | Hinweis |
|---|---|---|
| Kleine Dateien (< 25 MB): PDF, DOCX, PPTX, Markdown | Ordner [`material/`](https://github.com/lukaslentz/ucb-ai-forum/tree/main/material) im Repository | versioniert, direkt verlinkbar |
| Große Dateien (Videos, Kursexporte) | Link in die Hochschul-Cloud (im Pull Request oder in der `README.md` des Unterordners angeben); die Redaktion kann Dateien zusätzlich als Anhang an einem [GitHub-Release](https://github.com/lukaslentz/ucb-ai-forum/releases) ablegen | Git ist für große Binärdateien ungeeignet |
| Externe Materialien | [Links](links.md) | nur verlinken, nicht kopieren |

## Material beitragen

=== "Ohne Git-Kenntnisse"

    1. Mit einem GitHub-Konto anmelden (kostenlos, [Registrierung](https://github.com/signup)) und im Repository den Ordner `material/` öffnen.
    2. *Add file → Upload files* wählen, Datei hineinziehen.
    3. Kurze Beschreibung mit Thema, Fach, Zielgruppe, Autor:in und **Lizenz** (z. B. CC BY 4.0) eintragen, „Propose changes“ wählen und auf der folgenden Seite „Create pull request“ klicken – fertig. Die Redaktion prüft den Beitrag, legt dafür einen Unterordner mit `README.md` (inkl. Lizenz) an und übernimmt ihn.

=== "Mit Git"

    ```bash
    # ohne Schreibrechte: Repository zuerst auf GitHub forken und den Fork klonen
    git checkout -b material/mein-beitrag
    mkdir -p material/prompt-sammlung-feedback
    cp ~/Downloads/prompt-sammlung.pdf material/prompt-sammlung-feedback/
    # README.md im Unterordner anlegen: Thema, Fach, Zielgruppe, Autor:in, Datum, Lizenz
    git add material/ && git commit -m "Prompt-Sammlung Feedback ergänzt"
    git push -u origin material/mein-beitrag   # anschließend Pull Request öffnen
    ```

## Regeln

- **Lizenz angeben**, idealerweise CC BY 4.0. Ohne Lizenz ist eine Nachnutzung nur im Rahmen gesetzlicher Erlaubnisse möglich. Lizenzieren Sie nur, woran Sie die Rechte haben: Fremde Bilder, Grafiken oder Texte im Material brauchen eine eigene passende Lizenz mit Quellenangabe oder müssen entfernt werden.
- **Keine personenbezogenen Daten Dritter**, keine echten Studierendenarbeiten, keine Klausuren im Umlauf. Ihre eigene Angabe als Autor:in (auch als Pseudonym), Ihr GitHub-Kontoname sowie der Name im Commit (bei Uploads über die Weboberfläche der Profilname Ihres GitHub-Kontos, bei Git-Nutzung der unter `user.name` eingestellte Name) werden veröffentlicht – wer pseudonym beitragen möchte, stellt auch dort ein Pseudonym ein. Vor dem ersten Beitrag unter *Settings → Emails* die Option „Keep my email addresses private“ aktivieren – sonst erscheint bei Uploads über die Weboberfläche Ihre E-Mail-Adresse im Commit; bei Git-Nutzung zusätzlich die dort angezeigte GitHub-`noreply`-Adresse als Commit-E-Mail einstellen.
- **Dauerhaft öffentlich:** Alles, was einmal hochgeladen wurde, bleibt in der Versionsgeschichte und im
  Pull Request sichtbar – auch nach dem Löschen. Eine Entfernung erfordert ein Umschreiben der Historie **und**
  eine Anfrage beim GitHub Support (Pull-Request-Referenzen und Caches); bei Forks und bereits erstellten
  Kopien ist sie nicht möglich. Laden Sie nur hoch, was dauerhaft öffentlich sein darf.
- **Metadaten** in einer `README.md` im Unterordner: Thema, Fach, Zielgruppe, Autor:in, Datum, Lizenz.
