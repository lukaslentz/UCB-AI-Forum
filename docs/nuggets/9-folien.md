# Folien erstellen

LaTeX Beamer oder PowerPoint, Grafiken mit TikZ und ein Beispiel aus der Vorlesung.

!!! info "Hinweis zu den Videos"
    Die Videos werden automatisch aus den Folien erzeugt und mit einer synthetischen Stimme vertont.
    Klick-für-Klick-Folien zeigen, wo vorhanden, **echte Bildschirmaufnahmen** (OpenOLAT 20.3 und Panopto, Stand November 2026), sonst schematische Darstellungen. Menübezeichnungen können je nach Version abweichen.

## LaTeX Beamer oder PowerPoint?

*Stärken beider Werkzeuge im Vergleich – mit derselben Folie in Beamer und PowerPoint.* · 5 Folien · 1:54 min

<video controls preload="none" width="100%" src="../media/9-folien/01-beamer-oder-powerpoint.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/9-folien/01-beamer-oder-powerpoint.vtt" default></video>

[:material-presentation: Folien ansehen](media/9-folien/01-beamer-oder-powerpoint.html){ .md-button } [:material-file-pdf-box: PDF](media/9-folien/01-beamer-oder-powerpoint.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** Beamer oder PowerPoint, darüber wird gern gestritten. Dabei sind beide Werkzeuge gut, sie passen nur zu unterschiedlichen Arbeitsweisen. In diesem Nugget sehen Sie dieselbe Folie in beiden Werkzeugen und eine einfache Entscheidungshilfe. Am Ende können Sie für Ihre eigene Veranstaltung begründet entscheiden, welches Werkzeug besser passt.

    **Folie 2:** Links sehen Sie eine Folie aus LaTeX Beamer, rechts dieselbe Folie in PowerPoint. Der Inhalt ist gleich: ein Definitionskasten mit der Formel für die Normalspannung und eine Skizze. Die Skizze ist in beiden Fällen dieselbe TikZ-Grafik. Der Unterschied liegt vor allem im Formelsatz und darin, wie man zu diesem Ergebnis kommt.

    **Folie 3:** Beamer punktet mit Formeln in Druckqualität, maßstäblichen Zeichnungen und einem Layout, das die Vorlage erzwingt. Weil die Quelle eine Textdatei ist, lassen sich Änderungen verfolgen und KI-Agenten können zuverlässig daran arbeiten. PowerPoint ist sofort produktiv, stark bei Bildern, Videos und Animationen, erlaubt gemeinsames Bearbeiten und prüft die Barrierefreiheit gleich mit.

    **Folie 4:** Haben Sie viele Formeln und technische Skizzen und sollen dieselben Inhalte auch in Skript, Übungsblatt und Lerneinheit erscheinen, nehmen Sie Beamer. Stehen Bilder, Videos und Animationen im Vordergrund oder arbeiten viele Personen mit, nehmen Sie PowerPoint. Und Mischformen funktionieren gut, zum Beispiel TikZ-Grafiken als Bild in PowerPoint.

    **Folie 5:** Zum Mitnehmen: Nicht das Werkzeug entscheidet, sondern Ihr Inhalt. Für Formeln und Zeichnungen spielt Beamer seine Stärken aus, für Medien und Zusammenarbeit PowerPoint. Beide Beispieldateien finden Sie zum Herunterladen auf der Seite Folien erstellen. Mischformen sind ausdrücklich erlaubt. Im nächsten Nugget geht es um Grafiken mit TikZ.


## Grafiken mit TikZ als standalone

*Eine Datei je Grafik: einmal zeichnen, als PDF, SVG und PNG in Folien, Skript, PowerPoint und SCORM verwenden.* · 5 Folien · 1:48 min

<video controls preload="none" width="100%" src="../media/9-folien/02-tikz-standalone.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/9-folien/02-tikz-standalone.vtt" default></video>

[:material-presentation: Folien ansehen](media/9-folien/02-tikz-standalone.html){ .md-button } [:material-file-pdf-box: PDF](media/9-folien/02-tikz-standalone.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** TikZ zeichnet Grafiken direkt in LaTeX, mit Koordinaten und in derselben Schrift wie der Text. In diesem Nugget lernen Sie das standalone-Prinzip kennen: Jede Grafik ist eine eigene kleine Datei, die Sie in Folien, Skript, PowerPoint und SCORM-Lerneinheiten wiederverwenden. Das spart doppelte Arbeit und sorgt für ein einheitliches Bild.

    **Folie 2:** Die Dokumentklasse standalone macht die Seite genau so groß wie die Grafik plus einem kleinen Rand. Darin steht ein TikZ-Bild, hier ein eingespannter Stab mit einer Zugkraft. Mehr braucht die Datei nicht. Jede Grafik bekommt ihre eigene Datei, und ein Fehler betrifft nur diese eine Grafik.

    **Folie 3:** Übersetzen Sie die Datei mit LuaLaTeX, dann haben Sie ein PDF für Beamer und Skript. Mit dem Poppler-Werkzeug pdftocairo wird daraus ein SVG für Webseiten und SCORM oder ein PNG für PowerPoint. Darunter sehen Sie eine Grafik aus der Vorlesung Technische Mechanik zwei, gezeichnet mit einem eigenen Paket für Mechanik-Elemente.

    **Folie 4:** Damit alle Grafiken gleich aussehen, gehören Farben und Zeichenelemente in ein gemeinsames Paket. Farbe trägt Bedeutung, zum Beispiel Kräfte immer rot und Bemaßungen grau. Zwei Schriftgrößen im Bild genügen. Und schauen Sie sich jede Grafik nach dem Übersetzen an: Überlappen Beschriftungen, zeigen die Pfeile richtig?

    **Folie 5:** Zum Mitnehmen: Jede Grafik ist eine eigene standalone-Datei. Einmal übersetzt, verwenden Sie sie als PDF, SVG oder PNG in Folien, Skript, PowerPoint und Lerneinheit. KI-Agenten schreiben solchen TikZ-Code übrigens gut, wenn Sie ihnen Ihr Stilpaket und Ihre Regeln mitgeben. Im nächsten Nugget sehen Sie ein Beispiel aus der Vorlesung.


## Beispiel: Vorlesungsfolien in Beamer

*Folien der Technischen Mechanik II: eine Quelle, feste Farblogik der Kästen, Handout zum Mitschreiben und SCORM zum Nacharbeiten.* · 5 Folien · 1:52 min

<video controls preload="none" width="100%" src="../media/9-folien/03-beispiel-tm2.mp4"><track kind="captions" srclang="de" label="Deutsch" src="../media/9-folien/03-beispiel-tm2.vtt" default></video>

[:material-presentation: Folien ansehen](media/9-folien/03-beispiel-tm2.html){ .md-button } [:material-file-pdf-box: PDF](media/9-folien/03-beispiel-tm2.pdf){ .md-button }

??? note "Sprechertext (Transkript)"
    **Folie 1:** In diesem Nugget schauen wir in echte Vorlesungsfolien, die Festigkeitslehre in Technischer Mechanik zwei am Umwelt-Campus Birkenfeld. Sie sehen, wie die Folien aufgebaut sind, welche Farblogik die Kästen haben und wie Folien, Handout und SCORM-Lerneinheit zusammenspielen. Die Folien sind vollständig in LaTeX Beamer geschrieben, alle Grafiken in TikZ.

    **Folie 2:** Links eine Folie mit Definition und Skizze, rechts ein Kasten mit den beiden Standardaufgaben Festigkeitsnachweis und Dimensionierung. Jede Folie zeigt wenig: einen Titel, einen oder zwei Kästen und eine Skizze. Der Rest der Seite bleibt frei, denn dort wird in der Vorlesung gerechnet. So bleibt die Folie übersichtlich.

    **Folie 3:** Die Kästen folgen einer festen Farblogik. Grün heißt: Das gehört in die Formelsammlung, und davon gibt es höchstens einen Kasten pro Folie. Orange steht für Begriffe, Annahmen und Rechenrezepte, Rot für typische Fehler, Blau für Aufgaben und Rechenwege. So erkennen Studierende auf einen Blick, was wofür steht.

    **Folie 4:** Aus einer Quelle entstehen drei Dinge. Die Folien für die Vorlesung, ein Handout mit Platz zum Mitschreiben und eine SCORM-Lerneinheit zum Nacharbeiten, die alles ausführlich erklärt und mit einem Test abschließt. Die Regeln dafür stehen in einer schriftlichen Anweisung. Die nutzt auch ein KI-Agent, wenn er Folien oder Lerneinheiten ergänzt. Die fachliche Kontrolle bleibt beim Dozenten.

    **Folie 5:** Zum Mitnehmen: Wenig auf der Folie, eine klare Farblogik und alles Ausführliche in der Lerneinheit. Wenn alle Ergebnisse aus einer Quelle kommen, bleiben Folien, Handout und Lerneinheit stimmig. Beispieldateien für Beamer und PowerPoint finden Sie auf der Seite Folien erstellen. Übertragen lässt sich das auf jedes Fach.

