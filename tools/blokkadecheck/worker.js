// Blokkadecheck: opent een pagina in Cloudflare Browser Rendering, draait axe-core en geeft
// de fouten met hun positie terug, plus één schermafbeelding (WebP, maximaal 4.000 px hoog).
// Plan: ~/.claude/plans/properaccess-blokkadecheck.md. Uitleg en foutcodes: README.md.
//
// POST { "url": "https://...", "token": "<Turnstile-token>" }
//
// De Worker bewaart niets: geen KV, geen R2, en geen console.log met URL's.

import puppeteer from "@cloudflare/puppeteer";
import axeSource from "axe-core/axe.min.js";

const ALLOWED_ORIGINS = ["https://www.properaccess.nl", "http://localhost:1313"];
const VIEWPORT = { width: 1280, height: 800 };
const MAX_SHOT_HEIGHT = 4000;
const GOTO_TIMEOUT_MS = 20000;
const TOTAL_TIMEOUT_MS = 50000;

// Bovenop de rate-limit-binding (3 per minuut, zie wrangler.json): per isolate maximaal
// 20 scans per uur per IP. Geen garantie, want elke Cloudflare-locatie heeft eigen isolates.
const HOURLY_LIMIT = 20;
const HOUR = 60 * 60 * 1000;
const hourly = new Map();

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const cors = corsHeaders(ALLOWED_ORIGINS.includes(origin) ? origin : "");

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    if (request.method !== "POST") return fout("methode-niet-toegestaan", 405, cors);

    let body;
    try {
      body = await request.json();
    } catch {
      return fout("ongeldige-url", 400, cors);
    }

    // 1. Turnstile. Zonder geheim weigert de Worker alles, zodat hij nooit open staat.
    if (!env.TURNSTILE_SECRET) return fout("niet-ingesteld", 503, cors);
    const ip = request.headers.get("CF-Connecting-IP") || "onbekend";
    if (!(await turnstileOk(env.TURNSTILE_SECRET, body.token, ip))) {
      return fout("controle-mislukt", 403, cors);
    }

    // 2. Beperking per IP-adres.
    if (env.SCAN_LIMIT) {
      const { success } = await env.SCAN_LIMIT.limit({ key: ip });
      if (!success) return fout("te-druk", 429, cors);
    }
    if (overHourly(ip)) return fout("te-druk", 429, cors);

    // 3. Het adres.
    const check = await checkUrl(body.url);
    if (check.error) return fout(check.error, check.error === "ongeldige-url" ? 400 : 502, cors);

    // 4. De scan, met een harde tijdslimiet.
    const state = { browser: null };
    let timer;
    const timeout = new Promise((resolve) => {
      timer = setTimeout(() => resolve({ error: "te-lang", status: 504 }), TOTAL_TIMEOUT_MS);
    });
    try {
      const result = await Promise.race([scan(env, check.url, state), timeout]);
      if (result.error) return fout(result.error, result.status, cors, result.extra);
      return json(result, 200, cors);
    } finally {
      clearTimeout(timer);
      if (state.browser) await state.browser.close().catch(() => {});
    }
  },
};

// ── Scan ──────────────────────────────────────────────────────────────────

