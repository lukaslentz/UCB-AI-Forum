# Konzept

Dieses Dokument beschreibt, wie die Plattform aufgebaut ist, welche Technik dahintersteckt,
wo die Grenzen der Pilotlösung liegen und wie sie weiter ausgebaut werden kann.

## 1. Ziele und Zielgruppen

| Zielgruppe | Typisches Anliegen |
|---|---|
| Einsteiger:innen | „Ich möchte KI ausprobieren – wo fange ich an?“ |
| Fortgeschrittene Lehrende | Erfahrungen austauschen, Material teilen, Prüfungsformate weiterentwickeln |
| Didaktik/E-Learning-Teams | Leitlinien, Schulungen, OpenOLAT-Vorlagen bereitstellen |
| Studierende (optional, später) | Perspektive der Lernenden einbringen |

**Ziele:** (1) niedrigschwelliger Einstieg, (2) kuratiertes, verlässliches Wissen,
(3) lebendiger Austausch, (4) wiederverwendbare Materialien (möglichst als OER).

## 2. Bausteine

| Baustein | Zweck | Umsetzung in der Pilotphase (gitlab.rlp.net) | Umsetzung später |
|---|---|---|---|
| **Startseite & Inhalte** | Orientierung | MkDocs Material, gebaut per GitLab CI, ausgeliefert über GitLab Pages | identischer statischer Build auf beliebigem Webserver |
| **Austausch** | Fragen, Erfahrungen | vorerst kein eigener Bereich; Kontakt per E-Mail an die Redaktion | Discourse, Forum im LMS (OpenOLAT) oder Matrix/Mattermost |
| **Material** | Beispiele und Vorlagen | Ordner `material/` im Repository, von der Redaktion gepflegt | Hochschul-Cloud (z. B. Nextcloud), OpenOLAT-Ordner, Repositorium |
| **Links** | Kuratierte Linkliste | Markdown-Seite im Wiki | unverändert |
| **Wiki** | Begriffe, Grundlagen | Markdown-Seiten in diesem Projekt (versioniert, reviewbar) | unverändert |
| **Tutorials** | Kurze, einprägsame Anleitungen | Markdown mit einheitlicher Vorlage, optional kurze Videos | unverändert, Videos auf Hochschul-Videoplattform |
| **Leitfaden & OpenOLAT** | Kuratierte Orientierung | Markdown | unverändert |

## 3. Kritische Einordnung der Pilotlösung

!!! warning "Eine statische Seite, kein Forum"
    GitLab Pages liefert **nur statische Seiten** aus. Es gibt keine Anmeldung, keine Datenbank
    und keine Uploads. Einen Austauschbereich hat die Seite deshalb in der Pilotphase nicht. Das hat Konsequenzen:

- **Kein Austausch auf der Seite:** Rückmeldungen, Wünsche und Material laufen vorerst per E-Mail über die
  Redaktion. Das ist niedrigschwellig, aber nicht öffentlich und skaliert nicht.
- **Mitschreiben nur mit Konto:** Direkt im Projekt ändern (Merge Request) kann nur, wer sich über
  login.rlp.net anmelden kann, also Angehörige der rheinland-pfälzischen Hochschulen. Alle anderen schicken
  Vorschläge an die Redaktion.
- **Datenschutz:** gitlab.rlp.net betreibt das Zentrum für Datenverarbeitung (ZDV) der Johannes
  Gutenberg-Universität Mainz für die Rechenzentrumsallianz Rheinland-Pfalz. Betrieben wird der Dienst also von einer
  Hochschule in Rheinland-Pfalz; Serverstandort und Vertragsgrundlage sind mit dem ZDV zu klären. Beim Aufruf der Seite verarbeitet der Betreiber trotzdem IP-Adressen;
  [Impressum](impressum.md) und [Datenschutzerklärung](datenschutz.md) sind vor Veröffentlichung erforderlich.
- **Öffentlichkeit:** Projekt und Seite sind öffentlich und weltweit lesbar. Keine internen Dokumente,
  Prüfungsunterlagen oder personenbezogenen Daten von Studierenden ins Repository.
