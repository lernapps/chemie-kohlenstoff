# Lernenden-Check: ganze App (Klasse 9/10), DE und EN

Stand: `ecd773a`, Dev-Server, Chromium 360 px (alle Seiten DE und EN), 1280 px nur Siedetemperatur.
Statische Übungen aus dem DOM gelesen, eine Auswahl im Browser falsch und richtig gelöst. Kein Code geändert.
Gesamturteil: gut nutzbar, Baukasten und Schritt-Knöpfe funktionieren, kein Überlauf bei 360 px, keine
Lösung vor „Prüfen“ sichtbar. Vor Veröffentlichung sollten S1–S4 behoben werden.

## Schwer

**S1 Richtige Zahl wird als falsch gewertet** (ketten/kunststoffe, „Wie viele C-/H-Atome …“, DE und EN)
DE: „21.600“ → „Leider nicht richtig“. EN: „23,200“ und „14.400“ → „That's not right“. „21600“ und „15 200“ gehen.
Die App selbst schreibt in EN „2,300 molecules“ und „19,200“: Ich tippe es genauso ab und bekomme „falsch“.
Vorschlag: Monomerzahlen so klein wählen, dass jedes Ergebnis unter 1000 bleibt, oder Tausendertrennzeichen
beim Einlesen annehmen (gemeinsame Komponente).

**S2 Zuordnung mit zwei richtigen Antworten** (gruppen/loeslichkeit, „Ordne zu.“)
„Molekül mit kurzer Kette und OH“: „mischt sich mit Wasser“ UND „bildet Wasserstoffbrücken mit Wasser“.
„lange Kette“ / „Molekül ohne O-Atom“: „passt zu Fett und Öl“ UND „bleibt als Schicht auf Wasser“ passen zu beiden.
Außerdem falsch für Gase: Methan oder Propan (ohne O) bilden keine Schicht auf Wasser.
Vorschlag: eindeutige Paare (z. B. Methanol / OH-Gruppe / Kette / „Octan“ mit je einer passenden Aussage).

**S3 Versuchsbild zeigt das Gegenteil** (ketten/siedetemperatur, Schritt 2 und 3)
Text: „Im Pentan steigen Blasen auf“. Gezeichnet ist kein Reagenzglas, die Blasen sind im Wasserbad (45 °C):
Es sieht aus, als siede das Wasser. In Schritt 3 ist vom Hexan nichts zu sehen.
Vorschlag: zwei Reagenzgläser im Becherglas zeichnen, Blasen nur im Pentan-Glas.

**S4 Kunststoff-Versuch zeigt nicht, was passiert** (ketten/kunststoffe)
Schritt 1 und 2 sehen bis auf das Thermometer gleich aus; „Kügelchen“, „hartes Teil“, Verkleben, Zange und neue
Form fehlen im Bild, Schritt 3 zeigt nur Wasser und weiter 70 °C.
Vorschlag: Kügelchen → Klumpen → neu geformtes Teil zeichnen.

## Mittel

- **M1 Isobutan bleibt unerklärt** (ketten/verzweigungen): „Isobutan“ steht im Einstieg, im Versuch und im Ausblick,
  aber nirgends sichtbar, dass es 2-Methylpropan ist (nur im Ersatztext ohne JavaScript). Vorschlag: im Erklärsatz
  des Versuchs „Isobutan (2-Methylpropan)“.
- **M2 Ausblick wird nicht eingelöst**: „Als Nächstes: Warum siedet Butan anders als Isobutan?“; die
  Siedetemperatur-Seite nennt Isobutan nie. Vorschlag: im Merke Butan −1 °C / Isobutan −12 °C als Beispiel.
- **M3 Rückmeldung bei Zufallsaufgaben hilft nicht** (alle „Übe selbst“-Aufgaben): falsch → nur „Lies dazu noch einmal
  auf dieser Seite nach.“, auch nach dem zweiten Versuch. Vorschlag: je Generator ein Satz zum Fehler
  (z. B. „Hast du die C-Atome in CH₃ mitgezählt?“, „Liegt die Klammer in der längsten Kette?“).
- **M4 Kurzschreibweise ohne Beispiel** (ketten/verzweigungen): „steht ein Zweig in Klammern hinter seinem C-Atom“,
  dann kommen „CH(CH₂–CH₃)“ und „C(CH₃)₂“. Vorschlag: ein Beispiel neben dem Baukasten, inklusive „(CH₃)₂ = zwei Zweige“.
- **M5 „kurze Moleküle (Wachs)“** (ketten/kunststoffe-eigenschaften): Antwortoption und Lösung mehrerer
  Zufallsaufgaben, aber auf der Seite nie erklärt. Vorschlag: eine Zeile in der Merke-Tabelle.
- **M6 Ohne Seite lösbar / an der Form erratbar**: Die richtige Option ist oft die längste und einzige mit
  Begründung (Mia, Kim, Duroplast-Grund, Butan-1-ol). „Welches Monomer“: Butan und Methan scheiden sofort aus.
  Löslichkeit ordnen = nach Kettenlänge im Namen sortieren. Vorschlag: Optionen gleich lang und gleich begründet;
  beim Ordnen Alkane und Alkanole mischen.
- **M7 Siedetemperatur ordnen (gruppen/vergleich)** hat nur 5 Varianten, immer „Alkan n, Alkan n+1, Alkanol n,
  Säure n“; nach zwei Runden kenne ich das Muster. Vorschlag: Längen unabhängig mischen (mit eindeutigen Werten).
- **M8 Englische Stoffnamen mitten im Satz groß**: „a molecule of Heptane“, „of Pentan-1-ol“, „an isomer of
  3-Methylpentane“. Vorschlag: in den EN-Sätzen klein schreiben.
- **M9 Englisch klingt übersetzt**: „two lighter gases“ (liest sich als „leichtere Gase“ → „two gases from lighters“),
  „Spirit mixes with water“ (→ „methylated spirit“), „At this cold“ (→ „At this temperature“),
  „What you operate“ (→ „What you do“).

## Leicht

- Essigsäure = Ethansäure steht nur im Baukasten; die Seitentexte wechseln zwischen beiden Namen
  (gruppen/vergleich, Tabelle „Ethansäure“, Übung „Essigsäure“). Einmal im Merke gleichsetzen.
- „Alkanal: Ein Aldehyd …“ / „Alkansäure: Eine Carbonsäure …“ erklärt ein unbekanntes Wort mit einem zweiten.
- Löslichkeitsleiter: Die Legende „1. -OH (Alkohol) 2. keine (Alkan)“ meint die Spalten, die Kästchen
  (voll/schraffiert/leer) meinen „gut/mäßig/kaum“ und sind nicht erklärt. Spaltenüberschriften verwenden.
- Verzweigungs-Baukasten: Sind alle Zweige gesetzt, steht „Zweig dazu“ ohne Knopf da.
- 360 px: „Propansäu-re“ bricht in der Ordnen-Aufgabe mitten im Wort um.
- Versuch „Zwei Tropfen“ vergleicht Ethanol mit Wasser, die Seite sonst Alkan/Alkanol/Säure; ein Satz zur Brücke fehlt.
- Konsole: je Sprache vereinzelt ein 404 auf eine nicht benannte Ressource (Ursache ungeklärt, ohne sichtbare Folge).

## Nicht geprüft

Vorlesen, KI-Tutor, Feedback-Modus, Ziehen mit der Maus (nur Pfeile), Dunkelmodus, externe Links zur Lernlandkarte,
Selbsttest am Kapitelende (falls vorhanden), die Seiten bei 1280 px außer Siedetemperatur, fachliche Quellen.
