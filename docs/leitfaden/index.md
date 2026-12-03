# Leitfaden: KI in der Lehre

Ein kompakter Leitfaden für Lehrende. Er ersetzt **keine Rechtsberatung** und keine hochschuleigenen
Regelungen – prüfen Sie immer die KI-Leitlinie, Prüfungsordnung und Datenschutzvorgaben Ihrer Hochschule.
Vollständige Literaturangaben: [Literatur](literatur.md).

*Stand: November 2026*

!!! abstract "Die zehn Kernempfehlungen auf einen Blick"
    1. **Vom Lernziel her denken**, nicht vom Werkzeug.
    2. **Transparente Regeln** pro Veranstaltung: Was ist erlaubt, was nicht, wie wird dokumentiert?
    3. **Keine personenbezogenen Daten** in nicht freigegebene KI-Dienste.
    4. **Prüfungen überprüfen**: Prüft das Format noch das, was es prüfen soll?
    5. **Keine KI-Detektoren** als Beweismittel.
    6. **KI als Tutor mit Leitplanken**, nicht als Lösungsautomat.
    7. **KI-Kompetenz** der Studierenden explizit fördern – sie ist selbst Lernziel.
    8. **Chancengleichheit** sichern: Zugang zu Werkzeugen für alle.
    9. **Eigene Kompetenz** aufbauen und Erfahrungen teilen.
    10. **Regelmäßig nachjustieren** – Technik und Rechtslage ändern sich schnell.

---

## 1. Grundhaltung { #grundhaltung }

