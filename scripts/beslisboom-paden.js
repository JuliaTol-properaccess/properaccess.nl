#!/usr/bin/env node
/*
  Doorloopt alle paden van de beslisboom in data/beslisboom-en301549.json met
  dezelfde logica als de widget (static/js/beslisboom-en301549.js).

  Controleert:
  - elke voorwaarde, vraag-id en antwoord-id in "als" bestaat;
  - elk pad eindigt op een uitkomstscherm met minstens één uitkomst;
  - elke vraag en elke uitkomst komt op minstens één pad voor;
  - elke uitkomst heeft een bekend label en een bekende groep.

  Gebruik: node scripts/beslisboom-paden.js
*/
'use strict';
const path = require('path');
const fs = require('fs');
const { maakMotor } = require(path.join(__dirname, '..', 'static', 'js', 'beslisboom-en301549.js'));

const data = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'data', 'beslisboom-en301549.json'), 'utf8'));
const motor = maakMotor(data);
const fouten = [];

// 1. Verwijzingen
const vragen = Object.fromEntries(data.vragen.map((v) => [v.id, v]));
function checkObj(obj, waar) {
  for (const [vid, lijst] of Object.entries(obj)) {
    if (!vragen[vid]) { fouten.push(`${waar}: onbekende vraag ${vid}`); continue; }
    const ids = vragen[vid].antwoorden.map((a) => a.id);
    for (const a of lijst) if (!ids.includes(a)) fouten.push(`${waar}: vraag ${vid} heeft geen antwoord ${a}`);
  }
}
function checkAls(als, waar) {
  for (const t of als || []) {
    if (typeof t === 'string') { if (!data.voorwaarden[t]) fouten.push(`${waar}: onbekende voorwaarde ${t}`); }
    else if (Array.isArray(t)) t.forEach((o) => checkObj(o, waar));
    else checkObj(t, waar);
  }
}
for (const [naam, lijst] of Object.entries(data.voorwaarden)) lijst.forEach((o) => checkObj(o, `voorwaarde ${naam}`));
data.vragen.forEach((v) => checkAls(v.als, `vraag ${v.id}`));
const groepen = new Set(data.groepen.map((g) => g.id));
data.uitkomsten.forEach((o) => {
  checkAls(o.als, `uitkomst ${o.id}`);
  if (o.voor) checkAls([o.voor], `uitkomst ${o.id} (voor)`);
  if (!data.labels[o.label]) fouten.push(`uitkomst ${o.id}: onbekend label ${o.label}`);
  if (!groepen.has(o.groep)) fouten.push(`uitkomst ${o.id}: onbekende groep ${o.groep}`);
});
const dubbel = data.uitkomsten.map((o) => o.id).filter((id, i, a) => a.indexOf(id) !== i);
if (dubbel.length) fouten.push(`dubbele uitkomst-id's: ${dubbel.join(', ')}`);

// 2. Alle paden
function keuzes(v) {
  const ids = v.antwoorden.map((a) => a.id);
  if (!v.meerdere) return ids.map((id) => [id]);
  const uit = [];
  for (let m = 1; m < 1 << ids.length; m++) uit.push(ids.filter((_, i) => m & (1 << i)));
  return uit;
}

// Alle combinaties van alle vragen zijn miljarden paden. Alleen een vraag die in
// een "als" staat, of een stop-antwoord heeft, bepaalt welke vraag erna komt.
// Die vragen ("wissels") doorlopen we in alle combinaties. Bij de andere vragen
// kiezen we per ronde een ander antwoord, zodat elk antwoord minstens één keer
// op elke route voorkomt.
const wissels = new Set();
function verzamel(als) {
  for (const t of als || []) {
    const objs = typeof t === 'string' ? data.voorwaarden[t] || [] : Array.isArray(t) ? t : [t];
    objs.forEach((o) => Object.keys(o).forEach((k) => wissels.add(k)));
  }
}
data.vragen.forEach((v) => {
  verzamel(v.als);
  if (v.antwoorden.some((a) => a.stop)) wissels.add(v.id);
});

let paden = 0;
let ronde = 0;
let minUit = Infinity;
let maxUit = 0;
let maxVragen = 0;
const gezienVragen = new Set();
const gezienUitkomsten = new Set();

function loop(antwoorden) {
  const p = motor.pad(antwoorden);
  const open = p.stop ? undefined : p.vragen.find((id) => !p.schoon[id]);
  if (open === undefined) {
    paden++;
    const lijst = motor.uitkomsten(antwoorden);
    if (!lijst.length) fouten.push(`pad zonder uitkomst: ${JSON.stringify(p.schoon)}`);
    lijst.forEach((o) => {
      gezienUitkomsten.add(o.id);
      for (const veld of ['tekst', 'titel']) {
        if (/\{[a-z_]+\}/.test(motor.vul(o[veld], antwoorden))) fouten.push(`uitkomst ${o.id}: niet ingevulde plaatshouder`);
      }
    });
    minUit = Math.min(minUit, lijst.length);
    maxUit = Math.max(maxUit, lijst.length);
    maxVragen = Math.max(maxVragen, p.vragen.length);
    return;
  }
  gezienVragen.add(open);
  const alle = keuzes(vragen[open]);
  if (wissels.has(open)) {
    for (const k of alle) loop({ ...p.schoon, [open]: k });
  } else {
    loop({ ...p.schoon, [open]: alle[ronde % alle.length] });
  }
}
const rondes = Math.max(...data.vragen.map((v) => keuzes(v).length));
for (ronde = 0; ronde < rondes; ronde++) loop({});
console.log(`Vragen die de route bepalen: ${[...wissels].join(', ')}`);
console.log(`Rondes met wisselende antwoorden op de andere vragen: ${rondes}`);

data.vragen.forEach((v) => { if (!gezienVragen.has(v.id)) fouten.push(`vraag ${v.id} komt op geen enkel pad voor`); });
data.uitkomsten.forEach((o) => { if (!gezienUitkomsten.has(o.id)) fouten.push(`uitkomst ${o.id} komt op geen enkel pad voor`); });

console.log(`Paden doorlopen: ${paden}`);
console.log(`Vragen bereikt: ${gezienVragen.size} van ${data.vragen.length}`);
console.log(`Uitkomsten bereikt: ${gezienUitkomsten.size} van ${data.uitkomsten.length}`);
console.log(`Uitkomsten per pad: ${minUit} tot ${maxUit}; langste pad: ${maxVragen} vragen`);
if (fouten.length) {
  console.log(`\n${fouten.length} fout(en):`);
  [...new Set(fouten)].slice(0, 40).forEach((f) => console.log('- ' + f));
  process.exit(1);
}
console.log('Geen fouten: elk pad eindigt op een uitkomst.');
