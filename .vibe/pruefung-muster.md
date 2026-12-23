# Prüfung Musterseite (Lernenden-Check, Klasse 9/10)

Seiten `ketten/das-brauchst-du` und `ketten/alkane`, de + en, 1280 und 360 px, Stand d74a166.
Urteil: bedienbar und fachlich verständlich, als Muster noch nicht reif (Übungen zu leicht abzulesen).

Funktioniert: Versuch (4 Schritte), Baukasten (C1–C10, auch 360 px lesbar), alle Aufgaben prüfen richtig,
falsche und leere Eingaben bekommen Rückmeldung, keine Rückmeldung nennt vor „Lösung“ das Ergebnis,
kein Querscrollen der Seite, keine Konsolenfehler außer favicon-404.

## Schwer
1. „Was davon ist … eine Beobachtung?“ löst man durch Wiedererkennen: die richtigen Sätze stehen wörtlich im Versuch
   („Du siehst zwei Schichten mit einer Grenze“, „Alles ist trüb“), die falschen unter „So erklärst du es“.
2. „Ordne jedem Alkan seine Summenformel zu“: Die Tabelle C1–C10 steht direkt darüber (360 px und „Alle anzeigen“):
   reines Abschreiben. „Sam … Butan“ ebenso (Tabelle, „vier Bindungen“ im Einstieg); Ablenker „nur drei C-Atome“,
   „H zwischen zwei C“ glaubt kaum jemand.
3. Ziel „benennen“ / „homologe Reihe“ wird fast nicht geübt: nur eine Namensfrage (Hexan als Bild), Heptan–Decan und
   homologe Reihe nie. Beide Zahlenaufgaben üben nur CₙH₂ₙ₊₂.

## Mittel
4. „So erklärst du es“ steht schon sichtbar unter dem Versuch, bevor man einen Schritt geklickt hat.
5. Versuchsbild: „trüb“ sieht wie eine schräge gepunktete Linie auf Grau aus; „verschlossen“ ohne Stopfen; keine
   Beschriftung, welche Schicht Öl und welche Wasser ist.
6. Marken „Stoff“ und „Formel“ (im Baukasten zweimal „Formel“) werden nirgends erklärt: „Was heißt das?“.
7. „Wie viele kommen mit jedem C-Atom dazu?“: man kann nichts eingeben, die Antwort steht gleich darunter.
   „Alkan“ steht im Baukasten, bevor es erklärt ist. „Steckplätze“ sieht man nicht, man kann nur verlängern.
8. Reihenfolge der Optionen ist fest; richtig sind bei der Beobachtung die ersten zwei, im Selbsttest die erste.

## Leicht
9. Zahlenaufgaben, unerwarteter Wert (z. B. 2n+1, −3): nur „Lies dazu noch einmal auf dieser Seite nach.“
10. Zuordnung: „Molekül C₃H₈“ / „molecule C₃H₈“ liest sich seltsam, „Molekül“ weglassen.
11. „Was davon ist …“ (Einzahl), obwohl mehrere richtig sind.
12. Das brauchst du: Linktexte sind IDs („chemie/lewis-formeln“); „Kannst du das schon?“ und „Kannst du das?“ doppelt;
    Wasserstoffbrücken werden weder gefragt noch auf der Alkanseite gebraucht.
13. Desktop: Strukturformel-Bild der Namensfrage sehr groß (570×542), Frage und Optionen passen nicht auf einen Schirm.

## Bearbeitung (nach der Prüfung)

1 neuer Fall (Speiseöl/Essig), Sätze stehen nicht auf der Seite. 2 Zuordnung durch `name-kette` und `reihe` ersetzt, Sam-Aufgabe mit C16 und glaubhaften Ablenkern. 3 `name-kette`, `reihe`. 4 Erklärung erscheint erst nach dem letzten Schritt (`deutung`). 5 Stopfen, Schichtnamen, Trübungspunkte verteilt. 6 Marken erklärt, zweite „Formel“-Marke weg. 7 Frage gestrichen, „Alkan“ vor dem Baukasten, Steckplätze-Bild ersetzt. 8 Positionen wechseln. 9 begründet: die Meldung bei unerwartetem Wert kommt von der Laufzeit; `hint` und Lösungsschritte stehen bereit, weitere `mistakes` wären erfunden. 10 entfällt mit der Zuordnung. 11 Mehrzahl. 12 `recapTitles`, Doppelung weg, Wasserstoffbrücken nicht mehr abgefragt. 13 SVG mit fester Größe.
