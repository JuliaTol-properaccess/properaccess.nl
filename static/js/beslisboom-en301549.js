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

    return {
      data: data,
      vraag: function (id) { return vragenPerId[id]; },
      geldt: geldt,
      pad: pad,
      uitkomsten: uitkomsten,
      vul: vul
    };
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = { maakMotor: maakMotor };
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
      var lijst = motor.uitkomsten(antwoorden);
      var allebei = antwoorden['0a'] && antwoorden['0a'][0] === 'allebei';
      scherm.textContent = '';

      var h = kop(kopNiveau, { class: 'bb__kop', tabindex: '-1' },
        p.stop ? 'Uitkomst' : motor.vul('Wat de EN 301 549 vraagt voor {product}', antwoorden));
      scherm.appendChild(h);

      if (!p.stop) {
        (data.inleidingen || []).forEach(function (inl) {
          if (motor.geldt(p.schoon, inl.als)) {
            scherm.appendChild(el('p', { class: 'bb__inleiding' }, motor.vul(inl.tekst, antwoorden)));
          }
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
        scherm.appendChild(el('p', { class: 'bb__samenvatting' },
          'Je krijgt ' + lijst.length + (lijst.length === 1 ? ' punt: ' : ' punten: ') + opsomming + '.'));
      }

      data.groepen.forEach(function (g) {
        var inGroep = lijst.filter(function (o) { return o.groep === g.id; });
        if (!inGroep.length) return;
        var sectie = el('section', { class: 'bb__groep' });
        sectie.appendChild(kop(kopNiveau + 1, { class: 'bb__groep-kop' }, g.titel));
        var ul = el('ul', { class: 'bb__lijst' });
        inGroep.forEach(function (o) {
          var li = el('li', { class: 'bb__item bb__item--' + o.label });
          li.appendChild(el('p', { class: 'bb__label' }, data.labels[o.label]));
          var ik = kop(kopNiveau + 2, { class: 'bb__item-kop' });
          if (o.nummer) {
            ik.appendChild(el('span', { class: 'bb__nummer' }, o.nummer));
            ik.appendChild(document.createTextNode(' '));
          }
          ik.appendChild(el('span', { lang: o.titel_taal === 'en' ? 'en' : null }, o.titel));
          li.appendChild(ik);
          if (allebei && o.voor) {
            li.appendChild(el('p', { class: 'bb__voor' }, o.voor === 'app' ? 'Geldt voor je app.' : 'Geldt voor je website.'));
          }
          li.appendChild(el('p', { class: 'bb__tekst' }, motor.vul(o.tekst, antwoorden)));
          if (o.lezing) li.appendChild(el('p', { class: 'bb__lezing' }, data.lezing_zin));
          if (o.citaat) {
            var bq = el('blockquote', { class: 'bb__citaat', lang: o.citaat_taal === 'nl' ? null : 'en' });
            bq.appendChild(el('p', null, '"' + o.citaat + '"'));
            li.appendChild(bq);
          }
          if (o.v4) li.appendChild(el('p', { class: 'bb__v4' }, 'V4.1.1: ' + o.v4));
          if (o.bron) li.appendChild(el('p', { class: 'bb__bron' }, 'Bron: ' + o.bron));
          ul.appendChild(li);
        });
        sectie.appendChild(ul);
        scherm.appendChild(sectie);
      });

      var knoppen = el('div', { class: 'bb__knoppen' });
      var terug = el('button', { type: 'button', class: 'bb__knop bb__knop--terug' }, 'Antwoorden aanpassen');
      terug.addEventListener('click', function () { toonVraag(p.vragen.length - 1, true); });
      var opnieuw = el('button', { type: 'button', class: 'bb__knop bb__knop--verder' }, 'Opnieuw beginnen');
      opnieuw.addEventListener('click', function () { antwoorden = {}; toonVraag(0, true); });
      knoppen.appendChild(terug);
      knoppen.appendChild(opnieuw);
      scherm.appendChild(knoppen);

      focusOp(h);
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
