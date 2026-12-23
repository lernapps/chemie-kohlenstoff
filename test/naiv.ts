// Naive Löser der erzeugten Aufgaben (Regeln des Epics, §4): wer die Seite nicht gelesen hat, nimmt eine gezeigte
// Zahl, rechnet mit ihr das Nächstliegende oder wählt die erste passende Möglichkeit.

/** Was eine lernende Person an der Aufgabe sieht: die gezogenen Werte und bei Auswahl die Möglichkeiten. */
export type Aufgabe = { werte: Record<string, unknown>; optionen: string[] };

const zahl = (a: Aufgabe, name: string): number => Number(a.werte[name]);
const feld = (a: Aufgabe, name: string, f: string): string => String((a.werte[name] as Record<string, unknown>)[f]);
const erste = (a: Aufgabe): string => a.optionen[0]!;
/** Die Zahl aus der Aufgabe als Platz in der Liste der Möglichkeiten gelesen. */
const platz = (a: Aufgabe, n: number): string => a.optionen[Math.max(0, Math.min(a.optionen.length - 1, n - 1))]!;

export const naiv: Record<string, (a: Aufgabe) => number | string | string[]> = {
  "h-atome": (a) => 2 * zahl(a, "n"),
  "c-atome": (a) => zahl(a, "h") / 2,
  "name-kette": (a) => platz(a, Number(feld(a, "a", "k"))),
  reihe: (a) => platz(a, Number(feld(a, "r", "k"))),
  "zweig-name": erste,
  "isomer-gerade": erste,
  "kalt-fluessig": erste,
  // die Namen so lassen, wie sie dastehen
  "reihenfolge-neu": (a) => (a.werte["a"] as { name: unknown }[]).map((e) => String(e.name)),
  "atome-zaehlen": (a) => zahl(a, "n"),
  "monomere-zaehlen": (a) => zahl(a, "N") / 2,
  "bau-waehlen": erste,
  "alkanol-name": (a) => platz(a, Number(feld(a, "a", "k"))),
  "alkanol-reihe": (a) => platz(a, Number(feld(a, "r", "k"))),
  "klasse-erkennen": erste,
  "gruppen-name": erste,
  // ohne die Seite: nach der Länge ordnen, die der Name verrät, oder die Namen so lassen
  "loeslich-ordnen": (a) => {
    const stamm = ["Meth", "Eth", "Prop", "But", "Pent", "Hex", "Hept", "Oct", "Non", "Dec"];
    const laenge = (n: string) => stamm.reduce((treffer, s, i) => (n.startsWith(s) ? i : treffer), -1);
    return (a.werte["a"] as { name: unknown }[]).map((e) => String(e.name)).sort((x, y) => laenge(x) - laenge(y));
  },
  "siede-vergleich": (a) => [...(a.werte["r"] as { folge: string[] }).folge].sort(),
};
