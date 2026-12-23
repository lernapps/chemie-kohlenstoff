// Logik des Molekül-Steckbaukastens: gültige Moleküle, Summenformel, Name, Atome mit Bindungen für die Zeichnung.
// Rein und ohne Texte für Lernende (außer den systematischen Namen). C hat vier, O zwei Bindungen, H eine.

export type Gruppe = "keine" | "oh" | "cho" | "cooh";
export type Regler = "kette" | "zweig" | "gruppe";
export type Sprache = "de" | "en";

/** kette = C-Atome der Hauptkette; zweige = Methylgruppen, je die Nummer des C-Atoms der Hauptkette. */
export type Molekuel = { kette: number; gruppe: Gruppe; zweige: number[] };

export const MAX_KETTE = 10;
export const MAX_KETTE_MIT_ZWEIG = 6;
export const MAX_ZWEIGE = 2;

/** Nummeriert vom Ende, das die kleinsten Zahlen ergibt, und sortiert die Zweige. */
export function normal(m: Molekuel): Molekuel {
  const vorn = [...m.zweige].sort((a, b) => a - b);
  const hinten = m.zweige.map((p) => m.kette + 1 - p).sort((a, b) => a - b);
  const erste = vorn.findIndex((p, i) => p !== hinten[i]);
  const spiegeln = erste >= 0 && hinten[erste]! < vorn[erste]!;
  return { kette: m.kette, gruppe: m.gruppe, zweige: spiegeln ? hinten : vorn };
}

/** Zweige nur an inneren C-Atomen (so bleibt die Hauptkette die längste) und nie mit funktioneller Gruppe. */
export function gueltig(m: Molekuel): boolean {
  if (!Number.isInteger(m.kette) || m.kette < 1 || m.kette > MAX_KETTE) return false;
  if (m.zweige.length === 0) return true;
  return (
    m.gruppe === "keine" &&
    m.kette <= MAX_KETTE_MIT_ZWEIG &&
    m.zweige.length <= MAX_ZWEIGE &&
    m.zweige.every((p) => Number.isInteger(p) && p >= 2 && p <= m.kette - 1)
  );
}

export function gleich(a: Molekuel, b: Molekuel): boolean {
  const x = normal(a);
  const y = normal(b);
  return x.kette === y.kette && x.gruppe === y.gruppe && x.zweige.join() === y.zweige.join();
}

/** Der Datensatz zum Molekül. */
export function finde<T extends Molekuel>(liste: readonly T[], m: Molekuel): T | undefined {
  return liste.find((e) => gleich(e, m));
}

export function cAtome(m: Molekuel): number {
  return m.kette + m.zweige.length;
}

export function zaehle(m: Molekuel): { C: number; H: number; O: number } {
  const C = cAtome(m);
  return {
    C,
    H: m.gruppe === "keine" || m.gruppe === "oh" ? 2 * C + 2 : 2 * C,
    O: m.gruppe === "keine" ? 0 : m.gruppe === "cooh" ? 2 : 1,
  };
}

const TIEF = "₀₁₂₃₄₅₆₇₈₉";

export function summenformel(m: Molekuel): string {
  return Object.entries(zaehle(m))
    .filter(([, n]) => n > 0)
    .map(([el, n]) => el + (n === 1 ? "" : String(n).replace(/\d/g, (z) => TIEF[Number(z)]!)))
    .join("");
}

const STAMM = ["Meth", "Eth", "Prop", "But", "Pent", "Hex", "Hept", "Oct", "Non", "Dec"];

/** Systematischer Name (ohne Trivialnamen). */
export function benenne(m: Molekuel, sprache: Sprache): string {
  const { kette, gruppe, zweige } = normal(m);
  const stamm = STAMM[kette - 1]!;
  const de = sprache === "de";
  if (gruppe === "oh") return kette < 3 ? `${stamm}anol` : `${stamm}an-1-ol`;
  if (gruppe === "cho") return `${stamm}anal`;
  if (gruppe === "cooh") return de ? `${stamm}ansäure` : `${stamm}anoic acid`;
  const alkan = `${stamm}an${de ? "" : "e"}`;
  if (zweige.length === 0) return alkan;
  const vorsilbe = zweige.length === 2 ? "Dimethyl" : "Methyl";
  return `${zweige.join(",")}-${vorsilbe}${alkan.toLowerCase()}`;
}

export type Grenzen = { regler: readonly Regler[]; gruppen: readonly Gruppe[]; maxKette: number };

export type Aktion =
  | { art: "kuerzer" }
  | { art: "laenger" }
  | { art: "zweigDazu"; ort: number }
  | { art: "zweigWeg" }
  | { art: "gruppe"; gruppe: Gruppe };

