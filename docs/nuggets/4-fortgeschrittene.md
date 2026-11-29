# Fortgeschrittene

KI-Tutoren, eigene Materialien, Agenten und lokale Modelle.

!!! info "Hinweis zu den Videos"
    Die Videos werden automatisch aus den Folien erzeugt und mit einer synthetischen Stimme vertont.
    Klick-für-Klick-Folien zeigen, wo vorhanden, **echte Bildschirmaufnahmen** (OpenOLAT 20.3 und Panopto, Stand November 2026), sonst schematische Darstellungen. Menübezeichnungen können je nach Version abweichen.

## Einen KI-Tutor mit Leitplanken bauen

*Wie Sie mit einem Systemprompt aus einem Chatbot einen Tutor machen, der Lernen fördert statt ersetzt.* · 5 Folien · 2:22 min

<video controls preload="none" width="100%" src="../media/4-fortgeschrittene/01-ki-tutor-mit-leitplanken.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/4-fortgeschrittene/01-ki-tutor-mit-leitplanken.vtt" default></video>

[:material-presentation: Folien ansehen](media/4-fortgeschrittene/01-ki-tutor-mit-leitplanken.html){ .md-button } [:material-file-pdf-box: PDF](media/4-fortgeschrittene/01-ki-tutor-mit-leitplanken.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Willkommen zu diesem Nugget. Ein Chatbot beantwortet jede Frage sofort und vollständig. Für das Lernen ist das nicht immer gut. In den nächsten Minuten sehen Sie, wie Sie einem Chatbot feste Regeln mitgeben, sodass er wie ein geduldiger Tutor arbeitet. Er stellt Rückfragen, gibt Hinweise in Stufen und verrät die Lösung nicht einfach. Am Ende wissen Sie, wie Sie so einen Tutor selbst einrichten.

    **Folie 2:** Warum dieser Aufwand? Eine Studie von Bastani und Kollegen aus dem Jahr 2025 liefert einen deutlichen Hinweis. In einem Feldexperiment mit rund tausend Schülerinnen und Schülern im Fach Mathematik verbesserte freier Zugang zu einem Sprachmodell zwar die Leistungen in den Übungen. In der späteren Prüfung ohne KI schnitten diese Lernenden aber schlechter ab. Eine Variante mit didaktischen Leitplanken milderte diesen Effekt weitgehend ab. Die Regeln machen also den Unterschied.

    **Folie 3:** Das Herzstück ist der Systemprompt, also eine dauerhafte Anweisung, die vor jedem Gespräch gilt. Er beschreibt zuerst die Rolle, hier ein Tutor für Statistik. Dann folgen klare Regeln: keine fertige Lösung, erst nachfragen, in Stufen helfen, Rechenschritte selbst machen lassen. Testen Sie Ihren Tutor gründlich, bevor Studierende ihn nutzen. Versuchen Sie ruhig, ihm die Lösung zu entlocken. Ganz dicht sind solche Regeln nie.

    **Folie 4:** So richten Sie den Tutor ein. Viele Chatbots bieten dafür Projekte oder eigene Assistenten an. Erstens: Klicken Sie in der Seitenleiste auf Neues Projekt oder Assistent erstellen. Zweitens: Vergeben Sie einen Namen. Drittens: Fügen Sie Ihren Systemprompt in das Feld für Anweisungen ein. Viertens: Speichern Sie und testen Sie mit einer echten Übungsaufgabe. Nutzen Sie für Studierende bevorzugt einen Zugang, den Ihre Hochschule freigegeben hat.

    **Folie 5:** Zum Mitnehmen: Ein guter KI-Tutor fragt mehr, als er verrät. Die Leitplanken legen Sie im Systemprompt fest, mit Rolle, Regeln und gestuften Hinweisen. Und bevor Studierende den Tutor nutzen, probieren Sie ihn selbst aus. Im nächsten Nugget geht es darum, wie Sie einem Chatbot Ihre eigenen Materialien mitgeben: Mit eigenen Materialien arbeiten.


## Mit eigenen Materialien arbeiten

*Skript hochladen, Antworten belegen lassen: das Prinzip RAG, seine Grenzen und die rechtlichen Fragen.* · 5 Folien · 2:06 min

<video controls preload="none" width="100%" src="../media/4-fortgeschrittene/02-eigene-materialien-rag.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/4-fortgeschrittene/02-eigene-materialien-rag.vtt" default></video>

[:material-presentation: Folien ansehen](media/4-fortgeschrittene/02-eigene-materialien-rag.html){ .md-button } [:material-file-pdf-box: PDF](media/4-fortgeschrittene/02-eigene-materialien-rag.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Willkommen zu diesem Nugget. Ein Chatbot kennt Ihr Skript, Ihr Modulhandbuch oder Ihre Folien zunächst nicht. Sie können ihm diese Materialien aber mitgeben. In den nächsten Minuten erfahren Sie, wie das grundsätzlich funktioniert, wie Sie es praktisch nutzen und wo die Grenzen liegen, sowohl technisch als auch rechtlich.

    **Folie 2:** Das Prinzip dahinter heißt Retrieval Augmented Generation, auf Deutsch etwa: Erzeugung mit vorherigem Nachschlagen. Erstens werden Ihre Dokumente hochgeladen und durchsuchbar gemacht. Zweitens sucht das System zu jeder Frage die passenden Abschnitte heraus. Drittens formuliert das Sprachmodell seine Antwort auf dieser Grundlage. Bei kurzen Dokumenten lesen manche Dienste auch einfach das ganze Dokument mit.

    **Folie 3:** Ein Beispiel. Erstens: Laden Sie in einem Projekt Ihr eigenes Skript als Datei hoch. Zweitens: Geben Sie eine klare Anweisung. Das Modell soll nur auf Basis des Skripts antworten, den Abschnitt nennen und offen sagen, wenn etwas nicht im Skript steht. Drittens: Prüfen Sie die genannten Abschnitte im Original. So erkennen Sie schnell, ob die Antwort wirklich aus Ihrem Material stammt.

    **Folie 4:** Zu den Grenzen. Das Nachschlagen reduziert Halluzinationen, beseitigt sie aber nicht. Findet die Suche den falschen Abschnitt, wird auch die Antwort falsch. Tabellen, Formeln und eingescannte Seiten werden oft fehlerhaft gelesen. Rechtlich gilt: Laden Sie nur eigene oder frei lizenzierte Materialien hoch. Fremde Lehrbuchkapitel können problematisch sein. Und keine personenbezogenen Daten, also keine Namen, Noten oder Studierendentexte, in Dienste ohne Vertrag Ihrer Hochschule.

    **Folie 5:** Zum Mitnehmen: Eigene Materialien machen Antworten belegbar, aber nicht fehlerfrei. Lassen Sie sich immer die Fundstelle nennen und prüfen Sie diese. Und laden Sie nur hoch, was Sie rechtlich hochladen dürfen. Im nächsten Nugget wird es praktisch und etwas technischer: Claude Code in zehn Minuten installieren.


## Claude Code in zehn Minuten installieren

*Schritt für Schritt vom Terminal zum laufenden KI-Agenten – ohne Programmierkenntnisse.* · 5 Folien · 2:25 min

<video controls preload="none" width="100%" src="../media/4-fortgeschrittene/03-claude-code-installieren.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/4-fortgeschrittene/03-claude-code-installieren.vtt" default></video>

[:material-presentation: Folien ansehen](media/4-fortgeschrittene/03-claude-code-installieren.html){ .md-button } [:material-file-pdf-box: PDF](media/4-fortgeschrittene/03-claude-code-installieren.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Willkommen zu diesem Nugget. Claude Code ist ein KI-Agent von Anthropic. Er beantwortet nicht nur Fragen, sondern erledigt Aufgaben in einem Ordner auf Ihrem Rechner. In diesem Nugget installieren wir Claude Code gemeinsam. Sie brauchen dafür keine Programmierkenntnisse, nur ein Terminal und etwa zehn Minuten Zeit. Am Ende läuft der Agent in einem eigenen Übungsordner.

    **Folie 2:** Zwei Dinge vorab. Sie brauchen einen Zugang, entweder ein kostenpflichtiges Claude-Abo, Pro oder höher, oder ein Konto mit Abrechnung nach Verbrauch. Dann öffnen Sie das Terminal. Unter Windows suchen Sie im Startmenü nach PowerShell. Auf dem Mac drücken Sie Command und Leertaste und tippen Terminal. Unter Linux hilft meist Steuerung, Alt und T. Und wichtig: Arbeiten Sie nur mit eigenen Übungsmaterialien, nie mit Studierendendaten.

    **Folie 3:** Jetzt die Installation. Erstens: Kopieren Sie den Installationsbefehl für Ihr Betriebssystem aus der offiziellen Anleitung, fügen Sie ihn ins Terminal ein und drücken Sie Enter. Für Windows gibt es einen eigenen Befehl, für Mac und Linux einen gemeinsamen. Zweitens: Schließen Sie das Terminal und öffnen Sie es neu. Tippen Sie dann den Befehl claude mit dem Zusatz version. Erscheint eine Versionsnummer, hat alles geklappt.

    **Folie 4:** Nun tippen Sie drei kurze Befehle, wie auf der Folie gezeigt. Der erste legt einen Übungsordner an, der zweite wechselt in diesen Ordner, der dritte startet Claude Code. Beim ersten Start fragt Claude Code im Terminal nach der Darstellung und der Anmeldeart, also Claude-Abo oder Anthropic Console. Danach öffnet sich der Browser, dort melden Sie sich an. Danach fragt Claude Code, ob Sie diesem Ordner vertrauen. Bestätigen Sie das, es ist ja Ihr leerer Übungsordner. Sehen Sie ein Eingabefeld, sind Sie startklar.

    **Folie 5:** Zum Mitnehmen: Installieren, Terminal neu öffnen, Version prüfen und im eigenen Übungsordner starten. Mehr braucht es nicht. Falls der Befehl claude nicht gefunden wird, öffnen Sie das Terminal noch einmal neu oder schauen Sie in die offizielle Anleitung. Im nächsten Nugget geben wir dem Agenten seine erste echte Aufgabe: Agentisch arbeiten, also Ziel beschreiben, Plan prüfen, Ergebnis prüfen.


## Agentisch arbeiten: Ziel, Plan, Prüfung

*Einem KI-Agenten Aufgaben übertragen, den Plan kontrollieren und mit CLAUDE.md eigene Spielregeln festlegen.* · 5 Folien · 2:33 min

<video controls preload="none" width="100%" src="../media/4-fortgeschrittene/04-agentisch-arbeiten-claude-md.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/4-fortgeschrittene/04-agentisch-arbeiten-claude-md.vtt" default></video>

[:material-presentation: Folien ansehen](media/4-fortgeschrittene/04-agentisch-arbeiten-claude-md.html){ .md-button } [:material-file-pdf-box: PDF](media/4-fortgeschrittene/04-agentisch-arbeiten-claude-md.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Willkommen zu diesem Nugget. Claude Code ist installiert, jetzt geht es ans Arbeiten. Ein Agent unterscheidet sich von einem Chatbot: Er liest Dateien, legt neue an und prüft sein eigenes Ergebnis, Schritt für Schritt. Sie erfahren, wie Sie ihm eine Aufgabe übertragen, wie Sie seinen Plan kontrollieren und wie Sie ihm dauerhafte Spielregeln für Ihre Lehre mitgeben.

    **Folie 2:** Agentisches Arbeiten folgt drei Schritten. Erstens: Beschreiben Sie das Ziel, also was am Ende im Ordner liegen soll. Zweitens: Prüfen Sie den Plan. Drücken Sie vor dem Absenden Shift und Tab so oft, bis unten der Planungsmodus angezeigt wird. Dann zeigt der Agent erst seinen Plan. Wählen Sie bei der Freigabe die Option, Änderungen einzeln zu bestätigen, auf Englisch manually approve edits. Sonst arbeitet er ohne weitere Nachfrage. Drittens: Prüfen Sie das Ergebnis fachlich. Mit der Escape-Taste brechen Sie jederzeit ab.

    **Folie 3:** Ein Beispiel aus der Lehre. Legen Sie zuerst Ihre Vorlesungsnotizen als Datei notizen Punkt M D in den Übungsordner, oder lassen Sie den Agenten eine solche Datei zu einem Thema anlegen. Sie bitten den Agenten, daraus ein Übungsblatt mit fünf Aufgaben steigender Schwierigkeit zu erstellen, dazu eine getrennte Musterlösung. Außerdem soll er jede Lösung nachrechnen und berichten. Der Agent liest die Notizen, plant, schreibt beide Dateien und fragt jeweils um Erlaubnis. Auch wenn er nachgerechnet hat: Lesen Sie Aufgaben und Lösungen fachlich gegen.

    **Folie 4:** Damit Sie nicht jedes Mal alles neu erklären müssen, gibt es die Datei Claude Punkt M D. Tippen Sie Schrägstrich init, dann legt Claude Code diese Datei an. Ergänzen Sie darin Ihre Spielregeln. Am einfachsten bitten Sie Claude Code direkt darum, etwa mit dem Satz: Füge in Claude Punkt M D diese Regeln hinzu. Typische Regeln sind Sprache und Anrede, Zielgruppe, Formelschreibweise oder dass jede Aufgabe ein Lernziel nennt. Der Agent berücksichtigt diese Hinweise in jeder Sitzung in diesem Ordner. So wird aus einem allgemeinen Agenten Ihr persönlicher Assistent.

    **Folie 5:** Zum Mitnehmen: Beim Chatbot fragen Sie, und er antwortet. Beim Agenten beschreiben Sie das Ziel, er erledigt die Arbeit, und Sie prüfen das Ergebnis. Die fachliche Verantwortung bleibt immer bei Ihnen. Im nächsten Nugget geht es um eine Frage, die bei sensiblen Daten wichtig wird: Lokale Modelle für sensible Daten.


## Lokale Modelle für sensible Daten

*Wann ein Sprachmodell auf dem eigenen Rechner sinnvoll ist – Prinzip, Vor- und Nachteile, Hardwarebedarf.* · 5 Folien · 2:32 min

<video controls preload="none" width="100%" src="../media/4-fortgeschrittene/05-lokale-modelle.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/4-fortgeschrittene/05-lokale-modelle.vtt" default></video>

[:material-presentation: Folien ansehen](media/4-fortgeschrittene/05-lokale-modelle.html){ .md-button } [:material-file-pdf-box: PDF](media/4-fortgeschrittene/05-lokale-modelle.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Willkommen zum letzten Nugget dieses Bereichs. Manche Daten gehören nicht in einen externen KI-Dienst, etwa Studierendentexte mit Personenbezug oder unveröffentlichte Forschungsergebnisse. Eine Alternative sind lokale Modelle. Sie erfahren, wie das Prinzip funktioniert, welche Vor- und Nachteile es gibt, welche Hardware Sie ungefähr brauchen und wie der Einstieg grundsätzlich aussieht.

    **Folie 2:** Bei einem Cloud-Dienst gehen Ihre Eingaben an die Server des Anbieters. Dort wird die Antwort berechnet und zurückgeschickt. Ob das datenschutzrechtlich in Ordnung ist, hängt vom Vertrag ab. Bei einem lokalen Modell laden Sie das Sprachmodell einmal herunter. Danach läuft es auf Ihrem eigenen Rechner oder auf einem Server Ihrer Hochschule. Ihre Eingaben verlassen diesen Rechner dann nicht.

    **Folie 3:** Der größte Vorteil ist die Kontrolle über Ihre Daten. Lokale Modelle funktionieren auch ohne Internet, und es fallen keine Kosten pro Anfrage an. Dafür sind sie meist weniger leistungsfähig als große Cloud-Modelle, Sie müssen sie selbst einrichten, und auf schwacher Hardware sind sie langsam. Grob gilt: Je größer das Modell, desto mehr Arbeitsspeicher oder Grafikspeicher braucht es. Kleine Modelle laufen auf aktuellen Laptops, große brauchen leistungsstarke Rechner oder Server.

    **Folie 4:** Ein verbreitetes Werkzeug für den Einstieg ist Ollama. Erstens: Sie installieren das kostenlose Programm. Zweitens: Sie wählen ein Modell aus einer Liste und laden es herunter. Das sind oft mehrere Gigabyte. Achten Sie darauf, ein lokales Modell zu wählen. Ollama bietet inzwischen auch Cloud-Modelle an, und bei diesen verlassen Ihre Eingaben den Rechner. Drittens: Sie chatten lokal, im Terminal oder über eine grafische Oberfläche. Klären Sie vorher die Lizenz des Modells und ob Ihre Hochschule den Einsatz erlaubt. Fragen Sie auch Ihr Rechenzentrum, manche Hochschulen betreiben bereits eigene Modelle.

    **Folie 5:** Zum Mitnehmen: Sensible Daten gehören nur in Dienste, die Ihre Hochschule freigegeben hat, oder auf eigene Hardware, deren Einsatz geklärt ist. Lokale Modelle machen das möglich, allerdings meist um den Preis von weniger Leistung. Prüfen Sie also für jede Aufgabe, ob ein von Ihrer Hochschule freigegebener Cloud-Dienst genügt oder ob ein lokales Modell nötig ist. Damit endet der Bereich für Fortgeschrittene. Weiter geht es mit dem Bereich OpenOLAT-Grundlagen.

