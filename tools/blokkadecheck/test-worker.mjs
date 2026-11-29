/**
 * Test elke foutcode en een goede scan tegen een draaiende Worker.
 *
 * Lokaal:   npx wrangler dev   (met .dev.vars, zie README.md)
 *           node test-worker.mjs
 * Online:   BASE=https://tools.properaccess.nl/blokkadecheck node test-worker.mjs
 *           (werkt alleen als de Worker tijdelijk het test-geheim van Turnstile heeft)
 *
 * Elk geval stuurt een eigen CF-Connecting-IP mee, zodat de limiet van 3 scans per
 * minuut alleen in de test "te-druk" afgaat. Online weigert Cloudflare die header, dus
 * daar gaat hij niet mee en telt elk verzoek voor je eigen IP: draai online maximaal drie
 * gevallen per minuut, bijvoorbeeld ONLY=goede-scan,cors.
 */

const BASE = process.env.BASE || "http://localhost:8787";
const TOKEN = process.env.TOKEN || "XXXX.DUMMY.TOKEN.XXXX";
const LOKAAL = /localhost|127\.0\.0\.1/.test(BASE);
const ONLY = process.env.ONLY ? process.env.ONLY.split(",") : null;
let ipTeller = 0;

async function scan(url, { token = TOKEN, ip = `test-${Date.now()}-${ipTeller++}` } = {}) {
  const res = await fetch(BASE, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      Origin: "http://localhost:1313",
      ...(LOKAAL ? { "CF-Connecting-IP": ip } : {}),
    },
    body: JSON.stringify({ url, token }),
  });
  const body = await res.json();
  return { status: res.status, body };
}

const verwachtFout = (code, url, opts) => async () => {
  const r = await scan(url, opts);
  const net = r.body.net ? ` (${r.body.net})` : "";
  return { ok: r.body.error === code, kreeg: `${r.status} ${r.body.error ?? "geen fout"}${net}` };
};

const GEVALLEN = [
  ["controle-mislukt: geen token", verwachtFout("controle-mislukt", "https://www.properaccess.nl/", { token: "" })],
  ["ongeldige-url: geen URL", verwachtFout("ongeldige-url", "geen url")],
  ["ongeldige-url: ftp", verwachtFout("ongeldige-url", "ftp://example.com/")],
  ["ongeldige-url: localhost", verwachtFout("ongeldige-url", "http://localhost/")],
  ["ongeldige-url: 127.0.0.1", verwachtFout("ongeldige-url", "http://127.0.0.1/")],
  ["ongeldige-url: 2130706433 (127.0.0.1 als getal)", verwachtFout("ongeldige-url", "http://2130706433/")],
  ["ongeldige-url: [::1]", verwachtFout("ongeldige-url", "http://[::1]/")],
  ["ongeldige-url: [::ffff:127.0.0.1]", verwachtFout("ongeldige-url", "http://[::ffff:127.0.0.1]/")],
  ["ongeldige-url: 169.254.169.254", verwachtFout("ongeldige-url", "http://169.254.169.254/")],
  ["ongeldige-url: 192.168.1.1", verwachtFout("ongeldige-url", "http://192.168.1.1/")],
  ["ongeldige-url: naam die naar 127.0.0.1 wijst", verwachtFout("ongeldige-url", "http://localtest.me/")],
  ["ongeldige-url: andere poort", verwachtFout("ongeldige-url", "https://example.com:8443/")],
  ["ongeldige-url: redirect naar 127.0.0.1", verwachtFout("ongeldige-url", "https://postman-echo.com/redirect-to?url=http://127.0.0.1/")],
  ["niet-bereikbaar: domein bestaat niet", verwachtFout("niet-bereikbaar", "https://dit-domein-bestaat-niet-pa-4701.nl/")],
  ["niet-bereikbaar: 404", verwachtFout("niet-bereikbaar", "https://www.properaccess.nl/bestaat-niet-4701/")],
  ["pagina-weigert: coolblue.nl (403)", verwachtFout("pagina-weigert", "https://www.coolblue.nl/")],
  // 203.0.113.0/24 is een documentatiereeks (RFC 5737): wordt nergens gerouteerd, dus de
  // verbinding blijft open tot de tijdslimiet. Zalando gaf eerst een time-out, later een 403.
  ["te-lang: adres dat niet antwoordt", verwachtFout("te-lang", "http://203.0.113.1/")],
  ["goede-scan: properaccess.nl", async () => {
    const r = await scan("https://www.properaccess.nl/");
    const b = r.body;
    const ok = r.status === 200 && b.screenshot?.format === "webp" && b.screenshot.base64?.length > 1000 &&
      Array.isArray(b.violations) && b.axeVersion === "4.14.1";
    const kb = b.screenshot ? Math.round(b.screenshot.base64.length / 1024) : 0;
    return { ok, kreeg: `${r.status}, ${b.violations?.length} fouten, ${kb} kB base64, ${b.ms} ms, axe ${b.axeVersion}` };
  }],
  ["cors: toegestane en vreemde origin", async () => {
    const goed = await fetch(BASE, { method: "OPTIONS", headers: { Origin: "https://www.properaccess.nl" } });
    const fout = await fetch(BASE, { method: "OPTIONS", headers: { Origin: "https://evil.example" } });
    const a = goed.headers.get("access-control-allow-origin");
    const b = fout.headers.get("access-control-allow-origin");
    return { ok: a === "https://www.properaccess.nl" && b === null, kreeg: `goed=${a} vreemd=${b}` };
  }],
  ["te-druk: vierde verzoek binnen een minuut", async () => {
    const ip = `te-druk-${Date.now()}`;
    const codes = [];
    for (let i = 0; i < 4; i++) codes.push((await scan("ftp://x.nl/", { ip })).body.error);
    return { ok: codes[3] === "te-druk" && codes[0] === "ongeldige-url", kreeg: codes.join(", ") };
  }],
];

let mislukt = 0;
for (const [naam, test] of GEVALLEN) {
  if (ONLY && !ONLY.some((o) => naam.startsWith(o))) continue;
  // Online: Browser Rendering start maximaal 1 nieuwe browser per 20 s.
  if (!LOKAAL && ipTeller > 0) await new Promise((r) => setTimeout(r, 21000));
  const t = Date.now();
  let uitkomst;
  try {
    uitkomst = await test();
  } catch (err) {
    uitkomst = { ok: false, kreeg: String(err) };
  }
  if (!uitkomst.ok) mislukt++;
  console.log(`${uitkomst.ok ? "ok  " : "FOUT"} ${naam.padEnd(50)} ${uitkomst.kreeg} (${Date.now() - t} ms)`);
}
console.log(mislukt ? `\n${mislukt} mislukt` : "\nAlles geslaagd");
process.exit(mislukt ? 1 : 0);
