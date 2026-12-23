# Fachprüfung (Chemie, Sicherheit, Bildrechte), Stand ecd773a, 2026-12-23

Alle Seiten, `src/data/`, beide Komponenten (Logik und Texte) und Bilder gelesen; Piktogramme und SVG gerendert angesehen.
Kein Code geändert. Urteil: **noch nicht reif für den PR**, vier Funde unter „Schwer“. Quellen am Ende, nur Geöffnetes.

## Schwer

1. **Butan/Isobutan-Versuch ist physikalisch falsch** (`ketten/verzweigungen`, Schritt 3 und `nojs`, de/en).
   „Gas B wird in ein zweites gekühltes Glas geleitet … siedet“: Isobutan siedet bei etwa −11 °C (262 ± 2 K) und kondensiert
   in einem −5 °C kalten Glas gar nicht, es strömt als Gas durch. Butan (273 ± 1 K) kondensiert dort nur knapp. [Q1]
   **Korrigieren:** beide Gase vorher in einem Kältebad unter −12 °C (z. B. −20 °C) verflüssigen, dann beide Gläser in ein
   Bad von etwa −5 °C stellen: B siedet, A bleibt ruhig. Bild, `nojs` und Plan anpassen.
2. **Wachs-Aufgaben sind falsch** (`src/data/gegenstaende.yaml`, Übung `bau-waehlen`, 2 von 8 Fällen).
   „Überzug soll schon in lauwarmem Wasser dünnflüssig abfließen“ und „Masse soll schon in der Hand zerfließen und wie Öl
   tropfen“ → „Wachs“. Paraffinwachs schmilzt erst bei etwa 45 °C (weich) bis 50–60 °C (hart). [Q2] Weder Hand noch
   lauwarmes Wasser reichen. **Korrigieren** (z. B. „in heißem Wasser von 80 °C dünnflüssig“) oder die zwei Fälle
   **streichen** und die Option „Wachs“ als Ablenker behalten.
3. **Hexan ohne jede Gefahrenangabe** (`ketten/siedetemperatur`, Versuch). Genannt werden nur die Gefahren von Pentan.
   n-Hexan: H225, H304, H315, H336, **H361f** (Fruchtbarkeit), **H373** (Organschäden), H411, Signalwort Gefahr. [Q3]
   Nach RiSU ist Kat.-2-Reproduktionstoxizität für Schwangere eine unverantwortbare Gefährdung (I – 3.7); Ersatzstoffe
   sind zu prüfen. [Q4]
   **Korrigieren:** Hexan durch Heptan ersetzen (bleibt bei 45 °C ruhig; dessen Datenblatt dann öffnen und nennen), sonst
   die H-Sätze von Hexan samt H361f/H373 ergänzen.
4. **Übung lässt Essigsäure und Pentan auf die Haut tropfen** (`gruppen/vergleich`, `verdunsten-neu`: „Auf der Haut liegen
   Tropfen“). Reine Essigsäure: H226, H314 (schwere Verätzungen), H318. [Q5] Pentan: H225, EUH066. [Q6] **Korrigieren:**
   „Auf einer Glasplatte liegen Tropfen“ (de/en). Die Reihenfolge selbst stimmt (562 / 58 / 15,8 hPa bei 20 °C). [Q7]

## Mittel

5. **„GHS07: Achtung / warning“** (`alkohole`, `siedetemperatur`, `loeslichkeit`, `vergleich`): „Achtung“ ist ein
   Signalwort, nicht der Name des Piktogramms; Ethanol, Pentan und Butan-1-ol haben das Signalwort **Gefahr**. [Q6, Q8, Q9]
   **Korrigieren:** „GHS07: Ausrufezeichen“ bzw. „reizend / gesundheitsschädlich“.
6. **Versuch zu Hause „Essig auf Natron“:** nur „Haushaltsessig“. **Ergänzen:** „keine Essig-Essenz (ätzend)“. Essigessenz
   ist 25 %ige Essigsäure, die Seite dazu führt Gefahr, H314. [Q10] Natron selbst ist nicht eingestuft. [Q11]
7. **Paraffinöl** (`alkane`, `alkohole`): Die Seite sagt nicht, dass es **dickflüssiges** sein muss. Das im Plan gewählte
   (subliquidum) ist laut Datenblatt von 2012 nicht eingestuft [Q12]; dünnflüssiges wäre laut Plan H304 (nicht selbst
   geöffnet). **Ergänzen:** „dickflüssiges Paraffinöl“.
8. **Bildnachweis fehlt im Repo.** `VersuchZeichen.ts` verweist auf `nachweis.yaml` „there“ (Branch `vorgaben`); nach dem
   Merge gibt es die Datei nicht. Der Plan verlangt „mit nachweis.yaml“, die Regeln „frei lizenziert mit Nachweis“. Rechtlich
   unkritisch: die neun Dateien sind auf Commons „Public domain“, Nennung nicht verlangt. [Q13] **Ergänzen:** Nachweis in
   `src/images/nachweis.yaml` oder README. Die eigenen SVG sind als „eigene Zeichnung, CC0-1.0“ ausgewiesen: passt.
9. **Polymerisation** (`kunststoffe`): „Ein Elektronenpaar davon löst sich und bindet das nächste Molekül.“ Aus der
   Doppelbindung entsteht an **jedem** der zwei C-Atome eine neue Bindung; ein Paar allein bindet nicht beide Nachbarn.
   **Korrigieren:** „Eine der zwei Bindungen klappt auf. So kann jedes der beiden C-Atome ein Nachbarmolekül binden.“
   (eigenes Fachurteil, keine geöffnete Quelle).

