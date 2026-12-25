<script setup lang="ts">
// Molekül-Steckbaukasten: Kohlenstoffketten bauen, benennen, vergleichen; Leiter der Siedetemperaturen oder der
// Löslichkeit. Nur Anzeige mit Bedienung, keine Übung. Logik in MolekuelBaukasten.ts, Daten in src/data/molekuele.yaml,
// Atomfarben aus konzepte/daten/elementfarben.yaml.
import { computed, ref } from "vue";
import {
  aendere,
  baue,
  cAtome,
  finde,
  gleich,
  normal,
  summenformel,
  zweigOrte,
  type Aktion,
  type Gruppe,
  type Molekuel,
} from "./MolekuelBaukasten.ts";

type Teil = { kette: number; gruppe: "keine" | "oh" | "cho" | "cooh"; zweige: number[] };
type Eintrag = {
  kette: number;
  gruppe: "keine" | "oh" | "cho" | "cooh";
  zweige: number[];
  name: string;
  stoffklasse: string;
  siede: number;
  wasser: "gut" | "maessig" | "kaum";
};

const props = defineProps<{
  molekuele: Eintrag[];
  start: Teil;
  regler: ("kette" | "zweig" | "gruppe")[];
  gruppen: ("keine" | "oh" | "cho" | "cooh")[];
  maxKette: number;
  ansichten: ("struktur" | "kugeln" | "summenformel")[];
  mitName: boolean;
  leiter: "keine" | "siede" | "loeslichkeit";
  vergleich?: Teil;
  ebene?: "teilchen" | "formel";
  texte: {
    kette: string;
    kuerzer: string;
    laenger: string;
    zweigDazu: string;
    zweigWeg: string;
    zweigOrt: string;
    gruppe: string;
    gruppeKeine: string;
    gruppeOh: string;
    gruppeCho: string;
    gruppeCooh: string;
    zurueck: string;
    marke: string;
    markeFormel: string;
    markeStoff: string;
    summenformel: string;
    leiterTitel: string;
    leiterAchse: string;
    siedeEinheit: string;
    wasserGut: string;
    wasserMaessig: string;
    wasserKaum: string;
    status: string;
  };
}>();

const molekuel = ref<Molekuel>(normal(props.start));
// die andere Reihe in der Leiter: die des Vergleichs, sonst die vorige Gruppe, sonst die Alkane
const vorige = ref<Gruppe>("keine");

const grenzen = computed(() => ({ regler: props.regler, gruppen: props.gruppen, maxKette: props.maxKette }));
function neu(a: Aktion): Molekuel | undefined {
  return aendere(molekuel.value, a, grenzen.value);
}
function tu(a: Aktion): void {
  const m = neu(a);
  if (!m) return;
  if (m.gruppe !== molekuel.value.gruppe) vorige.value = molekuel.value.gruppe;
  molekuel.value = m;
}
function zurueck(): void {
  molekuel.value = normal(props.start);
  vorige.value = "keine";
}

const gruppenName = computed<Record<Gruppe, string>>(() => ({
  keine: props.texte.gruppeKeine,
  oh: props.texte.gruppeOh,
  cho: props.texte.gruppeCho,
  cooh: props.texte.gruppeCooh,
}));
const wasserName = computed(() => ({
  gut: props.texte.wasserGut,
  maessig: props.texte.wasserMaessig,
  kaum: props.texte.wasserKaum,
}));

const grad = (t: number): string => `${t < 0 ? "−" : ""}${Math.abs(t)}`;
const temperatur = (t: number): string => `${grad(t)} ${props.texte.siedeEinheit}`;

/* ---------- Zeichnung ---------- */
const FARBE = {
  H: { fuellung: "#ffffff", schrift: "#111111", r: 8 },
  C: { fuellung: "#3f3f46", schrift: "#ffffff", r: 10 },
  O: { fuellung: "#c62828", schrift: "#ffffff", r: 10 },
};

function zeichne(m: Molekuel) {
  const { atome, bindungen } = baue(m);
  const xs = atome.map((a) => a.x);
  const ys = atome.map((a) => a.y);
  const x = Math.min(...xs) - 14;
  const y = Math.min(...ys) - 14;
  const breite = Math.max(...xs) - x + 14;
  const hoehe = Math.max(...ys) - y + 14;
  return {
    atome,
    box: `${x} ${y} ${breite} ${hoehe}`,
    maxBreite: `${Math.round(breite * 1.5)}px`,
    linien: (abstand: number) =>
      bindungen.flatMap((b, i) => {
        const p = atome[b.a]!;
        const q = atome[b.b]!;
        const laenge = Math.hypot(q.x - p.x, q.y - p.y);
        const ux = (q.x - p.x) / laenge;
        const uy = (q.y - p.y) / laenge;
        return (b.ordnung === 2 ? [-3, 3] : [0]).map((v) => ({
          key: `${i}/${v}`,
          x1: p.x + ux * abstand - uy * v,
          y1: p.y + uy * abstand + ux * v,
          x2: q.x - ux * abstand - uy * v,
          y2: q.y - uy * abstand + ux * v,
        }));
      }),
  };
}

