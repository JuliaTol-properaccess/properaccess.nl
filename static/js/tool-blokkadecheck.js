/* Blokkadecheck: stuurt een adres naar de Worker en legt blokken over de schermafbeelding.
   Worker-API en foutcodes: tools/blokkadecheck/README.md.
   Welke axe-regel bij welk profiel hoort: data/apps/blokkadecheck.json (via #bc-config). */
(function () {
  'use strict';

  var cfgEl = document.getElementById('bc-config');
  if (!cfgEl) return;
  var cfg = JSON.parse(cfgEl.textContent);

  // Lokaal testen tegen `wrangler dev`: ?api=http://localhost:8787 (alleen op localhost).
  var api = cfg.api;
  if (location.hostname === 'localhost') {
    var override = new URLSearchParams(location.search).get('api');
    if (override) api = override;
  }

  // Taal van de pagina: de Engelse layout zet "taal": "en" in #bc-config.
  var EN = cfg.taal === 'en';

  var PROFIEL_LABEL = EN ? {
    schermlezer: 'Blind, using a screen reader',
    slechtziend: 'Low vision'
  } : {
    schermlezer: 'Blind, met een schermlezer',
    slechtziend: 'Slechtziend'
  };

  var FOUTEN = EN ? {
    'ongeldige-url': 'This is not a valid address. Start with https://, for example https://www.example.com.',
    'niet-bereikbaar': 'We cannot reach this page. Check the address.',
    'pagina-weigert': 'This page does not allow an automated check. Try another page on the same website.',
    'te-druk-ip': 'You have reached the maximum number of checks for now. Try again later.',
    'te-druk': 'Too many checks are running at the same time. Try again in half a minute.',
    'te-lang': 'The page loads too slowly to check. Try again later.',
    'controle-mislukt': 'The security check failed. Reload this page and try again.',
    'algemeen': 'Something went wrong during the check. Try again later.'
  } : {
    'ongeldige-url': 'Dit is geen geldig adres. Begin met https://, bijvoorbeeld https://www.voorbeeld.nl.',
    'niet-bereikbaar': 'We kunnen deze pagina niet bereiken. Controleer het adres.',
    'pagina-weigert': 'Deze pagina laat geen automatische controle toe. Probeer een andere pagina van dezelfde website.',
    'te-druk-ip': 'Je hebt het maximum aantal controles voor nu bereikt. Probeer het later opnieuw.',
    'te-druk': 'Er lopen nu te veel controles tegelijk. Probeer het over een halve minuut opnieuw.',
    'te-lang': 'De pagina laadt te langzaam om te controleren. Probeer het later opnieuw.',
    'controle-mislukt': 'De beveiligingscontrole is niet gelukt. Laad deze pagina opnieuw en probeer het nog een keer.',
    'algemeen': 'Er ging iets mis bij de controle. Probeer het later opnieuw.'
  };

  // Teksten die het script zelf schrijft. Nederlands is de standaard.
  var T = EN ? {
    robot: 'First tick the box "I am not a robot". The check starts after that.',
    laden: function (host) { return 'We are opening ' + host + ' and checking the page. This can take a moment.'; },
    klaar: 'The check is done. The result is below.',
    resultaat: function (host) { return 'Result for ' + host; },
    shotAlt: function (host) { return 'Screenshot of ' + host + '. The list next to this image describes the covered parts.'; },
    shotNote: function (h) { return 'The screenshot shows the top ' + h.toLocaleString('en-GB') + ' pixels of the page. Parts lower down the page are in the list.'; },
    geenKnop: 'Without covering',
    geenSamenvatting: 'The page without covering.',
    geenUitleg: 'This is the page as someone without a disability sees it.',
    leeg: 'The automated check found no parts to cover for this profile. Read below what the check does not see.',
    eldersKop: 'Not on the screenshot',
    eldersUitleg: 'These parts apply to the whole page, or are lower down than the screenshot reaches.',
    onderdelen: function (n) { return n === 1 ? '1 part' : n + ' parts'; },
    nulSchermlezer: 'The check found no parts that someone using a screen reader cannot use. That does not mean the page is accessible.',
    nulSlechtziend: 'The check found no parts that someone with low vision cannot read. That does not mean the page is accessible.',
    schermlezer: ['Someone using a screen reader cannot use ', ' of this page.'],
    slechtziend: ['Someone with low vision finds ', ' of this page hard or impossible to read.'],
    afgedekt: ' covered.'
  } : {
    robot: 'Vink eerst het vakje "Ik ben geen robot" aan. Daarna start de controle.',
    laden: function (host) { return 'We openen ' + host + ' en controleren de pagina. Dit kan even duren.'; },
    klaar: 'De controle is klaar. Het resultaat staat hieronder.',
    resultaat: function (host) { return 'Resultaat voor ' + host; },
    shotAlt: function (host) { return 'Schermafbeelding van ' + host + '. De lijst bij deze afbeelding beschrijft de afgedekte onderdelen.'; },
    shotNote: function (h) { return 'De schermafbeelding toont de bovenste ' + h.toLocaleString('nl-NL') + ' pixels van de pagina. Onderdelen lager op de pagina staan wel in de lijst.'; },
    geenKnop: 'Zonder afdekking',
    geenSamenvatting: 'De pagina zonder afdekking.',
    geenUitleg: 'Dit is de pagina zoals iemand zonder beperking hem ziet.',
    leeg: 'De automatische controle vond voor dit profiel geen afgedekte onderdelen. Lees hieronder wat de controle niet ziet.',
    eldersKop: 'Niet op de schermafbeelding',
    eldersUitleg: 'Deze onderdelen gelden voor de hele pagina, of staan lager dan de schermafbeelding reikt.',
    onderdelen: function (n) { return n === 1 ? '1 onderdeel' : n + ' onderdelen'; },
    nulSchermlezer: 'De controle vond geen onderdelen die iemand met een schermlezer niet kan gebruiken. Dat zegt niet dat de pagina toegankelijk is.',
    nulSlechtziend: 'De controle vond geen onderdelen die iemand die slecht ziet niet kan lezen. Dat zegt niet dat de pagina toegankelijk is.',
    schermlezer: ['Iemand met een schermlezer kan ', ' van deze pagina niet gebruiken.'],
    slechtziend: ['Iemand die slecht ziet kan ', ' van deze pagina moeilijk of niet lezen.'],
    afgedekt: ' afgedekt.'
  };

  var $ = function (id) { return document.getElementById(id); };
  var form = $('bc-form');
  var input = $('bc-url');
  var submit = $('bc-submit');
  var errorEl = $('bc-error');
  var statusEl = $('bc-status');
  var result = $('bc-result');
  var title = $('bc-result-title');
  var summary = $('bc-summary');
  var profilesEl = $('bc-profiles');
  var listsEl = $('bc-lists');
  var shotScroll = $('bc-shot-scroll');
  var shotPage = $('bc-shot-page');
  var shotImg = $('bc-shot-img');
  var shotHost = $('bc-shot-host');
  var shotNote = $('bc-shot-note');

  var busy = false;
  var widgetId = null;
  var pendingToken = null;
  var laadTekst = '';

  // axe-regel -> { profiel, regel }
  var regelIndex = {};
  cfg.koppeling.profielen.forEach(function (p) {
    p.regels.forEach(function (r) { regelIndex[r.regel] = { profiel: p, regel: r }; });
  });

  /* ---------- Turnstile ---------- */

  function turnstileReady(cb) {
    if (window.turnstile) return cb();
    var tries = 0;
    var t = setInterval(function () {
      if (window.turnstile || ++tries > 100) { clearInterval(t); cb(); }
    }, 100);
  }

  function getToken() {
    return new Promise(function (resolve, reject) {
      turnstileReady(function () {
        if (!window.turnstile) return reject(new Error('turnstile'));
        pendingToken = { resolve: resolve, reject: reject };
        if (widgetId === null) {
          widgetId = window.turnstile.render('#bc-turnstile', {
            sitekey: cfg.sitekey,
            language: EN ? 'en' : 'nl',
            appearance: 'interaction-only',
            execution: 'execute',
            callback: function (token) { if (pendingToken) { pendingToken.resolve(token); pendingToken = null; } },
            'error-callback': function () { if (pendingToken) { pendingToken.reject(new Error('turnstile')); pendingToken = null; } },
            // Turnstile vraagt soms om een vinkje. De laadtekst klopt dan niet: de controle wacht op de bezoeker.
            'before-interactive-callback': function () {
              statusEl.classList.remove('bc-loading--busy');
              statusEl.textContent = T.robot;
            },
            'after-interactive-callback': function () {
              if (busy) { statusEl.classList.add('bc-loading--busy'); statusEl.textContent = laadTekst; }
            }
          });
        } else {
          window.turnstile.reset(widgetId);
        }
        window.turnstile.execute(widgetId);
      });
    });
  }

  /* ---------- Formulier ---------- */

  function normaliseer(waarde) {
    var v = waarde.trim();
    if (!v) return null;
    if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(v)) v = 'https://' + v;
    try {
      var u = new URL(v);
      if (u.protocol !== 'http:' && u.protocol !== 'https:') return null;
      if (u.hostname.indexOf('.') === -1) return null;
      return u.href;
    } catch (e) { return null; }
  }

  function toonFout(code) {
    errorEl.textContent = FOUTEN[code] || FOUTEN.algemeen;
    input.setAttribute('aria-invalid', 'true');
    input.setAttribute('aria-describedby', 'bc-error bc-hint');
    input.classList.add('bc-form__input--error');
  }

  function wisFout() {
    errorEl.textContent = '';
    input.removeAttribute('aria-invalid');
    input.setAttribute('aria-describedby', 'bc-hint');
    input.classList.remove('bc-form__input--error');
  }

  function setBusy(aan, tekst) {
    busy = aan;
    submit.setAttribute('aria-disabled', aan ? 'true' : 'false');
    statusEl.classList.toggle('bc-loading--busy', aan);
    statusEl.textContent = tekst || '';
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (busy) return;
    wisFout();
    var url = normaliseer(input.value);
    if (!url) { toonFout('ongeldige-url'); input.focus(); return; }
    input.value = url;
    var host = new URL(url).host;

    result.hidden = true;
    laadTekst = T.laden(host);
    setBusy(true, laadTekst);

    getToken()
      .then(function (token) {
        return fetch(api, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: url, token: token })
        });
      })
      .then(function (res) {
        return res.json().catch(function () { return { error: 'algemeen' }; })
          .then(function (data) { return { status: res.status, data: data }; });
      })
      .then(function (r) {
        if (r.data && r.data.error) {
          var code = r.data.error;
          if (code === 'te-druk' && r.status === 429) code = 'te-druk-ip';
          throw { code: code };
        }
        setBusy(false, T.klaar);
        toonResultaat(r.data, host);
      })
      .catch(function (err) {
        setBusy(false, '');
        var code = err && err.code ? err.code : (err && err.message === 'turnstile' ? 'controle-mislukt' : 'algemeen');
        toonFout(code);
        input.focus();
      });
  });

  $('bc-again').addEventListener('click', function () {
    result.hidden = true;
    statusEl.textContent = '';
    input.value = '';
    wisFout();
    input.focus();
    form.scrollIntoView({ block: 'start' });
  });

  /* ---------- Resultaat ---------- */

  var state = null;

  function toonResultaat(data, host) {
    var shot = data.screenshot;
    var groepen = {};
    cfg.koppeling.profielen.forEach(function (p) { groepen[p.id] = { profiel: p, opBeeld: [], elders: [] }; });

    (data.violations || []).forEach(function (v) {
      var hit = regelIndex[v.rule];
      if (!hit) return;
      var item = { v: v, regel: hit.regel };
      var b = v.box;
      var zichtbaar = !hit.regel.paginabreed && b && b.width > 0 && b.height > 0 && b.y < shot.height;
      groepen[hit.profiel.id][zichtbaar ? 'opBeeld' : 'elders'].push(item);
    });

    Object.keys(groepen).forEach(function (id) {
      groepen[id].opBeeld.sort(function (a, b) { return (a.v.box.y - b.v.box.y) || (a.v.box.x - b.v.box.x); });
    });

    state = { data: data, host: host, groepen: groepen };

    title.textContent = T.resultaat(host);
    shotHost.textContent = host;
    shotImg.src = 'data:image/' + shot.format + ';base64,' + shot.base64;
    shotImg.alt = T.shotAlt(host);
    shotPage.style.aspectRatio = shot.width + ' / ' + shot.height;
    shotScroll.scrollTop = 0;

    if (data.page && data.page.height > shot.height) {
      shotNote.hidden = false;
      shotNote.textContent = T.shotNote(shot.height);
    } else {
      shotNote.hidden = true;
    }

    // Profielknoppen
    profilesEl.innerHTML = '';
    var eerste = null;
    cfg.koppeling.profielen.forEach(function (p) {
      var n = groepen[p.id].opBeeld.length + groepen[p.id].elders.length;
      if (!eerste && n > 0) eerste = p.id;
      profilesEl.appendChild(maakKnop(p.id, (PROFIEL_LABEL[p.id] || (EN && p.label_en) || p.label) + ' (' + n + ')'));
    });
    profilesEl.appendChild(maakKnop('geen', T.geenKnop));

    kiesProfiel(eerste || cfg.koppeling.profielen[0].id);

    result.hidden = false;
    title.focus();
  }

  function maakKnop(id, tekst) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'bc-profile';
    b.dataset.profiel = id;
    b.setAttribute('aria-pressed', 'false');
    b.textContent = tekst;
    b.addEventListener('click', function () { kiesProfiel(id); });
    return b;
  }

  function onderdelen(n) { return T.onderdelen(n); }

  function kiesProfiel(id) {
    Array.prototype.forEach.call(profilesEl.children, function (b) {
      b.setAttribute('aria-pressed', b.dataset.profiel === id ? 'true' : 'false');
    });

    // Oude blokken weg
    Array.prototype.slice.call(shotPage.querySelectorAll('.bc-block')).forEach(function (el) { el.remove(); });
    listsEl.innerHTML = '';

    if (id === 'geen') {
      summary.textContent = T.geenSamenvatting;
      var p = document.createElement('p');
      p.textContent = T.geenUitleg;
      listsEl.appendChild(p);
      return;
    }

    var g = state.groepen[id];
    var totaal = g.opBeeld.length + g.elders.length;
    zetSamenvatting(id, totaal);

    if (totaal === 0) {
      var leeg = document.createElement('p');
      leeg.textContent = T.leeg;
      listsEl.appendChild(leeg);
      return;
    }

    var shot = state.data.screenshot;

    if (g.opBeeld.length) {
      var ol = document.createElement('ol');
      ol.className = 'bc-list';
      g.opBeeld.forEach(function (item, i) {
        var nr = i + 1;
        var blok = maakBlok(item.v.box, shot, nr);
        shotPage.appendChild(blok);
        var li = maakItem(item, nr);
        koppel(li, blok);
        ol.appendChild(li);
      });
      listsEl.appendChild(ol);
    }

    if (g.elders.length) {
      var h = document.createElement('h3');
      h.className = 'bc-lists__kop';
      h.textContent = T.eldersKop;
      var uitleg = document.createElement('p');
      uitleg.className = 'bc-lists__uitleg';
      uitleg.textContent = T.eldersUitleg;
      var ul = document.createElement('ul');
      ul.className = 'bc-list bc-list--elders';
      g.elders.forEach(function (item) { ul.appendChild(maakItem(item, null)); });
      listsEl.appendChild(h);
      listsEl.appendChild(uitleg);
      listsEl.appendChild(ul);
    }
  }

  function zetSamenvatting(id, n) {
    summary.innerHTML = '';
    var strong = document.createElement('strong');
    strong.textContent = onderdelen(n);
    if (n === 0) {
      summary.textContent = id === 'schermlezer' ? T.nulSchermlezer : T.nulSlechtziend;
      return;
    }
    if (id === 'schermlezer') {
      summary.append(T.schermlezer[0], strong, T.schermlezer[1]);
    } else if (id === 'slechtziend') {
      summary.append(T.slechtziend[0], strong, T.slechtziend[1]);
    } else {
      summary.append(strong, T.afgedekt);
    }
  }

  function pct(a, b) { return (a / b * 100) + '%'; }

  function maakBlok(box, shot, nr) {
    var el = document.createElement('div');
    el.className = 'bc-block';
    el.setAttribute('aria-hidden', 'true');
    var x = Math.max(0, box.x);
    var y = Math.max(0, box.y);
    var w = Math.min(box.width, shot.width - x);
    var h = Math.min(box.height, shot.height - y);
    el.style.left = pct(x, shot.width);
    el.style.top = pct(y, shot.height);
    el.style.width = pct(w, shot.width);
    el.style.height = pct(h, shot.height);
    var span = document.createElement('span');
    span.className = 'bc-block__nr';
    span.textContent = nr;
    el.appendChild(span);
    return el;
  }

  function maakItem(item, nr) {
    var li = document.createElement('li');
    li.className = 'bc-list__item';
    if (nr !== null) {
      li.tabIndex = 0;
      var badge = document.createElement('span');
      badge.className = 'bc-list__nr';
      badge.setAttribute('aria-hidden', 'true');
      badge.textContent = nr;
      li.appendChild(badge);
    }
    var h = document.createElement('h3');
    h.textContent = (EN && item.regel.titel_en) || item.regel.titel;
    var p = document.createElement('p');
    p.textContent = (EN && item.regel.uitleg_en) || item.regel.uitleg;
    var sc = document.createElement('p');
    sc.className = 'bc-list__sc';
    sc.textContent = item.regel.sc.map(function (n) {
      return 'WCAG ' + n + (cfg.scTitels[n] ? ' ' + cfg.scTitels[n] : '');
    }).join(', ');
    li.appendChild(h);
    li.appendChild(p);
    li.appendChild(sc);
    if (item.v.element && !item.regel.paginabreed) {
      var code = document.createElement('code');
      code.className = 'bc-list__el';
      var el = item.v.element.replace(/\s+/g, ' ');
      code.textContent = el.length > 140 ? el.slice(0, 140) + '…' : el;
      code.setAttribute('lang', 'en');
      li.appendChild(code);
    }
    return li;
  }

  function koppel(li, blok) {
    function aan() {
      blok.classList.add('bc-block--active');
      // Blok in beeld brengen binnen de scrollbare schermafbeelding, zonder de pagina te scrollen.
      var top = blok.offsetTop;
      var bottom = top + blok.offsetHeight;
      if (top < shotScroll.scrollTop || bottom > shotScroll.scrollTop + shotScroll.clientHeight) {
        shotScroll.scrollTop = Math.max(0, top - shotScroll.clientHeight / 3);
      }
    }
    function uit() { blok.classList.remove('bc-block--active'); }
    li.addEventListener('mouseenter', aan);
    li.addEventListener('focus', aan);
    li.addEventListener('mouseleave', uit);
    li.addEventListener('blur', uit);
  }
})();
