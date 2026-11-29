# Videos über Panopto in OpenOLAT einbinden

Videos gehören nicht als große Dateien in den Kurs, sondern auf die **Medienplattform der Hochschule**. An der
Hochschule Trier ist das **Panopto** unter [video.hochschule-trier.de](https://video.hochschule-trier.de/Panopto)
(Anmeldung mit der Hochschulkennung). In OpenOLAT wird das Video dann per HTML-Code (`<iframe>`) eingebettet.

**Vorteile:** Streaming in passender Qualität für jedes Gerät, Untertitel, Kapitelmarken, Statistik, kein
Speicherplatz im Kurs, dasselbe Video in mehreren Kursen.

## 1. Video nach Panopto hochladen

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/8-scorm-und-video__03-panopto-hochladen.png" src="../../media/klick/vertont/8-scorm-und-video__03-panopto-hochladen.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/8-scorm-und-video__03-panopto-hochladen.vtt"></video>
  <figcaption>Mein Ordner → Erstellen → Medien hochladen → Datei auswählen – Originalaufnahme in Panopto (Hochschule Trier), Stand November 2026</figcaption>
</figure>

1. Panopto öffnen, links **Mein Ordner** (oder einen Kursordner) wählen.
2. **Erstellen → Medien hochladen**.
3. Datei auswählen oder in das Feld ziehen. Nach „Upload abgeschlossen“ kann das Fenster geschlossen werden –
   Panopto verarbeitet das Video im Hintergrund (bei langen Aufzeichnungen einige Minuten).

!!! tip "Ordnung von Anfang an"
    Pro Veranstaltung und Semester ein eigener Ordner (z. B. `TM2_26/27`). Dateinamen werden zum Videotitel –
    also gleich sprechend benennen: `1.1 Spannung – Beispiel Flachstab`.

## 2. Freigabe einstellen und Einbettungscode kopieren

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/8-scorm-und-video__04-panopto-einbettcode.png" src="../../media/klick/vertont/8-scorm-und-video__04-panopto-einbettcode.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/8-scorm-und-video__04-panopto-einbettcode.vtt"></video>
  <figcaption>Teilen → Zugriff „Ihre Organisation (nicht aufgeführt)“ → Einbetten → Einbettungscode kopieren – Originalaufnahme, Stand November 2026</figcaption>
</figure>

1. Beim Video auf **Teilen** (Symbol auf dem Vorschaubild).
2. Unter **Wer darf auf dieses Video zugreifen** auf *Ändern* und eine passende Stufe wählen:

    | Stufe | Wer sieht das Video? | Empfehlung |
    |---|---|---|
    | Nur bestimmte Personen und Gruppen | nur Freigegebene | Entwürfe |
    | **Ihre Organisation (nicht aufgeführt)** | alle Angemeldeten der Hochschule mit dem Link | **Standard für Lehrvideos** |
    | Ihre Organisation | alle Angemeldeten der Hochschule, auch über Suche und Katalog | hochschulweit sichtbares Material |
    | Öffentlich (nicht aufgeführt) | alle mit dem Link | nur bei Material ohne Personenbezug, z. B. OER |

3. Reiter **Einbetten**: Optionen wählen (Titel anzeigen, Autostart aus) und **Einbettungscode kopieren**.

!!! note "Anmeldung im eingebetteten Fenster"
    Bei den Stufen *Ihre Organisation* müssen Studierende bei Panopto angemeldet sein; im eingebetteten Player
    erscheint sonst eine Anmeldeaufforderung. Blockiert der Browser Cookies von Drittanbietern, kann das scheitern –
    testen Sie die Einbettung daher einmal als Teilnehmer*in in einem privaten Browserfenster.

!!! warning "Datenschutz"
    Sind Studierende im Video zu sehen oder zu hören (z. B. Fragen in der Vorlesung), keine öffentliche Freigabe.
    Für Personen außerhalb der Hochschule braucht es eine öffentliche Stufe – vorher Einwilligungen klären.
    Der Player kann einen Download anbieten; ob Herunterladen erlaubt ist, steuern Sie in Panopto in den
    Einstellungen des Videos bzw. Ordners (Bezeichnung je nach Version, z. B. im Bereich *Ausgaben*).

## 3. In OpenOLAT einbetten (Kursbaustein „HTML-Seite“)

<figure class="klick-video">
  <video controls preload="none" playsinline poster="../../media/klick/8-scorm-und-video__05-panopto-in-olat.png" src="../../media/klick/vertont/8-scorm-und-video__05-panopto-in-olat.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../../media/klick/vertont/8-scorm-und-video__05-panopto-in-olat.vtt"></video>
  <figcaption>HTML-Seite einfügen → Seiteninhalt erstellen → Quelltext → Einbettungscode einfügen → Speichern und schließen → publizieren – Originalaufnahme in OpenOLAT 20.3, Stand November 2026</figcaption>
</figure>

1. Im Kurseditor **Kursbausteine einfügen → HTML-Seite**, Titel vergeben.
2. Reiter **Seiteninhalt → Erstellen**, Dateinamen vergeben (z. B. `video-1-1.html`).
3. Im Editor auf **Quelltext** (`<>`) klicken, den Einbettungscode einfügen, *Speichern*, dann
   **Speichern und schließen**.
4. Kurs **publizieren**.

Der Einbettungscode sieht so aus (die `id` ist je Video verschieden):

```html
<iframe src="https://video.hochschule-trier.de/Panopto/Pages/Embed.aspx?id=…&autoplay=false&offerviewer=true&showtitle=true&showbrand=false&captions=false&interactivity=all"
        height="405" width="720" style="border: 1px solid #464646;" allowfullscreen allow="autoplay"></iframe>
```

!!! note "Warum HTML-Seite und nicht der Baustein „Seite“?"
    Der neue Seiteneditor (Baustein *Seite*, Inhaltsblock *HTML-Textcode*) entfernt `<iframe>`-Code in
    OpenOLAT 20.3 beim Speichern. Der klassische Baustein **HTML-Seite** übernimmt ihn. Mehrere Videos lassen sich
    auf einer HTML-Seite untereinander einbetten – so wie im Kurs *Technische Mechanik II*, wo jede Lerneinheit
    die Videos zum Foliensatz auf einer Seite sammelt.

!!! tip "Responsive einbetten"
    Damit das Video auf dem Handy nicht abgeschnitten wird, statt fester Breite einen Rahmen mit 16:9 verwenden:
    `<div style="position:relative;padding-top:56.25%"><iframe src="…" style="position:absolute;inset:0;width:100%;height:100%;border:0" allowfullscreen></iframe></div>`

## Videos in SCORM-Lerneinheiten

Dasselbe `<iframe>` funktioniert auch in einer SCORM-Lerneinheit – dann braucht das Paket Internet.
Kurze Clips können alternativ direkt als MP4 ins Paket (siehe [SCORM-Lerneinheiten](scorm.md#4-videos-in-scorm)).
