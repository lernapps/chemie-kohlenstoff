---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks: never change a key or a value by hand.
archetype: explainer
phase: code
prePushFailures: 0
failedChecks: { checks-pass: 9, plan-file: 3 }
---

# Plan: chemie-kohlenstoff, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-23. Explore, Plan, Code, Commit.*

## Goal

Lernende bauen Kohlenstoffketten in einem Molekül-Steckbaukasten, benennen Alkane und Stoffklassen und begründen Siedetemperatur, Löslichkeit und Kunststoff-Eigenschaften mit dem Bau der Moleküle (lernapps/apps#423).

## Key decisions

- Archetyp `explainer`: Seiten, die erklären, jede mit Übungen (Issue #423: „Explainer im Format 2“).
- `format: 2`, `strand: chemie/stoffe-und-teilchen`, Sprachen `[de, en]` (Regeln des Epics).
- Keine Klassenstufe in Titel, Texten, Repo, README (Regeln).
- LICENSE: „Copyright (c) 2026 Oliver Jägle“. Branch `work`, nie `main`; PR erst am Ende.
- Vorrang: `konzepte/epic/regeln.md` > Komponentenbeschreibung > Issue > Skills von lernapps/tooling. Vorgaben lesen: `git show origin/vorgaben:konzepte/<datei>`.
- Checkpoints: Genehmiger ist der Orchestrator (Regeln, Nachtrag 1). Recherche und Plan samt Inhaltsmethode genehmigt am 2026-12-23 mit Auflagen (eingearbeitet). Kein Veröffentlichen, kein Katalogeintrag, kein Push auf `main`: Ende ist der PR `work` → `main`.
- Eigene Komponente nur `MolekuelBaukasten` (Regeln/Komponenten: Molekülbaukasten baut #423 selbst). `VersuchAnzeige` (C-02) wird aus `chemie-stoffe` kopiert, nie nachgebaut.
- Kein `open-task`, kein `scope` (guess): Begründen üben `ordering`, `matching`, `single-choice`.
- Selbsteinschätzung: ja, am Ende (Skill `lernapps-explainer-self-assessment`).

## Notes

### Für jeden Subagenten

Erst lesen: diesen Plan, `.agents/skills/app-content/SKILL.md`, `git show origin/vorgaben:konzepte/epic/regeln.md`.
Skills: `.agents/skills/lernapps-explainer/SKILL.md` und dort `references/{structure,blocks,exercises,components,rules,runtime}.md`; `.agents/skills/lernapps-explainer-design/references/rules.md`; `.agents/skills/lernapps-content-questions/SKILL.md` und `references/question-types.md`; `.agents/skills/lernapps-cli/SKILL.md`; `.agents/skills/lernapps-learner-check/SKILL.md`.
Muster der Runtime: `node_modules/@lernapps/app-templates/explainer/src/` (Seiten und Komponente `ProzentFeld`). Ohne `node_modules`: `npm install`.

Befehle (immer im Repo-Wurzelordner):

| Zweck | Befehl |
|---|---|
| Build, nach jeder Seite | `npx vp build` |
| Format, vor jedem Commit | `npx vp check --fix` |
| Unit-Tests | `npx vp test` |
| Alles (vor jedem Push) | `npx --no -- lernapps check \| tail -40` |
| Ansehen | `npm run dev`; `npx --no -- lernapps screenshots --desktop` |

Nie `--no-verify`. Ausgaben kürzen. Antwort in höchstens zehn Zeilen: fertig, offen, Commit. `src/app.yaml`, `chapter.yaml`, `src/data/`, Glossar-Wortlaut pflegt der Koordinator oder genau ein benannter Subagent.

### Ablauf nach den Auflagen des Orchestrators (gilt vor den Aufgabenzeilen)

Die Aufgabenzeilen ändert nur `lernapps plan`; deshalb steht die Abweichung hier.

- Haltepunkte „research“ und „confirm the plan“: vom Orchestrator genehmigt am 2026-12-23, mit Auflagen. Die Kästchen bleiben leer, weil der Hook `plan-file` das Abhaken von Hand ablehnt und `plan done` in Phase `code` sie nicht erreicht.
- Genehmiger an allen Haltepunkten ist der Orchestrator, auch wo eine Zeile „creator“ sagt.
- Musterseite: ein frischer Agent prüft sie, Funde beheben, dann ohne Halt weiter (Haltepunkt „pattern page“ damit erledigt).
- Schlussprüfung 1 (Aufgabe „whole-app check“): ein neuer Agent ohne Vorwissen als Kind der Zielstufe, ganze App in de und en.
- Schlussprüfung 2 (Aufgabe „subject check … on all pages“): ein weiterer neuer Agent für Chemie, Sicherheit (GESTIS) und Bildrechte. Danach ist alles „ungeprüft“ belegt oder gestrichen.
- Phase Commit: gestrichen sind „publish“, „lernapps-commit/Publish“, „lernapps-listing“, „list“ und beide Pushes auf `main` (`plan skip`, sobald an der Reihe; Haltepunkte bleiben offen). Ende ist der PR `work` → `main` mit Funden, Änderungen und Ungeprüftem; Merge und Katalogeintrag machen Mensch und Orchestrator.

### Stand nach den zwei Schlussprüfungen (2026-12-23)

Funde: `.vibe/pruefung-fach.md`, `.vibe/pruefung-lernende.md`. Zusammenfassung für den PR: `.vibe/pr-beschreibung.md`.

- Behoben: Fach 1–12; Lernende S1–S4, M1–M9 (M3 nur für typische Fehler), leichte bis auf zwei (siehe unten).
- Nachtrag 3 der Regeln: schwierigere Aufgaben `kapitel-…` am Ende beider Kapitel. Lernbarkeitsprüfung (fable) steht noch aus.
- Selbsteinschätzung in beiden Kapiteln (9 und 8 Aufgaben), je ein Durchlauf im Browser.
- Neu belegt: n-Heptan (ITW Reagents, Druckdatum 11.07.2025: H225, H304, H315, H336, H410, Siedetemperatur 98 °C), `https://itwreagents.com/download_file/sds/322062/de/sds_322062_de.pdf`; Ethylenglycol und Löslichkeit von Pentan: de.wikipedia.
- Nicht behoben: Umbruch „Propansäu-re“ (Ordnen-Komponente der Laufzeit); 404 im Lernenden-Check in 18 Seitenaufrufen nicht wieder aufgetreten.
- Ungeprüft: Siedetemperaturen außer Butan, Isobutan, Pentan, Hexan, Heptan nicht erneut nachgeprüft (Werte aus der Baurunde, NIST; erneuter Abruf: NIST 403, PubChem gedrosselt, de.wikipedia-API 429; nicht umgangen). Kein Versuch real durchgeführt. Löslichkeitsklassen nur plausibel. Haushaltsessig ohne Datenblatt.
- Haltepunkte „research“, „confirm the plan“ und „pattern page“ bleiben im Werkzeug offen (kein Wortlaut einer Antwort; Genehmigung durch den Orchestrator, siehe oben). Nach dem Phasenwechsel lassen sich die ersten zwei nicht mehr abhaken.

### Nachbesserung (2026-12-23), geöffnete Quellen

- Methanol: Carl Roth 8388, Version 2.1, 14.12.2015: H225, H301+H311+H331, H370. `https://biochemistry.uni-koeln.de/fileadmin/einrichtungen/biochemie_inst/intranet/sicherheit/Sicherheitsdatenblaetter/G_bis_M/Methanol.pdf`
- Ethandiol (Glykol): Merck, Version 11.3, 16.04.2018: H302, H373 (Niere). `https://biochemistry.uni-koeln.de/fileadmin/einrichtungen/biochemie_inst/intranet/sicherheit/Sicherheitsdatenblaetter/A_bis_F/Ethylenglycol.pdf`
- Siedetemperaturen: PubChem CID 6360 (2-Methylpropan, −11,7 °C) und CID 7892 (2-Methylpentan, 60,21 °C).

### Kapitel und Seiten

Wege unter `src/`. „Baustein“ = ID der Lernlandkarte (`map/chemie.yaml` in lernapps/apps). Platzhalter von `create` ersetzen.

**Kapitel 1 `ketten/` „Ketten aus Kohlenstoff“** (`ketten/chapter.yaml`)

| Datei | Titel | Bausteine | Versuch am Anfang | Baukasten |
|---|---|---|---|---|
| `ketten/das-brauchst-du.yaml` | Das brauchst du hier | `recap: [chemie/lewis-formeln, chemie/wechselwirkungen-zwischen-teilchen]` | — | — |
| `ketten/alkane.yaml` **(Musterseite)** | Alkane bauen und benennen | `kohlenwasserstoffe-alkane` | Paraffinöl und Wasser schütteln: zwei Schichten (Leitfrage: Woraus sind solche Stoffe gebaut?) | Kette 1–10 |
| `ketten/verzweigungen.yaml` | Verzweigte Alkane | `kohlenwasserstoffe-alkane` | Zwei Feuerzeuggase: Butan und Isobutan haben dieselbe Formel, sieden verschieden (nur zeigen) | Kette, Zweig |
| `ketten/siedetemperatur.yaml` | Die Leiter der Siedetemperaturen | `eigenschaften-organischer-stoffe`, `ahead: [funktionelle-gruppen-und-stoffklassen]` | Pentan siedet im handwarmen Wasserbad (nur zeigen; GHS02, 07, 08, 09) | Kette, Leiter |
| `ketten/kunststoffe.yaml` | Von der Kette zum Kunststoff | `kunststoffe` | Polycaprolacton (Thermoplast, „Formgranulat“) wird in etwa 65 °C heißem Wasser knetbar weich, ein Duroplast-Teil bleibt hart (nur zeigen) | Ausschnitt als `figure` |
| `ketten/kunststoffe-eigenschaften.yaml` | Weich, hart, elastisch | `kunststoffe` | Haushaltsgummi dehnen und loslassen (zu Hause harmlos) | — |

**Kapitel 2 `gruppen/` „Funktionelle Gruppen“**

| Datei | Titel | Bausteine | Versuch am Anfang | Baukasten |
|---|---|---|---|---|
| `gruppen/das-brauchst-du.yaml` | Das brauchst du hier | `recap: chemie/wechselwirkungen-zwischen-teilchen` (nur Wasserstoffbrücken und Dipol) | — | — |
| `gruppen/alkohole.yaml` | Ein Tausch am Kettenende: -OH | `funktionelle-gruppen-und-stoffklassen` | Ethanol und Paraffinöl je in Wasser: mischt sich / zwei Schichten | Gruppe keine/OH |
| `gruppen/stoffklassen.yaml` | Stoffklassen erkennen | `funktionelle-gruppen-und-stoffklassen` | Essig auf Natron: sprudelt (zu Hause harmlos) | Gruppe OH/CHO/COOH |
| `gruppen/loeslichkeit.yaml` | Was löst sich in Wasser? | `eigenschaften-organischer-stoffe` | Ethanol, Butanol, Octanol in Wasser (nur zeigen, kleine Mengen ungenannt) | Kette, Gruppe, Leiter (Löslichkeit) |
| `gruppen/vergleich.yaml` | Alkan, Alkohol, Säure im Vergleich | `eigenschaften-organischer-stoffe` | Verdunsten: ein Tropfen Ethanol und einer Wasser auf der Glasplatte | Vergleich zweier Moleküle, Tabelle (`table`, `rowHeaders`) |

Versuche: Block `vue-component` `VersuchAnzeige` (C-02, baut #418 im Repo `chemie-stoffe`; Beschreibung `konzepte/C-02-versuch.md`). Solange sie fehlt: Stelle offen lassen, Beobachtung als `text` („Das siehst du“), Eintrag unter „Offene Stellen“. Zwei Flüssigkeitsschichten kennt C-02 nicht ausdrücklich: falls die Kopie sie nicht kann, erweitern (Kern nicht umbauen) und melden. Jeder Versuch: Beobachtung getrennt von der Deutung; Gefahren aus GESTIS; gefährliche Versuche ohne Mengen. Die Versuche oben sind Vorschläge, die der fachliche Prüfer bestätigt.
C-02 darf genutzt werden, sobald `VersuchAnzeige` in `vorgaben` liegt (`git fetch origin vorgaben`, unter `konzepte/` nachsehen; Stand 2026-12-23: `konzepte/komponenten/` noch leer).

Beleg je Versuch (Quellen unten; „geprüft“ = Beobachtung folgt aus der geöffneten Quelle, selbst durchgeführt wurde keiner):

| Versuch | Beleg | ungeprüft |
|---|---|---|
| Paraffinöl/Wasser | Wikipedia Paraffinöl: unlöslich, Dichte 0,81–0,89 (schwimmt oben) | Gefahren von Paraffinöl (GESTIS) |
| Butan/Isobutan | PubChem: −0,5 / −11,7 °C; GHS02, 04 | — |
| Pentan im Wasserbad | PubChem: 36 °C; GHS02, 07, 08, 09 | — |
| Polycaprolacton/Duroplast | Wikipedia Polycaprolactone: bei 60 °C knetbar in heißem Wasser; Wikipedia Duroplaste: erweicht nicht | — |
| Gummi dehnen | Wikipedia Elastomer | — |
| Ethanol, Paraffinöl in Wasser | PubChem (mischbar), Wikipedia Paraffinöl | — |
| Essig auf Natron | Wikipedia Natriumhydrogencarbonat: schäumt, CO₂, keine Piktogramme | — |
| Ethanol/Butanol/Octanol in Wasser | PubChem: mischbar / 63–68 g/L / 0,54 g/L | — |
| Ethanol und Wasser verdunsten | Dampfdruck bei 20 °C: Ethanol 58 hPa (Wikipedia Ethanol), Wasser 23 hPa (Wikipedia Vapour pressure of water) | — |

Gefahren laut PubChem sind alle **ungeprüft gegen GESTIS** (Regeln: Gefahren aus GESTIS). Vor dem PR belegen oder streichen.

Offene Stellen (Subagenten tragen ein):
- Gerüst: `src/thema/` ist ein Platzhalter von `create`; die Musterseite ersetzt ihn (samt `chapters` in `src/app.yaml`).
- `VersuchAnzeige`: kopiert (Vorlage `konzepte/komponenten/C-02`), auf `alkane` eingesetzt; die übrigen Versuche fehlen noch.
- C-02 hier erweitert um zwei Schichten (`inhalt.oben`, `obenFarbe`): im PR nennen, gehört zurück nach #418. In der Kopie liegen die Trübungspunkte im Reagenzglas in einer Linie.
- Kapitel 1 gebaut. Gefahren belegt aus geöffneten Sicherheitsdatenblättern: Pentan (TU Braunschweig zl1118, 04.04.2018: H225, H304, H336, H411), n-Butan (PROGAS: H220, H280, `https://progas.de/media/556/download/PROGAS-n-Butan-Sicherheitsdatenblatt-deutsch.pdf?v=2`), Isobutan (Vitol V004, 2023: H220, H280). Kunststoffe: de.wikipedia Polycaprolacton, Duroplaste, Elastomer, Thermoplaste, Polyethylen, Polypropylen.
- Ungeprüft (nicht selbst durchgeführt oder nicht belegt): Butan/Isobutan bei −5 °C, Pentan/Hexan bei 45 °C, Polycaprolacton bei 70 °C, Gefahren von Polycaprolacton, Formeln von Buten und Styrol, „bei zu großer Hitze zersetzen sich Kunststoffe“, Latexhinweis.
- C-02 erweitert (im PR nennen, zurück an #418): `deutung`, `stopfen`, `gummi` mit `gefaess: keins`, Schichtnamen, GHS04/08/09.
- Offen für Kapitel 2: Hinweis `prerequisites-in-order` (siedetemperatur, `ahead`) verschwindet, sobald `funktionelle-gruppen-und-stoffklassen` geübt wird.
- Nachtrag 2 der Regeln: `gestis-api.dguv.de` und fremde Token sind tabu; „GESTIS“ heißt jetzt Sicherheitsdatenblatt, ECHA oder RiSU. Nichts davon wurde genutzt.
- Musterseite `alkane`: Paraffinöl ist dickflüssig (subliquidum, CAS 8042-47-5): nicht eingestuft laut Sicherheitsdatenblatt CVH, Stand 25.06.2012 (alt), `https://www.tu-braunschweig.de/fileadmin/Redaktionsgruppen/Stabsstellen/ZLCHEM/zl3116-sdb.pdf`. Dünnflüssiges wäre H304 (Roth 9190), deshalb nicht verwenden. Zwei Schichten: Wikipedia Paraffinöl (unlöslich, 0,81–0,89 g/cm³). Ungeprüft: Trübung beim Schütteln und Trennung beim Stehen (nicht selbst durchgeführt).
- Naive Löser aller `generated`: `test/naiv.ts`, geprüft von `test/generatoren.test.ts`.
- GESTIS-Datenblätter nicht geöffnet (Schnittstelle antwortet 401, Seite nur mit JavaScript): Gefahrenangaben vom Fachprüfer im Browser abgleichen, sonst belegen mit anderer Quelle oder streichen.

- Kapitel 2 (`gruppen`) gebaut (Wiederholung, alkohole, stoffklassen, loeslichkeit, vergleich, de und en); Versuche auf allen vier Seiten. Die Aufgabenzeile bleibt offen, weil `plan done` erst die Prüfaufgabe davor erreicht. Der Hinweis `prerequisites-in-order` ist weg (`lernapps check`: keine Funde).
- C-02 erneut erweitert: `inhalt.tropfen` mit `texte.tropfenLinks`/`tropfenRechts` (Tropfen auf Glasplatte, `gefaess: keins`); im PR nennen, zurück an #418.
- Gefahren Kapitel 2 aus geöffneten Sicherheitsdatenblättern: Ethanol (TU Braunschweig zl1108, 04.07.2017: H225, H319), Butan-1-ol (TU Braunschweig zl2114, 20.12.2016, alt: H226, H302, H315, H318, H335, H336), Octan-1-ol (chemos A0000757, 27.04.2023: H319, H412). Alkohole in Wasser etwa neutral, Dichten 0,81 und 0,83: de.wikipedia Alkohole, 1-Butanol, 1-Octanol. Wasserstoffbrücken-Paare der Säuren: en.wikipedia Carboxylic acid.
- Ungeprüft in Kapitel 2 (nicht selbst durchgeführt): alle vier Versuche, besonders Zahl der Schichten bei Butan-1-ol und Verlauf der Tropfen; Essig auf Natron und „harmlos zu Hause“ ohne Sicherheitsdatenblatt (Beleg nur de.wikipedia Natriumhydrogencarbonat); „verdunstet schneller, was tiefer siedet“ als Faustregel.

`eigenschaften-organischer-stoffe` schon in Kapitel 1 (`siedetemperatur`): Issue #423 verlangt dort „Eigenschaften aus der Kettenlänge erklären“ und die wachsende Leiter der Siedetemperaturen. Alkane brauchen dafür noch keine funktionelle Gruppe (laut Karte Voraussetzung, deshalb `ahead`); Kapitel 2 führt den Baustein weiter.

### Wie man zu den Bausteinen kommt (mit Fehlvorstellung für die Rückmeldung)

- `kohlenwasserstoffe-alkane`: Kette verlängern, C und H zählen, daraus CₙH₂ₙ₊₂ selbst finden; Namen am Stamm und an der Endung. Fehler: Formel CₙH₂ₙ; eine geknickte Kette für verzweigt halten; längste Kette übersehen.
- `kunststoffe`: sehr viele Glieder verbinden, Unterschied mit Anziehung zwischen Ketten bzw. Vernetzung begründen. Fehler: beim Erweichen reißen die Ketten; Moleküle selbst werden weich.
- `funktionelle-gruppen-und-stoffklassen`: nur das Kettenende tauschen und vergleichen. Fehler: -OH mit Hydroxid-Ion verwechseln (Ethanol ist keine Base); jede O-haltige Formel für einen Alkohol halten.
- `eigenschaften-organischer-stoffe`: Werte an der Leiter ablesen, mit Wechselwirkungen erklären. Fehler: beim Sieden brechen die C-C-Bindungen; längere Moleküle sieden höher, „weil die Bindungen stärker sind“; Löslichkeit hängt nur an der OH-Gruppe.

### Umfang

Drin: Alkane unverzweigt C1–C10; verzweigte Alkane nur mit Hauptkette bis C6 und höchstens zwei Methylzweigen; Alkanole, Alkanale, Alkansäuren (Gruppe am Kettenende), Polyethen/Polypropen, Thermoplast/Duroplast/Elastomer. Draußen: Alkene/Alkine als Stoffklasse (Doppelbindung nur bei der Polymerisation von Ethen), Cyclen, Aromaten, Ester, Ketone, Reaktionsmechanismen; Verbrennung als Reaktion (#419); Elektronenpaarbindung und Wechselwirkungen neu einführen (#422, hier nur Wiederholung).

### Quellen und Daten

Nur geöffnete Quellen (2026-12-23):

- Bausteine und `requires`: `https://raw.githubusercontent.com/lernapps/apps/main/map/chemie.yaml`. `.vibe/research-chemie.md` ebenda: nichts Eigenes zu diesen vier Bausteinen.
- Issue: Kopie `konzepte/epic/issues/423.md` (`vorgaben`).
- Siedetemperatur, Löslichkeit, GHS: PubChem, `https://pubchem.ncbi.nlm.nih.gov/rest/pug_view/data/compound/<CID>/JSON` (CID: Methan 297, Ethan 6324, Propan 6334, Butan 7843, Isobutan 6360, Pentan 8003, Ethanol 702, Essigsäure 176, 1-Butanol 263, 1-Octanol 957).
- `konzepte/daten/stoffe.yaml`: `siede` und `ghs` für methan, ethan, propan, butan, ethanol, essigsaeure mit PubChem verglichen, passt. Schmelztemperaturen daraus: ungeprüft.
- Übrige Werte in `src/data/molekuele.yaml`: je Wert eine geöffnete Quelle im Kommentar, sonst `ungeprüft` (vor dem PR belegen oder streichen).
- Versuche: de.wikipedia.org (Paraffinöl, Duroplaste, Natriumhydrogencarbonat, Elastomer, Ethanol), en.wikipedia.org (Polycaprolactone, Vapour_pressure_of_water).
- Atommassen (`konzepte/daten/elemente.yaml`, H, C, O): `https://ciaaw.org/abridged-atomic-weights.htm`, passt.
- `konzepte/daten/elementfarben.yaml`: H `#ffffff`/Schrift `#111111`, C `#3f3f46`/`#ffffff`, O `#c62828`/`#ffffff`, Rand `#333333`, Radius 9 + 2 × groesse (H 1, C 2, O 2).
- `konzepte/daten/piktogramme/` nach `src/images/` kopieren, nur gezeigte, mit `nachweis.yaml`.

## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live,
      and that you do the technical part (GitHub) at the end.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and do what it says: the map's competencies under "Notes", or its
      assignment. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says. Write it and its reason under "Key decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [ ] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Issue lernapps/apps#423 (keine eigene Rückfrage): „Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.“

### Answers

<!-- Antworten aus Issue #423 und den Regeln des Epics, keine eigene Befragung. -->

- Goal: „Ich verstehe, dass Kohlenstoffatome Ketten bilden, wie Alkane, Stoffklassen mit funktionellen Gruppen und Kunststoffe gebaut sind und wie ihr Bau ihre Eigenschaften bestimmt.“ (Issue)
- Learners: Chemie; Vorwissen laut Karte: Lewis-Formeln, zwischenmolekulare Wechselwirkungen. (Karte)
- Model and focus: „Ein Molekül-Steckbaukasten für Kohlenstoff … Die homologe Reihe wird als wachsende Leiter dargestellt“ (Issue)
- Hurdles: Regeln, Abschnitt 3 (Fehlvorstellungen als Ablenker); Liste oben (guess).
- Content: aus Karte, Fachliteratur und `konzepte/daten/`. (Regeln)
- Amount: „jede baut alle Kapitel ihres Issues“ (Regeln)
- Languages: „Deutsch und Englisch.“ (Regeln)
- Look and feel: fixed by the archetype.
- Terms: Schreibweisen in den Regeln, Abschnitt 2.
- Finding the app: Alkane, Kunststoffe, funktionelle Gruppen, Alkohole, Kohlenstoffverbindungen (guess).

- Goal: what learners do in the app, what they learn.
- Learners: subject, school year, prior knowledge.
- Model and focus: an app of the catalog (https://lernapps.net/apps/llms.txt) as model; what matters most (exercises,
  visualisations, game feel).
- Hurdles: misconceptions and mistakes of the learners; the creator's examples and experiments.
- Content: who writes it (creator, you, from sources); own material (worksheets, tests).
- Amount: how much content in the first version; what comes later.
- Languages: German only, or German and English. Never English only.
- Look and feel: calm like a worksheet, or like a game (colours, praise, effects); dark mode.
- Terms: the creator's words for the main things in the app, used everywhere.
- Finding the app: what teachers and parents would search for.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [ ] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Issue lernapps/apps#423 (keine eigene Rückfrage): „Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.“

### Content method

### Aufgabenregeln

- Jede Lernseite: ≥ 4 Übungen, mindestens eine `generated` mit neuen Aufgaben, nicht alle zum Raten; Seiten üben nicht alle gleich. Wiederholungen: höchstens 2 Übungen oder `self-test`.
- Reihenfolge: wiedererkennen → anwenden → neuer Fall. Keine Aufgabe, die man ohne die Seite löst.
- Naiver Löser (ohne die Seite: erste oder größte Zahl, Dreisatz) liegt über 67 Seeds in ≥ 70 % falsch, keine feste Antwort stimmt in > 30 % (also ≥ 4 Optionen). Jede Übungskomponente exportiert `naiv(task)`; für YAML-`generated` prüft ein Test dasselbe (Ablage so wählen, dass `npx vp test` ihn ausführt und der Build sie zulässt).
- `ordering` ohne Zahlen in den Optionen; richtige Option an wechselnden Stellen.
- Rückmeldung nennt Fehler und Weg, nie das Ergebnis. Jede Option hat `info`, `generated` 2–3 `mistakes` und `hint`.
- Zahlenfelder: Komma, „+6“, „−2“, Einheit dahinter. Molare Masse mit `masse` aus `konzepte/daten/elemente.yaml` (C 12,011; H 1,0080; O 15,999) und Rundung nennen.
- Nach dem Versuch: `multiple-choice` „Was davon ist eine Beobachtung?“ wo es passt.
- Bilder mit Marke Stoff (grün), Teilchen (blau) oder Formel (violett), immer mit Wort. Das Bild einer Aufgabe verrät die Antwort nicht.
- Texte: „du“, kurze Sätze, weil/deshalb; Fachwörter je Seite erklären und einmal als `definition`. Siedetemperatur, nicht Siedepunkt.

### Komponente `MolekuelBaukasten` (zuerst bauen, vor den Seiten)

Dateien: `src/components/MolekuelBaukasten.vue`, `MolekuelBaukasten.ts` (reine Logik), `MolekuelBaukasten.test.ts`; höchstens 20 kB gzip. Nur Anzeige mit Bedienung: kein `answer`-Emit, keine Übung. Alle Texte über Props (je Sprache), `nojs` an jedem Block, keine Strings im Code.

Block:

```yaml
- type: vue-component
  component: MolekuelBaukasten
  props:
    molekuele: { data: molekuele }          # src/data/molekuele.yaml
    start: { kette: 1, gruppe: keine, zweige: [] }
    regler: [kette]                          # Teilmenge von kette, zweig, gruppe; [] = feste Ansicht
    gruppen: [keine]                         # wählbar: keine, oh, cho, cooh
    maxKette: 4                              # 1..10
    ansichten: [struktur, summenformel]      # struktur, kugeln, summenformel
    mitName: true
    leiter: siede                            # keine, siede, loeslichkeit
    vergleich: { kette: 2, gruppe: oh, zweige: [] }   # optional, zweites Molekül
    texte: { ... }                           # Beschriftungen, je Sprache (Schlüssel unten)
  nojs: { de: "...", en: "..." }
```

Typen in `defineProps`:

```ts
type Molekuel = { kette: number; gruppe: "keine" | "oh" | "cho" | "cooh"; zweige: number[] }
type Eintrag = Molekuel & { name: string; stoffklasse: string; siede: number; wasser: "gut" | "maessig" | "kaum" }
type Texte = { kette: string; kuerzer: string; laenger: string; zweigDazu: string; zweigWeg: string; zweigOrt: string;
  gruppe: string; gruppeKeine: string; gruppeOh: string; gruppeCho: string; gruppeCooh: string; zurueck: string;
  marke: string /* Teilchen oder Formel */; markeFormel: string; summenformel: string; leiterTitel: string;
  siedeEinheit: string; wasserGut: string; wasserMaessig: string; wasserKaum: string; status: string /* "{name}: {formel}" */ }
// props: molekuele: Eintrag[]; start: Molekuel; vergleich?: Molekuel; texte: Texte; übrige wie oben
```

Verhalten:

- Vier Bindungen: H füllt jede freie Bindung; die Bedienung lässt nur gültige Moleküle zu.
- `zweig` = Methylgruppe an C-Atom 2 … n−1 (damit bleibt die Hauptkette die längste), höchstens zwei, nur bis Kette 6; Nummerierung vom Ende mit den kleinsten Zahlen (Logik spiegelt selbst). Gruppen sitzen an C1; bei `cho`, `cooh` zählt dieses C zur Kette; `cho`/`cooh`/`oh` mit Zweigen ausgeschlossen.
- Name, Stoffklasse, Werte kommen aus dem passenden Datensatz (`kette`, `gruppe`, `zweige`). Test: jedes erreichbare Molekül der Blöcke hat genau einen Datensatz.
- Summenformel rechnet die Logik (`summenformel(m)`), Ausgabe mit tiefgestellten Ziffern.
- Siedetemperatur-Leiter (`leiter: siede`): senkrechte Skala in °C mit fester Achse (alle Einträge, springt nicht); Sprossen = unverzweigte Moleküle der gewählten Gruppe von Kette 1 bis zur aktuellen; sie wächst mit der Kette, die aktuelle Sprosse ist markiert. Beim Gruppentausch und bei `vergleich` bleiben die Werte der anderen Reihe als zweite Markenform mit Beschriftung sichtbar; Zweigmoleküle stehen neben ihrer C-Zahl. Zustand bei 20 °C als Linie. `leiter: loeslichkeit` zeigt je Sprosse das Wort gut/mäßig/kaum mit Muster.
- Farben aus `elementfarben.yaml` (oben), jede Kugel trägt ihr Symbol; Flächen und Text über `--page-*`.
- 360 px: SVG mit `viewBox`, Kette 10 passt ohne Seitwärtsscrollen (notfalls Zickzack); Vergleich untereinander. Tasten ≥ 44 px, Tastatur, `aria-live` mit `status` und Siedetemperatur.
- Erster Render = `start` (Server und Browser gleich).

`src/data/molekuele.yaml`: je Molekül `{ kette, gruppe, zweige, name: {de, en}, stoffklasse: {de, en}, siede, wasser }`; auch `generated`-Übungen ziehen daraus (`from: { data: molekuele }`). Werte vorher prüfen (Quellen oben).

### Weitere Komponenten und Bilder

- `VersuchAnzeige` (C-02): aus `chemie-stoffe` kopieren, Herkunft und Commit in den Dateikopf.
- Steckbrief und Vergleich: `table`. Kunststoffketten, Stoffbilder: eigene SVG in `src/images/`.

### Musterseite

`src/ketten/alkane.yaml`: Versuch (oder offene Stelle) → Geschichte zum Baukasten („Das siehst du, das bedienst du“) → Methan, Ethan, Propan bauen → Formel finden → Namen → Übungen. Danach Prüfung als Lernender und fachlich durch neue Subagenten (Skill `lernapps-learner-check`), erst dann die übrigen Seiten.

### Je Seite (Einstieg · Wechsel · Ergebnis · Geschichte)

- Rahmen (guess): Alltagsfälle „Was steckt in Erdgas, Feuerzeug, Flasche, Tüte?“.
- `alkane`: C zählen an Erdgas · Versuch, Bauen, Zählen · du benennst jede Kette · Erdgas, Camping, Benzin.
- `verzweigungen`: zwei Gase, eine Formel · Bauen, Zuordnen · du unterscheidest Isomere · Feuerzeug.
- `siedetemperatur`: welches Gas wird flüssig? · Leiter ablesen, Ordnen · du sagst Werte vorher · Gasflasche im Winter.
- `kunststoffe`: aus Gas wird Folie · Bild, Zuordnen · du erkennst das Glied · Tüte.
- `kunststoffe-eigenschaften`: was schmilzt? · Versuch, Sortieren · du wählst den Stoff zum Zweck · Sortierhof.
- `alkohole`: was mischt sich? · Tauschen, Vergleichen · du erkennst Alkanole · Spiritus.
- `stoffklassen`: Essig im Schrank · Gruppe wechseln, Zuordnen · du ordnest Formeln ein · Küche.
- `loeslichkeit`: Butanol halb · Leiter, Vorhersage · du begründest Löslichkeit · Reiniger.
- `vergleich`: drei Stoffe, gleiche C-Zahl · Tabelle, Fehler finden · Rückblick · Erdgas, Alkohol, Essig, Tüte.
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool, each reference that "Read when" of
      skill `lernapps-explainer` names for this app's content.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Komponente MolekuelBaukasten mit Logik, Test und src/data/molekuele.yaml bauen (Content method); Commit; Orchestrator melden (Repo, Pfad, Commit)
- [x] Musterseite src/ketten/alkane.yaml mit src/app.yaml und src/ketten/chapter.yaml bauen; zeigt Baukasten und Aufgabenregeln; Commit
<!-- tasks: pattern (2 added): the one page or screen that is the pattern for the others -->
- [x] Load skill `lernapps-learner-check` and do its learner check on the pattern page. Fix what it finds.
- [x] Do the subject check of skill `lernapps-learner-check` on the pattern page. Fix what it finds.
- [ ] **Checkpoint:** the pattern page. Show the creator the page and ask whether the others may follow it. Stop
      and wait. A change: change the pattern first.
- [ ] Kapitel ketten: Wiederholung, verzweigungen, siedetemperatur, kunststoffe, kunststoffe-eigenschaften bauen (ein Subagent); Commit
- [ ] Kapitel gruppen: Wiederholung, alkohole, stoffklassen, loeslichkeit, vergleich bauen (ein Subagent); Commit
- [ ] VersuchAnzeige aus chemie-stoffe kopieren, sobald fertig, und die offenen Versuche einsetzen; Commit
<!-- tasks: pages (3 added): the other pages or screens, after the pattern -->
- [ ] Update the content guide so that it describes the app as built (`app-content-matches`).
- [ ] Run `npx --no -- lernapps check` until it passes.
- [ ] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [ ] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds; write under "Notes" what.
- [ ] Do the subject check of skill `lernapps-learner-check` on all pages. Fix what it finds; write under "Notes" what.

## Commit

<!--
- Regeln des Epics: kein Veröffentlichen, kein Listing, kein Push auf `main`. Ende ist der PR `work` → `main`;
  Merge und Katalogeintrag machen Mensch und Orchestrator.
-->

### Tasks

- [ ] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [ ] Load skill `lernapps-github`. Set up the repository and Pages as it says.
- [ ] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says, and confirm at the address it names that
      the app shows.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the report of the pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
