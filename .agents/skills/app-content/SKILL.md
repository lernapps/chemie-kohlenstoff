---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

## Curriculum

Keine Klassenstufe in Texten. Orientierung ist die Lernlandkarte Chemie (`map/chemie.yaml` in lernapps/apps, `https://lernapps.net/apps/map/chemie/`), Strang `chemie/stoffe-und-teilchen`; Auftrag: lernapps/apps#423. Kein Lehrplan.

## Competencies

Kapitel `ketten`: `kohlenwasserstoffe-alkane` (Ich kann Alkane mit Molekülformel und Strukturformel darstellen und ihre homologe Reihe benennen.), `kunststoffe` (Ich kann Eigenschaften und Verwendung von Kunststoffen mit ihrem Bau aus Makromolekülen begründen.), dazu `eigenschaften-organischer-stoffe` auf der Seite `siedetemperatur`.
Kapitel `gruppen`: `funktionelle-gruppen-und-stoffklassen` (Ich kann organische Stoffe an ihrer funktionellen Gruppe einer Stoffklasse zuordnen, etwa Alkanole.), `eigenschaften-organischer-stoffe` (Ich kann Siedetemperatur und Löslichkeit organischer Stoffe mit ihrer Molekülstruktur und den Wechselwirkungen zwischen den Molekülen erklären.).
Seiten, Dateien und Übungs-IDs: Tabelle in `.vibe/plans/01-chemie-kohlenstoff.md`; Gebaut: `ketten/das-brauchst-du` (self-test) und die Musterseite `ketten/alkane` mit den Übungen `beobachtung-oel`, `fehler-butan`, `name-formel`, `geknickte-kette`, `h-atome`, `c-atome`.

## Content structure

Seite: Ziel („danach kannst du …“) → Versuch („Das siehst du“, dann „So erklärst du es“) → Modell (Baukasten: kleine Geschichte, „Das siehst du, das bedienst du“) → Merke → Abschnitt `uebung` → nächster Schritt. Abschnitts-IDs auf allen Seiten gleich: `versuch`, `modell`, `merke`, `uebung`. Wiederholungsseite (`recap`) je Kapitel, kurz, ohne Neues.

## Terminology

Deutsch zuerst, Englisch vollständig; „du“/„you“. Regeln, Abschnitt 2 (`git show origin/vorgaben:konzepte/epic/regeln.md`): Siedetemperatur (nicht Siedepunkt), Schmelztemperatur, Ausgangsstoffe, „Wasser-Molekül“ für das Teilchen. Fachwörter je Seite kurz erklären, einmal als `definition`.

## Exercise patterns

Aufgabenregeln: Plan, „Content method“. Muster: Formel aus Kettenlänge (`generated` aus `src/data/molekuele.yaml`), Name ↔ Formel (`matching`), Siedetemperaturen ordnen (`ordering`, Optionen ohne Zahlen), Fehler finden (`single-choice`), Beobachtung von Deutung trennen (`multiple-choice`).

## Figures

Komponente `MolekuelBaukasten` (Plan); eigene SVG in `src/images/`; `VersuchAnzeige` (C-02, Kopie mit zweiter Schicht `inhalt.oben`). Marke über jedem Bild: Stoff grün, Teilchen blau, Formel violett, immer mit Wort. Atomfarben aus `konzepte/daten/elementfarben.yaml`, immer mit Symbol. `alt` und `caption` verraten keine Antwort.

## Sources

Lernlandkarte; Stoffwerte aus `konzepte/daten/stoffe.yaml` (vor Nutzung an der Quelle prüfen) und PubChem; Gefahren aus Sicherheitsdatenblättern, ECHA oder RiSU (nie `gestis-api.dguv.de` oder fremde Token). Geöffnete Quellen und Beleg je Versuch: Plan, „Notes“. Nur Geöffnetes nennen, Unbelegtes als „ungeprüft“ markieren. Keine Lernendendaten.

## Adding a chapter or round

1. Ordner `src/<kapitel>/` mit `chapter.yaml`, in `chapters` von `src/app.yaml` eintragen. 2. Wiederholung, dann Seiten nach „Content structure“. 3. Daten in `src/data/`. 4. `npx vp build`, `npx vp check --fix`, `npx --no -- lernapps check`. 5. Diese Datei und den Plan nachführen, committen.

## Rules learned from mistakes

None yet.
