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

Die Lernbarkeitsprüfung (Nachtrag 3) steht noch aus.

## Ungeprüft

- Kein Versuch wurde real durchgeführt (Butan/Isobutan bei −5 °C, Pentan/Heptan bei 45 °C, Polycaprolacton bei 70 °C, Trübung und Schichten, Tropfenverlauf, Essig auf Natron).
- Siedetemperaturen: erneut belegt nur Butan, Isobutan, Pentan, Hexan, Heptan. Die übrigen stammen aus der Baurunde (NIST, je Datensatz in `src/data/molekuele.yaml`); beim erneuten Abruf NIST 403, PubChem gedrosselt, de.wikipedia-API 429. Nichts umgangen.
- Löslichkeitsklassen und Werte aus `konzepte/daten/`: nur auf Plausibilität.
- Haushaltsessig ohne Sicherheitsdatenblatt; einige Datenblätter sind alt (Paraffinöl 2012, Butan-1-ol 2016).

## Abweichungen und eigene Entscheidungen

- Die Haltepunkte Recherche und Plan genehmigte der Orchestrator (Nachtrag 1), nicht ein Creator. Veröffentlichen und Listing entfallen (Regeln §6).
- Heptan statt Hexan: kein Stoff mit H361f/H373 im Versuch.
- `nachweis.yaml` liegt im Wurzelordner, weil der Build in `src/` keine solche Datei zulässt.
- Kein `open-task`: Begründen üben Zuordnen, Ordnen und Auswahl.
- `eigenschaften-organischer-stoffe` schon in Kapitel 1 (`ahead`), weil das Issue die Leiter dort verlangt.

## C-02: eigene Änderungen (zurück an #418)

Basis ist der nachgebesserte Stand aus `vorgaben` (d63e769: Gefahrzeichen schrumpfen nicht, GHS08 neu, `stand.stopfen`). Darauf:

- Prop `deutung`: Erklärung erst nach dem letzten Schritt.
- `gefaess: keins`: ohne Gefäß, für Gummi und Tropfen.
- `inhalt.oben`/`obenFarbe` mit `texte.unten`/`obenName`: zweite Flüssigkeitsschicht mit Namen.
- `inhalt.gummi`: gedehntes Gummiband.
- `inhalt.tropfen` mit `texte.tropfenLinks`/`tropfenRechts`: Tropfen auf Glasplatte.
- `inhalt.glaeser`: zwei Reagenzgläser im Becherglas, auch angehoben oder siedend; Thermometer weicht aus.
- `inhalt.teile`: Kügelchen, Klumpen, hartes Teil, neue Form neben dem Gefäß.
- Zeichen GHS04 und GHS09, dafür `Pfad.stroke`/`width`.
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
