// === i18n: taal + UI-strings voor runtime-gegenereerde tekst ===
const PA_LANG = (document.documentElement.lang || "nl").toLowerCase().indexOf("en") === 0 ? "en" : "nl";
const PA_STR = {
  nl: {
    finding: "Bevinding", impact: "Impact", type: "Type", disability: "Beperking",
    principle: "Principe", level: "Niveau",
    expand: "Uitklappen", collapse: "Inklappen",
    expandAll: "Alles uitklappen", collapseAll: "Alles inklappen",
    linkCopied: "Link gekopieerd!",
    pageLinkPrefix: "Link naar pagina:",
    csv: ["Pagina", "Issue", "WCAG", "Impact", "Type", "Beschrijving", "User story", "Hoe te testen", "Oplossing"],
    pageResolved: "Hele pagina is opgelost",
    markPageResolved: "Markeer alle bevindingen op deze pagina als opgelost",
    issueResolved: "Opgelost", markIssueResolved: "Markeer als opgelost",
    issueResolvedAria: "Dit issue is opgelost", issueResolvedSr: "(opgelost)",
    copyLink: "Kopieer link naar deze bevinding", copyLinkAria: "Kopieer link naar bevinding",
  },
  en: {
    finding: "Finding", impact: "Impact", type: "Type", disability: "Disability",
    principle: "Principle", level: "Level",
    expand: "Expand", collapse: "Collapse",
    expandAll: "Expand all", collapseAll: "Collapse all",
    linkCopied: "Link copied!",
    pageLinkPrefix: "Page:",
    csv: ["Page", "Issue", "WCAG", "Impact", "Type", "Description", "User story", "How to test", "Solution"],
    pageResolved: "Whole page resolved",
    markPageResolved: "Mark all findings on this page as resolved",
    issueResolved: "Resolved", markIssueResolved: "Mark as resolved",
    issueResolvedAria: "This issue is resolved", issueResolvedSr: "(resolved)",
    copyLink: "Copy link to this finding", copyLinkAria: "Copy link to finding",
  },
};
const PA_T = PA_STR[PA_LANG];
const PA_PRINCIPLE_EN = { Waarneembaar: "Perceivable", Bedienbaar: "Operable", Begrijpelijk: "Understandable", Robuust: "Robust" };
const PA_DISABILITY_EN = { Visueel: "Visual", Auditief: "Auditory", Motorisch: "Motor", Cognitief: "Cognitive", Neurologisch: "Neurological" };
function paTrPrinciple(v) { return PA_LANG === "en" ? (PA_PRINCIPLE_EN[v] || v) : v; }
function paTrDisability(v) { return PA_LANG === "en" ? (PA_DISABILITY_EN[v] || v) : v; }
// Bron-impactlabel (NL of EN) -> interne categorie voor filters/tellers.
// De interne sleutels (groot/medium/klein) blijven staan; alleen de zichtbare
// labels volgen sinds 30 augustus 2026 de ACM-schaal. "kritiek" is nieuw en
// geldt alleen bij de niet-interferentie-SC 1.4.2, 2.1.2, 2.2.2 en 2.3.1.
function paImpactKey(text) {
  const t = (text || "").toLowerCase();
  if (t.indexOf("kritiek") === 0 || t.indexOf("critical") === 0) return "kritiek";
  if (t.indexOf("serieus") === 0 || t.indexOf("serious") === 0 || t.indexOf("groot") === 0) return "groot";
  if (t.indexOf("matig") === 0 || t.indexOf("moderate") === 0 || t.indexOf("medium") === 0) return "medium";
  if (t.indexOf("minor") === 0 || t.indexOf("klein") === 0) return "klein";
  if (t.indexOf("advice") === 0 || t.indexOf("advies") === 0) return "advies";
  return "unknown";
}
// Bron-typelabel (NL of EN) -> interne categorie.
function paTypeKey(text) {
  const t = (text || "").toLowerCase();
  if (t.indexOf("content") !== -1 || t.indexOf("inhoud") !== -1) return "content";
  if (t.indexOf("techniek") !== -1 || t.indexOf("technical") !== -1 || t.indexOf("code") !== -1 || t.indexOf("design") !== -1) return "techniek";
  return "unknown";
}

