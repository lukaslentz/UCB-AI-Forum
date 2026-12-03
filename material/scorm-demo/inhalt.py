# Inhalt des Beispielpakets – nur Daten, kein Layout.
# Layout, Skripte und SCORM-Anbindung kommen aus vorlage/ – dadurch sieht jedes Paket gleich aus.
# Gebaut wird mit:  python build.py
{
'titel': 'Demo: Normalspannung im Zugstab',
'kurz': r'Beispielpaket von „KI in der Lehre“: Inhalt mit Grafik und Video, danach ein Test mit '
        r'ausgelosten Zahlenwerten. Bestanden ab 80 Prozent.',
'bestehen': 0.8,          # Punkteschwelle im Paket (zusätzlich in OpenOLAT einstellbar)

'seiten': [
  {'titel': 'Normalspannung', 'bloecke': [
    ('p', r'Wirkt die Schnittkraft senkrecht auf die Schnittfläche und ist sie gleichmäßig '
          r'über diese verteilt, so ist die Normalspannung der Quotient aus Normalkraft und '
          r'Querschnittsfläche.'),
    ('formel', r'<var>&sigma;</var> = <var>N</var> / <var>A</var>'),
    ('bild', 'zugstab.svg', r'Zugstab mit Normalkraft N und Querschnittsfläche A. Die Grafik ist '
                            r'mit TikZ als standalone-Dokument gezeichnet und als SVG eingebunden.'),
    ('box', 'merk', 'Einheit', r'1 N/mm<sup>2</sup> = 1 MPa. Kräfte in N, Flächen in mm<sup>2</sup> einsetzen.'),
  ]},
  {'titel': 'Video: Belastung und Beanspruchung', 'bloecke': [
    ('p', r'Videos liegen als MP4-Datei im Paket und laufen ohne Internetverbindung. '
          r'Alternativ lässt sich ein Video aus der Medienplattform (z. B. Panopto) per '
          r'<code>iframe</code> einbetten – dann braucht das Paket eine Verbindung.'),
    ('video', 'zugstab.mp4', r'Kurze Animation: Die Zugkraft wächst, die Spannung im Stab steigt linear mit.'),
  ]},
  {'titel': 'Festigkeitsnachweis', 'bloecke': [
    ('p', r'Beim Festigkeitsnachweis ist der Querschnitt gegeben. Die vorhandene Spannung wird '
          r'mit der zulässigen verglichen; der Auslastungsgrad zeigt, wie viel Reserve bleibt.'),
    ('formel', r'<var>&eta;</var> = |<var>&sigma;</var>| / <var>&sigma;</var><sub>zul</sub> &le; 1'),
    ('box', 'warn', 'Grenzen', r'<var>&sigma;</var> = <var>N</var>/<var>A</var> gilt nur fern von Kerben, '
                               r'Lasteinleitungen und Querschnittssprüngen.'),
  ]},
],

# Test: Auswahlfragen (aus den Kontrollfragen der Folien) und Zahlenaufgaben mit ausgelosten Werten
'test': [
  {'typ': 'mc', 'f': r'Wodurch unterscheiden sich Normal- und Schubspannung?',
   'o': [r'Die Normalspannung wirkt senkrecht zur Schnittfläche, die Schubspannung tangential in ihr.',
         r'Die Normalspannung tritt nur bei Druck auf, die Schubspannung nur bei Zug.',
         r'Beide wirken senkrecht, unterscheiden sich aber im Vorzeichen.',
         r'Die Schubspannung ist immer halb so groß wie die Normalspannung.'],
   'r': 0, 'fb': r'Normalspannung senkrecht, Schubspannung tangential zur Schnittfläche.'},
  {'typ': 'mca', 'f': r'Unter welchen Voraussetzungen darf <var>&sigma;</var> = <var>N</var>/<var>A</var> verwendet werden? (mehrere richtig)',
   'o': [r'Die Spannung ist gleichmäßig über den Querschnitt verteilt.',
         r'Die Schnittkraft wirkt senkrecht zur Schnittfläche.',
         r'Direkt an einer Bohrung.',
         r'Der Querschnitt ist weit genug von Lasteinleitung und Kerben entfernt.'],
   'r': [0, 1, 3], 'fb': r'An Kerben und Bohrungen treten Spannungsspitzen auf – dort gilt die einfache Formel nicht.'},
  {'typ': 'num',
   'werte': {'F': [20, 30, 40, 50, 60], 'b': [20, 25, 30], 't': [5, 6, 8, 10]},
   'abgeleitet': {'A': 'b*t', 'sig': 'F*1000/A'},
   'bedingung': 'sig>=60 && sig<=400',
   'f': r'Ein Flachstab (Breite <var>b</var> = {b} mm, Dicke <var>t</var> = {t} mm) wird mit <var>F</var> = {F} kN gezogen. '
        r'Wie groß ist die Normalspannung?',
   'a': 'sig', 'tol': 0.01, 'e': 'MPa',
   'fb': r'<var>A</var> = {b}&middot;{t} = {A:0} mm<sup>2</sup>, &sigma; = {F}&middot;1000/{A:0} = {sig:1} MPa.'},
  {'typ': 'num',
   'werte': {'F': [40, 60, 80, 100], 'sz': [120, 140, 160], 'b': [30, 40, 50]},
   'abgeleitet': {'t': 'F*1000/(sz*b)'},
   'bedingung': 't>=4 && t<=25',
   'f': r'Welche Dicke <var>t</var><sub>min</sub> braucht ein Flachstab der Breite <var>b</var> = {b} mm bei '
        r'<var>F</var> = {F} kN, wenn <var>&sigma;</var><sub>zul</sub> = {sz} MPa?',
   'a': 't', 'tol': 0.02, 'e': 'mm',
   'fb': r'<var>A</var><sub>erf</sub> = {F}&middot;1000/{sz}, also <var>t</var><sub>min</sub> = <var>A</var><sub>erf</sub>/{b} = {t:2} mm.'},
  {'typ': 'mc', 'f': r'Ein Stab hat den Auslastungsgrad <var>&eta;</var> = 1,15. Was bedeutet das?',
   'o': [r'Die zulässige Spannung ist um 15 % überschritten – der Nachweis ist nicht erfüllt.',
         r'Es bleiben 15 % Reserve.',
         r'Der Stab ist zu 15 % ausgelastet.',
         r'Die Spannung ist um 15 % kleiner als zulässig.'],
   'r': 0, 'fb': r'&eta; &gt; 1 heißt: vorhandene Spannung größer als die zulässige.'},
],
}