const karten = computed(() =>
  [molekuel.value, ...(props.vergleich ? [normal(props.vergleich)] : [])].map((m) => {
    const eintrag = finde(props.molekuele, m);
    return {
      m,
      name: eintrag?.name ?? "",
      klasse: eintrag?.stoffklasse ?? "",
      formel: summenformel(m),
      bild: zeichne(m),
      nummern: props.regler.includes("zweig") || m.zweige.length > 0,
    };
  }),
);
const bilder = computed(() => props.ansichten.filter((a) => a !== "summenformel"));
const eintrag = computed(() => finde(props.molekuele, molekuel.value));

const status = computed(() => {
  const e = eintrag.value;
  if (!e) return "";
  const name = props.mitName ? e.name : "";
  let text = props.texte.status.replace("{name}", name).replace("{formel}", summenformel(molekuel.value));
  if (props.leiter === "siede") text += `. ${props.texte.leiterTitel}: ${temperatur(e.siede)}`;
  if (props.leiter === "loeslichkeit") text += `. ${props.texte.leiterTitel}: ${wasserName.value[e.wasser]}`;
  return text;
});

/* ---------- Leiter ---------- */
const andere = computed<Gruppe>(() => {
  if (props.vergleich) return props.vergleich.gruppe;
  const g = molekuel.value.gruppe;
  return vorige.value !== g ? vorige.value : "keine";
});

/** Die unverzweigten Moleküle einer Gruppe von 1 bis n C-Atome. */
const reihe = (gruppe: Gruppe, n: number): Eintrag[] =>
  props.molekuele
    .filter((e) => e.gruppe === gruppe && e.zweige.length === 0 && e.kette <= n)
    .sort((a, b) => a.kette - b.kette);

const reihen = computed(() => {
  const m = molekuel.value;
  const erste = { gruppe: m.gruppe, eintraege: reihe(m.gruppe, m.kette) };
  const g = andere.value;
  const laenge = Math.max(m.kette, props.vergleich?.kette ?? 0);
  return g === m.gruppe ? [erste] : [erste, { gruppe: g, eintraege: reihe(g, laenge) }];
});

/** Verzweigte Moleküle stehen als eigene Marke neben ihrer C-Zahl. */
const verzweigte = computed(() =>
  [molekuel.value, ...(props.vergleich ? [props.vergleich] : [])].flatMap((m) => {
    const e = m.zweige.length > 0 ? finde(props.molekuele, m) : undefined;
    return e ? [e] : [];
  }),
);

// feste Achse über alle Einträge, die hier vorkommen können, damit nichts springt
const achse = computed(() => {
  const erlaubt = new Set<Gruppe>([...props.gruppen, props.start.gruppe]);
  if (props.vergleich) erlaubt.add(props.vergleich.gruppe);
  erlaubt.add("keine");
  const nMax = Math.max(
    props.regler.includes("kette") ? props.maxKette : cAtome(props.start),
    props.regler.includes("zweig") ? Math.min(props.maxKette, 6) + 2 : 0,
    props.vergleich ? cAtome(props.vergleich) : 0,
    cAtome(props.start),
    2,
  );
  const werte = props.molekuele.filter((e) => erlaubt.has(e.gruppe) && cAtome(e) <= nMax).map((e) => e.siede);
  const unten = Math.floor((Math.min(0, ...werte) - 20) / 50) * 50;
  const oben = Math.ceil((Math.max(50, ...werte) + 20) / 50) * 50;
  return { unten, oben, nMax };
});

// oben bleibt Platz für die Einheit über der obersten Zahl der Achse
const L = { links: 40, rechts: 320, oben: 24, unten: 292 };
const xVon = (c: number): number => L.links + ((c - 0.5) * (L.rechts - L.links)) / achse.value.nMax;
const yVon = (t: number): number =>
  L.unten - ((t - achse.value.unten) * (L.unten - L.oben)) / (achse.value.oben - achse.value.unten);
const striche = computed(() => {
  const alle: number[] = [];
  for (let t = achse.value.unten; t <= achse.value.oben; t += 50) alle.push(t);
  return alle;
});
const aktuell = (e: Eintrag): boolean => gleich(e, molekuel.value);
</script>