Generative KI ist im Studium bereits Realität. Ein pauschales Verbot ist kaum durchsetzbar und
bereitet Studierende schlecht auf eine Berufswelt vor, in der diese Werkzeuge selbstverständlich sind.
Ein unreflektierter Einsatz kann aber das Lernen beeinträchtigen: In einem Feldexperiment mit rund
tausend Schüler:innen verbesserte uneingeschränkter Zugang zu GPT-4 die Leistung in Übungen, verschlechterte
aber die Leistung in anschließenden Prüfungen ohne KI; eine Variante mit didaktischen Leitplanken
milderte diesen Effekt weitgehend ab [Bastani et al., 2025]. Auch in Wissensarbeit zeigt sich ein
„zerklüftetes“ Leistungsprofil: KI hilft bei manchen Aufgaben deutlich und verschlechtert bei anderen
die Ergebnisse [Dell'Acqua et al., 2023].

**Konsequenz:** Weder Verbot noch Laissez-faire, sondern **gestalteter Einsatz** entlang der Lernziele
[UNESCO, 2023; Kasneci et al., 2023].

## 2. Rechtlicher Rahmen { #recht }

- **EU-KI-Verordnung (AI Act):** Die Verordnung (EU) 2024/1689 [EU, 2024] wurde durch die
  Verordnung (EU) 2026/1744 („Digital Omnibus on AI“, in Kraft seit 27. Juli 2026) geändert [EU, 2026].
    - **KI-Kompetenz (Art. 4):** Die Pflicht gilt seit 2. Februar 2025 und besteht weiter. Seit der
      Änderung im Juli 2026 müssen Anbieter und Betreiber – also z. B. Hochschulen, die KI-Systeme beruflich einsetzen – **Maßnahmen zur
      Förderung der KI-Kompetenz** ihres Personals ergreifen; ein bestimmtes Kompetenzniveau muss nicht
      garantiert werden.
    - **Verbotene Emotionserkennung (Art. 5 Abs. 1 lit. f):** Seit 2. Februar 2025 ist es verboten, KI-Systeme
      einzusetzen, die aus biometrischen Daten (z. B. Mimik, Stimme, Körpersignalen) Emotionen oder Absichten
      von Personen in Bildungseinrichtungen ableiten (Ausnahmen nur aus medizinischen oder Sicherheitsgründen).
      Das betrifft z. B. Werkzeuge, die per Kamera oder Mikrofon „Aufmerksamkeit“, Langeweile oder Stress von
      Studierenden in Online-Prüfungen und Online-Lehre messen. Textbasierte Stimmungsanalysen (z. B. von
      Evaluationskommentaren) fallen nicht unter dieses Verbot, wohl aber unter den Datenschutz.
    - **Hochrisiko-Systeme (Anhang III Nr. 3):** Als hochriskant gelten KI-Systeme, die (a) über Zugang
      oder Zulassung zu Bildungseinrichtungen entscheiden oder Personen diesen zuweisen, (b) Lernergebnisse bewerten – auch wenn
      diese Ergebnisse zur Steuerung von Lernprozessen genutzt werden –, (c) das angemessene
      Bildungsniveau bestimmen, das eine Person erhalten soll oder zu dem sie Zugang erhält, oder
      (d) Prüfungen auf unzulässiges Verhalten von Studierenden überwachen. Die zugehörigen Pflichten,
      u. a. wirksame **menschliche Aufsicht** (Art. 14, Art. 26), gelten nach dem Omnibus
      **ab 2. Dezember 2027**.
    - **Für den Alltag heißt das:** Der AI Act verbietet KI-gestützte Bewertung nicht, knüpft aber
      Pflichten daran. Setzen Sie für Bewertung nur von der Hochschule **freigegebene Systeme** ein;
      die Bewertungsentscheidung verantworten die Prüfenden.
- **Prüfungsrecht:** Ob und wie KI in Prüfungen erlaubt ist, regeln Prüfungsordnung und
  Aufgabenstellung. Fehlt eine Regel, entsteht Rechtsunsicherheit – für beide Seiten.
  Grundlegende Einordnung: [Salden & Leschke, 2023].
- **Urheberrecht:** Rein KI-generierte Ergebnisse sind mangels menschlicher „persönlicher geistiger
  Schöpfung“ (§ 2 Abs. 2 UrhG) in der Regel nicht geschützt. Das Hochladen geschützter Werke –
  Lehrbuchkapitel, aber auch Haus- und Abschlussarbeiten von Studierenden – in externe KI-Dienste ist
  eine Vervielfältigung, die von den Schranken für die Lehre (§ 60a UrhG) nicht ohne Weiteres gedeckt
  ist; nutzen Sie dafür nur freigegebene Dienste oder holen Sie die Einwilligung ein
  [Salden & Leschke, 2023]. Das Offenlegen von KI-Nutzung ist gute Praxis, aber keine urheberrechtliche Pflicht.
- **Hochschulleitlinien:** Viele Hochschulen haben inzwischen KI-Leitlinien; einen vergleichenden
  Überblick über ausgewählte Leitlinien bieten [HFD, 2024; HFD, 2026].

## 3. Datenschutz und Datensouveränität { #datenschutz }

- Keine **personenbezogenen Daten** (Namen, Matrikelnummern, Noten, Studierendentexte mit Personenbezug)
  in KI-Dienste, die nicht von der Hochschule geprüft und freigegeben sind. Eine Freigabe setzt u. a.
  einen Auftragsverarbeitungsvertrag (Vertrag, der den Anbieter an die Weisungen der Hochschule bindet),
  eine Rechtsgrundlage und ggf. Regeln für die Datenübermittlung außerhalb der EU voraus – fragen Sie im
  Zweifel Ihre:n Datenschutzbeauftragte:n.
- **Bevorzugt** hochschulseitig bereitgestellte Zugänge nutzen (z. B. über Landeslösungen oder
  Hochschul-Gateways), bei denen Daten nicht zum Training verwendet werden.
- Studierende dürfen **nicht verpflichtet** werden, private Konten bei kommerziellen Anbietern anzulegen
  oder persönliche Daten preiszugeben; es braucht eine gleichwertige Alternative.
- Für sensible Daten: [lokale Modelle](../wiki/glossar.md#lokale-modelle) prüfen.

## 4. Didaktische Gestaltung { #didaktik }

### 4.1 Vom Lernziel her denken
Nach dem Prinzip des [Constructive Alignment](../wiki/glossar.md#constructive-alignment) [Biggs & Tang, 2011]
lautet die Leitfrage: *Welche Kompetenz sollen Studierende erwerben – und hilft oder schadet KI dabei?*
Wer Programmieren lernen soll, braucht anfangs vielleicht Phasen ohne Codegenerator; wer
Softwareprojekte managen soll, sollte gerade den Umgang mit KI-Agenten lernen.

### 4.2 Bewährte Einsatzmuster
Mollick & Mollick [2023] beschreiben sieben Rollen, in denen KI Lernen unterstützen kann – u. a. als
**Tutor, Coach, Mentor (Feedback), Teamkollege, Simulator, Studierender (dem man etwas erklärt)** und **Werkzeug**.
Praxisbeispiele:

| Muster | Beispiel | Achten auf |
|---|---|---|
| Sokratischer Tutor | KI stellt Rückfragen statt Lösungen zu liefern | Systemprompt mit klaren Regeln |
| Feedback auf Entwürfe | Studierende holen KI-Feedback, überarbeiten, reflektieren | Feedbackkriterien vorgeben |
| Fehler finden | KI-Antwort mit eingebauten Fehlern analysieren | fördert kritisches Prüfen |
| Rollenspiel/Simulation | Kundengespräch, Patientenanamnese, Verhandlung | realistische Szenarien |
| Lehrende als Nutzer:innen | Aufgabenvarianten, Beispiele, Quizfragen erzeugen | fachlich prüfen! |

### 4.3 KI-Kompetenz als Lernziel
Studierende sollen lernen, KI-Ergebnisse zu prüfen, Grenzen zu kennen ([Halluzination](../wiki/glossar.md#halluzination),
[Bias](../wiki/glossar.md#bias)) und Nutzung zu dokumentieren [UNESCO, 2023; UNESCO, 2024; Redecker, 2017].

## 5. Prüfungen { #pruefungen }

- **Formate überprüfen:** Hausarbeiten und Online-Tests ohne Aufsicht sind besonders betroffen.
  Optionen: mündliche Anteile, Prozessdokumentation (Portfolio), Präsentationen mit Verteidigung,
  Aufgaben mit KI-Nutzung *als Gegenstand*.
- **Erlaubnisstufen klar kommunizieren**, z. B. nach der *AI Assessment Scale* von „keine KI“ bis
  „volle KI-Nutzung“ [Perkins et al., 2024a].
- **Eigenständigkeitserklärung anpassen:** erlaubte Hilfsmittel und Dokumentationspflicht (z. B. Prompts im Anhang).
- **Keine KI-Detektoren als Beweis:** Tests zeigen, dass diese weder genau noch zuverlässig sind
  [Weber-Wulff et al., 2023] und nicht-muttersprachliche Texte systematisch häufiger fälschlich als
  KI-generiert einstufen [Liang et al., 2023].
- **Bei Verdacht:** Indizien dokumentieren (z. B. erfundene Quellen, Bruch zu früheren Leistungen),
  Studierende anhören (z. B. Gespräch über Inhalt und Entstehung der Arbeit) und das in der
  Prüfungsordnung vorgesehene Verfahren über den Prüfungsausschuss einhalten. Die Beweislast liegt bei
  der Hochschule; Gerichte haben bei KI-Verdacht aber einen Anscheinsbeweis aus mehreren typischen Indizien
  anerkannt (VG München, Beschl. v. 28.11.2023 – M 3 E 23.4371). Umso wichtiger sind sorgfältig dokumentierte
  Indizien und eine ordnungsgemäße Anhörung.
- **KI-gestützte Bewertung** ist nicht verboten, aber ein Hochrisiko-Einsatz (Anhang III Nr. 3 AI Act;
  Pflichten wie menschliche Aufsicht ab 2. Dezember 2027): nur von der Hochschule freigegebene Systeme
  nutzen, die Bewertungsentscheidung verantworten die Prüfenden ([Rechtlicher Rahmen](#recht)).
- **Keine Emotionserkennung:** KI-gestützte „Aufmerksamkeitsmessung“ oder Emotionsanalyse anhand
  von Mimik, Stimme o. Ä. in (Online-)Prüfungen ist seit 2. Februar 2025 verboten (Art. 5 Abs. 1 lit. f AI Act).

## 6. Transparenz und Kommunikation { #transparenz }

- In jeder Veranstaltung zu Beginn **schriftlich** festhalten: erlaubt / erlaubt mit Kennzeichnung / nicht erlaubt –
  getrennt nach Lernphase und Prüfung. (Vorlage im [OpenOLAT-Bereich](../openolat/vorlage.md).)
- Eigenen KI-Einsatz als Lehrende:r **offenlegen** (z. B. „Aufgaben mit KI-Unterstützung erstellt und geprüft“).
- Mit Studierenden über Chancen und Risiken **sprechen** – Regeln werden eher akzeptiert, wenn sie begründet sind.

## 7. Ethik, Fairness, Nachhaltigkeit { #ethik }

- **Chancengleichheit:** Bezahlversionen sind leistungsfähiger. Wer KI erlaubt, sollte gleichwertigen Zugang ermöglichen.
- **Bias und Repräsentation** thematisieren [Bender et al., 2021].
- **Ressourcenverbrauch:** KI-Nutzung verbraucht Energie und Wasser; sparsamer, zielgerichteter Einsatz ist Teil von Verantwortung.
- Leitfragen der EU-Kommission für Lehrende helfen bei der Reflexion [Europäische Kommission, 2022; 2026].

## 8. Eigene Kompetenz aufbauen { #kompetenz }

1. Selbst ausprobieren – mit eigenen Materialien, nicht mit Studierendendaten.
2. Klein anfangen: **eine** Veranstaltung, **ein** Einsatzszenario, danach auswerten.
3. Erfahrungen mit Kolleg:innen teilen, z. B. im eigenen Fachbereich oder in Netzwerken wie dem [Hochschulforum Digitalisierung](https://hochschulforumdigitalisierung.de/).
4. Weiterbildung, z. B. [KI-Campus](https://ki-campus.org/), und die [Tutorials](../tutorials/index.md) dieser Seite.

!!! question "Kritische Selbstprüfung vor dem Einsatz"
    - Welches Lernziel unterstützt der KI-Einsatz konkret?
    - Was lernen Studierende *nicht* mehr, wenn KI diesen Schritt übernimmt – ist das in Ordnung?
    - Sind Datenschutz und Zugang für alle geklärt?
    - Ist die Prüfung noch valide?
    - Wie und wann werte ich aus, ob es funktioniert hat?
