/* Proper Access, onderzoeksrapporten. Zonder JavaScript is alle inhoud zichtbaar. */
(() => {
  const alle = (s, in_ = document) => [...in_.querySelectorAll(s)];
  document.documentElement.classList.add('js');

  // Menu op een klein scherm
  const menu = document.querySelector('.navbtn');
  if (menu) menu.addEventListener('click', () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true'));

  // Bevindingen uitklappen en inklappen
  const bevindingen = alle('#problemen [id^="bevinding-"][data-impact]');
  const rij = (b) => b.querySelector('.row');
  const isOpen = (b) => rij(b).getAttribute('aria-expanded') === 'true';
  const alles = document.querySelector('[data-alles]');
  const zet = (b, open) => {
    rij(b).setAttribute('aria-expanded', open);
    document.getElementById(rij(b).getAttribute('aria-controls')).hidden = !open;
  };
  const alleenKnop = () => { if (alles) alles.textContent = bevindingen.every(isOpen) ? alles.dataset.in : alles.dataset.uit; };
  bevindingen.forEach((b) => {
    if ('dicht' in b.dataset) zet(b, false);
    rij(b).addEventListener('click', () => { zet(b, !isOpen(b)); alleenKnop(); });
  });
  if (alles) alles.addEventListener('click', () => { const open = !bevindingen.every(isOpen); bevindingen.forEach((b) => zet(b, open)); alleenKnop(); });
  alleenKnop();

  // Filters
  const status = document.querySelector('#problemen [role="status"]');
  const keuze = { impact: 'alle', type: 'alle' };
  const filter = () => {
    bevindingen.forEach((b) => { b.hidden = Object.keys(keuze).some((k) => keuze[k] !== 'alle' && keuze[k] !== b.dataset[k]); });
    new Set(bevindingen.map((b) => b.parentElement)).forEach((g) => { g.hidden = !bevindingen.some((b) => b.parentElement === g && !b.hidden); });
    const n = bevindingen.filter((b) => !b.hidden).length;
    status.textContent = n ? status.dataset.tekst.replace('{n}', n).replace('{t}', bevindingen.length) : status.dataset.leeg;
    alle('[data-filter]').forEach((k) => k.setAttribute('aria-pressed', keuze[k.dataset.filter] === k.dataset.waarde));
  };
  alle('[data-filter]').forEach((k) => k.addEventListener('click', () => { keuze[k.dataset.filter] = k.dataset.waarde; filter(); }));

  // Een link naar een bevinding toont en opent die bevinding
  const naarBevinding = () => {
    const b = bevindingen.find((x) => '#' + x.id === location.hash);
    if (!b) return;
    if (b.hidden) { keuze.impact = keuze.type = 'alle'; filter(); }
    zet(b, true); alleenKnop(); b.scrollIntoView();
  };
  window.addEventListener('hashchange', naarBevinding);
  naarBevinding();

  // Actief onderdeel in de navigatie op de pagina
  const links = alle('.inpage a');
  const zijLinks = alle('.side .lijst-1 a');
  const paginaLinks = alle('.side .lijst-2 a');
  const volg = () => {
    let nu = null;
    links.forEach((a) => { const d = document.querySelector(a.getAttribute('href')); if (d && d.getBoundingClientRect().top <= 160) nu = a; });
    if (scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 4) nu = links[links.length - 1];
    links.forEach((a) => (a === nu ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
    // Zijbalk: hetzelfde onderdeel, en binnen "Wat beter kan" de pagina die in beeld is
    const sectie = nu && nu.getAttribute('href');
    let zij = zijLinks.find((a) => a.getAttribute('href') === sectie) || null;
    if (sectie === '#problemen') {
      zij = null;
      paginaLinks.forEach((a) => { const d = document.querySelector(a.getAttribute('href')); if (d && d.getBoundingClientRect().top <= 160) zij = a; });
    }
    [...zijLinks, ...paginaLinks].forEach((a) => (a === zij ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  };
  document.addEventListener('scroll', volg, { passive: true });
  volg();

  // PDF: alles openen en zonder filters afdrukken, daarna de oude stand terugzetten
  let stand = null;
  window.addEventListener('beforeprint', () => {
    if (stand || !bevindingen.length) return;
    stand = { ...keuze, open: bevindingen.map(isOpen) };
    keuze.impact = keuze.type = 'alle'; filter(); bevindingen.forEach((b) => zet(b, true));
  });
  window.addEventListener('afterprint', () => {
    if (!stand) return;
    keuze.impact = stand.impact; keuze.type = stand.type; filter();
    bevindingen.forEach((b, i) => zet(b, stand.open[i])); stand = null; alleenKnop();
  });
  const pdf = document.querySelector('[data-pdf]');
  if (pdf) pdf.addEventListener('click', () => window.print());
})();