<template>
  <div class="mb">
    <p class="mb-marken">
      <span v-if="bilder.length" class="mb-marke" :class="`mb-${ebene ?? 'teilchen'}`">{{ texte.marke }}</span>
    </p>

    <div class="mb-karten">
      <div v-for="(karte, k) in karten" :key="k" class="mb-karte">
        <svg
          v-for="art in bilder"
          :key="art"
          class="mb-bild"
          :viewBox="karte.bild.box"
          :style="{ maxWidth: karte.bild.maxBreite }"
          role="img"
          :aria-label="mitName ? `${karte.name}, ${karte.formel}` : karte.formel"
        >
          <line
            v-for="l in karte.bild.linien(art === 'kugeln' ? 0 : 10)"
            :key="l.key"
            :x1="l.x1"
            :y1="l.y1"
            :x2="l.x2"
            :y2="l.y2"
            class="mb-bindung"
          />
          <g v-for="(a, i) in karte.bild.atome" :key="i">
            <template v-if="art === 'kugeln'">
              <circle :cx="a.x" :cy="a.y" :r="FARBE[a.el].r + 1" class="mb-hof" />
              <circle :cx="a.x" :cy="a.y" :r="FARBE[a.el].r" :fill="FARBE[a.el].fuellung" stroke="#333333" />
            </template>
            <text
              :x="a.x"
              :y="a.y"
              class="mb-symbol"
              :style="art === 'kugeln' ? { fill: FARBE[a.el].schrift, fontSize: '12px' } : {}"
            >
              {{ a.el }}
            </text>
            <text v-if="karte.nummern && a.nummer" :x="a.x + 11" :y="a.y - 10" class="mb-nummer">{{ a.nummer }}</text>
          </g>
        </svg>

        <p v-if="mitName" class="mb-name">
          <strong>{{ karte.name }}</strong> <span class="mb-klasse">{{ karte.klasse }}</span>
        </p>
        <p v-if="ansichten.includes('summenformel')" class="mb-summe">
          <span v-if="ebene !== 'formel' || !bilder.length" class="mb-marke mb-formel">{{ texte.markeFormel }}</span>
          <span
            >{{ texte.summenformel }}: <strong>{{ karte.formel }}</strong></span
          >
        </p>
      </div>
    </div>

    <div v-if="regler.length" class="mb-regler">
      <div v-if="regler.includes('kette')" class="mb-gruppe" role="group" :aria-label="texte.kette">
        <span class="mb-titel">{{ texte.kette }}</span>
        <button type="button" :aria-disabled="!neu({ art: 'kuerzer' })" @click="tu({ art: 'kuerzer' })">
          {{ texte.kuerzer }}
        </button>
        <button type="button" :aria-disabled="!neu({ art: 'laenger' })" @click="tu({ art: 'laenger' })">
          {{ texte.laenger }}
        </button>
      </div>
      <div v-if="regler.includes('zweig')" class="mb-gruppe" role="group" :aria-label="texte.zweigDazu">
        <span v-if="zweigOrte(molekuel).length" class="mb-titel">{{ texte.zweigDazu }}</span>
        <button v-for="ort in zweigOrte(molekuel)" :key="ort" type="button" @click="tu({ art: 'zweigDazu', ort })">
          {{ texte.zweigOrt.replace("{n}", String(ort)) }}
        </button>
        <button type="button" :aria-disabled="!neu({ art: 'zweigWeg' })" @click="tu({ art: 'zweigWeg' })">
          {{ texte.zweigWeg }}
        </button>
      </div>
      <div v-if="regler.includes('gruppe')" class="mb-gruppe" role="group" :aria-label="texte.gruppe">
        <span class="mb-titel">{{ texte.gruppe }}</span>
        <button
          v-for="g in gruppen"
          :key="g"
          type="button"
          :aria-pressed="molekuel.gruppe === g"
          @click="tu({ art: 'gruppe', gruppe: g })"
        >
          {{ gruppenName[g] }}
        </button>
      </div>
      <div class="mb-gruppe">
        <button type="button" @click="zurueck">{{ texte.zurueck }}</button>
      </div>
    </div>
    <p class="mb-sr" aria-live="polite">{{ status }}</p>

    <div v-if="leiter !== 'keine'" class="mb-leiter">
      <p class="mb-marken">
        <span class="mb-marke mb-stoff">{{ texte.markeStoff }}</span>
        <span class="mb-titel">{{ texte.leiterTitel }}</span>
      </p>
      <p v-if="reihen.length > 1 && leiter === 'siede'" class="mb-legende">
        <span v-for="(r, i) in reihen" :key="r.gruppe">
          <span aria-hidden="true">{{ i === 0 ? "●" : "□" }}</span>
          {{ gruppenName[r.gruppe] }}
        </span>
      </p>

      <template v-if="leiter === 'siede'">
        <svg class="mb-skala" viewBox="0 0 330 320" aria-hidden="true">
          <g v-for="t in striche" :key="t">
            <line :x1="L.links" :x2="L.rechts" :y1="yVon(t)" :y2="yVon(t)" class="mb-raster" />
            <text :x="L.links - 4" :y="yVon(t)" class="mb-achse">{{ grad(t) }}</text>
          </g>
          <text x="4" y="8" class="mb-einheit">{{ texte.siedeEinheit }}</text>
          <line :x1="L.links" :x2="L.rechts" :y1="yVon(20)" :y2="yVon(20)" class="mb-raum" />
          <text :x="L.rechts" :y="yVon(20) - 6" class="mb-raumtext">20 {{ texte.siedeEinheit }}</text>
          <text v-for="c in achse.nMax" :key="c" :x="xVon(c)" :y="L.unten + 12" class="mb-zahl">{{ c }}</text>
          <text :x="(L.links + L.rechts) / 2" y="316" class="mb-zahl">{{ texte.leiterAchse }}</text>
          <template v-for="(r, i) in reihen" :key="r.gruppe">
            <template v-for="e in r.eintraege" :key="e.kette">
              <circle
                v-if="i === 0"
                :cx="xVon(e.kette)"
                :cy="yVon(e.siede)"
                :r="aktuell(e) ? 6 : 4"
                :class="aktuell(e) ? 'mb-jetzt' : 'mb-punkt'"
              />
              <rect v-else :x="xVon(e.kette) - 4" :y="yVon(e.siede) - 4" width="8" height="8" class="mb-anders" />
              <text
                :x="xVon(e.kette)"
                :y="yVon(e.siede) + (i === 0 ? -11 : 14)"
                class="mb-wert"
                :class="{ 'mb-wert-jetzt': i === 0 && aktuell(e), 'mb-wert-anders': i > 0 }"
              >
                {{ grad(e.siede) }}
              </text>
            </template>
          </template>
          <g v-for="e in verzweigte" :key="e.name">
            <path
              :d="`M ${xVon(cAtome(e)) + 9} ${yVon(e.siede) - 6} l 6 6 l -6 6 l -6 -6 z`"
              :class="aktuell(e) ? 'mb-jetzt' : 'mb-anders'"
            />
            <text :x="xVon(cAtome(e)) + 18" :y="yVon(e.siede)" class="mb-zweigwert">{{ grad(e.siede) }}</text>
          </g>
        </svg>
        <ul class="mb-sr">
          <template v-for="r in reihen" :key="r.gruppe">
            <li v-for="e in r.eintraege" :key="e.name">{{ e.name }}: {{ temperatur(e.siede) }}</li>
          </template>
          <li v-for="e in verzweigte" :key="e.name">{{ e.name }}: {{ temperatur(e.siede) }}</li>
        </ul>
      </template>

      <ul v-else class="mb-sprossen">
        <!-- the columns are named where they stand -->
        <template v-if="reihen.length > 1">
          <li
            v-for="(r, i) in reihen"
            :key="`kopf-${r.gruppe}`"
            class="mb-spalte"
            :style="{ gridColumn: i + 1, gridRow: 1 }"
          >
            {{ gruppenName[r.gruppe] }}
          </li>
        </template>
        <template v-for="(r, i) in reihen" :key="r.gruppe">
          <li
            v-for="e in r.eintraege"
            :key="e.name"
            :style="{ gridColumn: i + 1, gridRow: e.kette + 1 }"
            :class="{ 'mb-sprosse-jetzt': aktuell(e) }"
            :aria-current="aktuell(e) || undefined"
          >
            <span class="mb-muster" :class="`mb-${e.wasser}`" aria-hidden="true"></span>
            <span
              >{{ e.name }}: <strong>{{ wasserName[e.wasser] }}</strong></span
            >
          </li>
        </template>
        <li
          v-for="(e, i) in verzweigte"
          :key="e.name"
          :style="{ gridColumn: 1, gridRow: 12 + i }"
          :class="{ 'mb-sprosse-jetzt': aktuell(e) }"
        >
          <span class="mb-muster" :class="`mb-${e.wasser}`" aria-hidden="true"></span>
          <span
            >{{ e.name }}: <strong>{{ wasserName[e.wasser] }}</strong></span
          >
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.mb {
  color: var(--page-text);
}

