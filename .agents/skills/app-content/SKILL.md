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
Seiten, Dateien und Übungs-IDs: Tabelle in `.vibe/plans/01-chemie-kohlenstoff.md`; Gebaut: Kapitel `ketten` ganz (`das-brauchst-du`, Musterseite `alkane`, `verzweigungen`, `siedetemperatur`, `kunststoffe`, `kunststoffe-eigenschaften`). Kapitel `gruppen` ganz (`das-brauchst-du`, `alkohole`, `stoffklassen`, `loeslichkeit`, `vergleich`). Vorlage für neue Seiten ist `ketten/alkane`.

## Content structure

Seite: Ziel („danach kannst du …“) → Versuch (`VersuchAnzeige`; vor den Schritten eine Vermutung in der Prop `vermutung`, ohne Bewertung; „So erklärst du es“ steht in ihrer Prop `deutung` und erscheint erst nach dem letzten Schritt) → Modell (Baukasten: kleine Geschichte, „Das siehst du, das bedienst du“) → Merke → Abschnitt `uebung` → nächster Schritt. Abschnitts-IDs auf allen Seiten gleich: `versuch`, `modell`, `merke`, `uebung`. Wiederholungsseite (`recap`) je Kapitel, kurz, ohne Neues.

Einstieg (erster Textblock jeder Lernseite; Regel: `git show origin/vorgaben:konzepte/epic/einstieg.md`, Regeln Nachtrag 4): erst abholen, dann Thema. Welt → Rolle → Ding → Frage, danach im zweiten Absatz das Lernziel. Das Labor (Welt und Rolle) führt `ketten/alkane` ein, mit dem einzigen „Stell dir vor“. Jede weitere Lernseite beginnt mit ihrem Ding aus dem Alltag, jede anders, nie mit derselben Formel (wer nacheinander liest, überspringt sie). Das Labor nur nennen, wo es zum Versuch passt, und jedes Mal anders. Ein Gedanke je Satz, höchstens etwa 15 Wörter. Ein neues Wort bekommt einen eigenen Satz, keinen Einschub; höchstens zwei neue Wörter. Der Einstieg verrät kein Ergebnis einer Vermutung. Wiederholungsseiten (`recap`) bekommen keine Welt und keine Rolle. Gefahrenhinweise bleiben beim Versuch.

## Terminology

Deutsch zuerst, Englisch vollständig; „du“/„you“. Regeln, Abschnitt 2 (`git show origin/vorgaben:konzepte/epic/regeln.md`): Siedetemperatur (nicht Siedepunkt), Schmelztemperatur, Ausgangsstoffe, „Wasser-Molekül“ für das Teilchen. Fachwörter je Seite kurz erklären, einmal als `definition`.

## Exercise patterns

Aufgabenregeln: Plan, „Content method“. Muster: Formel aus Kettenlänge, Name aus Halbstrukturformel, Schritte in der homologen Reihe (`generated`, Daten in `src/data/`), Zuordnen (`matching`), Siedetemperaturen ordnen (`ordering`, Optionen ohne Zahlen), Fehler finden (`single-choice`), richtige Strukturformel unter Zeichnungen mit typischen Fehlern wählen (`alkane`, `butan-zeichnungen-*.svg`), Beobachtung von Deutung trennen (`multiple-choice`).

Jedes Kapitel beginnt mit einfachen, nicht trivialen Übungen und endet mit schwierigeren (mehrere Schritte, neue Stoffe, Begründen; IDs `kapitel-…` auf der letzten Seite; Regeln, Nachtrag 3).

## Figures

Komponente `MolekuelBaukasten` (Plan); eigene SVG in `src/images/`; `VersuchAnzeige` (C-02, Kopie von `konzepte/komponenten/C-02`; eigene Änderungen im Kopf von `VersuchAnzeige.ts`, bei neuem Stand der Vorlage wieder einpflegen). Nachweis der Sicherheitszeichen: `nachweis.yaml` im Wurzelordner (der Build lässt in `src/` keine zu). Marke über jedem Bild: Stoff grün, Teilchen blau, Formel violett, immer mit Wort. Atomfarben aus `konzepte/daten/elementfarben.yaml`, immer mit Symbol. `alt` und `caption` verraten keine Antwort.

