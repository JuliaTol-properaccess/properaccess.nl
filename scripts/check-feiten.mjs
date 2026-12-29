#!/usr/bin/env node
// Controle in de build: staat een bedrijfsfeit uit data/feiten.yaml ergens letterlijk?
// Dan faalt de build met bestand en regel. Feiten horen via de partial "feit.html" of de
// shortcode {{< feit sleutel >}} op de pagina te komen (zie GLOSSARY.md en data/feiten.yaml).
//
// Gebruik:
//   node scripts/check-feiten.mjs           bronbestanden (layouts, content, data, i18n, assets, chat-worker)
//   node scripts/check-feiten.mjs --public  build-uitvoer: een shortcode die letterlijk op een pagina staat
//
// Uitzonderingen staan met reden in scripts/check-feiten-uitzonderingen.json. Een uitzondering
// geldt voor een regel in een bestand die de opgegeven tekst bevat, dus hij blijft gelden als
// de regel verschuift. Laat "tekst" weg om een heel bestand uit te zonderen.

import fs from "node:fs";
import path from "node:path";

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const publicModus = process.argv.includes("--public");

// --- feiten.yaml lezen (alleen geneste sleutels met scalaire waarden; genoeg voor dit bestand)
function leesFeiten(bestand) {
  const uit = {};
  const stapel = [];
  for (const rauw of fs.readFileSync(bestand, "utf8").split("\n")) {
    const regel = rauw.replace(/\s+#.*$/, "");
    if (!regel.trim() || regel.trim().startsWith("#")) continue;
    const m = regel.match(/^(\s*)([\w]+):\s*(.*)$/);
    if (!m) continue;
    const diepte = m[1].length / 2;
    stapel.length = diepte;
    stapel.push(m[2]);
    if (m[3] !== "") uit[stapel.join(".")] = m[3].replace(/^"(.*)"$/, "$1");
  }
  return uit;
}

const feiten = leesFeiten(path.join(root, "data/feiten.yaml"));
const nodig = (s) => {
  if (!(s in feiten)) throw new Error(`check-feiten: sleutel ${s} ontbreekt in data/feiten.yaml`);
  return feiten[s];
};

// Scheidingsteken tussen cijfers of woorden: spatie, vaste spatie, &nbsp; of streepje.
const SEP = String.raw`(?:\s| |&nbsp;|&#160;|-)`;
const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// --- de patronen
const patronen = [];

// Telefoon: elke schrijfwijze, ook met losse spaties tussen de cijfers ("+31 85 505 5890").
{
  const nationaal = nodig("contact.telefoon").replace(/\D/g, ""); // 0855055890
  const cijfers = nationaal.replace(/^0/, "").split("").join(`${SEP}*`);
  patronen.push({
    naam: "telefoonnummer",
    re: new RegExp(String.raw`(?:\+31${SEP}*(?:\(0\)${SEP}*)?|(?<![\d+])0)${cijfers}(?!\d)`, "g"),
  });
}

// Reactietermijn.
{
  const n = Number(nodig("reactietermijn_werkdagen"));
  const nl = n === 1 ? "(?:1|een|één)" : String(n);
  const en = n === 1 ? "(?:1|one)" : String(n);
  patronen.push({
    naam: "reactietermijn",
    re: new RegExp(String.raw`binnen${SEP}+${nl}${SEP}+werkdag|within${SEP}+${en}${SEP}+business${SEP}+day`, "gi"),
  });
}

// Hercontrole: het aantal weken, op een regel waar het over de hercontrole gaat.
{
  const n = nodig("hercontrole_weken");
  patronen.push({
    naam: "hercontrole",
    re: new RegExp(String.raw`(?<!\d)${n}${SEP}+(?:weken|weeks)\b`, "gi"),
    regelMoetBevatten: /hercontrole|re-?check|re-?test|re-?audit/i,
  });
}

// Hoofdkantoor: straat en postcode.
for (const s of ["kantoren.hoofdkantoor.straat", "kantoren.hoofdkantoor.postcode"]) {
  const woorden = nodig(s).split(/\s+/).map(esc).join(`${SEP}*`);
  patronen.push({ naam: s, re: new RegExp(woorden, "g") });
}

// Track record: aantal audits.
{
  const n = nodig("track_record.audits");
  patronen.push({
    naam: "track_record.audits",
    re: new RegExp(String.raw`(?<![\d.,])${n}${SEP}*\+|(?<![\d.,])${n}${SEP}+(?:audits|onderzoeken|websites)`, "gi"),
  });
}

// Prijzen: elk bedrag in elke notatie die de partial maakt, plus de oude ("2.175 euro", "EUR 2,175").
{
  const bedragen = new Set(
    Object.entries(feiten)
      .filter(([k]) => k.startsWith("prijzen."))
      .map(([, v]) => Number(v))
      .filter((v) => Number.isFinite(v) && v > 0),
  );
  for (const v of bedragen) {
    const heel = Math.floor(v);
    const centen = Math.round((v - heel) * 100);
    const s = String(heel);
    // Duizendtallen met punt, komma, (vaste) spatie of zonder scheiding.
    let getal = s.length > 3 ? `${s.slice(0, -3)}(?:[.,  ]|&nbsp;)?${s.slice(-3)}` : s;
    if (centen) getal += `[.,]${String(centen).padStart(2, "0").replace(/0$/, "0?")}`;
    else getal += `(?:[.,]-|[.,]00)?`;
    const euro = String.raw`(?:€|&euro;|EUR)`;
    patronen.push({
      naam: `bedrag ${v}`,
      re: new RegExp(
        String.raw`${euro}${SEP}*${getal}(?![\d]|[.,]\d)|(?<![\d.,])${getal}${SEP}*(?:euro|EUR)\b`,
        "g",
      ),
    });
  }
}

// --- welke bestanden
const BRON_MAPPEN = ["layouts", "content", "data", "i18n", "assets", "tools/chat-worker"];
const EXTENSIES = new Set([".html", ".md", ".yaml", ".yml", ".toml", ".json", ".js", ".mjs", ".txt", ".xml", ".css"]);
const OVERSLAAN = new Set(["data/feiten.yaml", "node_modules"]);

function* bestanden(map) {
  const vol = path.join(root, map);
  if (!fs.existsSync(vol)) return;
  for (const e of fs.readdirSync(vol, { withFileTypes: true })) {
    const rel = path.posix.join(map, e.name);
    if (OVERSLAAN.has(rel) || e.name === "node_modules" || e.name.startsWith(".")) continue;
    if (e.isDirectory()) yield* bestanden(rel);
    else if (EXTENSIES.has(path.extname(e.name)) || (publicModus && e.name.endsWith(".html"))) yield rel;
  }
}

const uitzonderingen = JSON.parse(
  fs.readFileSync(path.join(root, "scripts/check-feiten-uitzonderingen.json"), "utf8"),
).uitzonderingen;
const gebruikt = new Set();
function uitgezonderd(bestand, regel) {
  for (let i = 0; i < uitzonderingen.length; i++) {
    const u = uitzonderingen[i];
    const pad = u.bestand.endsWith("/") ? bestand.startsWith(u.bestand) : bestand === u.bestand;
    if (pad && (!u.tekst || regel.includes(u.tekst))) {
      gebruikt.add(i);
      return true;
    }
  }
  return false;
}

const vondsten = [];

if (publicModus) {
  // In de build-uitvoer mag geen shortcode letterlijk staan (gebeurde in JSON-LD, zie stap 3).
  const re = /\{\{(?:<|&lt;|%)\s*feit\b|&lt;\s*feit\s|\{\{<\s*\/?\s*feit/g;
  for (const bestand of bestanden("public")) {
    const tekst = fs.readFileSync(path.join(root, bestand), "utf8");
    if (!tekst.includes("feit")) continue;
    tekst.split("\n").forEach((regel, i) => {
      for (const m of regel.matchAll(re)) {
        const ctx = regel.slice(Math.max(0, m.index - 40), m.index + 60).trim();
        vondsten.push(`${bestand}:${i + 1}: shortcode letterlijk op de pagina: ${ctx}`);
      }
    });
  }
} else {
  for (const map of BRON_MAPPEN) {
    for (const bestand of bestanden(map)) {
      const regels = fs.readFileSync(path.join(root, bestand), "utf8").split("\n");
      regels.forEach((regel, i) => {
        for (const p of patronen) {
          if (p.regelMoetBevatten && !p.regelMoetBevatten.test(regel)) continue;
          for (const m of regel.matchAll(p.re)) {
            if (uitgezonderd(bestand, regel)) break;
            vondsten.push(`${bestand}:${i + 1}: ${p.naam} letterlijk: "${m[0]}"`);
          }
        }
      });
    }
  }
}

if (vondsten.length) {
  console.error(`\ncheck-feiten: ${vondsten.length} feit(en) letterlijk gevonden.`);
  console.error("Gebruik {{ partial \"feit.html\" \"sleutel\" }} of {{< feit sleutel >}} (zie data/feiten.yaml),");
  console.error("of zet de regel met een reden in scripts/check-feiten-uitzonderingen.json.\n");
  for (const v of vondsten) console.error("  " + v);
  console.error("");
  process.exit(1);
}

if (!publicModus) {
  const ongebruikt = uitzonderingen.filter((_, i) => !gebruikt.has(i));
  for (const u of ongebruikt) {
    console.warn(`check-feiten: uitzondering wordt niet meer gebruikt: ${u.bestand} "${u.tekst || "(heel bestand)"}"`);
  }
}
console.log(`check-feiten: geen letterlijke feiten gevonden${publicModus ? " in public/" : ""}.`);
