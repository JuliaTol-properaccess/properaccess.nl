/*
  Beslisboom "Wat vraagt de EN 301 549 naast WCAG?" (stap 3 van het plan, december 2026).

  De inhoud staat in data/beslisboom-en301549.json; de shortcode
  layouts/shortcodes/beslisboom-en301549.html zet die als JSON in de pagina.
  Eén vraag per scherm, met native radioknoppen (of selectievakjes bij een vraag
  met "meerdere") in een fieldset met legend. Bij elk nieuw scherm gaat de focus
  naar de kop. De stijl staat onder "BESLISBOOM EN 301 549" in assets/css/custom.css.

  maakMotor() bevat de logica zonder DOM. scripts/beslisboom-paden.js gebruikt
  dezelfde functie in Node om alle paden door de boom te controleren.
*/
(function () {
  'use strict';

  function maakMotor(data) {
    var vragenPerId = {};
    data.vragen.forEach(function (v) { vragenPerId[v.id] = v; });

    function heeft(antwoorden, vraagId, lijst) {
      var a = antwoorden[vraagId];
      if (!a || !a.length) return false;
      return a.some(function (x) { return lijst.indexOf(x) !== -1; });
    }

    function klopt(antwoorden, obj) {
      return Object.keys(obj).every(function (k) { return heeft(antwoorden, k, obj[k]); });
    }

    function term(antwoorden, t) {
      if (typeof t === 'string') {
        var v = data.voorwaarden[t];
        if (!v) throw new Error('Onbekende voorwaarde: ' + t);
        return v.some(function (o) { return klopt(antwoorden, o); });
      }
      if (Array.isArray(t)) return t.some(function (o) { return klopt(antwoorden, o); });
      return klopt(antwoorden, t);
    }

    function geldt(antwoorden, als) {
      return (als || []).every(function (t) { return term(antwoorden, t); });
    }

    function isStop(vraag, gekozen) {
      return vraag.antwoorden.some(function (a) { return a.stop && gekozen.indexOf(a.id) !== -1; });
    }

    // De vragen die bij deze antwoorden in beeld komen, in volgorde. Antwoorden op
    // vragen die niet meer in beeld zijn, tellen niet mee ("schoon").
    function pad(antwoorden) {
      var lijst = [];
      var schoon = {};
      var stop = false;
      for (var i = 0; i < data.vragen.length; i++) {
        var v = data.vragen[i];
        if (!geldt(schoon, v.als)) continue;
        lijst.push(v.id);
        var gekozen = antwoorden[v.id];
        if (gekozen && gekozen.length) {
          schoon[v.id] = gekozen.slice();
          if (isStop(v, gekozen)) { stop = true; break; }
        }
      }
      return { vragen: lijst, schoon: schoon, stop: stop };
    }

    function uitkomsten(antwoorden) {
      var p = pad(antwoorden);
      return data.uitkomsten.filter(function (o) {
        if (!!o.stop !== p.stop) return false;
        if (o.voor && !term(p.schoon, o.voor)) return false;
        return geldt(p.schoon, o.als);
      });
    }

    function product(antwoorden) {
      var keuze = antwoorden['0a'] && antwoorden['0a'][0];
      return data.product[keuze] || data.product.allebei;
    }

    function vul(tekst, antwoorden) {
      var pr = product(antwoorden);
      return String(tekst)
        .replace(/\{op_product\}/g, pr.op_product)
        .replace(/\{product\}/g, pr.product);
    }

    // Alles wat het uitkomstscherm toont, als gewone gegevens. Het scherm en de
    // pdf bouwen allebei hierop, zodat de inhoud van de twee niet uiteen kan lopen.
    function uitkomstModel(antwoorden) {
      var p = pad(antwoorden);
      var lijst = uitkomsten(antwoorden);
      var allebei = antwoorden['0a'] && antwoorden['0a'][0] === 'allebei';
      var m = {
        stop: p.stop,
        titel: p.stop ? 'Uitkomst' : vul('Wat de EN 301 549 vraagt voor {product}', antwoorden),
        inleidingen: [],
        samenvatting: null,
        groepen: []
      };

      if (!p.stop) {
        (data.inleidingen || []).forEach(function (inl) {
          if (geldt(p.schoon, inl.als)) m.inleidingen.push(vul(inl.tekst, antwoorden));
        });
        var tel = {};
        lijst.forEach(function (o) { tel[o.label] = (tel[o.label] || 0) + 1; });
        // Vaste volgorde uit de data: Hugo's jsonify sorteert de sleutels van "labels".
        var delen = data.telling
          .filter(function (t) { return tel[t.label]; })
          .map(function (t) { return tel[t.label] + ' ' + (tel[t.label] === 1 ? t.een : t.meer); });
        var opsomming = delen.length > 1
          ? delen.slice(0, -1).join(', ') + ' en ' + delen[delen.length - 1]
          : delen[0];
        m.samenvatting = 'Je krijgt ' + lijst.length + (lijst.length === 1 ? ' punt: ' : ' punten: ') + opsomming + '.';
      }

      data.groepen.forEach(function (g) {
        var inGroep = lijst.filter(function (o) { return o.groep === g.id; });
        if (!inGroep.length) return;
        m.groepen.push({
          titel: g.titel,
          items: inGroep.map(function (o) {
            return {
              label: o.label,
              labelTekst: data.labels[o.label],
              nummer: o.nummer || null,
              titel: o.titel,
              titelTaal: o.titel_taal === 'en' ? 'en' : null,
              voor: allebei && o.voor ? (o.voor === 'app' ? 'Geldt voor je app.' : 'Geldt voor je website.') : null,
              tekst: vul(o.tekst, antwoorden),
              lezing: o.lezing ? data.lezing_zin : null,
              citaat: o.citaat ? '"' + o.citaat + '"' : null,
              citaatTaal: o.citaat_taal === 'nl' ? null : 'en',
              v4: o.v4 ? 'V4.1.1: ' + o.v4 : null,
              bron: o.bron ? 'Bron: ' + o.bron : null
            };
          })
        });
      });
      return m;
    }

    return {
      data: data,
      vraag: function (id) { return vragenPerId[id]; },
      geldt: geldt,
      pad: pad,
      uitkomsten: uitkomsten,
      uitkomstModel: uitkomstModel,
      vul: vul
    };
  }

  // ─── Pdf ───────────────────────────────────────────────────────────────
  //
  // Maakt een getagde pdf (PDF/UA-1) van het uitkomstmodel met PDFKit
  // (static/js/vendor/pdfkit-0.21.0.standalone.js). PDFKit schrijft een
  // structuurboom: elke tekst staat in een tag (H1, H2, H3, P, L/LI/LBody,
  // BlockQuote, Link), lijnen zijn artefacten. Titel, taal nl en de PDF/UA-
  // markering staan in de metadata. Werkt in de browser en in Node
  // (scripts/beslisboom-pdf.js maakt er testbestanden mee).
  //
  // opties.fonts: { regular, bold } als ArrayBuffer of Buffer (Nunito, statisch).
  // opties.url: adres van de keuzehulp, komt als link onderaan.
  // opties.datum: datum als tekst, bijvoorbeeld "29 december 2026".
  // Geeft een Promise met een lijst Uint8Arrays (de bytes van de pdf).
  var PDF_KLEUR = {
    tekst: '#1F2937',
    grijs: '#4b5563',
    citaat: '#374151',
    naast: '#A30D4B',
    wcag: '#1F2937',
    wet: '#1d4ed8',
    advies: '#6b7280',
    lijn: '#d1d5db'
  };

  function pdfTeksten(m, opties) {
    var t = [m.titel].concat(m.inleidingen);
    if (m.samenvatting) t.push(m.samenvatting);
    m.groepen.forEach(function (g) {
      t.push(g.titel);
      g.items.forEach(function (i) {
        [i.labelTekst, i.nummer, i.titel, i.voor, i.tekst, i.lezing, i.citaat, i.v4, i.bron]
          .forEach(function (x) { if (x) t.push(x); });
      });
    });
    t.push(pdfBronzin(opties), opties.url || '');
    return t;
  }

  function pdfBronzin(opties) {
    return 'Deze uitkomst komt uit de keuzehulp over de EN 301 549 van Proper Access' +
      (opties.datum ? ', gemaakt op ' + opties.datum : '') + '.';
  }

  // Een teken zonder glyph in het lettertype wordt een leeg vakje, en dat keurt
  // PDF/UA af. Dan liever geen pdf: de aanroeper toont een foutmelding.
  function controleerGlyphs(doc, teksten) {
    var font = doc._font && doc._font.font;
    if (!font || typeof font.hasGlyphForCodePoint !== 'function') {
      throw new Error('Lettertype niet te controleren');
    }
    var mist = {};
    teksten.forEach(function (s) {
      Array.from(String(s)).forEach(function (c) {
        var cp = c.codePointAt(0);
        if (cp === 10 || cp === 13 || cp === 9) return;
        if (!font.hasGlyphForCodePoint(cp)) mist[c] = true;
      });
    });
    var lijst = Object.keys(mist);
    if (lijst.length) throw new Error('Tekens zonder glyph: ' + lijst.join(' '));
  }

  function maakPdf(PDFDocument, m, opties) {
    opties = opties || {};
    var marge = 56;
    var doc = new PDFDocument({
      size: 'A4',
      margins: { top: marge, bottom: marge, left: marge, right: marge },
      pdfVersion: '1.7',
      subset: 'PDF/UA',
      tagged: true,
      displayTitle: true,
      lang: 'nl',
      bufferPages: true,
      info: {
        Title: m.titel,
        Author: 'Proper Access',
        Subject: 'Uitkomst van de keuzehulp over de EN 301 549',
        Creator: 'properaccess.nl'
      }
    });

    var chunks = [];
    var klaar = new Promise(function (resolve, reject) {
      doc.on('data', function (c) { chunks.push(c); });
      doc.on('end', function () { resolve(chunks); });
      doc.on('error', reject);
    });

    doc.registerFont('regular', opties.fonts.regular);
    doc.registerFont('bold', opties.fonts.bold);
    doc.font('bold');
    controleerGlyphs(doc, pdfTeksten(m, opties));
    doc.font('regular');
    controleerGlyphs(doc, pdfTeksten(m, opties));

    var breedte = doc.page.width - marge * 2;
    var onder = function () { return doc.page.height - marge; };
    var ruimte = function (nodig) { if (doc.y + nodig > onder()) doc.addPage(); };

    function lijn(kleur, dikte) {
      doc.markContent('Artifact', { type: 'Layout' });
      doc.save().lineWidth(dikte).strokeColor(kleur)
        .moveTo(marge, doc.y).lineTo(marge + breedte, doc.y).stroke().restore();
      doc.endMarkedContent();
    }

    function tekst(ouder, tag, s, stijl, structOpties) {
      ouder.add(doc.struct(tag, structOpties || {}, function () {
        doc.font(stijl.font || 'regular').fontSize(stijl.grootte || 11)
          .fillColor(stijl.kleur || PDF_KLEUR.tekst)
          .text(s, marge + (stijl.inspring || 0), doc.y, {
            width: breedte - (stijl.inspring || 0),
            lineGap: stijl.regel === undefined ? 2 : stijl.regel
          });
      }));
      doc.moveDown(stijl.na === undefined ? 0.4 : stijl.na);
    }

    var root = doc.struct('Document');
    doc.addStructure(root);

    tekst(root, 'H1', m.titel, { font: 'bold', grootte: 20, na: 0.5, regel: 1 });
    m.inleidingen.forEach(function (s) { tekst(root, 'P', s, {}); });
    if (m.samenvatting) tekst(root, 'P', m.samenvatting, { font: 'bold' });

    m.groepen.forEach(function (g) {
      doc.moveDown(0.6);
      ruimte(140);
      var sect = doc.struct('Sect');
      root.add(sect);
      tekst(sect, 'H2', g.titel, { font: 'bold', grootte: 15, na: 0.5, regel: 1 });
      var l = doc.struct('L');
      sect.add(l);
      g.items.forEach(function (i) {
        ruimte(110);
        lijn(PDF_KLEUR[i.label] || PDF_KLEUR.advies, 2);
        doc.moveDown(0.5);
        var li = doc.struct('LI');
        l.add(li);
        var body = doc.struct('LBody');
        li.add(body);
        // Labelkleur zoals op het scherm: magenta en blauw, de rest grijs.
        var labelKleur = (i.label === 'naast' || i.label === 'wet') ? PDF_KLEUR[i.label] : PDF_KLEUR.grijs;
        tekst(body, 'P', i.labelTekst, { font: 'bold', grootte: 9.5, kleur: labelKleur, na: 0.2 });
        // Kop: nummer en titel, elk in een eigen Span, zoals op het scherm. Een
        // Engelse titel krijgt Lang en; het nummer kan Nederlands bevatten
        // ("Hoofdstuk 10", "6.1 tot en met 6.4") en blijft nl.
        var h3 = doc.struct('H3');
        body.add(h3);
        doc.font('bold').fontSize(12).fillColor(PDF_KLEUR.tekst);
        if (i.nummer) {
          h3.add(doc.struct('Span', function () {
            doc.text(i.nummer + ' ', marge, doc.y, { width: breedte, lineGap: 1, continued: true });
          }));
          h3.add(doc.struct('Span', i.titelTaal ? { lang: i.titelTaal } : {}, function () {
            doc.text(i.titel);
          }));
        } else {
          h3.add(doc.struct('Span', i.titelTaal ? { lang: i.titelTaal } : {}, function () {
            doc.text(i.titel, marge, doc.y, { width: breedte, lineGap: 1 });
          }));
        }
        h3.end();
        doc.moveDown(0.3);
        if (i.voor) tekst(body, 'P', i.voor, { font: 'bold' });
        tekst(body, 'P', i.tekst, {});
        if (i.lezing) tekst(body, 'P', i.lezing, { font: 'bold' });
        if (i.citaat) {
          var bq = doc.struct('BlockQuote', i.citaatTaal ? { lang: i.citaatTaal } : {});
          body.add(bq);
          tekst(bq, 'P', i.citaat, { kleur: PDF_KLEUR.citaat, inspring: 12 });
          bq.end();
        }
        if (i.v4) tekst(body, 'P', i.v4, { grootte: 9.5, kleur: PDF_KLEUR.grijs });
        if (i.bron) tekst(body, 'P', i.bron, { grootte: 9.5, kleur: PDF_KLEUR.grijs });
        body.end();
        li.end();
        doc.moveDown(0.4);
      });
      l.end();
      sect.end();
    });

    doc.moveDown(0.8);
    ruimte(60);
    lijn(PDF_KLEUR.lijn, 1);
    doc.moveDown(0.6);
    tekst(root, 'P', pdfBronzin(opties), { grootte: 9.5, kleur: PDF_KLEUR.grijs, na: 0.2 });
    if (opties.url) {
      var p = doc.struct('P');
      root.add(p);
      var link = doc.struct('Link');
      p.add(link);
      link.add(function () {
        doc.font('regular').fontSize(9.5).fillColor(PDF_KLEUR.wet);
        var x = marge;
        var y = doc.y;
        var w = Math.min(doc.widthOfString(opties.url), breedte);
        doc.text(opties.url, x, y, { width: breedte, underline: true, lineBreak: false });
        doc.link(x, y, w, doc.currentLineHeight(true), opties.url, {
          structParent: link,
          Contents: new String('Keuzehulp EN 301 549 op properaccess.nl')
        });
      });
      link.end();
      p.end();
    }

    // Paginanummers als artefact: een schermlezer slaat ze over.
    var bereik = doc.bufferedPageRange();
    for (var n = 0; n < bereik.count; n++) {
      doc.switchToPage(bereik.start + n);
      var oudeMarge = doc.page.margins.bottom;
      doc.page.margins.bottom = 0;
      doc.markContent('Artifact', { type: 'Pagination' });
      doc.font('regular').fontSize(9).fillColor(PDF_KLEUR.grijs)
        .text('Pagina ' + (n + 1) + ' van ' + bereik.count, marge, doc.page.height - marge + 18,
          { width: breedte, align: 'right', lineBreak: false });
      doc.endMarkedContent();
      doc.page.margins.bottom = oudeMarge;
    }

    // PDFKit schrijft bij subset 1 (PDF/A-1, maar ook PDF/UA-1) een CIDSet die niet
    // alle glyphs van de deelset noemt; veraPDF keurt dat af (PDF/UA-1, regel
    // 7.21.4.2-2). PDF/UA vraagt geen CIDSet, dus laat hem weg bij het insluiten.
    Object.keys(doc._fontFamilies || {}).forEach(function (k) {
      var f = doc._fontFamilies[k];
      var finalize = f.finalize;
      f.finalize = function () {
        var subset = doc.subset;
        doc.subset = 0;
        try { return finalize.apply(f, arguments); } finally { doc.subset = subset; }
      };
    });

    root.end();
    doc.end();
    return klaar;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { maakMotor: maakMotor, maakPdf: maakPdf };
    return;
  }

  // ─── Weergave ──────────────────────────────────────────────────────────

  function el(tag, attrs, tekst) {
    var n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        if (attrs[k] === null || attrs[k] === undefined || attrs[k] === false) return;
        n.setAttribute(k, attrs[k] === true ? '' : attrs[k]);
      });
    }
    if (tekst !== undefined) n.textContent = tekst;
    return n;
  }

  function start(root) {
    var bron = root.querySelector('script[type="application/json"]');
    if (!bron) return;
    var motor = maakMotor(JSON.parse(bron.textContent));
    var data = motor.data;
    var basis = root.id || 'beslisboom';
    var kopNiveau = Math.min(Math.max(parseInt(root.getAttribute('data-kop'), 10) || 2, 2), 5);
    var scherm = root.querySelector('.bb__scherm');
    var antwoorden = {};
    var stand = 0;

    function kop(niveau, attrs, tekst) {
      return el('h' + Math.min(niveau, 6), attrs, tekst);
    }

    function focusOp(node) {
      node.focus();
      if (node.scrollIntoView) node.scrollIntoView({ block: 'start' });
    }

    function toonVraag(index, metFocus) {
      var p = motor.pad(antwoorden);
      stand = index;
      var vraag = motor.vraag(p.vragen[index]);
      var meerdere = !!vraag.meerdere;
      var naam = basis + '-' + vraag.id;
      var foutId = naam + '-fout';
      var gekozen = antwoorden[vraag.id] || [];

      scherm.textContent = '';
      var form = el('form', { class: 'bb__form', novalidate: true });
      var fs = el('fieldset', { class: 'bb__fieldset' });
      var legend = el('legend', { class: 'bb__legend' });
      var h = kop(kopNiveau, { class: 'bb__kop', tabindex: '-1' });
      h.appendChild(el('span', { class: 'bb__voortgang' }, 'Vraag ' + (index + 1) + ' van ' + p.vragen.length));
      h.appendChild(el('span', { class: 'bb__vraag' }, motor.vul(vraag.vraag, antwoorden)));
      legend.appendChild(h);
      fs.appendChild(legend);

      if (vraag.toelichting) {
        fs.appendChild(el('p', { class: 'bb__toelichting' }, motor.vul(vraag.toelichting, antwoorden)));
      }

      var fout = el('p', { class: 'bb__fout', id: foutId, hidden: true });
      fs.appendChild(fout);

      var opties = el('div', { class: 'bb__opties' });
      vraag.antwoorden.forEach(function (a) {
        var id = naam + '-' + a.id;
        var rij = el('div', { class: 'bb__optie' });
        var input = el('input', {
          type: meerdere ? 'checkbox' : 'radio',
          class: 'bb__invoer',
          name: naam,
          id: id,
          value: a.id
        });
        input.checked = gekozen.indexOf(a.id) !== -1;
        rij.appendChild(input);
        rij.appendChild(el('label', { for: id, class: 'bb__optie-label' }, motor.vul(a.label, antwoorden)));
        opties.appendChild(rij);
      });
      fs.appendChild(opties);
      form.appendChild(fs);

      var knoppen = el('div', { class: 'bb__knoppen' });
      if (index > 0) {
        var terug = el('button', { type: 'button', class: 'bb__knop bb__knop--terug' }, 'Vorige');
        terug.addEventListener('click', function () { toonVraag(index - 1, true); });
        knoppen.appendChild(terug);
      }
      knoppen.appendChild(el('button', { type: 'submit', class: 'bb__knop bb__knop--verder' }, 'Volgende'));
      form.appendChild(knoppen);

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var invoer = form.querySelectorAll('.bb__invoer');
        var waarden = [];
        invoer.forEach(function (i) { if (i.checked) waarden.push(i.value); });
        if (!waarden.length) {
          fout.textContent = meerdere ? 'Kies minstens één antwoord.' : 'Kies een antwoord.';
          fout.hidden = false;
          invoer.forEach(function (i) { i.setAttribute('aria-describedby', foutId); });
          invoer[0].focus();
          return;
        }
        antwoorden[vraag.id] = waarden;
        var nieuw = motor.pad(antwoorden);
        if (nieuw.stop && nieuw.vragen[nieuw.vragen.length - 1] === vraag.id) {
          toonUitkomst();
        } else if (index + 1 < nieuw.vragen.length) {
          toonVraag(index + 1, true);
        } else {
          toonUitkomst();
        }
      });

      scherm.appendChild(form);
      if (metFocus) focusOp(h);
    }

    function toonUitkomst() {
      var p = motor.pad(antwoorden);
      var m = motor.uitkomstModel(antwoorden);
      scherm.textContent = '';

      var h = kop(kopNiveau, { class: 'bb__kop', tabindex: '-1' }, m.titel);
      scherm.appendChild(h);

      m.inleidingen.forEach(function (t) {
        scherm.appendChild(el('p', { class: 'bb__inleiding' }, t));
      });
      if (m.samenvatting) scherm.appendChild(el('p', { class: 'bb__samenvatting' }, m.samenvatting));

      m.groepen.forEach(function (g) {
        var sectie = el('section', { class: 'bb__groep' });
        sectie.appendChild(kop(kopNiveau + 1, { class: 'bb__groep-kop' }, g.titel));
        var ul = el('ul', { class: 'bb__lijst' });
        g.items.forEach(function (o) {
          var li = el('li', { class: 'bb__item bb__item--' + o.label });
          li.appendChild(el('p', { class: 'bb__label' }, o.labelTekst));
          var ik = kop(kopNiveau + 2, { class: 'bb__item-kop' });
          if (o.nummer) {
            ik.appendChild(el('span', { class: 'bb__nummer' }, o.nummer));
            ik.appendChild(document.createTextNode(' '));
          }
          ik.appendChild(el('span', { lang: o.titelTaal }, o.titel));
          li.appendChild(ik);
          if (o.voor) li.appendChild(el('p', { class: 'bb__voor' }, o.voor));
          li.appendChild(el('p', { class: 'bb__tekst' }, o.tekst));
          if (o.lezing) li.appendChild(el('p', { class: 'bb__lezing' }, o.lezing));
          if (o.citaat) {
            var bq = el('blockquote', { class: 'bb__citaat', lang: o.citaatTaal });
            bq.appendChild(el('p', null, o.citaat));
            li.appendChild(bq);
          }
          if (o.v4) li.appendChild(el('p', { class: 'bb__v4' }, o.v4));
          if (o.bron) li.appendChild(el('p', { class: 'bb__bron' }, o.bron));
          ul.appendChild(li);
        });
        sectie.appendChild(ul);
        scherm.appendChild(sectie);
      });

      if (pdfBronnen) scherm.appendChild(downloadBlok(m, p));

      var knoppen = el('div', { class: 'bb__knoppen' });
      var terug = el('button', { type: 'button', class: 'bb__knop bb__knop--terug' }, 'Antwoorden aanpassen');
      terug.addEventListener('click', function () { toonVraag(p.vragen.length - 1, true); });
      var opnieuw = el('button', { type: 'button', class: 'bb__knop bb__knop--terug' }, 'Opnieuw beginnen');
      opnieuw.addEventListener('click', function () { antwoorden = {}; toonVraag(0, true); });
      knoppen.appendChild(terug);
      knoppen.appendChild(opnieuw);
      scherm.appendChild(knoppen);

      focusOp(h);
    }

    // ─── E-mail vóór de download (stap 5) ───
    // Eerst een e-mailadres, dan de pdf. Het formulier gaat via paFormSubmit
    // (static/js/form-submit.js, in de footer) naar de pipedrive-forms-Worker en
    // het CRM. De antwoorden gaan mee in het veld "bericht": dat veld nemen de
    // Worker (interne mail) en het CRM (notitie bij de lead) al over, zonder
    // aanpassing aan een van beide. Het vinkje nieuws_akkoord staat nooit vooraf
    // aan, net als bij de whitepaper. Na één gelukte inzending blijft de pdf in
    // dit bezoek beschikbaar zonder opnieuw te versturen, ook na "Antwoorden
    // aanpassen"; het CRM heeft dan de antwoorden van de eerste keer.
    var BRON = 'beslisboom-en301549';
    var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    var ingezonden = false;

    function antwoordenTekst(p) {
      var regels = ['Antwoorden in de keuzehulp EN 301 549:'];
      p.vragen.forEach(function (id) {
        var v = motor.vraag(id);
        var labels = (antwoorden[id] || []).map(function (aid) {
          var a = v.antwoorden.filter(function (x) { return x.id === aid; })[0];
          return a ? motor.vul(a.label, antwoorden) : aid;
        });
        regels.push('- ' + motor.vul(v.vraag, antwoorden) + ' ' + labels.join(', '));
      });
      return regels.join('\n');
    }

    function downloadBlok(m, p) {
      var sectie = el('section', { class: 'bb__download' });
      sectie.appendChild(kop(kopNiveau + 1, { class: 'bb__groep-kop' }, 'De uitkomst als pdf'));
      var status = el('p', { class: 'bb__status', role: 'status' });

      function toonKnop(metFocus) {
        var pdfKnop = el('button', { type: 'button', class: 'bb__knop bb__knop--verder' }, 'Download de uitkomst als pdf');
        pdfKnop.addEventListener('click', function () { downloadPdf(m, pdfKnop, status); });
        var knoppen = el('div', { class: 'bb__knoppen' });
        knoppen.appendChild(pdfKnop);
        sectie.appendChild(knoppen);
        sectie.appendChild(status);
        if (metFocus) pdfKnop.focus();
        return pdfKnop;
      }

      if (ingezonden) {
        toonKnop(false);
        return sectie;
      }

      var emailId = basis + '-email';
      var foutId = emailId + '-fout';
      var form = el('form', { class: 'bb__dl-form', novalidate: true });
      form.appendChild(el('p', { class: 'bb__inleiding' }, 'Vul je e-mailadres in. Daarna download je de uitkomst als pdf.'));
      // Honeypot, net als bij de whitepaper: display:none verbergt hem al.
      var gotcha = el('input', { type: 'text', name: '_gotcha', tabindex: '-1', autocomplete: 'off' });
      gotcha.style.display = 'none';
      form.appendChild(gotcha);

      var veld = el('div', { class: 'bb__veld' });
      veld.appendChild(el('label', { for: emailId, class: 'bb__veld-label' }, 'E-mailadres (verplicht)'));
      var fout = el('p', { class: 'bb__fout', id: foutId, hidden: true });
      var email = el('input', {
        type: 'email', id: emailId, name: 'email', class: 'hp-form__input',
        required: true, autocomplete: 'email', 'aria-describedby': foutId
      });
      veld.appendChild(fout);
      veld.appendChild(email);
      form.appendChild(veld);

      var vinkje = el('div', { class: 'bb__vinkje' });
      vinkje.appendChild(el('input', { type: 'checkbox', id: basis + '-nieuws', name: 'nieuws_akkoord', value: 'ja' }));
      vinkje.appendChild(el('label', { for: basis + '-nieuws' }, 'Stuur me af en toe nieuws over digitale toegankelijkheid'));
      form.appendChild(vinkje);

      var bericht = el('input', { type: 'hidden', name: 'bericht' });
      bericht.value = antwoordenTekst(p);
      form.appendChild(bericht);

      var privacy = el('p', { class: 'bb__privacy' }, 'Je e-mailadres en je antwoorden op de vragen komen in ons klantsysteem. Zonder vinkje gebruiken we je e-mailadres alleen voor deze pdf. Meer hierover lees je in onze ');
      privacy.appendChild(el('a', { href: '/privacyverklaring/' }, 'privacyverklaring'));
      privacy.appendChild(document.createTextNode('.'));
      form.appendChild(privacy);

      var knoppen = el('div', { class: 'bb__knoppen' });
      knoppen.appendChild(el('button', { type: 'submit', class: 'bb__knop bb__knop--verder' }, 'Verstuur en download de pdf'));
      form.appendChild(knoppen);
      // paFormSubmit zet zijn melding in het eerste [role=status] in het formulier.
      form.appendChild(el('p', { class: 'bb__status', role: 'status' }));

      function controleer() {
        var w = email.value.trim();
        if (!w) return 'Vul je e-mailadres in.';
        if (!EMAIL.test(w)) return 'Dit e-mailadres is niet compleet. Een e-mailadres ziet eruit als naam@organisatie.nl.';
        return '';
      }
      function zetFout(melding) {
        fout.textContent = melding;
        fout.hidden = !melding;
        if (melding) email.setAttribute('aria-invalid', 'true');
        else email.removeAttribute('aria-invalid');
      }

      email.addEventListener('input', function () {
        if (email.getAttribute('aria-invalid') === 'true' && !controleer()) zetFout('');
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var melding = controleer();
        zetFout(melding);
        if (melding) { email.focus(); return; }
        email.value = email.value.trim();
        if (typeof window.paFormSubmit !== 'function') {
          form.querySelector('[role="status"]').textContent = 'Het versturen is niet gelukt. Probeer het later opnieuw, of mail naar info@properaccess.nl.';
          return;
        }
        window.paFormSubmit(form, {
          bron: BRON,
          successMessage: 'Dank je wel.',
          errorMessage: 'Het versturen is niet gelukt. Probeer het opnieuw, of mail naar info@properaccess.nl.',
          onSuccess: function () {
            ingezonden = true;
            form.remove();
            sectie.appendChild(el('p', { class: 'bb__inleiding' }, 'Dank je wel. De pdf wordt nu gemaakt en gedownload.'));
            var knop = toonKnop(true);
            downloadPdf(m, knop, status);
          }
        });
      });

      sectie.appendChild(form);
      return sectie;
    }

    // PDFKit (ongeveer 1 MB) en de lettertypen laden pas bij de eerste klik.
    var pdfBronnen = root.getAttribute('data-pdfkit') ? {
      pdfkit: root.getAttribute('data-pdfkit'),
      regular: root.getAttribute('data-font-regular'),
      bold: root.getAttribute('data-font-bold')
    } : null;
    var pdfLaden = null;

    function laadPdfBronnen() {
      if (pdfLaden) return pdfLaden;
      var script = window.PDFDocument ? Promise.resolve() : new Promise(function (resolve, reject) {
        var s = document.createElement('script');
        s.src = pdfBronnen.pdfkit;
        s.onload = resolve;
        s.onerror = function () { reject(new Error('PDFKit niet geladen')); };
        document.head.appendChild(s);
      });
      var font = function (url) {
        return fetch(url).then(function (r) {
          if (!r.ok) throw new Error('Lettertype niet geladen: ' + url);
          return r.arrayBuffer();
        });
      };
      pdfLaden = Promise.all([script, font(pdfBronnen.regular), font(pdfBronnen.bold)])
        .then(function (r) { return { PDFDocument: window.PDFDocument, regular: r[1], bold: r[2] }; });
      pdfLaden.catch(function () { pdfLaden = null; });
      return pdfLaden;
    }

    function downloadPdf(m, knop, status) {
      if (knop.getAttribute('aria-disabled') === 'true') return;
      knop.setAttribute('aria-disabled', 'true');
      status.textContent = 'De pdf wordt gemaakt.';
      laadPdfBronnen()
        .then(function (b) {
          return maakPdf(b.PDFDocument, m, {
            fonts: { regular: b.regular, bold: b.bold },
            url: location.origin + location.pathname,
            datum: new Date().toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' })
          });
        })
        .then(function (chunks) {
          var blob = new Blob(chunks, { type: 'application/pdf' });
          var url = URL.createObjectURL(blob);
          var a = el('a', { href: url, download: 'en-301-549-uitkomst.pdf', hidden: true });
          document.body.appendChild(a);
          a.click();
          a.remove();
          setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
          status.textContent = 'De pdf is gedownload: en-301-549-uitkomst.pdf.';
        })
        .catch(function (e) {
          if (window.console) console.error(e);
          status.textContent = 'De pdf kon niet worden gemaakt. Probeer het later opnieuw. De uitkomst hierboven blijft staan.';
        })
        .then(function () { knop.removeAttribute('aria-disabled'); });
    }

    root.classList.add('bb--actief');
    toonVraag(0, false);
  }

  function init() {
    document.querySelectorAll('.bb[data-beslisboom]').forEach(start);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
