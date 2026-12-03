# Konzept

Dieses Dokument beschreibt, wie das Forum aufgebaut ist, welche Technik dahintersteckt,
wo die Grenzen der Pilotlösung liegen und wie ein späterer Umzug auf einen Hochschulserver aussehen kann.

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

| Baustein | Zweck | Umsetzung in der Pilotphase (GitHub) | Umsetzung später (Hochschulserver) |
|---|---|---|---|
| **Startseite & Inhalte** | Orientierung | MkDocs Material, gebaut per GitHub Actions, ausgeliefert über GitHub Pages | identischer statischer Build auf beliebigem Webserver |
| **Diskussion** | Fragen, Austausch | GitHub Discussions, optional per *giscus* unter Seiten eingebettet | Discourse, Forum im LMS (OpenOLAT) oder Matrix/Mattermost |
| **Dateien** | Material tauschen | Ordner `material/` im Repository, große Dateien als Release-Anhänge oder Link auf Hochschul-Cloud | Hochschul-Cloud (z. B. Nextcloud), OpenOLAT-Ordner, Repositorium |
| **Wünsche & Anregungen** | Ideen sammeln, priorisieren | GitHub Issues mit Formular-Vorlage, Abstimmung per 👍 | Ticketsystem / Forum-Kategorie |
| **Links** | Kuratierte Linkliste | Markdown-Seite | unverändert |
| **Mitgliederliste** | Wer ist ansprechbar? | YAML-Datei, Einträge nur auf eigenen Wunsch (Pull Request oder Formular) | Nutzerprofile des Forums / SSO |
| **Wiki** | Begriffe, Grundlagen | Markdown-Seiten in diesem Projekt (versioniert, reviewbar) | unverändert |
| **Tutorials** | Kurze, einprägsame Anleitungen | Markdown mit einheitlicher Vorlage, optional kurze Videos | unverändert, Videos auf Hochschul-Videoplattform |
| **Leitfaden & OpenOLAT** | Kuratierte Orientierung | Markdown | unverändert |

## 3. Kritische Einordnung der Pilotlösung

!!! warning "GitHub Pages ist kein Forum"
    GitHub Pages liefert **nur statische Seiten** aus. Es gibt keine Anmeldung, keine Datenbank
    und keine Uploads. Alles Interaktive (Diskussion, Wünsche, Dateien) läuft daher über
    GitHub-Funktionen *neben* der Seite. Das hat Konsequenzen:

- **Hürde GitHub-Konto:** Wer mitdiskutieren will, braucht ein GitHub-Konto. Für technikferne
  Kolleg:innen ist das eine echte Einstiegshürde – genau die Zielgruppe, die man erreichen möchte.
- **Datenschutz:** GitHub ist ein US-Dienst (Microsoft). Für eine *freiwillige* Fachcommunity
  mit öffentlichen Beiträgen ist das vertretbar, für personenbezogene Daten von Studierenden,
  Prüfungsunterlagen oder interne Dokumente **nicht**. Das sollte mit dem/der Datenschutzbeauftragten
  der Hochschule abgestimmt werden, bevor aktiv geworben wird. Bereits das Aufrufen der Seite auf
  GitHub Pages überträgt IP-Adressen an GitHub; [Impressum](impressum.md) und
  [Datenschutzerklärung](datenschutz.md) sind vor Veröffentlichung erforderlich.
- **Öffentlichkeit:** Ein öffentliches Repository ist weltweit lesbar. Private Repositories
  schalten GitHub Pages im Free-Tarif nicht frei bzw. verhindern Mitarbeit Externer.
- **Dateitausch:** Git ist für Quelltext und Text gemacht, nicht für viele große Binärdateien
  (Videos, große PDFs). Dateien > 50 MB sind problematisch, > 100 MB werden abgelehnt.

**Empfehlung:** Die Pilotphase auf GitHub nutzen, um **Inhalte** (Wiki, Leitfaden, Tutorials)
aufzubauen und Struktur zu testen. Für den **echten Austausch** mit breiter Beteiligung
mittelfristig auf eine Lösung mit Hochschul-Login (Shibboleth/SSO) wechseln.

## 4. Architektur

```text
 Autor:innen ──(Markdown, Pull Request)──► GitHub-Repository
                                              │
                                    GitHub Actions (mkdocs build)
                                              │
                                              ▼
                                   statische HTML-Seite (GitHub Pages)
                                              │
      ┌───────────────────────┬───────────────┼────────────────────┐
      ▼                       ▼               ▼                    ▼
 GitHub Discussions     GitHub Issues    material/ + Releases   data/mitglieder.yml
 (Diskussion)           (Wünsche)        (Dateien)              (Mitgliederliste)
```

Alle Inhalte liegen als **Markdown** vor. Das ist die wichtigste Entscheidung für die Umzugsfähigkeit:
Markdown ist herstellerunabhängig, versionierbar und lässt sich in nahezu jedes andere System übernehmen.

## 5. Umzug auf den Hochschulserver

1. **Statischer Teil:** `mkdocs build` erzeugt den Ordner `site/`. Dieser wird 1:1 auf einen
   Webserver (Apache/nginx) kopiert. Aufwand: gering.
2. **Diskussion:** Empfohlen wird [Discourse](https://www.discourse.org/) (Open Source, SSO-fähig,
   Kategorien, Moderation) oder – wenn kein Zusatzsystem gewünscht ist – ein offener OpenOLAT-Kurs
   mit Forum. Bestehende GitHub-Diskussionen können exportiert, aber kaum automatisch migriert werden;
   realistisch ist ein „Neustart“ mit Übernahme der wichtigsten Threads als Wiki-Einträge.
3. **Dateien:** Umzug in Hochschul-Cloud oder OpenOLAT-Ordner.
4. **Mitglieder:** Über Profile im Forum mit SSO; die YAML-Liste entfällt.

!!! warning "Risiko: Supportende von Material for MkDocs"
    Material for MkDocs erreicht am 05.05.2027 das Supportende. Alternativen: Umstieg auf den
    Nachfolger *Zensical* (kompatibel zur `mkdocs.yml`) oder die eingesetzte Version einfrieren
    (feste Versionen in `requirements.txt`).

## 6. Redaktion und Moderation

- **Redaktionsteam** (2–4 Personen) prüft Pull Requests, pflegt Leitfaden und Glossar.
- **Vier-Augen-Prinzip** für Leitfaden und Rechtsthemen.
- **Aktualität:** Jede Seite trägt ein Datum „Stand“. KI-Werkzeuge ändern sich schnell –
  Tutorials sollten mindestens halbjährlich geprüft werden.
- **Verhaltenskodex:** respektvoll, keine personenbezogenen Daten Dritter, keine urheberrechtlich
  geschützten Materialien ohne Erlaubnis.
- **Lizenz:** Inhalte möglichst unter **CC BY 4.0** (siehe [OER](wiki/glossar.md#oer)).

## 7. Roadmap

- [x] Grundstruktur, Wiki, Leitfaden, OpenOLAT-Bereich, erstes Tutorial
- [x] Eigenes Repository anlegen, GitHub Pages aktivieren
- [ ] GitHub Discussions aktivieren
- [ ] Abstimmung mit Datenschutz und Rechenzentrum
- [ ] 5–10 weitere Tutorials (Prompting, Prüfungen, Feedback mit KI, lokale Modelle …)
- [ ] Erste Community-Runde (z. B. Online-Sprechstunde, monatlich)
- [ ] Entscheidung Zielplattform (Discourse vs. OpenOLAT-Forum) und Umzug