## Leicht

10. `loeslichkeit`, `teil-wirkung`: „Molekül ohne O-Atom → bleibt als Schicht auf Wasser“ gilt nicht allgemein (manche
    sind dichter als Wasser oder lösen sich). **Korrigieren:** „Molekül nur aus C und H“. (eigenes Fachurteil)
11. `kunststoffe`, Schritt 3: Das harte Teil verschwindet aus dem Bild (`feststoff` fehlt), es liegt aber noch im Glas.
12. Pentan: EUH066 (spröde Haut bei wiederholtem Kontakt) fehlt im Text; vertretbar. [Q6]

## Offene Punkte aus dem Plan, jetzt belegt

- n-Butan, Isobutan: H220, H280 bestätigt. [Q14] Pentan: H225, H304, H336, H411 [Q6]; Ethanol H225, H319 [Q8];
  Butan-1-ol H226, H302, H315, H318, H335, H336 [Q9].
- Pentan siedet, Hexan nicht bei 45 °C: NIST 309,2 K und 341,9 K. [Q1]
- Polycaprolacton bei 70 °C: Schmelztemperatur etwa 60 °C, in heißem Wasser knetbar [Q15]; Herstellerblatt (2007, alt):
  minimale Gefahren. [Q16]
- Buten C₄H₈, Styrol C₈H₈ [Q17]. Duroplaste zersetzen sich statt zu schmelzen [Q18] (für „alle Kunststoffe zersetzen sich
  bei großer Hitze“ nur dieser Teil belegt).
- Latexhinweis: RiSU I – 3.8 nennt Naturgummilatex als sensibilisierend. [Q4]
- Essig/Natron zu Hause harmlos: Natron nicht eingestuft [Q11]; Haushaltsessig selbst ohne geöffnetes Datenblatt.
- „Verdunstet schneller, was tiefer siedet“: für Pentan, Ethanol, Essigsäure passt es [Q7]; die Seite sagt richtig „in der Regel“.

## Ungeprüft

- Siedetemperaturen: nur Butan, Isobutan, Pentan, Hexan an NIST nachgeprüft. Die übrigen erscheinen nach Fachkenntnis
  plausibel, sind aber nicht erneut belegt: NIST antwortete dem Prüfskript mit `HTTP Error 403: Forbidden` (nicht umgangen),
  PubChem mit `503 PUGREST.ServerBusy` und `429 Too Many Requests (agent proxy: … slow down)`.
- Löslichkeitsklassen (auch die der verzweigten Alkane) und Stoffwerte aus `konzepte/daten/`: nur auf Plausibilität.
- Kein Versuch real durchgeführt (Trübung, Schichtenzahl bei Butan-1-ol, Tropfenverlauf, Aussehen der weichen PCL-Masse).
- Octan-1-ol (H319, H412): Datenblatt aus dem Plan nicht erneut geöffnet. RiSU nur in den zitierten Abschnitten gelesen.
- GESTIS und `gestis-api.dguv.de` nicht benutzt.

## Quellen

- Q1 NIST WebBook, `https://webbook.nist.gov/cgi/cbook.cgi?ID=C106978&Units=SI&Mask=4` (ebenso C75285, C109660, C110543)
- Q2 `https://de.wikipedia.org/wiki/Paraffin`
- Q3 TU Braunschweig zl2115: `https://www.tu-braunschweig.de/fileadmin/Redaktionsgruppen/Stabsstellen/ZLCHEM/zl2115-sdb.pdf`
- Q4 RiSU der KMK, Stand 21.09.2023: `https://www.kmk.org/fileadmin/Dateien/veroeffentlichungen_beschluesse/1994/1994_09_09-Sicherheit-im-Unterricht.pdf`
- Q5 TU Braunschweig zl2107 (Essigsäure, 2016): `…/ZLCHEM/zl2107-sdb.pdf`
- Q6 TU Braunschweig zl1118 (Pentan, 2018): `…/ZLCHEM/zl1118-sdb.pdf`
- Q7 `https://de.wikipedia.org/wiki/Pentan`, `https://de.wikipedia.org/wiki/Essigsäure`; Ethanol 58 hPa laut Plan (Wikipedia, nicht erneut geöffnet)
- Q8 TU Braunschweig zl1108 (Ethanol): `…/ZLCHEM/zl1108-sdb.pdf`
- Q9 TU Braunschweig zl2114 (Butan-1-ol): `…/ZLCHEM/zl2114-sdb.pdf`
- Q10 `https://de.wikipedia.org/wiki/Essigessenz`
- Q11 TU Braunschweig zl4118 (Natriumhydrogencarbonat): `…/ZLCHEM/zl4118-sdb.pdf`
- Q12 TU Braunschweig zl3116 (Paraffin subliquidum, 2012): `…/ZLCHEM/zl3116-sdb.pdf`
- Q13 Commons-API `extmetadata` zu ISO 7010 M004, M009 und GHS-pictogram-{flamme, rondflam, bottle, acid, exclam, silhouette, pollu}
- Q14 `https://progas.de/media/556/download/…n-Butan…`, `https://progas.de/media/554/download/PROGAS-Isobutan-Sicherheitsdatenblatt-deutsch.pdf?v=2`
- Q15 `https://en.wikipedia.org/wiki/Polycaprolactone`
- Q16 `https://cdn.shopify.com/s/files/1/0186/9060/files/thermo-beads-capa6500_070321.pdf`
- Q17 `https://de.wikipedia.org/wiki/Butene`, `https://de.wikipedia.org/wiki/Styrol`
- Q18 `https://de.wikipedia.org/wiki/Duroplaste`