document.addEventListener("DOMContentLoaded", function () {
  // === Scroll-observer voor sidebar navigatie ===
  // Volgt precies de onderdelen waar de sidebar naar linkt, dus ook de
  // samenvatting, "Over dit onderzoek" en de voettekst, en niet alleen de
  // article-elementen. De link van het onderdeel dat je leest krijgt de class
  // "active" en aria-current, zodat hij ook zonder kleur te herkennen is.
  const navLinks = Array.prototype.slice.call(
    document.querySelectorAll(".dash-sidebar a[href^='#']"),
  );
  const linkVoorDoel = new Map();
  const doelen = [];
  navLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    const id = href.length > 1 ? decodeURIComponent(href.slice(1)) : "";
    const doel = id ? document.getElementById(id) : null;
    if (!doel || linkVoorDoel.has(doel)) return;
    linkVoorDoel.set(doel, link);
    doelen.push(doel);
  });

  const inBeeld = new Set();
  let huidigeLink = null;
  // De sidebar zet "Vragen" boven de hoofdstukken, terwijl die voettekst in de
  // pagina juist onderaan staat. Voor "waar ben ik" telt de volgorde van de
  // pagina, dus die bepalen we hier apart.
  const opVolgorde = doelen.slice().sort((a, b) =>
    a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1,
  );

  // De sidebar heeft alleen op een breed scherm een eigen scrollbalk. Verzet
  // daarom scrollTop van de sidebar zelf; scrollIntoView zou de pagina
  // meeverplaatsen terwijl de bezoeker aan het lezen is.
  function paHoudLinkInBeeld(link) {
    const sidebar = link.closest(".dash-sidebar");
    if (!sidebar || sidebar.scrollHeight <= sidebar.clientHeight + 1) return;
    const linkRect = link.getBoundingClientRect();
    const barRect = sidebar.getBoundingClientRect();
    if (linkRect.top < barRect.top) {
      sidebar.scrollTop -= barRect.top - linkRect.top + 16;
    } else if (linkRect.bottom > barRect.bottom) {
      sidebar.scrollTop += linkRect.bottom - barRect.bottom + 16;
    }
  }

  function paZetActief(doel) {
    const link = doel ? linkVoorDoel.get(doel) : null;
    if (!link || link === huidigeLink) return;
    navLinks.forEach((l) => {
      l.classList.remove("active");
      l.removeAttribute("aria-current");
    });
    link.classList.add("active");
    link.setAttribute("aria-current", "location");
    huidigeLink = link;
    paHoudLinkInBeeld(link);
  }

  function paOnderaanDePagina() {
    return (
      window.innerHeight + window.scrollY >=
      document.documentElement.scrollHeight - 4
    );
  }

  function paMarkeerHuidige() {
    // Onderaan de pagina komt de voettekst niet meer in de band bovenin; daar
    // telt het laatste onderdeel van de pagina.
    if (paOnderaanDePagina() && opVolgorde.length) {
      paZetActief(opVolgorde[opVolgorde.length - 1]);
      return;
    }
    // Het onderdeel dat het laatst begon wint. Zo wint een hoofdstuk van de
    // sectie Bevindingen waar het in ligt.
    let keuze = null;
    let keuzeTop = -Infinity;
    inBeeld.forEach((el) => {
      const top = el.getBoundingClientRect().top;
      if (top > keuzeTop) {
        keuzeTop = top;
        keuze = el;
      }
    });
    if (!keuze) return; // niets in beeld: laat de vorige markering staan
    paZetActief(keuze);
  }

  // Bij het laden staat er nog niets in de band in het midden van het scherm.
  // Markeer dan het onderdeel waar de bezoeker in zit, en anders het eerste.
  function paMarkeerBijStart() {
    if (huidigeLink || !doelen.length) return;
    const bandOnder = window.innerHeight * 0.27;
    let keuze = null;
    opVolgorde.forEach((el) => {
      if (el.getBoundingClientRect().top <= bandOnder) keuze = el;
    });
    paZetActief(keuze || opVolgorde[0]);
  }

  if (doelen.length && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) inBeeld.add(entry.target);
          else inBeeld.delete(entry.target);
        });
        paMarkeerHuidige();
      },
      // Een smalle band vlak onder de bovenkant van het scherm. Dat is waar je
      // leest, en het is ook waar een onderdeel terechtkomt als je in de
      // sidebar op de link ernaartoe klikt.
      { rootMargin: "-12% 0px -73% 0px", threshold: 0 },
    );
    doelen.forEach((doel) => observer.observe(doel));
    paMarkeerBijStart();

    // De observer meldt zich alleen als er iets de band in of uit gaat. Onderaan
    // de pagina gebeurt dat niet meer, dus daar kijken we mee met het scrollen.
    let bodemWacht = false;
    window.addEventListener(
      "scroll",
      () => {
        if (bodemWacht) return;
        bodemWacht = true;
        window.requestAnimationFrame(() => {
          bodemWacht = false;
          if (paOnderaanDePagina()) paMarkeerHuidige();
        });
      },
      { passive: true },
    );
  }

  // === Paginatitel linken naar externe URL ===
  document.querySelectorAll("#issues > article.issue").forEach((article) => {
    const paragraphs = article.querySelectorAll("p");
    for (const p of paragraphs) {
      const text = p.textContent.trim();
      if (text.startsWith("Link naar pagina:") || text.startsWith("Page:")) {
        const link = p.querySelector("a");
        if (!link) continue;
        const url = link.href;

        // Update h2 title link to point to external URL
        const titleLink = article.querySelector("h2.issue-title a");
        if (titleLink) {
          titleLink.href = url;
          titleLink.target = "_blank";
          titleLink.rel = "noopener";
          // Replace link icon with external link SVG
          const icon = titleLink.querySelector(".fa-link");
          if (icon) {
            const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            svg.setAttribute("viewBox", "0 0 16 16");
            svg.setAttribute("width", "12");
            svg.setAttribute("height", "12");
            svg.setAttribute("aria-hidden", "true");
            svg.setAttribute("class", "icon-external");
            svg.innerHTML = '<path fill="currentColor" d="M9 1h6v6h-2V4.4L7.7 9.7 6.3 8.3 11.6 3H9V1zM3 3h4v2H3v8h8V9h2v6H1V3h2z"/>';
            icon.replaceWith(svg);
          }
        }

        // Hide the "Link naar pagina" paragraph
        p.hidden = true;
        break;
      }
    }
  });

  // === Nummering toevoegen aan <h3> binnen #issues ===
  let teller = 1;
  const issueHeaders = document.querySelectorAll("#issues h3");

  issueHeaders.forEach((header) => {
    const tekst = header.textContent.trim();

    if (!/^#\S/.test(tekst) && !/^Issue nr\./.test(tekst)) {
      // Check of er een hidden .issue-id span in dezelfde .issue div staat
      const issueDiv = header.closest(".issue");
      const idSpan = issueDiv ? issueDiv.querySelector(".issue-id") : null;
      const nr = idSpan ? idSpan.textContent.trim() : teller;
      header.textContent = `#${nr} - ${tekst}`;
      if (!idSpan) teller++;
    }
  });

  // === Permalink-links toevoegen aan h3's binnen .issue ===
  document.querySelectorAll("#issues .issue h3").forEach((header) => {
    // Bewaar eventuele .new-label span
    const existingLabel = header.querySelector(".new-label");

    // Haal alleen de tekst op zonder het label
    const text = header.textContent.replace(/Nieuw$/g, "").trim();

    const slug = text
      .toLowerCase()
      .replace(/[^\w]+/g, "-")
      .replace(/^-+|-+$/g, "");
    header.id = slug;
    header.textContent = "";

    const link = document.createElement("a");
    link.href = `#${slug}`;
    link.textContent = text;

    const icon = document.createElement("i");
    icon.className = "fa-solid fa-link";
    icon.setAttribute("aria-hidden", "true");
    link.appendChild(icon);

    header.appendChild(link);

    // Zet bestaand label terug (buiten de link)
    if (existingLabel) {
      header.appendChild(existingLabel);
    }
  });

  // === WCAG principe, niveau + type beperking toevoegen aan meta ===
  const wcagData = {
    // Principe 1: Waarneembaar
    "1.1.1": { principe: "Waarneembaar", niveau: "A", beperking: ["Visueel"] },
    "1.2.1": { principe: "Waarneembaar", niveau: "A", beperking: ["Visueel", "Auditief"] },
    "1.2.2": { principe: "Waarneembaar", niveau: "A", beperking: ["Auditief"] },
    "1.2.3": { principe: "Waarneembaar", niveau: "A", beperking: ["Visueel"] },
    "1.2.4": { principe: "Waarneembaar", niveau: "AA", beperking: ["Auditief"] },
    "1.2.5": { principe: "Waarneembaar", niveau: "AA", beperking: ["Visueel"] },
    "1.3.1": { principe: "Waarneembaar", niveau: "A", beperking: ["Visueel"] },
    "1.3.2": { principe: "Waarneembaar", niveau: "A", beperking: ["Visueel"] },
    "1.3.3": { principe: "Waarneembaar", niveau: "A", beperking: ["Visueel"] },
    "1.3.4": { principe: "Waarneembaar", niveau: "AA", beperking: ["Motorisch"] },
    "1.3.5": { principe: "Waarneembaar", niveau: "AA", beperking: ["Cognitief", "Motorisch"] },
    "1.4.1": { principe: "Waarneembaar", niveau: "A", beperking: ["Visueel"] },
    "1.4.2": { principe: "Waarneembaar", niveau: "A", beperking: ["Auditief", "Cognitief"] },
    "1.4.3": { principe: "Waarneembaar", niveau: "AA", beperking: ["Visueel"] },
    "1.4.4": { principe: "Waarneembaar", niveau: "AA", beperking: ["Visueel"] },
    "1.4.5": { principe: "Waarneembaar", niveau: "AA", beperking: ["Visueel"] },
    "1.4.10": { principe: "Waarneembaar", niveau: "AA", beperking: ["Visueel"] },
    "1.4.11": { principe: "Waarneembaar", niveau: "AA", beperking: ["Visueel"] },
    "1.4.12": { principe: "Waarneembaar", niveau: "AA", beperking: ["Visueel", "Cognitief"] },
    "1.4.13": { principe: "Waarneembaar", niveau: "AA", beperking: ["Visueel", "Motorisch"] },
    // Principe 2: Bedienbaar
    "2.1.1": { principe: "Bedienbaar", niveau: "A", beperking: ["Motorisch"] },
    "2.1.2": { principe: "Bedienbaar", niveau: "A", beperking: ["Motorisch"] },
    "2.1.4": { principe: "Bedienbaar", niveau: "A", beperking: ["Motorisch"] },
    "2.2.1": { principe: "Bedienbaar", niveau: "A", beperking: ["Visueel", "Motorisch", "Cognitief"] },
    "2.2.2": { principe: "Bedienbaar", niveau: "A", beperking: ["Visueel", "Cognitief"] },
    "2.3.1": { principe: "Bedienbaar", niveau: "A", beperking: ["Visueel"] },
    "2.4.1": { principe: "Bedienbaar", niveau: "A", beperking: ["Motorisch"] },
    "2.4.2": { principe: "Bedienbaar", niveau: "A", beperking: ["Visueel", "Cognitief"] },
    "2.4.3": { principe: "Bedienbaar", niveau: "A", beperking: ["Motorisch"] },
    "2.4.4": { principe: "Bedienbaar", niveau: "A", beperking: ["Visueel", "Cognitief"] },
    "2.4.5": { principe: "Bedienbaar", niveau: "AA", beperking: ["Cognitief"] },
    "2.4.6": { principe: "Bedienbaar", niveau: "AA", beperking: ["Visueel", "Cognitief"] },
    "2.4.7": { principe: "Bedienbaar", niveau: "AA", beperking: ["Motorisch"] },
    "2.4.11": { principe: "Bedienbaar", niveau: "AA", beperking: ["Motorisch"] },
    "2.5.1": { principe: "Bedienbaar", niveau: "A", beperking: ["Motorisch"] },
    "2.5.2": { principe: "Bedienbaar", niveau: "A", beperking: ["Motorisch"] },
    "2.5.3": { principe: "Bedienbaar", niveau: "A", beperking: ["Motorisch", "Visueel"] },
    "2.5.4": { principe: "Bedienbaar", niveau: "A", beperking: ["Motorisch"] },
    "2.5.7": { principe: "Bedienbaar", niveau: "AA", beperking: ["Motorisch"] },
    "2.5.8": { principe: "Bedienbaar", niveau: "AA", beperking: ["Motorisch"] },
    // Principe 3: Begrijpelijk
    "3.1.1": { principe: "Begrijpelijk", niveau: "A", beperking: ["Visueel"] },
    "3.1.2": { principe: "Begrijpelijk", niveau: "AA", beperking: ["Visueel"] },
    "3.2.1": { principe: "Begrijpelijk", niveau: "A", beperking: ["Cognitief", "Motorisch"] },
    "3.2.2": { principe: "Begrijpelijk", niveau: "A", beperking: ["Cognitief"] },
    "3.2.3": { principe: "Begrijpelijk", niveau: "AA", beperking: ["Cognitief"] },
    "3.2.4": { principe: "Begrijpelijk", niveau: "AA", beperking: ["Cognitief"] },
    "3.2.6": { principe: "Begrijpelijk", niveau: "A", beperking: ["Cognitief"] },
    "3.3.1": { principe: "Begrijpelijk", niveau: "A", beperking: ["Visueel", "Cognitief"] },
    "3.3.2": { principe: "Begrijpelijk", niveau: "A", beperking: ["Cognitief"] },
    "3.3.3": { principe: "Begrijpelijk", niveau: "AA", beperking: ["Cognitief"] },
    "3.3.4": { principe: "Begrijpelijk", niveau: "AA", beperking: ["Cognitief"] },
    "3.3.7": { principe: "Begrijpelijk", niveau: "A", beperking: ["Cognitief", "Motorisch"] },
    "3.3.8": { principe: "Begrijpelijk", niveau: "AA", beperking: ["Cognitief"] },
    // Principe 4: Robuust
    "4.1.2": { principe: "Robuust", niveau: "A", beperking: ["Visueel"] },
    "4.1.3": { principe: "Robuust", niveau: "AA", beperking: ["Visueel"] },
  };

  document.querySelectorAll("#issues .meta").forEach((meta) => {
    const wcagSpan = Array.from(meta.querySelectorAll("span")).find((s) => {
      const b = s.querySelector("b");
      return b && b.textContent.trim() === "WCAG";
    });
    if (!wcagSpan) return;

    const numbers = wcagSpan.textContent
      .replace(/WCAG\s*:?\s*/, "")
      .split(/[\s,]+/)
      .filter(Boolean);

    const principes = new Set();
    const niveaus = new Set();
    const beperkingen = new Set();

    numbers.forEach((num) => {
      const data = wcagData[num];
      if (data) {
        principes.add(data.principe);
        niveaus.add(data.niveau);
        data.beperking.forEach((b) => beperkingen.add(b));
      }
    });

    if (principes.size > 0) {
      const span = document.createElement("span");
      span.className = "type richtlijn";
      span.innerHTML = `<b>${PA_T.principle}</b>: ${[...principes].map(paTrPrinciple).join(", ")}`;
      meta.appendChild(span);
    }

    if (niveaus.size > 0) {
      const span = document.createElement("span");
      span.className = "type";
      span.innerHTML = `<b>${PA_T.level}</b>: ${[...niveaus].sort().join(", ")}`;
      meta.appendChild(span);
    }

    if (beperkingen.size > 0) {
      const span = document.createElement("span");
      span.className = "type beperking";
      span.innerHTML = `<b>${PA_T.disability}</b>: ${[...beperkingen].map(paTrDisability).join(", ")}`;
      meta.appendChild(span);
    }
  });

  // === Permalink kopiëren bij klik op link-icoon ===
  document.querySelectorAll("#issues .fa-link").forEach((icon) => {
    icon.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const link = icon.closest("a");
      const url = link.href;
      navigator.clipboard.writeText(url).then(() => {
        const tooltip = document.createElement("span");
        tooltip.className = "copy-tooltip";
        tooltip.textContent = PA_T.linkCopied;
        const heading = link.closest("h2, h3");
        heading.appendChild(tooltip);
        setTimeout(() => tooltip.remove(), 2000);
      });
    });
  });
});