async function scan(env, target, state) {
  const started = Date.now();
  try {
    state.browser = await puppeteer.launch(env.BROWSER);
  } catch {
    // Limiet van Browser Rendering bereikt (429), of geen browser vrij.
    return { error: "te-druk", status: 503 };
  }

  let blocked = false;
  try {
    const page = await state.browser.newPage();
    await page.setBypassCSP(true);
    await page.setViewport(VIEWPORT);

    // Elk verzoek van de browser langs de adrescontrole, ook elke stap van een redirect.
    await page.setRequestInterception(true);
    page.on("request", async (req) => {
      if (req.isInterceptResolutionHandled()) return;
      const nav = req.isNavigationRequest() && req.frame() === page.mainFrame();
      const ok = nav ? !(await checkUrl(req.url())).error : subresourceAllowed(req.url());
      if (ok) return req.continue();
      if (nav) blocked = true;
      return req.abort("blockedbyclient");
    });

    let response;
    try {
      response = await page.goto(target, { waitUntil: "load", timeout: GOTO_TIMEOUT_MS });
    } catch (err) {
      if (blocked) return { error: "ongeldige-url", status: 400 };
      if (err && err.name === "TimeoutError") return { error: "te-lang", status: 504 };
      const net = String(err && err.message).match(/net::(ERR_[A-Z_]+)/);
      // Browser Rendering blokkeert zelf ook interne adressen, ook na een redirect.
      if (net && net[1] === "ERR_BLOCKED_BY_ADMINISTRATOR") return { error: "ongeldige-url", status: 400 };
      if (net) return { error: "niet-bereikbaar", status: 502, extra: { net: net[1] } };
      throw err;
    }
    if (blocked) return { error: "ongeldige-url", status: 400 };

    const status = response ? response.status() : null;
    if (status && status >= 400) {
      const weigert = [401, 403, 429, 503].includes(status);
      return { error: weigert ? "pagina-weigert" : "niet-bereikbaar", status: 502, extra: { status } };
    }
    await page.waitForNetworkIdle({ idleTime: 500, timeout: 5000 }).catch(() => {});

    // Doorscrollen zodat lazy-load-afbeeldingen laden, daarna terug naar boven.
    await page.evaluate(async () => {
      const step = window.innerHeight;
      const max = Math.min(document.documentElement.scrollHeight, 20000);
      for (let y = 0; y < max; y += step) {
        window.scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 150));
      }
      window.scrollTo(0, 0);
    });
    await page.waitForNetworkIdle({ idleTime: 500, timeout: 3000 }).catch(() => {});

    // axe via CDP-evaluate: dit is geen <script>-tag, dus de CSP van de pagina telt niet.
    // page.evaluate geeft in deze fork alleen primitieven terug, daarom een JSON-string.
    await page.evaluate(axeSource);
    const data = JSON.parse(await page.evaluate(runAxe));

    const shotHeight = Math.min(data.pageHeight, MAX_SHOT_HEIGHT);
    const shot = await page.screenshot({
      type: "webp",
      quality: 60,
      encoding: "base64",
      clip: { x: 0, y: 0, width: VIEWPORT.width, height: shotHeight },
      captureBeyondViewport: true,
    });

    return {
      url: target,
      finalUrl: page.url(),
      title: data.title,
      axeVersion: data.axeVersion,
      page: { width: data.pageWidth, height: data.pageHeight },
      screenshot: { format: "webp", width: VIEWPORT.width, height: shotHeight, base64: shot },
      violations: data.violations,
      ms: Date.now() - started,
    };
  } catch {
    return { error: "scan-mislukt", status: 502 };
  }
}

// Draait in de pagina. Alle fouten gaan terug; filteren op data/apps/blokkadecheck.json
// gebeurt in de frontend.
async function runAxe() {
  const result = await window.axe.run(document, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] },
    resultTypes: ["violations"],
  });
  const out = [];
  for (const v of result.violations) {
    for (const node of v.nodes) {
      const sel = node.target[node.target.length - 1];
      let el = null;
      try {
        el = typeof sel === "string" ? document.querySelector(sel) : null;
      } catch (e) {}
      let box = null;
      if (el) {
        const r = el.getBoundingClientRect();
        box = {
          x: Math.round(r.left + window.scrollX),
          y: Math.round(r.top + window.scrollY),
          width: Math.round(r.width),
          height: Math.round(r.height),
        };
      }
      out.push({ rule: v.id, impact: node.impact, target: node.target, box, element: node.html.slice(0, 160) });
    }
  }
  return JSON.stringify({
    axeVersion: window.axe.version,
    pageHeight: document.documentElement.scrollHeight,
    pageWidth: document.documentElement.scrollWidth,
    title: document.title,
    violations: out,
  });
}

// ── Adrescontrole ─────────────────────────────────────────────────────────

// Geeft { url } of { error: "ongeldige-url" | "niet-bereikbaar" }.
export async function checkUrl(input) {
  let u;
  try {
    u = new URL(String(input || "").trim());
  } catch {
    return { error: "ongeldige-url" };
  }
  if (!["http:", "https:"].includes(u.protocol)) return { error: "ongeldige-url" };
  if (u.username || u.password) return { error: "ongeldige-url" };
  if (u.port && !["80", "443"].includes(u.port)) return { error: "ongeldige-url" };
  if (blockedHostname(u.hostname)) return { error: "ongeldige-url" };

  const host = u.hostname.replace(/^\[|\]$/g, "");
  if (isIpLiteral(host)) return { url: u.href };

  const ips = await resolve(host);
  if (ips === null) return { error: "niet-bereikbaar" };
  if (ips.some(isPrivateIp)) return { error: "ongeldige-url" };
  return { url: u.href };
}

