/// <reference types="vite-plus/client" />
import { describe, expect, it } from "vite-plus/test";
import {
  aendere,
  baue,
  benenne,
  erreichbar,
  finde,
  gueltig,
  normal,
  summenformel,
  zaehle,
  type Grenzen,
  type Gruppe,
  type Molekuel,
} from "./MolekuelBaukasten.ts";
import { parse } from "yaml";
import roh from "../data/molekuele.yaml?raw";

const DATEN = parse(roh) as (Molekuel & { name: { de: string; en: string }; siede: number; wasser: string })[];

const GRUPPEN: Gruppe[] = ["keine", "oh", "cho", "cooh"];
const ALLES: Grenzen = { regler: ["kette", "zweig", "gruppe"], gruppen: GRUPPEN, maxKette: 10 };
const mol = (kette: number, gruppe: Gruppe = "keine", zweige: number[] = []): Molekuel => ({ kette, gruppe, zweige });
const alle = erreichbar(mol(1), ALLES);

describe("Valenzen", () => {
  it("jedes C hat vier, jedes O zwei, jedes H eine Bindung", () => {
    for (const m of alle) {
      const { atome, bindungen } = baue(m);
      atome.forEach((a, i) => {
        const summe = bindungen.filter((b) => b.a === i || b.b === i).reduce((s, b) => s + b.ordnung, 0);
        expect(summe, `${benenne(m, "de")} ${a.el} ${i}`).toBe({ C: 4, O: 2, H: 1 }[a.el]);
      });
      for (const el of ["C", "H", "O"] as const) expect(atome.filter((a) => a.el === el).length).toBe(zaehle(m)[el]);
      expect(bindungen.length).toBe(atome.length - 1);
    }
  });

  it("keine zwei Atome liegen aufeinander", () => {
    for (const m of alle) {
      const { atome } = baue(m);
      atome.forEach((a, i) => {
        for (const b of atome.slice(i + 1))
          expect(Math.hypot(a.x - b.x, a.y - b.y), benenne(m, "de")).toBeGreaterThan(17);
      });
    }
  });

  it("rechnet die Summenformel", () => {
    expect(summenformel(mol(1))).toBe("CH₄");
    expect(summenformel(mol(10))).toBe("C₁₀H₂₂");
    expect(summenformel(mol(2, "oh"))).toBe("C₂H₆O");
    expect(summenformel(mol(2, "cho"))).toBe("C₂H₄O");
    expect(summenformel(mol(2, "cooh"))).toBe("C₂H₄O₂");
    expect(summenformel(mol(3, "keine", [2]))).toBe("C₄H₁₀");
  });
});

describe("Regeln des Baukastens", () => {
  it("Zweige nur innen, höchstens zwei, bis Kette 6, ohne Gruppe", () => {
    expect(gueltig(mol(3, "keine", [1]))).toBe(false);
    expect(gueltig(mol(3, "keine", [3]))).toBe(false);
    expect(gueltig(mol(7, "keine", [2]))).toBe(false);
    expect(gueltig(mol(5, "keine", [2, 2, 2]))).toBe(false);
    expect(gueltig(mol(4, "oh", [2]))).toBe(false);
    expect(gueltig(mol(11))).toBe(false);
    expect(gueltig(mol(0))).toBe(false);
  });

  it("zählt vom Ende mit den kleinsten Zahlen", () => {
    expect(normal(mol(4, "keine", [3])).zweige).toEqual([2]);
    expect(normal(mol(5, "keine", [4, 3])).zweige).toEqual([2, 3]);
    expect(normal(mol(5, "keine", [4, 2])).zweige).toEqual([2, 4]);
  });

  it("lässt nur erlaubte Aktionen zu", () => {
    expect(aendere(mol(1), { art: "kuerzer" }, ALLES)).toBeUndefined();
    expect(aendere(mol(4), { art: "laenger" }, { ...ALLES, maxKette: 4 })).toBeUndefined();
    expect(aendere(mol(2), { art: "laenger" }, { ...ALLES, regler: [] })).toBeUndefined();
    expect(aendere(mol(4, "keine", [2]), { art: "gruppe", gruppe: "oh" }, ALLES)).toEqual(mol(4, "oh"));
    expect(aendere(mol(3, "keine", [2]), { art: "kuerzer" }, ALLES)).toEqual(mol(2));
    expect(aendere(mol(6, "keine", [2]), { art: "laenger" }, ALLES)).toEqual(mol(7));
  });
});

describe("Benennung", () => {
  it.each([
    [mol(1), "Methan", "Methane"],
    [mol(8), "Octan", "Octane"],
    [mol(2, "oh"), "Ethanol", "Ethanol"],
    [mol(4, "oh"), "Butan-1-ol", "Butan-1-ol"],
    [mol(3, "cho"), "Propanal", "Propanal"],
    [mol(2, "cooh"), "Ethansäure", "Ethanoic acid"],
    [mol(3, "keine", [2]), "2-Methylpropan", "2-Methylpropane"],
    [mol(5, "keine", [4]), "2-Methylpentan", "2-Methylpentane"],
    [mol(5, "keine", [3, 3]), "3,3-Dimethylpentan", "3,3-Dimethylpentane"],
  ])("%o", (m, de, en) => {
    expect(benenne(m, "de")).toBe(de);
    expect(benenne(m, "en")).toBe(en);
  });
});

describe("Daten", () => {
  it("jedes erreichbare Molekül hat genau einen Datensatz, und kein Datensatz ist übrig", () => {
    expect(alle.length).toBe(59);
    expect(DATEN.length).toBe(alle.length);
    for (const m of alle) expect(DATEN.filter((d) => finde([d], m)).length, `${benenne(m, "de")}`).toBe(1);
  });

  it("die Namen der Daten sind die systematischen Namen", () => {
    for (const d of DATEN) {
      expect(d.name.de.split(" (")[0]).toBe(benenne(d, "de"));
      expect(d.name.en.split(" (")[0]).toBe(benenne(d, "en"));
    }
  });

  it("die Siedetemperatur steigt in jeder homologen Reihe", () => {
    for (const g of GRUPPEN) {
      const t = DATEN.filter((d) => d.gruppe === g && d.zweige.length === 0).map((d) => d.siede);
      expect(t).toEqual([...t].sort((a, b) => a - b));
    }
  });
});
