/// <reference types="vite-plus/client" />
// Jede erzeugte Aufgabe jeder Seite gegen ihren naiven Löser, über 67 Seeds: Er liegt in mindestens 70 % falsch,
// und keine feste Antwort stimmt öfter als in 30 %.
import { parse } from "yaml";
import { describe, expect, it } from "vitest";
import { generate } from "../node_modules/@lernapps/app-templates/runtime/explainer/generated/values.ts";
import { naiv } from "./naiv.ts";

const texte = import.meta.glob<string>("../src/**/*.yaml", { query: "?raw", import: "default", eager: true });
const yaml = Object.entries(texte).map(
  ([pfad, text]) => [pfad.replace("../src/", ""), parse(text) as unknown] as const,
);
const daten = Object.fromEntries(
  yaml.filter(([p]) => p.startsWith("data/")).map(([p, v]) => [p.slice(5, -5), v]),
) as Parameters<typeof generate>[2];

type Block = Parameters<typeof generate>[0] & { blocks?: Block[] };
const alle = (bloecke: Block[]): Block[] => bloecke.flatMap((b) => [b, ...alle(b.blocks ?? [])]);
const aufgaben = yaml
  .filter(([p]) => !p.startsWith("data/") && p.includes("/") && !p.endsWith("chapter.yaml"))
  .flatMap(([, seite]) => alle((seite as { blocks: Block[] }).blocks))
  .filter((b) => (b.type as string) === "generated");

/** Zahlen und deutsche Texte, ohne die Hüllen der Laufzeit. */
function klar(wert: unknown): unknown {
  if (Array.isArray(wert)) return wert.map(klar);
  if (typeof wert !== "object" || wert === null) return wert;
  if ("toNumber" in wert) return (wert as { toNumber(): number }).toNumber();
  if ("texts" in wert) return (wert as { texts: Record<string, string> }).texts["de"];
  if ("de" in wert) return (wert as { de: unknown }).de;
  return Object.fromEntries(Object.entries(wert).map(([k, v]) => [k, klar(v)]));
}

describe("naive Löser", () => {
  it("findet die erzeugten Aufgaben", () => expect(aufgaben.length).toBeGreaterThanOrEqual(11));

  it.each(aufgaben.map((a) => [a.id, a] as const))("%s", (id, spec) => {
    const loeser = naiv[id];
    expect(loeser, `${id} hat keinen naiven Löser`).toBeDefined();
    const richtig: string[] = [];
    let falsch = 0;
    for (let seed = 1; seed <= 67; seed++) {
      const task = generate(spec, seed, daten);
      const aufgabe = {
        werte: klar(task.values) as Record<string, unknown>,
        optionen: klar(task.options ?? []) as string[],
      };
      const antwort = JSON.stringify(klar(task.answer));
      richtig.push(antwort);
      if (JSON.stringify(loeser!(aufgabe)) !== antwort) falsch++;
    }
    const haeufigste = Math.max(...richtig.map((r) => richtig.filter((x) => x === r).length));
    expect(falsch / 67, "naiver Löser falsch").toBeGreaterThanOrEqual(0.7);
    expect(haeufigste / 67, "häufigste feste Antwort").toBeLessThanOrEqual(0.3);
  });
});
