# MolekuelBaukasten: Gebrauchsanleitung

Dateien: `src/components/MolekuelBaukasten.{vue,ts,test.ts}`, Daten `src/data/molekuele.yaml` (59 Moleküle).
Nur Anzeige mit Bedienung, keine Übung (kein `answer`). Zählt nicht als Aufgabe der Seite.

Ein vollständiger Block mit allen Texten in de und en steht in `src/thema/einstieg.yaml` (Platzhalterseite). **Vor dem
Ersetzen von `src/thema/` den Block von dort kopieren**; ohne einen Block, der `{ data: molekuele }` nennt, bricht der
Build ab (`explainer-unused-data`).

## Props (alle Pflicht außer `vergleich`, `ebene`)

| Prop | Werte | Wirkung |
|---|---|---|
| `molekuele` | `{ data: molekuele }` | alle Datensätze |
| `start` | `{ kette: 1..10, gruppe: keine\|oh\|cho\|cooh, zweige: [] }` | Anfang und Ziel von „Zurücksetzen“ |
| `regler` | Teilmenge von `[kette, zweig, gruppe]`, `[]` = fest | Tasten |
| `gruppen` | Teilmenge von `[keine, oh, cho, cooh]` | wählbare Gruppen |
| `maxKette` | 1..10 | längste Kette |
| `ansichten` | Teilmenge von `[struktur, kugeln, summenformel]` | alle genannten stehen untereinander |
| `mitName` | `true`/`false` | Name und Stoffklasse; `false` verbirgt den Namen nicht in der Leiter |
| `leiter` | `keine`, `siede`, `loeslichkeit` | Leiter darunter |
| `vergleich` | Molekül wie `start` | zweites, festes Molekül; seine Reihe steht in der Leiter |
| `ebene` | `teilchen` (Standard), `formel` | Farbe der Marke über der Zeichnung; Wort dazu in `texte.marke` |
| `texte` | siehe unten | je Sprache `{ de, en }` |

`texte`: `kette, kuerzer, laenger, zweigDazu, zweigWeg, zweigOrt` (mit `{n}`), `gruppe, gruppeKeine, gruppeOh,
gruppeCho, gruppeCooh, zurueck, marke, markeFormel, markeStoff, summenformel, leiterTitel, leiterAchse, siedeEinheit,
wasserGut, wasserMaessig, wasserKaum, status` (mit `{name}`, `{formel}`). Gegenüber dem Plan neu: `markeStoff`,
`leiterAchse`. Bei `leiter: loeslichkeit` muss `leiterTitel` zur Löslichkeit passen.

`nojs` braucht jeder Block.

## Beispiele (ohne `texte`, `nojs`)

```yaml
# Alkane: Kette bauen, Leiter wächst
props: { molekuele: { data: molekuele }, start: { kette: 1, gruppe: keine, zweige: [] }, regler: [kette],
  gruppen: [keine], maxKette: 10, ansichten: [struktur, summenformel], mitName: true, leiter: siede }
# Verzweigungen
props: { ..., start: { kette: 3, gruppe: keine, zweige: [] }, regler: [kette, zweig], maxKette: 6 }
# Löslichkeit, Alkohol neben Alkan
props: { ..., start: { kette: 2, gruppe: oh, zweige: [] }, regler: [kette, gruppe], gruppen: [keine, oh],
  leiter: loeslichkeit, vergleich: { kette: 2, gruppe: keine, zweige: [] } }
```

## Verhalten

- Zweige: Methyl an C2 bis C(n−1), höchstens zwei, bis Kette 6, nicht zusammen mit einer Gruppe (Gruppe wählen
  entfernt sie). Gezählt wird vom Ende mit den kleinsten Zahlen. Gruppen sitzen rechts an C1.
- Siede-Leiter: x = Zahl der C-Atome, y = °C (feste Achse). Punkte: unverzweigte Moleküle bis zur aktuellen Kette;
  Quadrate: Reihe des Vergleichs, sonst der vorigen Gruppe, sonst Alkane; Raute: verzweigtes Molekül.

## Daten und offene Punkte

- Siedetemperaturen: NIST WebBook; Löslichkeit: de.wikipedia. Quelle je Datensatz im Kommentar. Nicht PubChem wie im
  Plan (antwortete mit 503). GESTIS nicht ausgewertet.
- Ungeprüft: `wasser: kaum` der 16 verzweigten Alkane mit 6 bis 8 C-Atomen.