// Bepaal in welke sectie van een bevinding we zitten op basis van de #### kop.
// Geeft null terug als de kop geen sectiegrens is.
function findingSectionFromH4(text) {
  const t = (text || "").trim().toLowerCase();
  if (t.startsWith("user story")) return "userstory";
  if (t.startsWith("hoe te testen") || t.startsWith("how to test")) return "hoetetesten";
  if (t.startsWith("oplossing") || t.startsWith("solution")) return "oplossing";
  return null;
}

// Loop door de body-elementen van een bevinding en verdeel de tekst over de
// vier secties (beschrijving, user story, hoe te testen, oplossing).
// `elements` is een NodeList/array in documentvolgorde; `sep` is het scheidingsteken
// tussen losse tekstblokken (" " voor CSV, "\n" voor Jira).
function collectFindingSections(elements, sep) {
  const out = { beschrijving: "", userstory: "", hoetetesten: "", oplossing: "" };
  let section = "beschrijving";
  elements.forEach((el) => {
    if (el.tagName === "H4") {
      const k = findingSectionFromH4(el.textContent);
      if (k) section = k;
      return;
    }
    if (["P", "FIGURE", "PRE", "UL", "OL"].includes(el.tagName)) {
      const text = el.innerText.trim();
      if (text) out[section] += text + sep;
    }
  });
  out.beschrijving = out.beschrijving.trim();
  out.userstory = out.userstory.trim();
  out.hoetetesten = out.hoetetesten.trim();
  out.oplossing = out.oplossing.trim();
  return out;
}