.mb p {
  margin: 0.4rem 0;
}

.mb-marken,
.mb-summe,
.mb-legende {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

/* Ebenen-Marken: immer mit Wort, weißer Text auf Farbe in hell und dunkel */
.mb-marke {
  padding: 0.1rem 0.6rem;
  border-radius: 1rem;
  color: #ffffff;
  font-size: 0.85rem;
  font-weight: 600;
}

.mb-stoff {
  background: #2e7d32;
}

.mb-teilchen {
  background: #2f5fb3;
}

.mb-formel {
  background: #6a3fa0;
}

.mb-karten {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.mb-karte {
  flex: 1 1 17rem;
  min-width: 0;
  padding: 0.5rem;
  border: 1px solid var(--page-border);
  border-radius: 0.5rem;
  background: var(--page-surface);
}

.mb-bild {
  display: block;
  width: 100%;
  margin: 0 auto;
}

.mb-bindung {
  stroke: var(--page-text);
  stroke-width: 1.6;
}

.mb-hof {
  fill: none;
  stroke: var(--page-muted);
}

.mb-symbol {
  fill: var(--page-text);
  font-size: 19px;
  font-weight: 600;
  text-anchor: middle;
  dominant-baseline: central;
}

.mb-nummer {
  fill: var(--page-muted);
  font-size: 12px;
  text-anchor: middle;
  dominant-baseline: central;
}

.mb-klasse {
  color: var(--page-muted);
}

.mb-regler,
.mb-gruppe {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem;
}

.mb-regler {
  margin: 0.75rem 0;
  column-gap: 1.5rem;
}

.mb-titel {
  font-weight: 600;
}

.mb-gruppe button {
  min-height: 44px;
  min-width: 44px;
  padding: 0.4rem 0.8rem;
  border: 2px solid var(--page-accent);
  border-radius: 0.5rem;
  background: var(--page-surface);
  color: var(--page-text);
  font: inherit;
  cursor: pointer;
}

.mb-gruppe button[aria-pressed="true"] {
  background: var(--page-accent);
  color: var(--page-on-accent);
  text-decoration: underline;
}

.mb-gruppe button[aria-disabled="true"] {
  border-style: dashed;
  border-color: var(--page-border);
  color: var(--page-muted);
  cursor: default;
}

.mb-skala {
  display: block;
  width: 100%;
  max-width: 34rem;
}

.mb-skala text {
  fill: var(--page-text);
  font-size: 11px;
  text-anchor: middle;
  dominant-baseline: central;
}

.mb-skala .mb-achse,
.mb-skala .mb-raumtext {
  text-anchor: end;
}

.mb-skala .mb-einheit,
.mb-skala .mb-zweigwert {
  text-anchor: start;
}

.mb-skala .mb-wert-anders,
.mb-skala .mb-achse,
.mb-skala .mb-raumtext {
  fill: var(--page-muted);
}

.mb-skala .mb-wert-jetzt {
  font-weight: 700;
  font-size: 13px;
}

.mb-raster {
  stroke: var(--page-border);
  stroke-width: 0.5;
}

.mb-raum {
  stroke: var(--page-muted);
  stroke-dasharray: 5 4;
}

.mb-punkt {
  fill: var(--page-accent);
}

.mb-jetzt {
  fill: var(--page-accent);
  stroke: var(--page-text);
  stroke-width: 2.5;
}

.mb-anders {
  fill: var(--page-surface);
  stroke: var(--page-muted);
  stroke-width: 1.8;
}

.mb-sprossen {
  display: grid;
  grid-auto-columns: minmax(0, 1fr);
  gap: 0.25rem 0.5rem;
  padding: 0;
  list-style: none;
}

.mb-sprossen li {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  margin: 0;
  padding: 0.25rem 0.4rem;
  border: 1px solid var(--page-border);
  border-radius: 0.25rem;
  overflow-wrap: anywhere;
  font-size: 0.9rem;
}

.mb-sprossen li.mb-spalte {
  border: 0;
  font-weight: 700;
}

.mb-sprossen li.mb-sprosse-jetzt {
  border: 3px solid var(--page-accent);
}

/* Muster neben dem Wort: voll, gestreift, leer */
.mb-muster {
  flex: none;
  width: 0.9rem;
  height: 0.9rem;
  border: 2px solid var(--page-text);
}

.mb-gut {
  background: var(--page-text);
}

.mb-maessig {
  background: repeating-linear-gradient(45deg, var(--page-text) 0 2px, transparent 2px 5px);
}

.mb-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
</style>