/** Das neue Molekül nach einem Tastendruck, oder undefined, wenn die Aktion hier nicht geht. */
export function aendere(m: Molekuel, a: Aktion, g: Grenzen): Molekuel | undefined {
  let neu: Molekuel;
  if (a.art === "kuerzer" || a.art === "laenger") {
    if (!g.regler.includes("kette")) return undefined;
    const kette = m.kette + (a.art === "laenger" ? 1 : -1);
    if (kette > g.maxKette) return undefined;
    // Zweige, die nicht mehr passen, fallen weg
    const passt = kette <= MAX_KETTE_MIT_ZWEIG ? m.zweige.filter((p) => p < kette) : [];
    neu = { ...m, kette, zweige: passt };
  } else if (a.art === "gruppe") {
    if (!g.regler.includes("gruppe") || !g.gruppen.includes(a.gruppe)) return undefined;
    neu = { kette: m.kette, gruppe: a.gruppe, zweige: a.gruppe === "keine" ? m.zweige : [] };
  } else {
    if (!g.regler.includes("zweig")) return undefined;
    if (a.art === "zweigWeg" && m.zweige.length === 0) return undefined;
    const zweige = a.art === "zweigDazu" ? [...m.zweige, a.ort] : m.zweige.slice(0, -1);
    neu = { ...m, zweige };
  }
  return gueltig(neu) ? normal(neu) : undefined;
}

/** Die C-Atome, an die noch ein Zweig passt. */
export function zweigOrte(m: Molekuel): number[] {
  if (m.gruppe !== "keine" || m.kette > MAX_KETTE_MIT_ZWEIG || m.zweige.length >= MAX_ZWEIGE) return [];
  return Array.from({ length: Math.max(0, m.kette - 2) }, (_, i) => i + 2);
}

/** Alle Moleküle, die man von start aus mit den Reglern bauen kann. */
export function erreichbar(start: Molekuel, g: Grenzen): Molekuel[] {
  const gefunden = [normal(start)];
  for (let i = 0; i < gefunden.length; i++) {
    const m = gefunden[i]!;
    const aktionen: Aktion[] = [
      { art: "kuerzer" },
      { art: "laenger" },
      { art: "zweigWeg" },
      ...zweigOrte(m).map((ort): Aktion => ({ art: "zweigDazu", ort })),
      ...g.gruppen.map((gruppe): Aktion => ({ art: "gruppe", gruppe })),
    ];
    for (const a of aktionen) {
      const neu = aendere(m, a, g);
      if (neu && !gefunden.some((x) => gleich(x, neu))) gefunden.push(neu);
    }
  }
  return gefunden;
}

export type Atom = { el: "C" | "H" | "O"; x: number; y: number; nummer?: number };
export type Bindung = { a: number; b: number; ordnung: 1 | 2 };

/** Abstand zweier Kettenatome in der Zeichnung. */
export const SCHRITT = 32;
const ZWEIG = 52;

/** Atome mit Lage und Bindungen. Die Gruppe sitzt rechts, dort ist C-Atom 1; ohne Gruppe ist C-Atom 1 links. */
export function baue(m: Molekuel): { atome: Atom[]; bindungen: Bindung[] } {
  const { kette, gruppe, zweige } = normal(m);
  const atome: Atom[] = [];
  const bindungen: Bindung[] = [];
  const setze = (el: Atom["el"], x: number, y: number, an?: number, ordnung: 1 | 2 = 1): number => {
    const i = atome.push({ el, x, y }) - 1;
    if (an !== undefined) bindungen.push({ a: an, b: i, ordnung });
    return i;
  };
  const gedreht = gruppe !== "keine";
  const cs: number[] = [];
  for (let spalte = 0; spalte < kette; spalte++) {
    cs.push(setze("C", spalte * SCHRITT, 0, cs[spalte - 1]));
    atome[cs[spalte]!]!.nummer = gedreht ? kette - spalte : spalte + 1;
  }
  cs.forEach((c, spalte) => {
    const x = spalte * SCHRITT;
    const nummer = atome[c]!.nummer!;
    const amGruppenEnde = gedreht && nummer === 1;
    if (spalte === 0) setze("H", x - SCHRITT, 0, c);
    if (spalte === kette - 1 && !gedreht) setze("H", x + SCHRITT, 0, c);
    if (amGruppenEnde && gruppe === "cho") {
      setze("H", x, -SCHRITT, c);
      setze("O", x + SCHRITT, 0, c, 2);
    } else if (amGruppenEnde && gruppe === "cooh") {
      setze("O", x, -SCHRITT, c, 2);
      setze("H", x + 2 * SCHRITT, 0, setze("O", x + SCHRITT, 0, c));
    } else {
      // oben und unten: erst Zweige (der erste nach oben, der zweite nach unten), dann H
      const frei = [-1, 1];
      for (const [i, p] of zweige.entries()) {
        if (p !== nummer) continue;
        const r = i === 0 ? -1 : 1;
        frei.splice(frei.indexOf(r), 1);
        const z = setze("C", x, r * ZWEIG, c);
        setze("H", x - SCHRITT * 0.8, r * ZWEIG, z);
        setze("H", x + SCHRITT * 0.8, r * ZWEIG, z);
        setze("H", x, r * (ZWEIG + SCHRITT), z);
      }
      for (const r of frei) setze("H", x, r * SCHRITT, c);
      if (amGruppenEnde) setze("H", x + 2 * SCHRITT, 0, setze("O", x + SCHRITT, 0, c));
    }
  });
  return { atome, bindungen };
}
