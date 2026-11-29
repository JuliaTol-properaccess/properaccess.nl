# Blokkadecheck-Worker

Opent een pagina in Cloudflare Browser Rendering, draait axe-core 4.14.1 en geeft de fouten met
hun positie terug, plus één schermafbeelding. De frontend (stap 4 van het plan) legt de blokken
over de afbeelding en filtert de fouten op `data/apps/blokkadecheck.json`. De Worker filtert niet.

- Adres: `https://tools.properaccess.nl/blokkadecheck` (route op de zone; de rest van
  `tools.properaccess.nl` blijft bij `lens-loader`). Ook `https://blokkadecheck.juliatol.workers.dev`.
- De Worker bewaart niets: geen KV, geen R2, observability uit, geen `console.log`.

## Verzoek

```
POST /blokkadecheck
Content-Type: application/json

{ "url": "https://www.example.nl/", "token": "<Turnstile-token>" }
```

Antwoord bij een geslaagde scan (200):

```json
{
  "url": "...", "finalUrl": "...", "title": "...", "axeVersion": "4.14.1",
  "page": { "width": 1280, "height": 8733 },
  "screenshot": { "format": "webp", "width": 1280, "height": 4000, "base64": "..." },
  "violations": [
    { "rule": "image-alt", "impact": "critical", "target": ["img.logo"],
      "box": { "x": 24, "y": 18, "width": 120, "height": 40 }, "element": "<img ...>" }
  ],
  "ms": 7432
}
```

De schermafbeelding is maximaal 4.000 px hoog. Fouten lager op de pagina staan wel in
`violations`, met een `box.y` boven de 4.000. `box` kan `null` zijn als axe het element niet
terugvindt.

## Foutcodes

Elk foutantwoord is `{ "error": "<code>" }`, soms met extra velden.

| Code | HTTP | Wanneer |
|---|---|---|
| `ongeldige-url` | 400 | Geen http(s), andere poort dan 80/443, gebruikersnaam in de URL, of een intern adres (localhost, privé-IP, een naam die naar een privé-IP wijst), ook na een redirect |
| `niet-bereikbaar` | 502 | Domein bestaat niet, verbinding mislukt (`net` geeft de Chrome-code), of de pagina geeft 404, 410 of 500 (`status`) |
| `pagina-weigert` | 502 | De pagina geeft 401, 403, 429 of 503 (`status`): meestal bot-detectie |
| `te-druk` | 429 / 503 | Meer dan 3 scans per minuut of 20 per uur vanaf hetzelfde IP (429), of Browser Rendering heeft geen browser vrij (503) |
| `te-lang` | 504 | De pagina is niet binnen 20 s geladen, of de hele scan duurt langer dan 50 s |
| `controle-mislukt` | 403 | Turnstile-token ontbreekt of klopt niet |
| `niet-ingesteld` | 503 | Het geheim `TURNSTILE_SECRET` ontbreekt. De Worker weigert dan alles |
| `scan-mislukt` | 502 | Iets anders ging mis tijdens de scan |
| `methode-niet-toegestaan` | 405 | Geen POST |

## Beveiliging

- **Adrescontrole** in `checkUrl`: hostnaamlijst, IP-reeksen (IPv4 en IPv6, ook ingepakte
  IPv4), en een DNS-opvraging via DNS over HTTPS. In de browser gaat elk navigatieverzoek
  opnieuw door `checkUrl` (request interception), elk ander verzoek door de hostnaamlijst.
  Browser Rendering blokkeert zelf ook interne adressen (`ERR_BLOCKED_BY_ADMINISTRATOR`); in
  productie greep die eerder in dan onze controle bij een redirect naar 127.0.0.1.
  Restrisico: DNS-rebinding (de naam wijst bij onze opvraging naar een publiek adres en bij de
  browser naar een privé-adres). Het slot van Browser Rendering vangt dat op.
- **Limiet per IP**: de rate-limit-binding `SCAN_LIMIT` (3 per 60 s, per Cloudflare-locatie),
  plus 20 per uur per isolate. Daarbovenop start Browser Rendering op het gratis abonnement
  maximaal 1 nieuwe browser per 20 s; dat geeft `te-druk` (503).
- **Turnstile**: verplicht. De sitekey staat straks in de frontend, het geheim als secret.
- **CORS**: alleen `https://www.properaccess.nl` en `http://localhost:1313`.

## Turnstile instellen (Julia)

1. Cloudflare-dashboard, Turnstile, widget toevoegen. Hostnames: `www.properaccess.nl` en
   `localhost`. Modus: Managed.
2. Het geheim op de Worker zetten:
   `cd tools/blokkadecheck && npx wrangler secret put TURNSTILE_SECRET`
3. De sitekey gaat in stap 4 in de frontend. Die is openbaar.

Tot stap 2 gedaan is, geeft de Worker op elk verzoek `niet-ingesteld`.

## Lokaal draaien en testen

```sh
cd tools/blokkadecheck
npm install
printf 'TURNSTILE_SECRET=1x0000000000000000000000000000000AA\n' > .dev.vars   # test-geheim van Cloudflare, laat alles door
npx wrangler dev
node test-worker.mjs          # in een tweede terminal
```

`wrangler dev` gebruikt Chrome op de Mac in plaats van Browser Rendering: dat kost niets.
`.dev.vars` staat in `.gitignore`.

Online testen kan alleen met tijdelijk het test-geheim op de Worker, want het echte geheim
accepteert geen nep-token. Zet het daarna meteen weer terug:

```sh
echo -n '1x0000000000000000000000000000000AA' | npx wrangler secret put TURNSTILE_SECRET
BASE=https://tools.properaccess.nl/blokkadecheck ONLY="goede-scan,pagina-weigert" node test-worker.mjs
npx wrangler secret put TURNSTILE_SECRET   # het echte geheim terug (of: secret delete)
```

Online wacht het script 21 s tussen de gevallen, vanwege de limiet van 1 nieuwe browser per 20 s.

## Deployen

`npx wrangler deploy` vanuit deze map, vanaf `origin/main`.