## Sources

Lernlandkarte; Stoffwerte aus `konzepte/daten/stoffe.yaml` (vor Nutzung an der Quelle prüfen) und PubChem; Gefahren aus Sicherheitsdatenblättern, ECHA oder RiSU (nie `gestis-api.dguv.de` oder fremde Token). Geöffnete Quellen und Beleg je Versuch: Plan, „Notes“. Nur Geöffnetes nennen, Unbelegtes als „ungeprüft“ markieren. Keine Lernendendaten.

## Adding a chapter or round

1. Ordner `src/<kapitel>/` mit `chapter.yaml`, in `chapters` von `src/app.yaml` eintragen. 2. Wiederholung, dann Seiten nach „Content structure“. 3. Daten in `src/data/`. 4. `npx vp build`, `npx vp check --fix`, `npx --no -- lernapps check`. 5. 1 bis 3 ihrer Übungen in `selfAssessment` der `chapter.yaml` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt. 6. Diese Datei und den Plan nachführen, committen.

## Rules learned from mistakes

- Keine Aufgabe durch Ablesen oder Abschreiben: was in Versuchssatz, Tabelle oder Merke wörtlich steht, wird nicht gefragt. Frag an neuem Fall (andere Stoffe, längere Kette, Halbstrukturformel, Fehler einer Person).
- Jeder Teil des Ziels wird geübt (benennen **und** homologe Reihe), nicht nur das Rechnen.
- Versuch vor Erklärung: nichts Erklärendes sichtbar, bevor die Schritte durch sind.
- Auch Einstieg und Sicherheitssätze verraten die Vermutung nicht; alle Vermutungen sind gleich gebaut (keine als einzige abgewogen oder begründet).
- Ordnen: die gefragte Richtung wechseln, sonst steht ein Stofftyp immer am Ende (`data/loeslich.yaml`, Feld `frage`).
- Giftige Stoffe (Methanol, Glykol) bekommen dort, wo die App sie nennt, einen Satz mit Gefahr.
- Die richtige Option steht je Frage an anderer Stelle (die Seite mischt nicht).
- Jede `generated`-Übung hat einen naiven Löser in `test/naiv.ts`; `test/generatoren.test.ts` prüft 67 Seeds (≥ 70 % falsch, keine Antwort > 30 %). Antworten gleichmäßig verteilen.
- `ordering`-Optionen ohne Ziffern (auch keine Namen wie „2-Methylbutan“).
- Fachwort erklären, bevor Bild oder Bedienung es nutzt; die Marken Stoff/Teilchen/Formel erklärt `alkane`.
- Eigene SVG: `width`/`height` setzen (sonst riesig), unten 34 px frei für den Lizenzhinweis, Marke im Bild.
- Zahlenfelder lesen keine Tausendertrennzeichen: Ergebnisse unter 1000 halten.
- Jede `generated`-Übung hat `mistakes` zum typischen Fehler (`value` nur aus `given`, `answer` gibt es dort nicht).
- Zuordnungen: jede rechte Seite passt zu genau einer linken.
- Versuchsbild zeigt, was der Satz sagt (wer siedet, wo die Blasen sind). Bei Kondensieren und Sieden die Temperaturen beider Stoffe prüfen.
- Jeder Stoff im Versuch hat seine Gefahren aus einem geöffneten Sicherheitsdatenblatt.
- Wiederholt eine `ordering`- oder `matching`-Übung falsch beantwortet nur den allgemeinen Satz, fehlt ein `hint`. Bei `generated` zählt nur `mistakes` (der `hint` steht nur hinter „Tipp“): `generated`-Reihenfolgen mit höchstens drei Einträgen und allen fünf falschen Folgen, sonst feste `ordering` mit `hint`.
