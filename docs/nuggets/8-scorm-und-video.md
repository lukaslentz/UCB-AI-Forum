# SCORM und Video

Lerneinheiten mit Tests und ausgelosten Werten, Videos über Panopto – Klick für Klick in OpenOLAT.

!!! info "Hinweis zu den Videos"
    Die Videos werden automatisch aus den Folien erzeugt und mit einer synthetischen Stimme vertont.
    Klick-für-Klick-Folien zeigen, wo vorhanden, **echte Bildschirmaufnahmen** (OpenOLAT 20.3 und Panopto, Stand November 2026), sonst schematische Darstellungen. Menübezeichnungen können je nach Version abweichen.

## SCORM-Lerneinheiten erstellen

*Was SCORM ist, warum Inhalt und Layout getrennt gehören und wie ein Paket in OpenOLAT Punkte überträgt.* · 5 Folien · 2:51 min

<video controls preload="none" width="100%" src="../media/8-scorm-und-video/01-scorm-erstellen.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/8-scorm-und-video/01-scorm-erstellen.vtt" default></video>

[:material-presentation: Folien ansehen](media/8-scorm-und-video/01-scorm-erstellen.html){ .md-button } [:material-file-pdf-box: PDF](media/8-scorm-und-video/01-scorm-erstellen.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** In diesem Nugget lernen Sie SCORM kennen, ein Austauschformat für Lerneinheiten. Sie sehen, wie Sie mit einer Vorlage viele Pakete im gleichen Layout bauen, und wie Sie ein Paket in Ihren OpenOLAT-Kurs einbinden. Am Ende überträgt das Paket Punkte und den Status bestanden direkt in das Bewertungswerkzeug.

    **Folie 2:** SCORM ist im Kern eine gepackte Datei mit Webseiten, Skripten, Bildern und Videos. Eine Beschreibungsdatei sagt dem Lernmanagementsystem, was darin steckt. OpenOLAT spielt das Paket im Kursbaustein SCORM eins Punkt zwei ab. Das Paket meldet zurück, wie viele Punkte jemand erreicht hat und ob die Lerneinheit bestanden ist. Weil alles im Paket liegt, braucht es keine externen Quellen.

    **Folie 3:** Der wichtigste Trick ist die Trennung von Inhalt und Layout. Für jedes Modul schreiben Sie nur die Inhalte als Daten und die Grafiken. Stylesheet, Bedienung und SCORM-Anbindung liegen einmal in einer Vorlage. Ein Skript prüft die Inhalte und baut daraus das Paket. So sieht jedes Paket gleich aus, und eine Änderung am Layout wirkt beim nächsten Bauen auf alle Module.

    **Folie 4:** So binden Sie das Paket ein. Erstens: Fügen Sie im Kurseditor einen Kursbaustein vom Typ SCORM eins Punkt zwei ein. Zweitens: Wählen Sie im Reiter Lerninhalt Auswählen oder importieren, dann Datei importieren, und laden Sie die ZIP-Datei hoch. Drittens: Stellen Sie unter Bewertung Score übertragen ein, hier fünf Punkte maximal und bestanden ab vier. Viertens: Publizieren Sie den Kurs und gehen Sie mit Weiter durch die ersten Schritte des Assistenten. Anschließend wählen Sie beim Katalogeintrag Nein. Zum Schluss klicken Sie auf Fertigstellen, und OpenOLAT bestätigt, dass die Änderungen publiziert sind.

    **Folie 5:** Zum Mitnehmen: Schreiben Sie Inhalte als Daten und legen Sie das Layout einmal in einer Vorlage fest. Dann ist jedes Paket reproduzierbar, und Punkte sowie der Status bestanden landen automatisch in OpenOLAT. Ein Beispielpaket mit allen Quellen finden Sie auf der Seite SCORM-Lerneinheiten. Im nächsten Nugget geht es um Tests mit ausgelosten Zahlenwerten.


## Tests mit ausgelosten Werten

*Rechenaufgaben, bei denen jede Person andere Zahlen bekommt – mit Toleranz, Rechenweg und Punkteschwelle in OpenOLAT.* · 5 Folien · 2:32 min

<video controls preload="none" width="100%" src="../media/8-scorm-und-video/02-tests-mit-variablen.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/8-scorm-und-video/02-tests-mit-variablen.vtt" default></video>

[:material-presentation: Folien ansehen](media/8-scorm-und-video/02-tests-mit-variablen.html){ .md-button } [:material-file-pdf-box: PDF](media/8-scorm-und-video/02-tests-mit-variablen.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Abschreiben lohnt sich nicht, wenn jede Person andere Zahlen bekommt. In diesem Nugget sehen Sie, wie Rechenaufgaben mit ausgelosten Werten aufgebaut sind, wie die Toleranz Rundungen auffängt und wie das Ergebnis mit einer Punkteschwelle in OpenOLAT ankommt. Das Beispiel stammt aus der Festigkeitslehre, das Prinzip passt aber zu jedem Fach mit Rechenaufgaben.

    **Folie 2:** Eine Zahlenaufgabe besteht aus Auswahllisten für die Eingangswerte, Formeln für die abgeleiteten Größen und einer Bedingung. Die Bedingung verwirft technisch unsinnige Kombinationen. In den Aufgabentext werden die gezogenen Werte eingesetzt. Die Toleranz von einem Prozent fängt Rundungen ab. Nach dem Abgeben zeigt die Rückmeldung den Rechenweg mit genau den Zahlen, die diese Person bekommen hat.

    **Folie 3:** Wählen Sie nur sinnvolle technische Zahlen, also Normmaße, runde Kräfte und übliche Werkstoffwerte. Die Bedingung sorgt dafür, dass keine Spannung über der Bruchfestigkeit herauskommt. Die Rückmeldung zeigt den Rechenweg mit den eigenen Zahlen und benennt den typischen Fehler. Aufgaben dürfen sich nicht aufeinander beziehen, denn die Werte sind ja jedes Mal andere.

    **Folie 4:** So sieht es für Studierende aus. Erstens: Als Lehrende wechseln Sie oben über Rolle in die Ansicht als Teilnehmerin. Zweitens: Öffnen Sie den SCORM-Baustein und starten Sie das Lernmodul. Drittens: Bearbeiten Sie den Test, die Zahlenwerte sind ausgelost, und geben Sie ab. Viertens: Zurück im Kurs zeigt OpenOLAT fünf von fünf Punkten und den Status bestanden.

    **Folie 5:** Zum Mitnehmen: Ausgeloste Werte, eine sinnvolle Toleranz und ein Rechenweg mit den eigenen Zahlen machen aus dem Test eine echte Übung. Abschreiben bringt nichts, Nachrechnen schon. Die Punkteschwelle stellen Sie im SCORM-Baustein ein. Ein Beispielpaket mit solchen Aufgaben können Sie herunterladen und in Ihrem Testkurs ausprobieren. Im nächsten Nugget erstellen Sie Auswahlfragen aus Ihren Folien.


## Multiple Choice aus Folien

*Aus Kontrollfragen und typischen Fehlern auf den eigenen Folien mit KI-Unterstützung gute Auswahlfragen machen.* · 5 Folien · 1:54 min

<video controls preload="none" width="100%" src="../media/8-scorm-und-video/03-mc-aus-folien.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/8-scorm-und-video/03-mc-aus-folien.vtt" default></video>

[:material-presentation: Folien ansehen](media/8-scorm-und-video/03-mc-aus-folien.html){ .md-button } [:material-file-pdf-box: PDF](media/8-scorm-und-video/03-mc-aus-folien.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Gute Auswahlfragen zu schreiben kostet Zeit. Oft stehen die besten Fragen aber schon auf Ihren Folien, nämlich in den Kontrollfragen und bei den typischen Fehlern. In diesem Nugget machen Sie daraus mit KI-Unterstützung Auswahlfragen und prüfen sie anschließend selbst. Das spart Zeit und sorgt dafür, dass der Test genau zu Ihrer Vorlesung passt.

    **Folie 2:** Schauen Sie zuerst auf Ihre eigenen Folien. Die Kontrollfragen am Ende eines Foliensatzes sind ideale Ausgangspunkte. Warnkästen mit typischen Fehlern liefern die falschen Antworten, die Distraktoren. Dazu kommen Merksätze, Definitionen und Gültigkeitsgrenzen, also die Frage, wann eine Formel nicht gilt. So prüft der Test, was Sie in der Vorlesung tatsächlich betont haben.

    **Folie 3:** Ein guter Prompt nennt den Foliensatz, die Zahl der Fragen und das Format. Entscheidend ist der Hinweis, dass die falschen Antworten typische Fehlvorstellungen abbilden sollen. Sonst entstehen Antworten, die offensichtlich falsch sind. Bitten Sie um eine Begründung zu jeder Frage. Und laden Sie nur eigene Materialien hoch, keine geschützten Lehrbuchkapitel.

    **Folie 4:** Prüfen Sie jede Frage, bevor sie in den Test geht. Fachlich: Ist genau eine Antwort richtig, sind die falschen plausibel, stimmt die Begründung? Formal: Sind die Antworten etwa gleich lang, gibt es keine Fallen mit doppelter Verneinung? Die Reihenfolge der Antworten mischt das Paket beim Start selbst.

    **Folie 5:** Zum Mitnehmen: Nutzen Sie Kontrollfragen und typische Fehler von Ihren eigenen Folien, lassen Sie die KI daraus Auswahlfragen im passenden Format machen und prüfen Sie jede Frage fachlich. Das Ergebnis passt direkt in eine SCORM-Lerneinheit oder in den Fragenpool von OpenOLAT. Im nächsten Nugget geht es um Videos über Panopto.


## Videos über Panopto einbinden

*Video nach Panopto hochladen, Freigabe einstellen, Einbettungscode kopieren und per HTML-Seite in OpenOLAT einbetten.* · 5 Folien · 3:13 min

<video controls preload="none" width="100%" src="../media/8-scorm-und-video/04-videos-panopto.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/8-scorm-und-video/04-videos-panopto.vtt" default></video>

[:material-presentation: Folien ansehen](media/8-scorm-und-video/04-videos-panopto.html){ .md-button } [:material-file-pdf-box: PDF](media/8-scorm-und-video/04-videos-panopto.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Videos gehören nicht als große Dateien in den Kurs, sondern auf die Medienplattform der Hochschule. In diesem Nugget laden Sie ein Video nach Panopto hoch, stellen die Freigabe ein, kopieren den Einbettungscode und betten das Video über eine HTML-Seite in Ihren OpenOLAT-Kurs ein. Alle Schritte sehen Sie als echte Aufnahme aus Panopto und OpenOLAT.

    **Folie 2:** So laden Sie das Video hoch. Erstens: Öffnen Sie Panopto und dort Mein Ordner oder einen Kursordner. Zweitens: Klicken Sie auf Erstellen und dann Medien hochladen. Drittens: Wählen Sie die Videodatei aus oder ziehen Sie sie in das Feld. Viertens: Nach dem Hochladen verarbeitet Panopto das Video im Hintergrund, Sie können das Fenster schließen.

    **Folie 3:** Nun die Freigabe. Erstens: Klicken Sie beim Video auf das Symbol Teilen. Zweitens: Stellen Sie den Zugriff ein, für Lehrvideos meist Ihre Organisation, nicht aufgeführt, also alle Angemeldeten mit dem Link. Drittens: Wechseln Sie zu Einbetten und kopieren Sie den Einbettungscode. Der Code ist eine einzige Zeile, die Sie gleich in OpenOLAT einfügen.

    **Folie 4:** Jetzt in OpenOLAT. Erstens: Fügen Sie im Kurseditor einen Kursbaustein HTML-Seite ein und benennen Sie ihn. Zweitens: Erstellen Sie im Reiter Seiteninhalt eine neue Seite mit einem Dateinamen. Drittens: Öffnen Sie den Quelltext, fügen Sie den Einbettungscode ein und speichern Sie. Viertens: Klicken Sie auf Publizieren und gehen Sie mit Weiter durch die ersten Schritte des Assistenten. Anschließend wählen Sie beim Katalogeintrag Nein und schließen mit Fertigstellen ab. OpenOLAT meldet dann, dass die Änderungen publiziert sind. Zum Schluss wechseln Sie zurück in den Kurs: Die Seite zeigt nun den Panopto-Player mit dem Video.

    **Folie 5:** Zum Mitnehmen: Das Video liegt in Panopto, die Freigabe gilt für die Organisation, und der Einbettungscode kommt in einen Baustein HTML-Seite. Der neue Baustein Seite entfernt eingebettete Rahmen in der aktuellen Version beim Speichern, deshalb der Weg über die HTML-Seite. Im nächsten Nugget geht es um Videos in SCORM-Lerneinheiten.


## Videos in SCORM

*Kurze Clips als MP4 ins Paket oder Vorlesungsvideos aus Panopto einbetten – Vor- und Nachteile.* · 5 Folien · 1:55 min

<video controls preload="none" width="100%" src="../media/8-scorm-und-video/05-videos-in-scorm.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/8-scorm-und-video/05-videos-in-scorm.vtt" default></video>

[:material-presentation: Folien ansehen](media/8-scorm-und-video/05-videos-in-scorm.html){ .md-button } [:material-file-pdf-box: PDF](media/8-scorm-und-video/05-videos-in-scorm.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Videos machen Lerneinheiten anschaulich. In diesem Nugget vergleichen Sie zwei Wege: kurze Clips direkt als Datei ins SCORM-Paket legen oder Videos aus Panopto einbetten. Sie erfahren, wann welcher Weg passt. Beide Wege lassen sich in derselben Vorlage verwenden, das Layout der Lerneinheit bleibt dabei gleich. Am Ende wissen Sie, worauf Sie bei Größe, Freigabe und Untertiteln achten müssen.

    **Folie 2:** Der erste Weg: Das Video liegt als MP4-Datei im Paket. Es läuft ohne Internet, aber das Paket wird größer. Der zweite Weg: Sie betten das Video aus Panopto ein. Das Paket bleibt klein, Untertitel und Statistik liefert Panopto, aber es braucht eine Internetverbindung. Kurze Clips gehören ins Paket, Vorlesungsvideos auf die Plattform.

    **Folie 3:** In der Vorlage ist ein Video nur eine Zeile. Für einen kurzen Clip nennen Sie die Datei und eine Bildunterschrift. Das Skript kopiert die Datei ins Paket. Für ein Video aus Panopto setzen Sie den Einbettungscode als HTML in einen Absatz. Das Layout bleibt in beiden Fällen gleich.

    **Folie 4:** Achten Sie auf die Größe. Clips sollten unter etwa zwanzig Megabyte bleiben und im Format H zweihundertvierundsechzig vorliegen. Bei Panopto muss die Freigabe für alle Kursteilnehmenden passen, sonst sehen Studierende nur eine Fehlermeldung. Denken Sie an Untertitel oder ein Transkript und verzichten Sie auf automatisches Abspielen.

    **Folie 5:** Zum Mitnehmen: Kurze Clips legen Sie direkt ins Paket, lange Videos gehören nach Panopto und werden eingebettet. In beiden Fällen sorgen Untertitel oder ein Transkript dafür, dass alle Studierenden folgen können. Prüfen Sie die Videos einmal in der Ansicht als Teilnehmerin, bevor Sie den Kurs freigeben. Weiter geht es im Bereich Folien erstellen.