document.addEventListener("DOMContentLoaded", function () {
  const exportBtn = document.getElementById("exportCsvBtn");
  if (!exportBtn) return;

  exportBtn.addEventListener("click", function () {
    const csvRows = [
      PA_T.csv.slice(),
    ];

    // Alle artikelen met class "issue"
    const issues = document.querySelectorAll("article.issue");

    issues.forEach((article) => {
      const pageTitle =
        article.querySelector("h2.issue-title")?.textContent.trim() || "";

      // Support both accordion structure (details.finding-accordion) and flat h3 structure
      const accordions = article.querySelectorAll("details.finding-accordion");

      if (accordions.length > 0) {
        // Accordion structure
        accordions.forEach((acc) => {
          const titleEl = acc.querySelector(".finding-title");
          const currentIssue = titleEl ? titleEl.textContent.trim() : "";
          const body = acc.querySelector(".finding-body");
          if (!body || !currentIssue) return;

          let impact = "", type = "", wcag = "";

          const metaDiv = body.querySelector(".meta");
          if (metaDiv) {
            const impactSpan = metaDiv.querySelector(".impact");
            if (impactSpan) impact = impactSpan.textContent.replace(/Impact\s*:?\s*/i, "").trim();
            const typeSpan = Array.from(metaDiv.querySelectorAll(".type")).find((s) => {
              const b = s.querySelector("b");
              return b && b.textContent.trim() === "Type";
            });
            if (typeSpan) type = typeSpan.textContent.replace(/Type\s*:?\s*/i, "").trim();
            const wcagSpan = Array.from(metaDiv.querySelectorAll("span")).find((s) =>
              s.textContent.includes("WCAG"),
            );
            if (wcagSpan) wcag = wcagSpan.textContent.replace(/WCAG\s*:?\s*/i, "").trim();
          }

          const sec = collectFindingSections(body.querySelectorAll("h4, p, figure, pre, ul, ol"), " ");

          csvRows.push([pageTitle, currentIssue, wcag, impact, type, sec.beschrijving, sec.userstory, sec.hoetetesten, sec.oplossing]);
        });
      } else {
        // Fallback: flat h3 structure
        let currentIssue = "", type = "", impact = "", wcag = "";
        let sec = { beschrijving: "", userstory: "", hoetetesten: "", oplossing: "" };
        let section = "beschrijving";
        const pushRow = () => {
          csvRows.push([pageTitle, currentIssue, wcag, impact, type, sec.beschrijving.trim(), sec.userstory.trim(), sec.hoetetesten.trim(), sec.oplossing.trim()]);
        };
        const nodes = Array.from(article.querySelectorAll("h3, h4, p, figure, pre, ul, ol, div.meta"));

        nodes.forEach((el) => {
          if (el.tagName === "H3") {
            if (currentIssue) pushRow();
            currentIssue = el.textContent.trim();
            sec = { beschrijving: "", userstory: "", hoetetesten: "", oplossing: "" };
            section = "beschrijving"; type = ""; impact = ""; wcag = "";
          }
          if (currentIssue) {
            if (el.tagName === "DIV" && el.classList.contains("meta")) {
              const impactSpan = el.querySelector(".impact");
              const typeSpan = el.querySelector(".type");
              const wcagSpan = Array.from(el.querySelectorAll("span")).find((s) => s.textContent.includes("WCAG"));
              if (impactSpan) impact = impactSpan.textContent.replace(/Impact\s*:?\s*/i, "").trim();
              if (typeSpan) type = typeSpan.textContent.replace(/Type\s*:?\s*/i, "").trim();
              if (wcagSpan) wcag = wcagSpan.textContent.replace(/WCAG\s*:?\s*/i, "").trim();
            } else if (el.tagName === "H4") {
              const k = findingSectionFromH4(el.textContent);
              if (k) section = k;
            } else if (el.tagName === "P" || el.tagName === "FIGURE" || el.tagName === "PRE" || el.tagName === "UL" || el.tagName === "OL") {
              const text = el.innerText.trim();
              if (text) sec[section] += text + " ";
            }
          }
        });
        if (currentIssue) pushRow();
      }
    });

    if (csvRows.length === 1) {
      alert("Geen bevindingen gevonden.");
      return;
    }

    const csvContent = csvRows
      .map((e) => e.map((f) => `"${f.replace(/"/g, '""')}"`).join(","))
      .join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "bevindingen.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
});

// Jira CSV export
document.addEventListener("DOMContentLoaded", function () {
  const exportBtn = document.getElementById("exportJiraCsvBtn");
  if (!exportBtn) return;

  const IMPACT_TO_PRIORITY = {
    "Kritiek": "Highest",
    "Serieus": "High",
    "Matig": "Medium",
    "Klein": "Low",
    "Advies": "Low",
    // Labels van voor de ACM-schaal (30 augustus 2026)
    "Groot": "High",
    "Medium": "Medium",
  };

  function extractFindings() {
    const findings = [];
    const issues = document.querySelectorAll("article.issue");

    issues.forEach((article) => {
      const pageTitle = article.querySelector("h2.issue-title")?.textContent.trim() || "";

      // Extract page URL from "Link naar pagina" in the rendered content
      const pageUrlLink = article.querySelector('a[href^="http"]');
      const pageUrl = pageUrlLink ? pageUrlLink.href : "";

      const accordions = article.querySelectorAll("details.finding-accordion");

      if (accordions.length > 0) {
        accordions.forEach((acc) => {
          const finding = extractFindingFromAccordion(acc, pageTitle, pageUrl);
          if (finding) findings.push(finding);
        });
      } else {
        extractFindingsFlat(article, pageTitle, pageUrl, findings);
      }
    });

    return findings;
  }

  function extractFindingFromAccordion(acc, pageTitle, pageUrl) {
    const titleEl = acc.querySelector(".finding-title");
    const title = titleEl ? titleEl.textContent.trim() : "";
    const body = acc.querySelector(".finding-body");
    if (!body || !title) return null;

    let impact = "", type = "", wcag = "", en = "";

    const metaDiv = body.querySelector(".meta");
    if (metaDiv) {
      const impactSpan = metaDiv.querySelector(".impact");
      if (impactSpan) impact = impactSpan.textContent.replace(/Impact\s*:?\s*/i, "").trim();
      const typeSpan = Array.from(metaDiv.querySelectorAll(".type")).find((s) => {
        const b = s.querySelector("b");
        return b && b.textContent.trim() === "Type";
      });
      if (typeSpan) type = typeSpan.textContent.replace(/Type\s*:?\s*/i, "").trim();
      const wcagSpan = Array.from(metaDiv.querySelectorAll("span")).find((s) =>
        s.textContent.includes("WCAG"),
      );
      if (wcagSpan) wcag = wcagSpan.textContent.replace(/WCAG\s*:?\s*/i, "").trim();
      const enSpan = Array.from(metaDiv.querySelectorAll("span")).find((s) =>
        s.textContent.includes("EN"),
      );
      if (enSpan) en = enSpan.textContent.replace(/EN\s*:?\s*/i, "").trim();
    }

    const sec = collectFindingSections(body.querySelectorAll("h4, p, pre, ul, ol"), "\n");

    return { title, pageTitle, pageUrl, impact, type, wcag, en, beschrijving: sec.beschrijving, userstory: sec.userstory, hoetetesten: sec.hoetetesten, oplossing: sec.oplossing };
  }

  function extractFindingsFlat(article, pageTitle, pageUrl, findings) {
    let title = "", type = "", impact = "", wcag = "", en = "";
    let sec = { beschrijving: "", userstory: "", hoetetesten: "", oplossing: "" };
    let section = "beschrijving";
    const pushF = () => {
      findings.push({ title, pageTitle, pageUrl, impact, type, wcag, en, beschrijving: sec.beschrijving.trim(), userstory: sec.userstory.trim(), hoetetesten: sec.hoetetesten.trim(), oplossing: sec.oplossing.trim() });
    };
    const nodes = Array.from(article.querySelectorAll("h3, h4, p, pre, ul, ol, div.meta"));

    nodes.forEach((el) => {
      if (el.tagName === "H3") {
        if (title) pushF();
        title = el.textContent.trim();
        sec = { beschrijving: "", userstory: "", hoetetesten: "", oplossing: "" };
        section = "beschrijving"; type = ""; impact = ""; wcag = ""; en = "";
      }
      if (title) {
        if (el.tagName === "DIV" && el.classList.contains("meta")) {
          const impactSpan = el.querySelector(".impact");
          const typeSpan = el.querySelector(".type");
          const wcagSpan = Array.from(el.querySelectorAll("span")).find((s) => s.textContent.includes("WCAG"));
          const enSpan = Array.from(el.querySelectorAll("span")).find((s) => s.textContent.includes("EN"));
          if (impactSpan) impact = impactSpan.textContent.replace(/Impact\s*:?\s*/i, "").trim();
          if (typeSpan) type = typeSpan.textContent.replace(/Type\s*:?\s*/i, "").trim();
          if (wcagSpan) wcag = wcagSpan.textContent.replace(/WCAG\s*:?\s*/i, "").trim();
          if (enSpan) en = enSpan.textContent.replace(/EN\s*:?\s*/i, "").trim();
        } else if (el.tagName === "H4") {
          const k = findingSectionFromH4(el.textContent);
          if (k) section = k;
        } else if (el.tagName === "P" || el.tagName === "PRE" || el.tagName === "UL" || el.tagName === "OL") {
          const text = el.innerText.trim();
          if (text) sec[section] += text + "\n";
        }
      }
    });
    if (title) pushF();
  }

  function buildJiraDescription(f) {
    let desc = "";
    if (f.pageUrl) desc += "Pagina: " + f.pageUrl + "\n\n";
    if (f.beschrijving) desc += f.beschrijving + "\n\n";
    if (f.userstory) desc += "----\n\n*User story:*\n" + f.userstory + "\n\n";
    if (f.hoetetesten) desc += "----\n\n*Hoe te testen:*\n" + f.hoetetesten + "\n\n";
    if (f.oplossing) desc += "----\n\n*Oplossing:*\n" + f.oplossing + "\n\n";
    if (f.wcag) desc += "WCAG-succescriterium: " + f.wcag + "\n";
    if (f.en) desc += "EN 301 549: " + f.en + "\n";
    return desc.trim();
  }

  function buildLabels(f) {
    const labels = [];
    if (f.wcag) {
      f.wcag.split(",").forEach((sc) => {
        labels.push("SC-" + sc.trim().replace(/\./g, "-"));
      });
    }
    if (f.type) labels.push(f.type);
    labels.push("WCAG");
    labels.push("Toegankelijkheid");
    return labels.join(" ");
  }

  exportBtn.addEventListener("click", function () {
    const findings = extractFindings();

    if (findings.length === 0) {
      alert("Geen bevindingen gevonden.");
      return;
    }

    const csvRows = [
      ["Summary", "Issue Type", "Priority", "Description", "Labels"],
    ];

    findings.forEach((f) => {
      const summary = f.pageTitle
        ? "[" + f.pageTitle.replace(/^\d+\s*/, "") + "] " + f.title.replace(/^#\d+\s*-?\s*/, "")
        : f.title.replace(/^#\d+\s*-?\s*/, "");

      csvRows.push([
        summary,
        "Bug",
        IMPACT_TO_PRIORITY[f.impact] || "Medium",
        buildJiraDescription(f),
        buildLabels(f),
      ]);
    });

    const csvContent = csvRows
      .map((row) => row.map((field) => '"' + String(field).replace(/"/g, '""') + '"').join(","))
      .join("\n");

    const BOM = "\uFEFF";
    const blob = new Blob([BOM + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "bevindingen-jira.csv");
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  });
});

// Filter bevindingen
document.addEventListener("DOMContentLoaded", () => {
  const issues = Array.from(document.querySelectorAll("#issues div.issue"));

  // --- Type filters ---
  const typeButtons = document.querySelectorAll(".filter-btn");
  const typeCounters = document.querySelectorAll(".count");

  // --- Impact filters ---
  const impactButtons = document.querySelectorAll(".impact-btn");
  const impactCounters = document.querySelectorAll(".impact-count");

  const noResults = document.getElementById("no-results");

  let activeType = "all";
  let activeImpact = "all";
  let activeStatus = "all";

  // Rapport zonder bevindingen: filterknoppen met overal 0 weglaten, en
  // "Alles uitklappen" alleen tonen als er iets uit te klappen is.
  if (issues.length === 0) {
    document.querySelectorAll(".dash-findings .filters").forEach((el) => (el.hidden = true));
    if (!document.querySelector("#issues details")) {
      document.querySelectorAll(".dash-findings .expand-controls").forEach((el) => (el.hidden = true));
    }
  }

  /* =========================================================
     1️⃣ Lees TYPE en IMPACT exact uit de DOM
  ========================================================= */
  issues.forEach((issue) => {
    // TYPE
    const typeSpan = issue.querySelector(".meta .type");
    if (typeSpan) {
      issue.dataset.type = paTypeKey(typeSpan.textContent);
    } else {
      issue.dataset.type = "unknown";
    }

    // IMPACT
    const impactSpan = issue.querySelector(".meta .impact");
    if (impactSpan) {
      issue.dataset.impact = paImpactKey(impactSpan.textContent.replace(/impact\s*:\s*/i, ""));
    } else {
      issue.dataset.impact = "unknown";
    }
  });

  /* =========================================================
     1a. Transform findings into accordions (before resolved state)
  ========================================================= */
  document.querySelectorAll("#issues > article.issue").forEach((article) => {
    const divIssues = Array.from(article.querySelectorAll(":scope > div.issue"));
    if (divIssues.length === 0) return;

    // Check if any div.issue has an actual h3 (a real finding)
    const hasFindings = divIssues.some((d) => d.querySelector("h3"));
    if (!hasFindings) return;

    // Add header row before the first div.issue
    const headerRow = document.createElement("div");
    headerRow.className = "finding-header-row";
    headerRow.innerHTML =
      '<span class="fhr-title">' + PA_T.finding + '</span>' +
      '<span class="fhr-col">' + PA_T.impact + '</span>' +
      '<span class="fhr-col">' + PA_T.type + '</span>' +
      '<span class="fhr-col">' + PA_T.disability + '</span>';
    divIssues[0].before(headerRow);

    // Add per-section expand/collapse button
    const sectionBtn = document.createElement("button");
    sectionBtn.className = "expand-section-btn";
    sectionBtn.setAttribute("aria-expanded", "false");
    sectionBtn.textContent = PA_T.expand;
    headerRow.before(sectionBtn);

    sectionBtn.addEventListener("click", () => {
      const expanded = sectionBtn.getAttribute("aria-expanded") === "true";
      const accordions = article.querySelectorAll("details.finding-accordion");
      accordions.forEach((d) => d.open = !expanded);
      sectionBtn.setAttribute("aria-expanded", String(!expanded));
      sectionBtn.textContent = expanded ? PA_T.expand : PA_T.collapse;
    });

    let issueCounter = 0;
    divIssues.forEach((divIssue) => {
      const h3 = divIssue.querySelector("h3");
      if (!h3) return;

      // Extract issue number from h3 text for anchor ID
      issueCounter++;
      const nrMatch = h3.textContent.match(/^#([\d-]+)/);
      const issueNr = nrMatch ? nrMatch[1] : issueCounter;
      divIssue.id = "issue-" + issueNr;

      // Extract meta info
      const metaDiv = divIssue.querySelector(".meta");
      let impact = "";
      let type = "";
      let beperking = "";

      if (metaDiv) {
        const impactSpan = metaDiv.querySelector(".impact");
        if (impactSpan)
          impact = impactSpan.textContent.replace(/Impact\s*:\s*/i, "").trim();

        const typeSpans = Array.from(metaDiv.querySelectorAll(".type"));
        const typeSpan = typeSpans.find((s) => {
          const b = s.querySelector("b");
          return b && b.textContent.trim() === "Type";
        });
        if (typeSpan)
          type = typeSpan.textContent.replace(/Type\s*:\s*/i, "").trim();

        const beperkingSpan = metaDiv.querySelector(".beperking");
        if (beperkingSpan) {
          const bText = beperkingSpan.textContent
            .replace(/Beperking\s*:\s*/i, "")
            .trim();
          beperking = bText
            .split(", ")
            .map((b) => b.charAt(0).toUpperCase())
            .join(" ");
        }
      }

      // Create details/summary structure
      const details = document.createElement("details");
      details.className = "finding-accordion";

      const summary = document.createElement("summary");
      summary.className = "finding-summary";

      const newLabel = h3.querySelector(".new-label");
      const titleText = h3.textContent.replace(/Nieuw$/, "").trim();
      const impactLower = paImpactKey(impact);

      summary.innerHTML =
        '<span class="finding-title-cell">' +
          '<span class="finding-chevron" aria-hidden="true">\u25B8</span>' +
          '<span class="finding-title">' + titleText + (newLabel ? '<span class="new-label">Nieuw</span>' : '') + '</span>' +
        '</span>' +
        '<span class="finding-meta-impact" data-impact="' + impactLower + '"><span class="sr-only">Impact: </span>' + impact + "</span>" +
        '<span class="finding-meta-type"><span class="sr-only">Type: </span>' + type + "</span>" +
        '<span class="finding-meta-beperking"><span class="sr-only">Beperking: </span>' + beperking + "</span>";

      // Permalink button sits next to the details, not inside the summary:
      // screen readers do not reliably expose a button nested in a summary.
      // CSS puts it back on the summary row.
      const permalink = document.createElement("button");
      permalink.type = "button";
      permalink.className = "permalink-btn";
      permalink.dataset.anchor = "issue-" + issueNr;
      permalink.title = PA_T.copyLink;
      permalink.setAttribute("aria-label", PA_T.copyLinkAria + " " + issueNr);
      permalink.innerHTML =
        '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true"><path fill="currentColor" d="M7.8 11.1l-1.9 1.9a2 2 0 0 1-2.8-2.8l2.8-2.8a2 2 0 0 1 2.8 0 .7.7 0 0 0 1-1 3.4 3.4 0 0 0-4.8 0L2.1 9.2a3.4 3.4 0 0 0 4.8 4.8l1.9-1.9a.7.7 0 0 0-1-1zm6.1-8.2a3.4 3.4 0 0 0-4.8 0L7.2 4.8a.7.7 0 0 0 1 1l1.9-1.9a2 2 0 0 1 2.8 2.8l-2.8 2.8a2 2 0 0 1-2.8 0 .7.7 0 0 0-1 1 3.4 3.4 0 0 0 4.8 0l2.8-2.8a3.4 3.4 0 0 0 0-4.8z"/></svg>';

      const body = document.createElement("div");
      body.className = "finding-body";

      // Move all children of divIssue into body
      while (divIssue.firstChild) {
        body.appendChild(divIssue.firstChild);
      }

      details.appendChild(summary);
      details.appendChild(body);
      divIssue.appendChild(permalink);
      divIssue.appendChild(details);
    });
  });

  // Permalink buttons: copy link to clipboard
  document.querySelectorAll(".permalink-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const anchor = btn.dataset.anchor;
      const url = location.origin + location.pathname + "#" + anchor;
      navigator.clipboard.writeText(url).then(() => {
        history.replaceState(null, "", "#" + anchor);
        const tip = document.createElement("span");
        tip.className = "copy-tooltip";
        tip.textContent = PA_T.linkCopied;
        btn.appendChild(tip);
        setTimeout(() => tip.remove(), 2000);
      });
    });
  });

  // Global expand/collapse all button
  const expandAllBtn = document.getElementById("expandAllBtn");
  if (expandAllBtn) {
    expandAllBtn.addEventListener("click", () => {
      const expanded = expandAllBtn.getAttribute("aria-expanded") === "true";
      const allAccordions = document.querySelectorAll("#issues details.finding-accordion");
      allAccordions.forEach((d) => d.open = !expanded);
      expandAllBtn.setAttribute("aria-expanded", String(!expanded));
      expandAllBtn.textContent = expanded ? PA_T.expandAll : PA_T.collapseAll;
      // Sync section buttons
      document.querySelectorAll(".expand-section-btn").forEach((btn) => {
        btn.setAttribute("aria-expanded", String(!expanded));
        btn.textContent = expanded ? PA_T.expand : PA_T.collapse;
      });
    });
  }

  // Add color swatches next to hex codes in findings
  const hexPattern = /(#[0-9A-Fa-f]{3,6})\b/g;
  document.querySelectorAll("#issues p, #issues li").forEach((el) => {
    if (!hexPattern.test(el.innerHTML)) return;
    hexPattern.lastIndex = 0;
    el.innerHTML = el.innerHTML.replace(hexPattern, (match, hex) => {
      return match + '<span class="color-swatch" style="background:' + hex + ';" aria-hidden="true"></span>';
    });
  });

  // Open accordion and scroll to issue if URL has hash.
  // Let op: de id's van de hoofdstukken beginnen met een cijfer ("06-..."), en
  // dat is geen geldige CSS-selector. querySelector(location.hash) gooit daar
  // een SyntaxError op, en dan draait de rest van dit bestand niet meer: geen
  // tellers, geen filters, geen export. Vandaar getElementById.
  if (location.hash.length > 1) {
    const target = document.getElementById(
      decodeURIComponent(location.hash.slice(1)),
    );
    if (target) {
      const details = target.querySelector("details.finding-accordion");
      if (details) details.open = true;
      setTimeout(() => target.scrollIntoView({ behavior: "smooth", block: "start" }), 100);
    }
  }

  /* =========================================================
     1b. Resolved state (localStorage)
  ========================================================= */
  const reportId = document.documentElement.dataset.reportId;

  function getResolvedState() {
    const raw = localStorage.getItem(`wcag-resolved-${reportId}`);
    if (!raw) return { version: 1, issues: {} };
    try { return JSON.parse(raw); } catch { return { version: 1, issues: {} }; }
  }

  function saveResolvedState(state) {
    localStorage.setItem(`wcag-resolved-${reportId}`, JSON.stringify(state));
  }

  const resolvedState = getResolvedState();

  // Groepeer: article.issue = paginaniveau, div.issue = individuele bevinding
  issues.forEach((issue) => {
    if (issue.tagName === "ARTICLE") {
      // Paginaniveau: checkbox "Hele pagina opgelost" in issue-meta
      const meta = issue.querySelector(".issue-meta");
      if (!meta) return;
      const nestedIssues = Array.from(issue.querySelectorAll(":scope > .issue"));
      const pageSlug = issue.id;
      if (!pageSlug || nestedIssues.length === 0) return;

      const label = document.createElement("label");
      label.className = "resolved-toggle resolved-toggle-page";
      label.hidden = true;
      label.title = PA_T.markPageResolved;

      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "resolved-checkbox";
      checkbox.setAttribute("aria-label", PA_T.pageResolved);

      const span = document.createElement("span");
      span.className = "resolved-label";
      span.innerHTML = '<i class="fa-solid fa-circle-check"></i> ' + PA_T.pageResolved;

      label.appendChild(checkbox);
      label.appendChild(span);
      meta.appendChild(label);

      // Check initial state: als alle nested issues opgelost zijn
      function updatePageCheckbox() {
        const allResolved = nestedIssues.every((ni) => ni.dataset.status === "opgelost");
        checkbox.checked = allResolved;
      }

      checkbox.addEventListener("change", () => {
        const state = getResolvedState();
        nestedIssues.forEach((ni) => {
          const h3 = ni.querySelector("h3");
          if (!h3 || !h3.id) return;
          const cb = ni.querySelector(".resolved-checkbox");
          if (checkbox.checked) {
            state.issues[h3.id] = true;
            ni.classList.add("is-resolved");
            ni.dataset.status = "opgelost";
            if (cb) cb.checked = true;
            if (!h3.querySelector(".sr-only")) {
              const srSpan = document.createElement("span");
              srSpan.className = "sr-only";
              srSpan.textContent = PA_T.issueResolvedSr;
              h3.appendChild(srSpan);
            }
          } else {
            delete state.issues[h3.id];
            ni.classList.remove("is-resolved");
            ni.dataset.status = "open";
            if (cb) cb.checked = false;
            const srSpan = h3.querySelector(".sr-only");
            if (srSpan) srSpan.remove();
          }
        });
        saveResolvedState(state);
        updateDashboard();
        applyFilters();
      });

      // Bewaar functie zodat individuele checkboxes de pagina-checkbox kunnen updaten
      issue._updatePageCheckbox = updatePageCheckbox;
      return;
    }

    // Individuele bevinding (div.issue)
    const h3 = issue.querySelector("h3");
    if (!h3) return;
    const slug = h3.id;
    if (!slug) return;

    // Set data-status
    issue.dataset.status = resolvedState.issues[slug] ? "opgelost" : "open";
    if (resolvedState.issues[slug]) {
      issue.classList.add("is-resolved");
      const srSpan = document.createElement("span");
      srSpan.className = "sr-only";
      srSpan.textContent = PA_T.issueResolvedSr;
      h3.appendChild(srSpan);
    }

    // Create toggle
    const label = document.createElement("label");
    label.className = "resolved-toggle";
    label.hidden = true;
    label.title = PA_T.markIssueResolved;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "resolved-checkbox";
    checkbox.dataset.issueSlug = slug;
    checkbox.checked = !!resolvedState.issues[slug];
    checkbox.setAttribute("aria-label", PA_T.issueResolvedAria);

    const span = document.createElement("span");
    span.className = "resolved-label";
    span.innerHTML = '<i class="fa-solid fa-circle-check"></i> ' + PA_T.issueResolvedAria;

    label.appendChild(checkbox);
    label.appendChild(span);
    h3.after(label);

    checkbox.addEventListener("change", () => {
      const state = getResolvedState();
      if (checkbox.checked) {
        state.issues[slug] = true;
        issue.classList.add("is-resolved");
        issue.dataset.status = "opgelost";
        if (!h3.querySelector(".sr-only")) {
          const srSpan = document.createElement("span");
          srSpan.className = "sr-only";
          srSpan.textContent = PA_T.issueResolvedSr;
          h3.appendChild(srSpan);
        }
      } else {
        delete state.issues[slug];
        issue.classList.remove("is-resolved");
        issue.dataset.status = "open";
        const srSpan = h3.querySelector(".sr-only");
        if (srSpan) srSpan.remove();
      }
      saveResolvedState(state);
      updateDashboard();
      applyFilters();
      // Update pagina-checkbox
      const article = issue.closest("article.issue");
      if (article && article._updatePageCheckbox) article._updatePageCheckbox();
    });
  });

  // Init pagina-checkboxes
  document.querySelectorAll("#issues > article.issue").forEach((article) => {
    if (article._updatePageCheckbox) article._updatePageCheckbox();
  });

  /* =========================================================
     2️⃣ Tel LOGISCH (los van filters)
  ========================================================= */
  function updateCounts() {
    const typeCounts = {
      all: issues.length,
      techniek: 0,
      content: 0,
    };

    const impactCounts = {
      all: issues.length,
      kritiek: 0,
      groot: 0,
      medium: 0,
      klein: 0,
      advies: 0,
    };

    issues.forEach((issue) => {
      if (issue.dataset.type in typeCounts) {
        typeCounts[issue.dataset.type]++;
      }
      if (issue.dataset.impact in impactCounts) {
        impactCounts[issue.dataset.impact]++;
      }
    });

    typeCounters.forEach((counter) => {
      counter.textContent = typeCounts[counter.dataset.count] ?? 0;
    });

    impactCounters.forEach((counter) => {
      counter.textContent = impactCounts[counter.dataset.impactCount] ?? 0;
    });
  }

  /* =========================================================
     2b. Dashboard updaten
  ========================================================= */
  function updateDashboard() {
    const divIssues = issues.filter((i) => i.tagName !== "ARTICLE");
    const total = divIssues.length;
    const resolved = divIssues.filter((i) => i.dataset.status === "opgelost").length;
    const pct = total > 0 ? Math.round((resolved / total) * 100) : 0;

    document.querySelectorAll(".resolved-count").forEach((el) => el.textContent = resolved);
    document.querySelectorAll(".resolved-total").forEach((el) => el.textContent = total);
    document.querySelectorAll(".resolved-progress-fill").forEach((el) => el.style.width = `${pct}%`);
  }

  /* =========================================================
     3️⃣ Pas filters toe (type/impact + status)
  ========================================================= */
  function applyFilters() {
    let visible = 0;

    issues.forEach((issue) => {
      // Artikelen (pagina-containers) worden apart afgehandeld
      if (issue.tagName === "ARTICLE") return;

      let show = true;

      if (activeType !== "all") {
        show = issue.dataset.type === activeType;
      } else if (activeImpact !== "all") {
        show = issue.dataset.impact === activeImpact;
      }

      // Status als AND-conditie
      if (show && activeStatus !== "all") {
        show = issue.dataset.status === activeStatus;
      }

      issue.hidden = !show;
      if (show) visible++;
    });

    // Toon/verberg artikelen op basis van zichtbare kinderen
    document.querySelectorAll("#issues > article.issue").forEach((article) => {
      // Artikelen zonder bevindingen (bv. volledig opgeloste hercontrole) altijd tonen
      if (!article.querySelector("div.issue")) {
        article.hidden = false;
        return;
      }
      const hasVisible = article.querySelector("div.issue:not([hidden])");
      article.hidden = !hasVisible;
    });

    // Zonder bevindingen (bv. een hercontrole waarin alles is opgelost) is er
    // niets te filteren; dan klopt "geen bevindingen voor dit filter" niet.
    noResults.hidden = issues.length === 0 || visible !== 0;
  }

  /* =========================================================
     4️⃣ Type-knoppen
  ========================================================= */
  typeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeType = btn.dataset.filter;
      activeImpact = "all";

      // UI reset impact
      impactButtons.forEach((b) => b.classList.remove("active"));
      impactButtons[0]?.classList.add("active");

      // UI active type
      typeButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      applyFilters();
    });
  });

  /* =========================================================
     5️⃣ Impact-knoppen
  ========================================================= */
  impactButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeImpact = btn.dataset.impact;
      activeType = "all";

      // UI reset type
      typeButtons.forEach((b) => b.classList.remove("active"));
      typeButtons[0]?.classList.add("active");

      // UI active impact
      impactButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      applyFilters();
    });
  });

  /* =========================================================
     6️⃣ Status-knoppen
  ========================================================= */
  const statusButtons = document.querySelectorAll(".status-btn");

  statusButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      activeStatus = btn.dataset.status;

      statusButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      applyFilters();
    });
  });

  /* =========================================================
     7️⃣ Browser-tracking toggle
  ========================================================= */
  const trackingToggle = document.getElementById("browserTrackingToggle");
  const dashboardEl = document.getElementById("resolved-dashboard-issues");
  const statusFilterGroup = document.getElementById("status-filter-group");
  const allResolvedToggles = document.querySelectorAll(".resolved-toggle");

  function setTrackingEnabled(enabled) {
    // Dashboard
    if (dashboardEl) dashboardEl.hidden = !enabled;
    // Status filter
    if (statusFilterGroup) statusFilterGroup.hidden = !enabled;
    // Alle checkboxes bij issues
    allResolvedToggles.forEach((toggle) => toggle.hidden = !enabled);

    if (enabled) {
      updateDashboard();
    } else {
      // Reset status-filter naar "all" als tracking uit staat
      activeStatus = "all";
      statusButtons.forEach((b) => b.classList.remove("active"));
      statusButtons[0]?.classList.add("active");
    }
    applyFilters();
  }

  if (trackingToggle) {
    const trackingKey = `wcag-tracking-enabled-${reportId}`;
    const trackingEnabled = localStorage.getItem(trackingKey) === "true";
    trackingToggle.checked = trackingEnabled;
    setTrackingEnabled(trackingEnabled);

    trackingToggle.addEventListener("change", () => {
      localStorage.setItem(trackingKey, trackingToggle.checked);
      setTrackingEnabled(trackingToggle.checked);
    });
  }

  /* =========================================================
     8️⃣ Init
  ========================================================= */
  updateCounts();
  applyFilters();

  /* =========================================================
     9️⃣ Stat cards: vul tellingen en afgekeurde SC's
  ========================================================= */
  const divIssuesAll = issues.filter((i) => i.tagName !== "ARTICLE");

  // Impact counts
  let klein = 0, medium = 0, groot = 0, kritiek = 0;
  divIssuesAll.forEach((i) => {
    if (i.dataset.impact === "klein") klein++;
    else if (i.dataset.impact === "medium") medium++;
    else if (i.dataset.impact === "groot") groot++;
    else if (i.dataset.impact === "kritiek") kritiek++;
  });

  const statKlein = document.getElementById("stat-klein");
  const statMedium = document.getElementById("stat-medium");
  const statGroot = document.getElementById("stat-groot");
  const statKritiek = document.getElementById("stat-kritiek");
  if (statKlein) statKlein.textContent = klein;
  if (statMedium) statMedium.textContent = medium;
  if (statGroot) statGroot.textContent = groot;
  if (statKritiek) statKritiek.textContent = kritiek;

  // Type counts
  let contentCount = 0, techniekCount = 0;
  divIssuesAll.forEach((i) => {
    if (i.dataset.type === "content") contentCount++;
    else if (i.dataset.type === "techniek") techniekCount++;
  });

  const statContent = document.getElementById("stat-content");
  const statTechniek = document.getElementById("stat-techniek");
  if (statContent) statContent.textContent = contentCount;
  if (statTechniek) statTechniek.textContent = techniekCount;

  // Afgekeurde SC's verzamelen
  const failedSCs = new Set();
  document.querySelectorAll("#issues .meta").forEach((meta) => {
    const wcagSpan = Array.from(meta.querySelectorAll("span")).find((s) => {
      const b = s.querySelector("b");
      return b && b.textContent.trim() === "WCAG";
    });
    if (!wcagSpan) return;
    const numbers = wcagSpan.textContent
      .replace(/WCAG\s*:?\s*/, "")
      .split(/[\s,]+/)
      .filter(Boolean);
    numbers.forEach((n) => failedSCs.add(n));
  });

  // Geslaagd berekenen (55 - aantal unieke afgekeurde SC's)
  const passed = 55 - failedSCs.size;
  const statPassed = document.getElementById("stat-passed");
  if (statPassed) statPassed.textContent = passed;

  // Afgekeurde SC-lijst vullen
  const failedListEl = document.getElementById("failed-sc-list");
  const failedRow = document.getElementById("failed-sc-row");
  if (failedListEl && failedSCs.size > 0) {
    const sorted = [...failedSCs].sort((a, b) => {
      const pa = a.split(".").map(Number);
      const pb = b.split(".").map(Number);
      for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
        if ((pa[i] || 0) !== (pb[i] || 0)) return (pa[i] || 0) - (pb[i] || 0);
      }
      return 0;
    });
    failedListEl.innerHTML = sorted
      .map((sc) => `<span class="sc-tag">${sc}</span>`)
      .join(" ");
  } else if (failedRow) {
    failedRow.hidden = true;
  }

  // SC score card: totaal / afgekeurd / voldoet + bar
  const scScoreCard = document.getElementById("stat-sc-score");
  if (scScoreCard) {
    const total = parseInt(scScoreCard.dataset.total, 10) || 55;
    const failedCount = failedSCs.size;
    const passedCount = total - failedCount;
    const passedPct = Math.round((passedCount / total) * 100);

    const elPassed = document.getElementById("stat-sc-passed");
    const elPassedPct = document.getElementById("stat-sc-passed-pct");
    const elFailed = document.getElementById("stat-sc-failed");
    const elBar = document.getElementById("stat-sc-bar-passed");
    if (elPassed) elPassed.textContent = passedCount;
    if (elPassedPct) elPassedPct.textContent = passedPct + "%";
    if (elFailed) elFailed.textContent = failedCount;
    if (elBar) elBar.style.width = passedPct + "%";
  }

  // Principles row: score per richtlijn
  const principlesRow = document.getElementById("stat-principles-row");
  if (principlesRow) {
    const totalPerPrinciple = {
      perceivable: parseInt(principlesRow.dataset.perceivable, 10) || 0,
      operable: parseInt(principlesRow.dataset.operable, 10) || 0,
      understandable: parseInt(principlesRow.dataset.understandable, 10) || 0,
      robust: parseInt(principlesRow.dataset.robust, 10) || 0,
    };

    const failedPerPrinciple = { perceivable: 0, operable: 0, understandable: 0, robust: 0 };
    const principleMap = { "1": "perceivable", "2": "operable", "3": "understandable", "4": "robust" };
    failedSCs.forEach((sc) => {
      const firstDigit = sc.split(".")[0];
      const principle = principleMap[firstDigit];
      if (principle) failedPerPrinciple[principle]++;
    });

    Object.keys(totalPerPrinciple).forEach((p) => {
      const el = document.getElementById("stat-p-" + p);
      if (el) el.textContent = totalPerPrinciple[p] - failedPerPrinciple[p];
    });
  }

});

// Steekproef: bij afdrukken het uitklapblok openen, zodat de lijst op papier staat.
window.addEventListener("beforeprint", () => {
  document.querySelectorAll("details.dash-sample-details").forEach((d) => { d.open = true; });
});