- **Dateitausch:** Git ist für Quelltext und Text gemacht, nicht für viele große Binärdateien
  (Videos, große PDFs). Große Dateien gehören in die Hochschul-Cloud oder auf die Videoplattform.

**Empfehlung:** Die Pilotphase nutzen, um **Inhalte** (Wiki, Leitfaden, Tutorials, Nuggets) aufzubauen und
die Struktur zu testen. Für den **echten Austausch** mit breiter Beteiligung mittelfristig eine Plattform mit
Hochschul-Login (Shibboleth/SSO) wählen.

## 4. Architektur

```text
 Autor:innen ──(Markdown, Merge Request)──► Projekt auf gitlab.rlp.net
                                                  │
                                       GitLab CI (mkdocs build)
                                                  │
                                                  ▼
                                    statische HTML-Seite (GitLab Pages)

 Rückmeldungen, Wünsche, Material ──(E-Mail)──► Redaktion
```

Alle Inhalte liegen als **Markdown** vor. Das ist die wichtigste Entscheidung für die Umzugsfähigkeit:
Markdown ist herstellerunabhängig, versionierbar und lässt sich in nahezu jedes andere System übernehmen.
Die Pilotphase lief zunächst auf GitHub Pages und ist im Dezember 2026 auf gitlab.rlp.net umgezogen.

## 5. Weiterer Ausbau

1. **Statischer Teil:** `mkdocs build` erzeugt den Ordner `site/`. Dieser lässt sich 1:1 auf jeden
   Webserver (Apache/nginx) kopieren, falls die Seite einmal von GitLab Pages wegzieht. Aufwand: gering.
2. **Austausch:** Empfohlen wird [Discourse](https://www.discourse.org/) (Open Source, SSO-fähig,
   Kategorien, Moderation) oder – wenn kein Zusatzsystem gewünscht ist – ein offener OpenOLAT-Kurs
   mit Forum.
3. **Material:** Umzug großer oder vieler Dateien in Hochschul-Cloud oder OpenOLAT-Ordner.
4. **Mitwirkende:** Über Profile im Forum mit SSO, sobald es eines gibt.

!!! warning "Risiko: Supportende von Material for MkDocs"
    Material for MkDocs erreicht am 05.05.2027 das Supportende. Alternativen: Umstieg auf den
    Nachfolger *Zensical* (kompatibel zur `mkdocs.yml`) oder die eingesetzte Version einfrieren
    (feste Versionen in `requirements.txt`).

## 6. Redaktion und Moderation

- **Redaktionsteam** (2–4 Personen) prüft Merge Requests und Zuschriften, pflegt Leitfaden und Glossar.
- **Vier-Augen-Prinzip** für Leitfaden und Rechtsthemen.
- **Aktualität:** Jede Seite trägt ein Datum „Stand“. KI-Werkzeuge ändern sich schnell –
  Tutorials sollten mindestens halbjährlich geprüft werden.
- **Verhaltenskodex:** respektvoll, keine personenbezogenen Daten Dritter, keine urheberrechtlich
  geschützten Materialien ohne Erlaubnis.
- **Lizenz:** Inhalte möglichst unter **CC BY 4.0** (siehe [OER](wiki/glossar.md#oer)).

## 7. Roadmap

- [x] Grundstruktur, Wiki, Leitfaden, OpenOLAT-Bereich, erstes Tutorial
- [x] Eigenes Repository anlegen, Seite veröffentlichen (zuerst GitHub Pages)
- [x] Umzug auf gitlab.rlp.net (GitLab Pages)
- [ ] Abstimmung mit Datenschutz und Rechenzentrum
- [ ] 5–10 weitere Tutorials (Prompting, Prüfungen, Feedback mit KI, lokale Modelle …)
- [ ] Erste Community-Runde (z. B. Online-Sprechstunde, monatlich)
- [ ] Entscheidung über eine Austauschplattform (Discourse vs. OpenOLAT-Forum)
