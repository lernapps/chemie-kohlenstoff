Explainer „Kohlenstoffverbindungen“, erste Fassung (lernapps/apps#423), Deutsch und Englisch.

## Kapitel und Seiten

- **Ketten aus Kohlenstoff:** Das brauchst du hier · Alkane bauen und benennen · Verzweigte Alkane · Die Leiter der Siedetemperaturen · Von der Kette zum Kunststoff · Weich, hart, elastisch
- **Funktionelle Gruppen:** Das brauchst du hier · Ein Tausch am Kettenende: -OH · Stoffklassen erkennen · Was löst sich in Wasser? · Alkan, Alkohol, Säure im Vergleich

Neu: Komponente `MolekuelBaukasten`, Versuche mit `VersuchAnzeige` (C-02), Selbsteinschätzung in beiden Kapiteln, am Kapitelende schwierigere Aufgaben (Regeln, Nachtrag 3).

## Zwei Schlussprüfungen

**Fach, Sicherheit, Bildrechte** (`.vibe/pruefung-fach.md`), alle 12 Funde behoben:

- Butan/Isobutan: Bei −5 °C wäre Isobutan gar nicht kondensiert. Jetzt beide bei −20 °C verflüssigt, dann ins Bad von −5 °C.
- Zwei Wachs-Aufgaben (schmilzt nicht in der Hand) auf 80 °C geändert.
- Hexan im Versuch durch Heptan ersetzt, Gefahren beider Stoffe genannt, bei Pentan auch EUH066.
- Keine Säure und kein Pentan mehr „auf der Haut“, sondern auf der Glasplatte.
- GHS07 heißt nicht mehr „Achtung“; keine Essig-Essenz; dickflüssiges Paraffinöl; Polymerisation richtig erklärt.
- Bildnachweis im Repo: `nachweis.yaml`.

**Lernende** (`.vibe/pruefung-lernende.md`):

- Tausendertrennzeichen: Ergebnisse jetzt unter 1000.
- Zuordnung zur Löslichkeit eindeutig; drei Versuchsbilder zeigen, was der Satz sagt.
- Isobutan erklärt und auf der Siedetemperatur-Seite eingelöst; Kurzschreibweise und Wachs erklärt.
- Zufallsaufgaben geben bei typischen Fehlern eine eigene Rückmeldung (bei anderen Fehlern weiter nur den allgemeinen Satz).
- Antworten weniger an Form oder Name erratbar, Siedetemperatur-Reihen abwechslungsreicher, Englisch überarbeitet.
- Nicht behoben: „Propansäu-re“ bricht bei 360 px um (Komponente der Laufzeit). Der vereinzelte 404 trat nicht wieder auf.

## Lernbarkeitsprüfung (Nachtrag 3, `.vibe/lernpruefung.md`)

Alle zehn Funde „muss vor dem Merge“ bearbeitet; Die Nachprüfung der behobenen Stellen durch `fable` findet keinen offenen Muss-Punkt (de und en, 360 px; Details und neue „kann später“-Funde im Abschnitt „Nachprüfung“ des Berichts). Nicht nachgeprüft: Selbsteinschätzung, Tutor-Seiten, 1280 px.

1. `loeslich-ordnen`: je ein Stoff aus gut, mäßig, kaum; jede falsche Folge hat eine eigene Rückmeldung.
2. `-COOH` bildet Wasserstoffbrücken: steht jetzt im Modell und im Merke vor `mischbar-neu`.
3. Fünf Rückmeldungen nennen nur noch Fehler und Weg.
4. Hinweise bzw. typische Fehler ergänzt (auch bei `netz-zuordnen`).
5. `reihenfolge-neu`: Kurzschreibweisen mit Zweigen statt Namen (jetzt feste Reihenfolge, `data/sieden.yaml` entfällt); `atome-zaehlen` gestrichen.
6. `verzweigungen` und `alkane` umgestellt, Beispiel zum Benennen im Merke.
7. `alkohole`: neu `alkanol-formel` und `stellung-name` (Propan-2-ol im Merke), `hydroxid-fehler` mit Butan-1-ol; `kunststoffe`, `stoffklassen`, `kunststoffe-eigenschaften` umgestellt, `weich-werden` neu.
8. `sieden-bindung`, `duroplast-grund`, `mia-saeure`, `warum-hoeher` an neuen Fällen.
9. Alle neun Lernseiten: Vermutung vor dem Versuch (ohne Bewertung), neue Prop `vermutung` in `VersuchAnzeige`.
10. Beobachtung und Deutung beim ersten Versuch erklärt.

„Kann später“ miterledigt: 12 (`lang-kette-grund`), 13, 14, 15, 17, 19, 20, 21, 22.

Nicht behoben:
- 16 (Dipol in der Wiederholung): kurze Wiederholung des Vorwissens zur Wasserstoffbrücke, bewusst belassen.
- 18 (Zahlenfeld liest „80 H“ nicht): Laufzeit, nicht die App.
- 23 (langer Gefahrenhinweis): Sicherheitsangaben bleiben vollständig.
- 24 (Eigenschaften der Alkanale): kein Lernziel der Seiten, neuer Stoff wäre nötig.
- `generated`-Auswahl- und Zahlenaufgaben: nur typische Fehler bekommen eine eigene Rückmeldung, sonst den allgemeinen Satz (Laufzeit).

Außerdem: `test/generatoren.test.ts` schlug schon vor diesen Änderungen bei `alkanol-reihe` und `klasse-erkennen` fehl; behoben durch zusätzliche Datenzeilen.

Ungeprüft nach den Änderungen: kein neuer Lernenden-Durchlauf, Selbsteinschätzung nicht durchgespielt; im Browser (360 px) nur je eine falsche Antwort pro Übung auf Deutsch, Englisch nur Vermutung und Seitenbreite. Die Kurzschreibweisen in `reihenfolge-neu` brechen bei 360 px um.

**C-02:** Stand 14f8988 aus `vorgaben` übernommen (Probenname unter den Füßen, `bildMasse`/`FUSS_UNTEN`), unsere Erweiterungen wieder eingepflegt.

## Nachbesserung nach Rückmeldung

- Zwei Gläser: Flüssigkeit farblos statt gelb (Butan, Isobutan, Pentan, Heptan); Namen auseinandergerückt. „hartes Teil“ kreuzt den Becherrand nicht mehr.
- Vermutungen: Einstieg (`alkohole`) und Sicherheitssätze (`kunststoffe`, `stoffklassen`) verraten die Antwort nicht mehr; Antworten in `alkohole`, `loeslichkeit`, `siedetemperatur`, `kunststoffe-eigenschaften` gleich gebaut.
- Fund 11 behoben: neu `strukturformel-butan` (`alkane`), vier gezeichnete Strukturformeln, drei mit typischem Fehler. Eine Auswahl, noch kein selbst gebautes Molekül.
- `loeslich-ordnen`: Richtung wechselt (beste oder schlechteste zuerst); das Alkan steht in 6 von 15 richtigen Reihen zuletzt.
- Giftigkeit: Methanol in `alkohole` und `loeslichkeit` (H301, H311, H331, H370; Sicherheitsdatenblatt Carl Roth 8388, Version 2.1, 14.12.2015, Kopie der Uni Köln), Glykol in `vergleich` (H302, H373; Merck, Version 11.3, 16.04.2018, Kopie der Uni Köln). Beide Blätter sind alt; das neuere von ITW Reagents (25.05.2023) nennt für Ethandiol nur H302.
- Siedetemperaturen: 2-Methylpropan −11 → −12, 2-Methylpentan 61 → 60 (PubChem, CRC: −11,7 und 60,21). Keine Seite zeigt diese zwei Werte zurzeit an (verzweigte Moleküle stehen auf keiner Leiter).
- Leiter: „°C“ überlappt „200“ nicht mehr.
- Nachprüfung: `loeslichkeit` Versuchsschritt 1 zeigt nur den Aufbau (fünf Schritte), `siedetemperatur` Versuchstitel nennt kein Pentan, Methanol-Gefahr auch in `vergleich`. In den Aufgaben der Selbsteinschätzung kommt Methanol nicht mehr vor (dort andere Alkohole), weil diese Seiten keinen eigenen Gefahrensatz haben.

`lernapps check`: ohne Fehler, zwei Hinweise `explainer-text-load` (`gruppen/vergleich` 354 Wörter, `ketten/alkane` 414 Wörter, Richtwert 350); nicht gekürzt.

## Einstiege (Regeln, Nachtrag 4)

Alle neun Lernseiten und der App-Vorspann beginnen neu (de und en), nach `konzepte/epic/einstieg.md` samt „Satzbau“: Die erste Seite führt ins Labor, jede weitere beginnt mit ihrem eigenen Ding aus dem Alltag. Die Wiederholungsseiten bleiben. Übungen, IDs, Versuche und Gefahrenhinweise sind unverändert; die Regel steht in `app-content`. Seitenanfänge bei 360 px angesehen. Ein Neuling hat gegengelesen; die unerklärten Wörter und unklaren Verweise sind behoben, die zwei Kann-Punkte auch. Danach Rückmeldung zur immer gleichen Eröffnung umgesetzt und den Vorspann geändert; diese Fassung ist nicht erneut gegengelesen.

## Ungeprüft

- Kein Versuch wurde real durchgeführt (Butan/Isobutan bei −5 °C, Pentan/Heptan bei 45 °C, Polycaprolacton bei 70 °C, Trübung und Schichten, Tropfenverlauf, Essig auf Natron).
- Siedetemperaturen: erneut belegt nur Butan, Isobutan, Pentan, Hexan, Heptan, 2-Methylpentan. Die übrigen stammen aus der Baurunde (NIST, je Datensatz in `src/data/molekuele.yaml`); beim erneuten Abruf NIST 403, PubChem gedrosselt, de.wikipedia-API 429. Nichts umgangen.
- Löslichkeitsklassen und Werte aus `konzepte/daten/`: nur auf Plausibilität.
- Haushaltsessig ohne Sicherheitsdatenblatt; einige Datenblätter sind alt (Paraffinöl 2012, Butan-1-ol 2016).

## Abweichungen und eigene Entscheidungen

- Die Haltepunkte Recherche und Plan genehmigte der Orchestrator (Nachtrag 1), nicht ein Creator. Veröffentlichen und Listing entfallen (Regeln §6).
- Heptan statt Hexan: kein Stoff mit H361f/H373 im Versuch.
- `nachweis.yaml` liegt im Wurzelordner, weil der Build in `src/` keine solche Datei zulässt.
- Kein `open-task`: Begründen üben Zuordnen, Ordnen und Auswahl.
- `eigenschaften-organischer-stoffe` schon in Kapitel 1 (`ahead`), weil das Issue die Leiter dort verlangt.

## C-02: eigene Änderungen (zurück an #418)

Basis ist der nachgebesserte Stand aus `vorgaben` (14f8988: Probenname unter den Füßen; davor Gefahrzeichen schrumpfen nicht, GHS08 neu, `stand.stopfen`). Darauf:

- Prop `deutung`: Erklärung erst nach dem letzten Schritt.
- Prop `vermutung`: Frage mit Vermutungen vor dem Versuch, ohne Bewertung.
- `gefaess: keins`: ohne Gefäß, für Gummi und Tropfen.
- `inhalt.oben`/`obenFarbe` mit `texte.unten`/`obenName`: zweite Flüssigkeitsschicht mit Namen.
- `inhalt.gummi`: gedehntes Gummiband.
- `inhalt.tropfen` mit `texte.tropfenLinks`/`tropfenRechts`: Tropfen auf Glasplatte.
- `inhalt.glaeser`: zwei Reagenzgläser im Becherglas, auch angehoben oder siedend; Thermometer weicht aus.
- `inhalt.teile`: Kügelchen, Klumpen, hartes Teil, neue Form neben dem Gefäß.
- Zeichen GHS04 und GHS09, dafür `Pfad.stroke`/`width`.
- `.v-probe` farblos statt gelb.
- Namen der zwei Gläser auseinandergerückt; Name des harten Teils innerhalb des Becherglases.
- Thermometerkabel weicht auch Gegenständen aus (`inhalt.teile`), damit es nicht durch „Kügelchen“ läuft.
- Entfallen: unser `inhalt.stopfen`; jetzt `stand.stopfen` aus der Vorlage.

## Funde an Vorlage, Werkzeug, Lernlandkarte

- Nach dem Phasenwechsel lassen sich Haltepunkte nicht mehr abhaken: „research“ und „confirm the plan“ sind offen, die Genehmigung durch den Orchestrator steht in den Notes. Auch „pattern page“ bleibt offen (verlangt den Wortlaut einer Antwort), deshalb erreicht `plan done` die späteren Aufgaben nicht, obwohl sie erledigt sind.
- Zahlenfelder der Laufzeit lesen keine Tausendertrennzeichen, die App zeigt sie aber an.
- `generated` mit Auswahl: falsche Optionen ohne passenden `mistakes`-Eintrag bekommen nur „Lies dazu noch einmal nach“, der `hint` erscheint nur hinter „Tipp“.
- `src/` erlaubt keine Nachweisdatei neben Bildern oder Komponenten.
- Ordnen-Aufgaben brechen lange Wörter bei 360 px mitten im Wort um.
- Lernlandkarte: keine Funde.

## GESTIS

Plan- und Baukasten-Subagent riefen vor Nachtrag 2 `gestis-api.dguv.de` auf (Suche 200, ein Datenblatt 401). Nicht umgangen. Geprüft: Im Repo steht keine Angabe mit GESTIS als Quelle; Gefahren stammen aus Sicherheitsdatenblättern. Seit Nachtrag 2 wird die Schnittstelle nicht genutzt.

🤖 Generated with [Claude Code](https://claude.com/claude-code)

https://claude.ai/code/session_016NmpwcsjkMXYTvnVigZ5Lm
