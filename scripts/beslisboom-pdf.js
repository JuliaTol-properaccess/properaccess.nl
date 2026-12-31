#!/usr/bin/env node
/*
  Maakt testpdf's van de beslisboom met dezelfde code als de downloadknop
  (maakPdf in static/js/beslisboom-en301549.js, PDFKit uit static/js/vendor/).
  Zo kun je de pdf nakijken met veraPDF of PAC zonder door de widget te klikken.

  Routes (generiek, op de data, niet op vaste teksten):
  - per eerste vraag (0a) elk antwoord, met bij elke volgende vraag het antwoord
    dat de meeste uitkomsten geeft (bij een vraag met "meerdere": alles);
  - elke vraag steeds het eerste antwoord, en steeds het laatste antwoord;
  - elk stop-antwoord.

  Gebruik: node scripts/beslisboom-pdf.js [uitvoermap]   (standaard: /tmp/beslisboom-pdf)
  Daarna bijvoorbeeld: verapdf --flavour ua1 /tmp/beslisboom-pdf/*.pdf
*/
'use strict';
const path = require('path');
const fs = require('fs');
const root = path.join(__dirname, '..');
const { maakMotor, maakPdf } = require(path.join(root, 'static', 'js', 'beslisboom-en301549.js'));
const PDFDocument = require(path.join(root, 'static', 'js', 'vendor', 'pdfkit-0.21.0.standalone.js'));

const data = JSON.parse(fs.readFileSync(path.join(root, 'data', 'beslisboom-en301549.json'), 'utf8'));
const motor = maakMotor(data);
const uit = process.argv[2] || '/tmp/beslisboom-pdf';
fs.mkdirSync(uit, { recursive: true });
const fonts = {
  regular: fs.readFileSync(path.join(root, 'static', 'fonts', 'pdf', 'nunito-400.ttf')),
  bold: fs.readFileSync(path.join(root, 'static', 'fonts', 'pdf', 'nunito-700.ttf'))
};

// Loop de boom door; kies(vraag, antwoorden) geeft de lijst antwoord-id's.
function loop(kies, vast) {
  const antwoorden = Object.assign({}, vast || {});
  for (let i = 0; i < 100; i++) {
    const p = motor.pad(antwoorden);
    const open = p.vragen.find((id) => !antwoorden[id]);
    if (!open || p.stop) return antwoorden;
    antwoorden[open] = kies(motor.vraag(open), antwoorden);
  }
  throw new Error('Boom eindigt niet');
}

const geenStop = (v) => v.antwoorden.filter((a) => !a.stop);
function meeste(v, antwoorden) {
  if (v.meerdere) return v.antwoorden.map((a) => a.id);
  let beste = null;
  let max = -1;
  for (const a of geenStop(v).length ? geenStop(v) : v.antwoorden) {
    const proef = loop((vr) => [geenStop(vr)[0] ? geenStop(vr)[0].id : vr.antwoorden[0].id],
      Object.assign({}, antwoorden, { [v.id]: [a.id] }));
    const n = motor.uitkomsten(proef).length;
    if (n > max) { max = n; beste = a.id; }
  }
  return [beste];
}

const routes = {};
for (const a of motor.vraag('0a').antwoorden) routes['meeste-' + a.id] = loop(meeste, { '0a': [a.id] });
routes.eerste = loop((v) => [v.antwoorden[0].id]);
routes.laatste = loop((v) => [geenStop(v).length ? geenStop(v)[geenStop(v).length - 1].id : v.antwoorden[0].id]);
for (const v of data.vragen) {
  for (const a of v.antwoorden.filter((x) => x.stop)) {
    // Zoek een route die bij deze vraag uitkomt en kies daar het stop-antwoord.
    const r = loop((vr, ant) => {
      if (vr.id === v.id) return [a.id];
      return [geenStop(vr)[0].id];
    }, { '0b': ['bedrijf'] });
    if (r[v.id] && r[v.id][0] === a.id) routes['stop-' + v.id + '-' + a.id] = r;
  }
}

(async () => {
  for (const [naam, antwoorden] of Object.entries(routes)) {
    const m = motor.uitkomstModel(antwoorden);
    const chunks = await maakPdf(PDFDocument, m, {
      fonts,
      url: 'https://www.properaccess.nl/beslisboom-test/',
      datum: '29 december 2026'
    });
    const bestand = path.join(uit, naam + '.pdf');
    fs.writeFileSync(bestand, Buffer.concat(chunks.map((c) => Buffer.from(c))));
    const items = m.groepen.reduce((n, g) => n + g.items.length, 0);
    console.log(`${bestand}: ${m.groepen.length} groepen, ${items} uitkomsten`);
  }
})().catch((e) => { console.error(e); process.exit(1); });
