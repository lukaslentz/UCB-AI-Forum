# KI verstehen

Wie Sprachmodelle funktionieren – und wo ihre Grenzen liegen.

!!! info "Hinweis zu den Videos"
    Die Videos werden automatisch aus den Folien erzeugt und mit einer synthetischen Stimme vertont.
    Klick-für-Klick-Folien zeigen, wo vorhanden, **echte Bildschirmaufnahmen** (OpenOLAT 20.3 und Panopto, Stand November 2026), sonst schematische Darstellungen. Menübezeichnungen können je nach Version abweichen.

## Wie ein Sprachmodell funktioniert

*Vom Training bis zur Antwort: was im Inneren eines Chatbots passiert – ohne Formeln.* · 5 Folien · 2:19 min

<video controls preload="none" width="100%" src="../media/3-ki-verstehen/01-wie-ein-sprachmodell-funktioniert.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/3-ki-verstehen/01-wie-ein-sprachmodell-funktioniert.vtt" default></video>

[:material-presentation: Folien ansehen](media/3-ki-verstehen/01-wie-ein-sprachmodell-funktioniert.html){ .md-button } [:material-file-pdf-box: PDF](media/3-ki-verstehen/01-wie-ein-sprachmodell-funktioniert.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Willkommen zu diesem Nugget. Chatbots wirken oft, als würden sie wirklich verstehen und nachdenken. Was passiert aber tatsächlich im Inneren? In den nächsten Minuten sehen Sie, wie ein Sprachmodell trainiert wird, wie es eine Antwort Stück für Stück erzeugt und warum es sich im Gespräch so hilfsbereit verhält. Sie brauchen dafür keinerlei Vorwissen aus der Informatik.

    **Folie 2:** Ein Sprachmodell entsteht in zwei Trainingsphasen. Im Vortraining verarbeitet es enorme Mengen an Text aus Büchern, Webseiten und anderen Quellen. Die Aufgabe ist immer dieselbe: das nächste Wortstück vorhersagen. Im Nachtraining wird das Modell dann gezielt zu einem hilfreichen Gesprächspartner geformt. Danach wird es genutzt. Wichtig: Während Sie chatten, verändert sich das Modell selbst nicht. Es lernt nicht einfach aus Ihrem Gespräch dazu.

    **Folie 3:** Ein Beispiel. Der Satz lautet: Die Vorlesung beginnt heute um acht Uhr im großen. Das Modell berechnet nun für jedes mögliche Wortstück eine Wahrscheinlichkeit. Hörsaal ist sehr wahrscheinlich, Garten eher nicht. Eines davon wird ausgewählt, oft mit etwas Zufall, und an den Text angehängt. Dann beginnt alles von vorn. So entsteht eine ganze Antwort Stück für Stück. Der Zufall erklärt übrigens, warum dieselbe Frage unterschiedliche Antworten liefern kann.

    **Folie 4:** Nach dem Vortraining kann ein Modell zwar Texte fortsetzen, ist aber noch kein guter Gesprächspartner. Deshalb folgt das Nachtraining. Menschen vergleichen dabei verschiedene Antworten und bewerten, welche besser ist. Das Modell wird so angepasst, dass es bevorzugte Antworten häufiger erzeugt. Daher kommt der höfliche, hilfsbereite Ton. Beachten Sie aber: Eine Antwort, die gut klingt und Menschen gefällt, ist nicht automatisch richtig.

    **Folie 5:** Zum Mitnehmen: Ein Sprachmodell setzt Text Stück für Stück so fort, wie es nach seinem Training wahrscheinlich ist. Das Nachtraining mit menschlichem Feedback macht es zu einem hilfsbereiten Gesprächspartner, aber nicht zu einer unfehlbaren Wissensquelle. Im nächsten Nugget schauen wir genauer auf die Wortstücke selbst, die sogenannten Token, und darauf, wie viel Text ein Modell gleichzeitig im Blick behalten kann.


## Token und Kontextfenster

*Warum Sprachmodelle in Wortstücken rechnen und lange Chats scheinbar vergessen.* · 5 Folien · 2:19 min

<video controls preload="none" width="100%" src="../media/3-ki-verstehen/02-token-und-kontextfenster.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/3-ki-verstehen/02-token-und-kontextfenster.vtt" default></video>

[:material-presentation: Folien ansehen](media/3-ki-verstehen/02-token-und-kontextfenster.html){ .md-button } [:material-file-pdf-box: PDF](media/3-ki-verstehen/02-token-und-kontextfenster.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Willkommen zu diesem Nugget. Vielleicht haben Sie es schon erlebt: In einem langen Chat ignoriert die KI plötzlich eine Vorgabe, die Sie am Anfang gemacht haben. Das hat einen technischen Grund. In diesem Nugget erfahren Sie, was ein Token ist, was das Kontextfenster bedeutet und wie Sie im Alltag klug damit umgehen.

    **Folie 2:** Ein Sprachmodell zerlegt jeden Text zunächst in sogenannte Token. Das sind Wortstücke. Häufige, kurze Wörter sind oft ein einziges Token. Lange oder seltene Wörter werden in mehrere Teile zerlegt, wie hier das Wort Hochschullehrenden. Weil die meisten Modelle überwiegend mit englischen Texten trainiert wurden, braucht deutscher Text meist etwas mehr Token. Wichtig ist das, weil sowohl Kosten als auch Grenzen in Token gemessen werden.

    **Folie 3:** Das Kontextfenster ist so etwas wie der Arbeitsspeicher des Modells. Hinein gehört alles, was im Gespräch steht: Ihre Fragen, die Antworten, hochgeladene Dokumente und Vorgaben des Anbieters im Hintergrund. Das Fenster ist begrenzt. Wird es voll, fallen ältere Teile heraus oder werden zusammengefasst, je nach Anwendung. Auch in sehr langen Texten werden Details leichter übersehen. Einen neuen Chat beginnt das Modell grundsätzlich ohne Erinnerung, außer eine Gedächtnisfunktion ist eingeschaltet.

    **Folie 4:** Ein typisches Beispiel. Erstens: Zu Beginn legen Sie fest, dass alle Aufgaben auf Bachelorniveau und ohne Lösungen erstellt werden sollen. Zweitens: Nach vielen Runden und einem langen hochgeladenen Skript tauchen plötzlich doch Lösungen auf. Die frühe Vorgabe ist untergegangen. Drittens, die Abhilfe: Wiederholen Sie wichtige Vorgaben. Oder lassen Sie sich den Stand zusammenfassen und starten Sie damit einen neuen Chat. Ein Thema pro Chat ist eine gute Faustregel.

    **Folie 5:** Zum Mitnehmen: Von Ihrem Gespräch sieht das Modell nur, was gerade in seinem Kontextfenster steht. Was dort nicht mehr steht, kennt es nicht. Deshalb gilt: ein Thema pro Chat, wichtige Vorgaben bei Bedarf wiederholen und bei langen Arbeiten lieber mit einer Zusammenfassung neu beginnen. Im nächsten Nugget geht es um ein Phänomen, das Sie unbedingt kennen sollten: Halluzinationen, also überzeugend klingende, aber falsche Antworten.


## Halluzinationen erkennen und vermeiden

*Warum KI überzeugend Falsches sagt – und wie Sie Antworten wirksam prüfen.* · 5 Folien · 2:21 min

<video controls preload="none" width="100%" src="../media/3-ki-verstehen/03-halluzinationen.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/3-ki-verstehen/03-halluzinationen.vtt" default></video>

[:material-presentation: Folien ansehen](media/3-ki-verstehen/03-halluzinationen.html){ .md-button } [:material-file-pdf-box: PDF](media/3-ki-verstehen/03-halluzinationen.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Willkommen zu diesem Nugget. Sprachmodelle formulieren fast immer flüssig und selbstbewusst, auch dann, wenn der Inhalt schlicht falsch ist. Man spricht dann von Halluzinationen. In diesem Nugget sehen Sie, woher sie kommen, an welchem typischen Beispiel man sie erkennt und mit welchen einfachen Strategien Sie sich im Lehralltag davor schützen.

    **Folie 2:** Warum passiert das? Ein Sprachmodell erzeugt Text, der wahrscheinlich und plausibel klingt. Ob er stimmt, prüft es dabei nicht automatisch. Es hat auch keinen eingebauten Schalter, der sicheres Wissen von bloß gut klingenden Formulierungen trennt. Hinzu kommt: Das Wissen aus dem Training endet an einem Stichtag. Besonders anfällig sind genaue Zahlen, wörtliche Zitate, Personennamen und Themen, über die es wenig Text gibt.

    **Folie 3:** Das bekannteste Beispiel sind erfundene Quellen. Erstens: Sie bitten um Studien zu einem Fachthema. Zweitens: Sie erhalten Angaben mit Autorennamen, Jahr, Zeitschrift, Heft und Seitenzahlen. Alles sieht korrekt aus. Drittens: Bei der Suche im Bibliothekskatalog stellt sich heraus, dass der Artikel nicht existiert. Manchmal gibt es die Autoren oder die Zeitschrift wirklich, nur der Artikel ist erfunden. Gerade diese Mischung macht solche Fehler so schwer erkennbar.

    **Folie 4:** Was hilft? Prüfen Sie Quellen immer am Original, also im Katalog oder über die Verlagsseite. Gleichen Sie Zahlen und Zitate ab, und nutzen Sie Ihr eigenes Fachwissen. Vorbeugend hilft es, wenn das Modell im Web suchen oder in Ihren eigenen Dokumenten nachschlagen kann. Bitten Sie es außerdem, Unsicherheit offen zu benennen. Aber Vorsicht: Auch mit Websuche können Inhalte falsch wiedergegeben werden. Das Risiko sinkt, verschwindet aber nicht.

    **Folie 5:** Zum Mitnehmen: Flüssige Formulierungen sind kein Beleg für Richtigkeit. Je überzeugender eine Angabe klingt und je wichtiger sie für Sie ist, desto sorgfältiger sollten Sie sie am Original prüfen. Das ist übrigens auch eine wertvolle Kompetenz für Ihre Studierenden. Im nächsten Nugget geht es um eine weitere Schwäche von Sprachmodellen, die weniger offensichtlich ist: Verzerrungen, also Bias, und die Frage nach Fairness.


## Bias und Fairness

*Woher Verzerrungen in KI kommen, wen sie treffen und wie Sie das in der Lehre aufgreifen.* · 5 Folien · 2:25 min

<video controls preload="none" width="100%" src="../media/3-ki-verstehen/04-bias-und-fairness.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/3-ki-verstehen/04-bias-und-fairness.vtt" default></video>

[:material-presentation: Folien ansehen](media/3-ki-verstehen/04-bias-und-fairness.html){ .md-button } [:material-file-pdf-box: PDF](media/3-ki-verstehen/04-bias-und-fairness.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Willkommen zu diesem Nugget. Künstliche Intelligenz wirkt neutral, schließlich ist sie eine Maschine. Doch Sprachmodelle übernehmen die Muster aus ihren Daten, und damit auch deren Schieflagen. In diesem Nugget erfahren Sie, woher solche Verzerrungen stammen, wie sie sich zeigen, welche Folgen sie in Prüfungen haben können und wie Sie das Thema produktiv in Ihre Lehre einbauen.

    **Folie 2:** Bias bedeutet systematische Verzerrung. Die wichtigste Quelle sind die Trainingsdaten. Sie stammen aus menschlichen Texten und spiegeln damit auch Stereotype und Ungleichgewichte unserer Gesellschaft. Außerdem sind bestimmte Sprachen und Perspektiven überrepräsentiert, vor allem englischsprachige und westliche. Im Nachtraining fließen zudem die Vorlieben der bewertenden Menschen ein. Und schließlich entsteht Schaden oft erst dadurch, dass Ausgaben ungeprüft übernommen werden.

    **Folie 3:** Ein Beispiel mit direkter Bedeutung für Prüfungen. Eine Studie von Liang und Kollegen aus dem Jahr 2023 zeigte: Mehrere gängige Detektoren stuften englische Aufsätze von Nicht-Muttersprachlern deutlich häufiger fälschlich als KI-generiert ein. Der Grund: Ein einfacherer Wortschatz wirkt für den Detektor vorhersagbar, also maschinenähnlich. Der Verdacht trifft damit gerade internationale Studierende. Detektoren eignen sich deshalb nicht als alleiniger Beleg in einem Prüfungsverfahren.

    **Folie 4:** Bias ist auch ein hervorragendes Lernthema. Lassen Sie Studierende KI-Ausgaben gezielt auf Stereotype untersuchen. Ein einfacher Einstieg: Lassen Sie ein Bild zum Begriff Professor erzeugen und diskutieren Sie, wer darauf zu sehen ist. Für Ihre eigene Arbeit gilt: Überlassen Sie Entscheidungen über Menschen, etwa über Noten, nicht der KI. Nutzen Sie Detektoren nicht als Beweis. Und lesen Sie KI-erzeugte Materialien gegen, bevor Sie sie einsetzen.

    **Folie 5:** Zum Mitnehmen: Künstliche Intelligenz ist nicht neutral. Sie übernimmt die Schieflagen ihrer Daten und kann bestimmte Gruppen benachteiligen, auch in Prüfungen. Diese Ausgaben kritisch zu prüfen ist Ihre Verantwortung und zugleich ein wertvolles Lernziel für Ihre Studierenden. Im nächsten Nugget blicken wir nach vorn: Was passiert, wenn KI nicht nur antwortet, sondern selbst handelt? Es geht um den Schritt vom Chatbot zum Agenten.


## Vom Chatbot zum Agenten

*Was KI-Agenten von Chatbots unterscheidet: Werkzeuge, eigene Arbeitsschritte, Berechtigungen.* · 5 Folien · 2:17 min

<video controls preload="none" width="100%" src="../media/3-ki-verstehen/05-chatbot-vs-agent.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/3-ki-verstehen/05-chatbot-vs-agent.vtt" default></video>

[:material-presentation: Folien ansehen](media/3-ki-verstehen/05-chatbot-vs-agent.html){ .md-button } [:material-file-pdf-box: PDF](media/3-ki-verstehen/05-chatbot-vs-agent.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Willkommen zu diesem Nugget. Bisher haben wir vor allem über Chatbots gesprochen: Sie stellen eine Frage, die KI antwortet. Inzwischen gibt es aber auch KI-Agenten. Sie können selbstständig mehrere Arbeitsschritte ausführen, zum Beispiel Dateien bearbeiten oder Programme starten. In diesem Nugget erfahren Sie, wie Agenten arbeiten und worauf Sie dabei achten sollten.

    **Folie 2:** Ein Chatbot beantwortet Ihre Frage mit Text. Was Sie damit machen, liegt bei Ihnen. Ein Agent dagegen kann Werkzeuge benutzen. Er liest und schreibt Dateien, sucht im Web oder startet Programme. So erledigt er eine Aufgabe über mehrere Schritte. Wichtig: Im Kern steckt dasselbe Sprachmodell. Das Modell schlägt einen Werkzeugaufruf vor, die Software führt ihn aus und gibt das Ergebnis an das Modell zurück.

    **Folie 3:** Agenten arbeiten in einer Schleife. Zuerst planen sie und zerlegen die Aufgabe in Teilschritte. Dann handeln sie, indem sie ein Werkzeug aufrufen, etwa um eine Datei anzulegen. Anschließend prüfen sie das Ergebnis, zum Beispiel indem sie einen Test laufen lassen. Ist etwas falsch, korrigieren sie und beginnen von vorn. Das geht so lange weiter, bis die Aufgabe erledigt ist oder der Agent Sie um eine Entscheidung bitten muss.

    **Folie 4:** So kann das aussehen. Sie geben eine Aufgabe ein, hier: Erstelle fünf Übungsaufgaben mit Musterlösung und Tests. Erstens: Der Agent legt einen Plan fest. Zweitens: Bevor er eine Datei anlegt, fragt er um Erlaubnis. Diese Berechtigungen sind zentral, denn ein Agent handelt auf Ihrem Rechner. Drittens: Er führt die Tests aus, bemerkt einen Fehler und korrigiert ihn selbst. Prüfen müssen Sie das Ergebnis am Ende trotzdem.

    **Folie 5:** Zum Mitnehmen: Ein Agent ist ein Sprachmodell, das Werkzeuge nutzt und in einer Schleife aus Planen, Handeln und Prüfen arbeitet. Das ist sehr mächtig. Vergeben Sie Berechtigungen deshalb bewusst und prüfen Sie die Ergebnisse. Die Verantwortung bleibt bei Ihnen. Damit endet der Bereich KI verstehen. Wenn Sie Agenten selbst ausprobieren möchten, finden Sie Anleitungen im Bereich Fortgeschrittene.