// Snelle controle voor afbeeldingen, scripts en dergelijke: geen DNS, wel de lijst.
function subresourceAllowed(raw) {
  let u;
  try {
    u = new URL(raw);
  } catch {
    return false;
  }
  if (["data:", "blob:"].includes(u.protocol)) return true;
  if (!["http:", "https:"].includes(u.protocol)) return false;
  return !blockedHostname(u.hostname);
}

export function blockedHostname(hostname) {
  const h = hostname.toLowerCase().replace(/\.$/, "").replace(/^\[|\]$/g, "");
  if (!h) return true;
  if (isIpLiteral(h)) return isPrivateIp(h);
  if (!h.includes(".")) return true;
  return /(^|\.)(localhost|local|internal|intranet|lan|home\.arpa|localdomain)$/.test(h);
}

function isIpLiteral(h) {
  return /^\d{1,3}(\.\d{1,3}){3}$/.test(h) || h.includes(":");
}

export function isPrivateIp(ip) {
  ip = ip.toLowerCase();
  // IPv4 ingepakt in IPv6 (::ffff:a.b.c.d, of de hex-vorm ::ffff:7f00:1 die URL() maakt).
  const dotted = ip.match(/^(?:::ffff:|64:ff9b::)(\d+\.\d+\.\d+\.\d+)$/);
  const hex = ip.match(/^(?:::ffff:|64:ff9b::)([0-9a-f]{1,4}):([0-9a-f]{1,4})$/);
  if (dotted) ip = dotted[1];
  else if (hex) {
    const a = parseInt(hex[1], 16);
    const b = parseInt(hex[2], 16);
    ip = [a >> 8, a & 255, b >> 8, b & 255].join(".");
  }
  const v4 = ip.match(/^(\d+)\.(\d+)\.(\d+)\.(\d+)$/);
  if (v4) {
    const [a, b, c] = [Number(v4[1]), Number(v4[2]), Number(v4[3])];
    return (
      a === 0 || a === 10 || a === 127 || a >= 224 ||
      (a === 100 && b >= 64 && b <= 127) || // CGNAT
      (a === 169 && b === 254) || // link-local, ook cloud-metadata
      (a === 172 && b >= 16 && b <= 31) ||
      (a === 192 && b === 168) ||
      (a === 192 && b === 0 && c === 0) ||
      (a === 198 && (b === 18 || b === 19))
    );
  }
  if (ip === "::" || ip === "::1") return true;
  if (/^f[cd]/.test(ip)) return true; // fc00::/7
  if (/^fe[89ab]/.test(ip)) return true; // fe80::/10
  if (/^ff/.test(ip)) return true; // multicast
  if (/^::ffff:/.test(ip) || /^64:ff9b:/.test(ip)) return true; // onbekende vorm: weigeren
  return false;
}

// A- en AAAA-records via DNS over HTTPS. null = de naam bestaat niet of DNS faalt.
async function resolve(host) {
  const ask = async (type) => {
    const res = await fetch(`https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(host)}&type=${type}`, {
      headers: { accept: "application/dns-json" },
    });
    if (!res.ok) throw new Error("dns");
    const data = await res.json();
    return (data.Answer || []).filter((a) => a.type === 1 || a.type === 28).map((a) => a.data);
  };
  try {
    const [a, aaaa] = await Promise.all([ask("A"), ask("AAAA")]);
    const all = [...a, ...aaaa];
    return all.length ? all : null;
  } catch {
    return null;
  }
}

// ── Turnstile en limieten ─────────────────────────────────────────────────

async function turnstileOk(secret, token, ip) {
  if (!token || typeof token !== "string") return false;
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  if (ip !== "onbekend") form.append("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const data = await res.json();
    return data.success === true;
  } catch {
    return false;
  }
}

function overHourly(ip) {
  const now = Date.now();
  if (hourly.size > 10000) hourly.clear();
  const rec = hourly.get(ip);
  if (!rec || now - rec.start > HOUR) {
    hourly.set(ip, { start: now, count: 1 });
    return false;
  }
  rec.count++;
  return rec.count > HOURLY_LIMIT;
}

// ── Antwoorden ────────────────────────────────────────────────────────────

function corsHeaders(origin) {
  const h = { Vary: "Origin" };
  if (origin) {
    h["Access-Control-Allow-Origin"] = origin;
    h["Access-Control-Allow-Methods"] = "POST, OPTIONS";
    h["Access-Control-Allow-Headers"] = "Content-Type";
    h["Access-Control-Max-Age"] = "86400";
  }
  return h;
}

function fout(code, status, cors, extra = {}) {
  return json({ error: code, ...extra }, status, cors);
}

function json(body, status, cors) {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors },
  });
}
