/**
 * Controleert dat de chatbot zijn feiten uit /feiten.json haalt.
 *
 * De Claude API wordt afgevangen; de test kijkt naar de system prompt die de
 * worker meestuurt. feiten.json komt uit public/ na `npm run build` in de
 * root van de repo, dus dezelfde data als op de site.
 *
 * Draaien: node test-feiten.mjs   (exitcode 0 als alles slaagt)
 */

import { readFileSync } from "node:fs";
import worker from "./worker.js";

const echt = JSON.parse(readFileSync(new URL("../../public/feiten.json", import.meta.url), "utf8"));

let laatstePrompt = null;
let feitenAanroepen = 0;

globalThis.fetch = async (url, init) => {
  url = String(url);
  if (url.startsWith("https://api.anthropic.com/")) {
    laatstePrompt = JSON.parse(init.body).system;
    return new Response(JSON.stringify({ content: [{ text: "ok" }] }), { status: 200 });
  }
  if (url === "https://test.invalid/feiten.json") {
    feitenAanroepen++;
    return new Response(JSON.stringify(echt), { status: 200 });
  }
  if (url === "https://test.invalid/ander.json") {
    feitenAanroepen++;
    const ander = structuredClone(echt);
    ander.prijzen.audit.eenvoudig = 9999;
    return new Response(JSON.stringify(ander), { status: 200 });
  }
  if (url === "https://test.invalid/kapot.json") {
    return new Response(JSON.stringify({ contact: {} }), { status: 200 });
  }
  throw new Error("onbereikbaar: " + url);
};

async function vraag(feitenUrl, lang) {
  laatstePrompt = null;
  const req = new Request("https://pa-chat.test/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json", "CF-Connecting-IP": "1.2.3." + Math.random() },
    body: JSON.stringify({ lang, messages: [{ role: "user", content: "Wat kost een audit?" }] }),
  });
  const env = { ANTHROPIC_API_KEY: "test", FEITEN_URL: feitenUrl };
  const res = await worker.fetch(req, env, { waitUntil() {} });
  if (res.status !== 200) throw new Error("status " + res.status);
  return laatstePrompt;
}

let fouten = 0;
function check(naam, ok) {
  console.log((ok ? "ok    " : "FOUT  ") + naam);
  if (!ok) fouten++;
}
const geenBedrag = (s) => !/€|EUR|\d[.,]\d{3}/.test(s);

const nl = await vraag("https://test.invalid/feiten.json", "nl");
check("NL: auditprijs uit feiten", nl.includes("vanaf circa € 2.175") && nl.includes("rond € 2.850"));
check("NL: telefoon, kantoren, track record", nl.includes("of 085 5055 890") && nl.includes("Kantoor in Amsterdam") && nl.includes("in Emmeloord") && nl.includes("950+ audits sinds 2019"));
check("NL: hercontrole", nl.includes("binnen 12 weken na oplevering"));
check("NL: geen undefined/NaN", !/undefined|NaN/.test(nl));

const en = await vraag("https://test.invalid/feiten.json", "en");
check("EN: auditprijs als €2,175", en.includes("from approx. €2,175"));
check("EN: track record met maand", en.includes("950+ audits since 2019 (as of August 2026)") && en.includes("Office in Amsterdam"));

const voor = feitenAanroepen;
await vraag("https://test.invalid/feiten.json", "nl");
check("cache: tweede vraag haalt niet opnieuw op", feitenAanroepen === voor);

const ander = await vraag("https://test.invalid/ander.json", "nl");
check("gewijzigd feit komt in de prompt", ander.includes("€ 9.999"));

for (const [naam, url] of [["onbereikbaar", "https://test.invalid/weg.json"], ["onvolledig", "https://test.invalid/kapot.json"]]) {
  const nlz = await vraag(url, "nl");
  const enz = await vraag(url, "en");
  check(naam + ": NL noemt geen bedrag", geenBedrag(nlz) && nlz.includes("noem geen bedrag"));
  check(naam + ": EN noemt geen bedrag", geenBedrag(enz) && enz.includes("do not mention any amount"));
  check(naam + ": geen telefoon of 950", !/5055|950/.test(nlz + enz));
}

console.log(fouten ? fouten + " fout(en)" : "alles geslaagd");
process.exit(fouten ? 1 : 0);
