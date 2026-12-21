/**
 * Toegankelijkheidsverklaring Generator — Proper Access
 * 6-step wizard to generate an EAA accessibility statement.
 */
(function () {
  "use strict";

  // Taal van de interface volgt de pagina (<html lang>). De taal van de
  // verklaring volgt het keuzerondje "statementLang" als dat er is (alleen op
  // de Engelse pagina), anders de taal van de pagina.
  var UI =
    (document.documentElement.lang || "nl").slice(0, 2) === "en" ? "en" : "nl";

  var T = {
    nl: {
      step: function (a, b) { return "Stap " + a + " van " + b; },
      part: "Onderdeel",
      remove: "Verwijder",
      removePart: "Verwijder onderdeel ",
      issueDesc: "Beschrijving van het probleem",
      issueDescHint:
        'Bijv. "Het bestelproces is niet volledig met het toetsenbord te doorlopen" of "Productafbeeldingen missen alt-teksten"',
      issueSc: "Welk(e) succescriterium/criteria (optioneel)",
      issueScHint: 'Bijv. "2.1.1 Toetsenbord" of "1.1.1 Niet-tekstuele content"',
      issueScPh: "Bijv. 2.1.1, 1.1.1",
      issueReason: "Reden en planning",
      issueReasonHint: "Waarom voldoet dit niet en wanneer wordt het opgelost?",
      issueReasonPh: "Bijv. 'Wordt opgelost bij de volgende release in Q3 2026'",
      services: {
        "e-handel": "E-handelsdienst",
        "elektronische communicatie": "Elektronische communicatiedienst",
        beide: "E-handel en elektronische communicatie",
      },
      company: "Bedrijf",
      app: "App",
      website: "Website",
      serviceType: "Type dienst",
      standard: "Standaard",
      status: "Status",
      parts: "Niet-toegankelijke onderdelen",
      partsCount: function (n) { return n + " onderdeel(en)"; },
      partsNone: "Geen opgegeven",
      burden: "Onevenredige last",
      burdenNone: "Niet van toepassing",
      audit: "Onderzoek",
      date: "Datum verklaring",
      contact: "Contact",
      lang: "Taal verklaring",
      statuses: {
        "voldoet volledig": "Voldoet volledig",
        "voldoet gedeeltelijk": "Voldoet gedeeltelijk",
        "voldoet niet": "Voldoet niet",
      },
      auditNone: "Nog niet uitgevoerd",
      auditAuto: "Geautomatiseerde tests",
      auditExt: "Extern onderzoek",
      auditInt: "Intern onderzoek",
      by: " door ",
      on: " op ",
      langs: { nl: "Nederlands", en: "Engels" },
    },
    en: {
      step: function (a, b) { return "Step " + a + " of " + b; },
      part: "Item",
      remove: "Remove",
      removePart: "Remove item ",
      issueDesc: "Description of the problem",
      issueDescHint:
        'For example "The checkout cannot be completed with the keyboard alone" or "Product images have no alt text"',
      issueSc: "Success criterion or criteria (optional)",
      issueScHint: 'For example "2.1.1 Keyboard" or "1.1.1 Non-text Content"',
      issueScPh: "For example 2.1.1, 1.1.1",
      issueReason: "Reason and timeline",
      issueReasonHint: "Why does this not meet the standard, and when will it be fixed?",
      issueReasonPh: "For example 'Will be fixed in the next release in Q3 2026'",
      services: {
        "e-handel": "E-commerce service",
        "elektronische communicatie": "Electronic communication service",
        beide: "E-commerce and electronic communication",
      },
      company: "Company",
      app: "App",
      website: "Website",
      serviceType: "Type of service",
      standard: "Standard",
      status: "Status",
      parts: "Inaccessible parts",
      partsCount: function (n) { return n + (n === 1 ? " item" : " items"); },
      partsNone: "None entered",
      burden: "Disproportionate burden",
      burdenNone: "Not applicable",
      audit: "Audit",
      date: "Date of statement",
      contact: "Contact",
      lang: "Language of statement",
      statuses: {
        "voldoet volledig": "Fully compliant",
        "voldoet gedeeltelijk": "Partially compliant",
        "voldoet niet": "Not compliant",
      },
      auditNone: "Not carried out yet",
      auditAuto: "Automated tests",
      auditExt: "External audit",
      auditInt: "Internal audit",
      by: " by ",
      on: " on ",
      langs: { nl: "Dutch", en: "English" },
    },
  };
  var t = T[UI];

  function outLang() {
    var r = radio("statementLang");
    return r === "en" || r === "nl" ? r : UI;
  }

  // De waarde van het keuzerondje is de Nederlandse tekst; de versie bepaalt
  // de tekst in de taal van de verklaring.
  function standardText(value, lang) {
    var version = value.indexOf("2.2") !== -1 ? "2.2" : "2.1";
    return (
      "EN 301 549 / WCAG " +
      version +
      (lang === "en" ? " level AA" : " niveau AA")
    );
  }

  function responseText(value, lang) {
    var n = parseInt(value, 10);
    if (isNaN(n)) return value;
    return n + (lang === "en" ? " working days" : " werkdagen");
  }

  var currentStep = 1;
  var totalSteps = 6;
  var issueCount = 0;

  // Set default statement date to today
  var statementDateEl = document.getElementById("statementDate");
  if (statementDateEl) statementDateEl.valueAsDate = new Date();

  // Show/hide audit fields based on method
  function updateAuditFields() {
    var method = radio("auditMethod");
    var showAuditor = method === "extern";
    var showDate =
      method === "extern" ||
      method === "intern" ||
      method === "geautomatiseerd";
    var showMethodology = method === "extern" || method === "intern";

    var auditorField = document.getElementById("auditorField");
    var auditDateField = document.getElementById("auditDateField");
    var auditMethodologyField = document.getElementById(
      "auditMethodologyField"
    );

    if (auditorField) auditorField.style.display = showAuditor ? "" : "none";
    if (auditDateField)
      auditDateField.style.display = showDate ? "" : "none";
    if (auditMethodologyField)
      auditMethodologyField.style.display = showMethodology ? "" : "none";
  }

  document.querySelectorAll('input[name="auditMethod"]').forEach(function (el) {
    el.addEventListener("change", updateAuditFields);
  });
  updateAuditFields();

  // Navigation
  window.nextStep = function () {
    if (!validateStep(currentStep)) return;
    if (currentStep < totalSteps) {
      setStep(currentStep + 1);
    }
  };

  window.prevStep = function () {
    if (currentStep > 1) {
      setStep(currentStep - 1);
    }
  };

  function setStep(step) {
    var currentEl = document.getElementById("step" + currentStep);
    if (currentEl) {
      currentEl.classList.remove("tool-verklaring__step--active");
    }

    currentStep = step;
    var newStep = document.getElementById("step" + currentStep);
    if (newStep) {
      newStep.classList.add("tool-verklaring__step--active");
    }

    // Update progress bar
    document
      .querySelectorAll(".tool-verklaring__progress-step")
      .forEach(function (el) {
        var s = parseInt(el.dataset.step);
        el.classList.toggle("tool-verklaring__progress-step--done", s < currentStep);
        el.classList.toggle(
          "tool-verklaring__progress-step--active",
          s === currentStep
        );
      });

    var progressBar = document.getElementById("progressBar");
    if (progressBar) progressBar.setAttribute("aria-valuenow", currentStep);

    var stepIndicator = document.getElementById("stepIndicator");
    if (stepIndicator)
      stepIndicator.textContent = t.step(currentStep, totalSteps);

    // Focus the step heading
    if (newStep) {
      var heading = newStep.querySelector("h2");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus();
      }
    }

    // If review step, build summary
    if (currentStep === totalSteps) {
      buildReviewSummary();
    }
  }

  function validateStep(step) {
    var stepEl = document.getElementById("step" + step);
    if (!stepEl) return true;
    var requiredFields = stepEl.querySelectorAll("[required]");
    var valid = true;

    for (var i = 0; i < requiredFields.length; i++) {
      var field = requiredFields[i];
      if (!field.value.trim()) {
        field.style.borderColor = "#dc2626";
        field.addEventListener(
          "input",
          function () {
            this.style.borderColor = "";
          },
          { once: true }
        );
        if (valid) field.focus();
        valid = false;
      }
    }

    return valid;
  }

  // Issues (non-accessible content)
  window.addIssue = function () {
    issueCount++;
    var list = document.getElementById("issuesList");
    if (!list) return;
    var entry = document.createElement("div");
    entry.className = "tool-verklaring__item-entry";
    entry.id = "issue-" + issueCount;
    entry.innerHTML =
      '<div class="tool-verklaring__item-header">' +
      "<strong>" + t.part + " " +
      issueCount +
      "</strong>" +
      '<button type="button" class="tool-verklaring__btn-remove" onclick="removeIssue(' +
      issueCount +
      ')" aria-label="' + t.removePart +
      issueCount +
      '">' + t.remove + "</button>" +
      "</div>" +
      '<div class="tool-verklaring__field">' +
      '<label for="issueDesc-' +
      issueCount +
      '">' + t.issueDesc + "</label>" +
      '<span class="tool-verklaring__hint">' + t.issueDescHint + "</span>" +
      '<textarea id="issueDesc-' +
      issueCount +
      '" rows="2"></textarea>' +
      "</div>" +
      '<div class="tool-verklaring__field">' +
      '<label for="issueSc-' +
      issueCount +
      '">' + t.issueSc + "</label>" +
      '<span class="tool-verklaring__hint">' + t.issueScHint + "</span>" +
      '<input type="text" id="issueSc-' +
      issueCount +
      '" placeholder="' + t.issueScPh + '">' +
      "</div>" +
      '<div class="tool-verklaring__field">' +
      '<label for="issueReason-' +
      issueCount +
      '">' + t.issueReason + "</label>" +
      '<span class="tool-verklaring__hint">' + t.issueReasonHint + "</span>" +
      '<textarea id="issueReason-' +
      issueCount +
      '" rows="2" placeholder="' + t.issueReasonPh.replace(/"/g, "&quot;") + '"></textarea>' +
      "</div>";
    list.appendChild(entry);

    var firstField = entry.querySelector("textarea");
    if (firstField) firstField.focus();
  };

  window.removeIssue = function (id) {
    var entry = document.getElementById("issue-" + id);
    if (entry) {
      entry.remove();
      var addBtn = document.getElementById("addIssueBtn");
      if (addBtn) addBtn.focus();
    }
  };

  function getIssues() {
    var issues = [];
    document
      .querySelectorAll("#issuesList .tool-verklaring__item-entry")
      .forEach(function (entry) {
        var id = entry.id.replace("issue-", "");
        var descEl = document.getElementById("issueDesc-" + id);
        var scEl = document.getElementById("issueSc-" + id);
        var reasonEl = document.getElementById("issueReason-" + id);
        var desc = descEl ? descEl.value.trim() : "";
        var sc = scEl ? scEl.value.trim() : "";
        var reason = reasonEl ? reasonEl.value.trim() : "";
        if (desc) {
          issues.push({ desc: desc, sc: sc, reason: reason });
        }
      });
    return issues;
  }

  // Collect all data
  function collectData() {
    return {
      orgName: val("orgName"),
      siteUrl: val("siteUrl"),
      siteName: val("siteName"),
      siteType: radio("siteType"),
      serviceType: radio("serviceType"),
      standard: radio("standard"),
      complianceStatus: radio("complianceStatus"),
      issues: getIssues(),
      disproportionateBurden: val("disproportionateBurden"),
      auditMethod: radio("auditMethod"),
      auditorName: val("auditorName"),
      auditDate: val("auditDate"),
      auditMethodology: radio("auditMethodology"),
      statementDate: val("statementDate"),
      feedbackEmail: val("feedbackEmail"),
      feedbackPhone: val("feedbackPhone"),
      feedbackUrl: val("feedbackUrl"),
      responseTime: radio("responseTime"),
      extraAccessibility: val("extraAccessibility"),
      statementLang: outLang(),
    };
  }

  function val(id) {
    var el = document.getElementById(id);
    return el ? el.value.trim() : "";
  }

  function radio(name) {
    var el = document.querySelector('input[name="' + name + '"]:checked');
    return el ? el.value : "";
  }

  // Review summary
  function buildReviewSummary() {
    var d = collectData();
    var siteLabel = d.siteName ? d.siteName + " (" + d.siteUrl + ")" : d.siteUrl;

    var html =
      '<table class="tool-verklaring__review-table">';
    var rows = [
      [t.company, d.orgName],
      [
        d.siteType === "mobiele applicatie" ? t.app : t.website,
        siteLabel,
      ],
      [t.serviceType, t.services[d.serviceType] || d.serviceType],
      [t.standard, standardText(d.standard, UI)],
      [t.status, statusLabel(d.complianceStatus)],
      [
        t.parts,
        d.issues.length > 0 ? t.partsCount(d.issues.length) : t.partsNone,
      ],
      [t.burden, d.disproportionateBurden || t.burdenNone],
      [t.audit, auditLabel(d)],
      [t.date, formatDate(d.statementDate, UI)],
      [t.contact, d.feedbackEmail],
    ];
    if (document.querySelector('input[name="statementLang"]')) {
      rows.push([t.lang, t.langs[d.statementLang]]);
    }

    for (var i = 0; i < rows.length; i++) {
      html +=
        "<tr>" +
        '<td class="tool-verklaring__review-label">' +
        rows[i][0] +
        "</td>" +
        '<td class="tool-verklaring__review-value">' +
        escapeHtml(rows[i][1]) +
        "</td>" +
        "</tr>";
    }
    html += "</table>";

    var reviewSummary = document.getElementById("reviewSummary");
    if (reviewSummary) reviewSummary.innerHTML = html;
  }

  function statusLabel(status) {
    return t.statuses[status] || status;
  }

  function auditLabel(d) {
    if (d.auditMethod === "geen") return t.auditNone;
    if (d.auditMethod === "geautomatiseerd") {
      var label = t.auditAuto;
      if (d.auditDate) label += t.on + formatDate(d.auditDate, UI);
      return label;
    }
    var lbl = d.auditMethod === "extern" ? t.auditExt : t.auditInt;
    if (d.auditorName) lbl += t.by + d.auditorName;
    if (d.auditDate) lbl += t.on + formatDate(d.auditDate, UI);
    return lbl;
  }

  function serviceTypeDescription(serviceType) {
    var descriptions = {
      "e-handel": "e-handelsdiensten",
      "elektronische communicatie": "elektronische communicatiediensten",
      beide: "e-handelsdiensten en elektronische communicatiediensten",
    };
    return descriptions[serviceType] || "digitale diensten";
  }

  function statementNl(d) {
    var siteLabel = d.siteName || d.siteUrl;
    var typeLabel =
      d.siteType === "mobiele applicatie" ? "mobiele applicatie" : "website";
    var std = standardText(d.standard, "nl");
    var fd = function (x) { return formatDate(x, "nl"); };

    var html = "";

    html +=
      "<h2>Toegankelijkheidsverklaring " + escapeHtml(d.orgName) + "</h2>";

    html +=
      "<p>" +
      escapeHtml(d.orgName) +
      " streeft ernaar de " +
      typeLabel +
      " <strong>" +
      escapeHtml(siteLabel) +
      "</strong> toegankelijk te maken voor iedereen, in overeenstemming met de European Accessibility Act (EAA) en de Europese norm EN 301 549.</p>";

    html +=
      "<p>Deze toegankelijkheidsverklaring is van toepassing op de " +
      typeLabel +
      ': <a href="' +
      escapeHtml(d.siteUrl) +
      '">' +
      escapeHtml(d.siteUrl) +
      "</a>.</p>";

    html +=
      "<p>" +
      escapeHtml(d.orgName) +
      " biedt via deze " +
      typeLabel +
      " " +
      serviceTypeDescription(d.serviceType) +
      " aan.</p>";

    // Compliance status
    html += "<h3>Nalevingsstatus</h3>";
    var statusTexts = {
      "voldoet volledig":
        "Deze " +
        typeLabel +
        " voldoet volledig aan <strong>" +
        escapeHtml(std) +
        "</strong>.",
      "voldoet gedeeltelijk":
        "Deze " +
        typeLabel +
        " voldoet gedeeltelijk aan <strong>" +
        escapeHtml(std) +
        "</strong>. De niet-toegankelijke onderdelen en de reden(en) daarvoor zijn hieronder vermeld.",
      "voldoet niet":
        "Deze " +
        typeLabel +
        " voldoet nog niet aan <strong>" +
        escapeHtml(std) +
        "</strong>. De bekende niet-toegankelijke onderdelen zijn hieronder vermeld.",
    };
    html += "<p>" + (statusTexts[d.complianceStatus] || "") + "</p>";

    // Non-accessible content
    if (d.issues.length > 0) {
      html += "<h3>Niet-toegankelijke content</h3>";
      html +=
        "<p>De onderstaande content is niet (volledig) toegankelijk:</p>";
      html += "<ul>";
      for (var i = 0; i < d.issues.length; i++) {
        var issue = d.issues[i];
        var li = escapeHtml(issue.desc);
        if (issue.sc) li += " (" + escapeHtml(issue.sc) + ")";
        if (issue.reason) li += ". " + escapeHtml(issue.reason);
        html += "<li>" + li + "</li>";
      }
      html += "</ul>";
    }

    // Disproportionate burden
    if (d.disproportionateBurden) {
      html += "<h3>Onevenredige last</h3>";
      html +=
        "<p>Voor de volgende onderdelen wordt een beroep gedaan op onevenredige last als bedoeld in de EAA:</p>";
      html += "<p>" + escapeHtml(d.disproportionateBurden) + "</p>";
    }

    // How we work on accessibility
    html += "<h3>Hoe wij werken aan toegankelijkheid</h3>";
    html +=
      "<p>" +
      escapeHtml(d.orgName) +
      " neemt de volgende maatregelen om de toegankelijkheid van " +
      escapeHtml(siteLabel) +
      " te waarborgen:</p>";

    if (d.auditMethod === "extern") {
      var auditText = "Een extern toegankelijkheidsonderzoek is uitgevoerd";
      if (d.auditorName) auditText += " door " + escapeHtml(d.auditorName);
      if (d.auditDate) auditText += " op " + fd(d.auditDate);
      auditText += ".";
      html += "<ul><li>" + auditText + "</li>";
      if (d.auditMethodology === "WCAG-EM") {
        html +=
          "<li>Het onderzoek is uitgevoerd volgens de WCAG-EM evaluatiemethode.</li>";
      }
      html += "</ul>";
    } else if (d.auditMethod === "intern") {
      var internText = "Een intern toegankelijkheidsonderzoek is uitgevoerd";
      if (d.auditDate) internText += " op " + fd(d.auditDate);
      internText += ".";
      html += "<ul><li>" + internText + "</li></ul>";
    } else if (d.auditMethod === "geautomatiseerd") {
      var autoText = "Geautomatiseerde toegankelijkheidstests zijn uitgevoerd";
      if (d.auditDate) autoText += " op " + fd(d.auditDate);
      autoText +=
        ". Geautomatiseerde tests detecteren circa 30-40% van de mogelijke toegankelijkheidsproblemen. Een handmatig onderzoek wordt aanbevolen voor een volledig beeld.";
      html += "<ul><li>" + autoText + "</li></ul>";
    } else {
      html +=
        "<p>Er is nog geen formeel toegankelijkheidsonderzoek uitgevoerd. " +
        escapeHtml(d.orgName) +
        " is van plan dit in de toekomst te laten uitvoeren.</p>";
    }

    // Extra accessibility measures
    if (d.extraAccessibility) {
      html += "<h3>Aanvullende ondersteuning</h3>";
      html += "<p>" + escapeHtml(d.extraAccessibility) + "</p>";
    }

    // Feedback and contact
    html += "<h3>Feedback en contactgegevens</h3>";
    html +=
      "<p>Loop je tegen een toegankelijkheidsprobleem aan op deze " +
      typeLabel +
      "? Laat het ons weten, zodat we het kunnen verbeteren. Je kunt ons op de volgende manieren bereiken:</p>";
    html += "<ul>";
    html +=
      '<li>E-mail: <a href="mailto:' +
      escapeHtml(d.feedbackEmail) +
      '">' +
      escapeHtml(d.feedbackEmail) +
      "</a></li>";
    if (d.feedbackPhone)
      html += "<li>Telefoon: " + escapeHtml(d.feedbackPhone) + "</li>";
    if (d.feedbackUrl)
      html +=
        '<li>Contactformulier: <a href="' +
        escapeHtml(d.feedbackUrl) +
        '">' +
        escapeHtml(d.feedbackUrl) +
        "</a></li>";
    html += "</ul>";
    html +=
      "<p>We streven ernaar om binnen " +
      escapeHtml(responseText(d.responseTime, "nl")) +
      " te reageren op je melding.</p>";

    // Enforcement — ACM
    html += "<h3>Handhaving</h3>";
    html +=
      '<p>De <a href="https://www.acm.nl/nl/toegankelijkheid" rel="noopener">Autoriteit Consument &amp; Markt (ACM)</a> houdt toezicht op de naleving van de toegankelijkheidseisen uit de European Accessibility Act. Als je vindt dat wij niet goed reageren op je melding, kun je een klacht indienen bij de ACM.</p>';

    // Statement date
    html += "<h3>Over deze verklaring</h3>";
    html +=
      "<p>Deze verklaring is opgesteld op " +
      fd(d.statementDate) +
      ".</p>";

    return html;
  }

  function statementEn(d) {
    var siteLabel = d.siteName || d.siteUrl;
    var typeLabel =
      d.siteType === "mobiele applicatie" ? "mobile application" : "website";
    var std = standardText(d.standard, "en");
    var fd = function (x) { return formatDate(x, "en"); };
    var org = escapeHtml(d.orgName);
    var services = {
      "e-handel": "e-commerce services",
      "elektronische communicatie": "electronic communication services",
      beide: "e-commerce services and electronic communication services",
    };
    var html = "";

    html += "<h2>Accessibility statement " + org + "</h2>";
    html +=
      "<p>" + org + " aims to make the " + typeLabel + " <strong>" +
      escapeHtml(siteLabel) +
      "</strong> accessible to everyone, in line with the European Accessibility Act (EAA) and the European standard EN 301 549.</p>";
    html +=
      "<p>This accessibility statement applies to the " + typeLabel +
      ': <a href="' + escapeHtml(d.siteUrl) + '">' + escapeHtml(d.siteUrl) +
      "</a>.</p>";
    html +=
      "<p>Through this " + typeLabel + ", " + org + " provides " +
      (services[d.serviceType] || "digital services") + ".</p>";

    html += "<h3>Compliance status</h3>";
    var statusTexts = {
      "voldoet volledig":
        "This " + typeLabel + " fully complies with <strong>" +
        escapeHtml(std) + "</strong>.",
      "voldoet gedeeltelijk":
        "This " + typeLabel + " partially complies with <strong>" +
        escapeHtml(std) +
        "</strong>. The parts that are not accessible, and the reasons, are listed below.",
      "voldoet niet":
        "This " + typeLabel + " does not yet comply with <strong>" +
        escapeHtml(std) +
        "</strong>. The known parts that are not accessible are listed below.",
    };
    html += "<p>" + (statusTexts[d.complianceStatus] || "") + "</p>";

    if (d.issues.length > 0) {
      html += "<h3>Content that is not accessible</h3>";
      html += "<p>The following content is not (fully) accessible:</p>";
      html += "<ul>";
      for (var i = 0; i < d.issues.length; i++) {
        var issue = d.issues[i];
        var li = escapeHtml(issue.desc);
        if (issue.sc) li += " (" + escapeHtml(issue.sc) + ")";
        if (issue.reason) li += ". " + escapeHtml(issue.reason);
        html += "<li>" + li + "</li>";
      }
      html += "</ul>";
    }

    if (d.disproportionateBurden) {
      html += "<h3>Disproportionate burden</h3>";
      html +=
        "<p>For the following parts, we claim a disproportionate burden as referred to in the EAA:</p>";
      html += "<p>" + escapeHtml(d.disproportionateBurden) + "</p>";
    }

    html += "<h3>How we work on accessibility</h3>";
    html +=
      "<p>" + org +
      " takes the following measures to keep " + escapeHtml(siteLabel) +
      " accessible:</p>";

    if (d.auditMethod === "extern") {
      var auditText = "An external accessibility audit was carried out";
      if (d.auditorName) auditText += " by " + escapeHtml(d.auditorName);
      if (d.auditDate) auditText += " on " + fd(d.auditDate);
      auditText += ".";
      html += "<ul><li>" + auditText + "</li>";
      if (d.auditMethodology === "WCAG-EM") {
        html +=
          "<li>The audit followed the WCAG-EM evaluation methodology.</li>";
      }
      html += "</ul>";
    } else if (d.auditMethod === "intern") {
      var internText = "An internal accessibility audit was carried out";
      if (d.auditDate) internText += " on " + fd(d.auditDate);
      internText += ".";
      html += "<ul><li>" + internText + "</li></ul>";
    } else if (d.auditMethod === "geautomatiseerd") {
      var autoText = "Automated accessibility tests were carried out";
      if (d.auditDate) autoText += " on " + fd(d.auditDate);
      autoText +=
        ". Automated tests cover about 30% of the WCAG success criteria. A manual audit is recommended for a complete picture.";
      html += "<ul><li>" + autoText + "</li></ul>";
    } else {
      html +=
        "<p>No formal accessibility audit has been carried out yet. " + org +
        " plans to have one carried out.</p>";
    }

    if (d.extraAccessibility) {
      html += "<h3>Additional support</h3>";
      html += "<p>" + escapeHtml(d.extraAccessibility) + "</p>";
    }

    html += "<h3>Feedback and contact details</h3>";
    html +=
      "<p>Do you run into an accessibility problem on this " + typeLabel +
      "? Let us know, so we can fix it. You can reach us in the following ways:</p>";
    html += "<ul>";
    html +=
      '<li>Email: <a href="mailto:' + escapeHtml(d.feedbackEmail) + '">' +
      escapeHtml(d.feedbackEmail) + "</a></li>";
    if (d.feedbackPhone)
      html += "<li>Phone: " + escapeHtml(d.feedbackPhone) + "</li>";
    if (d.feedbackUrl)
      html +=
        '<li>Contact form: <a href="' + escapeHtml(d.feedbackUrl) + '">' +
        escapeHtml(d.feedbackUrl) + "</a></li>";
    html += "</ul>";
    html +=
      "<p>We aim to respond to your report within " +
      escapeHtml(responseText(d.responseTime, "en")) + ".</p>";

    html += "<h3>Enforcement</h3>";
    html +=
      '<p>The <a href="https://www.acm.nl/en" rel="noopener">Netherlands Authority for Consumers and Markets (ACM)</a> supervises compliance with the accessibility requirements of the European Accessibility Act. If you feel we have not responded properly to your report, you can report this to the ACM.</p>';

    html += "<h3>About this statement</h3>";
    html +=
      "<p>This statement was drawn up on " + fd(d.statementDate) + ".</p>";

    return html;
  }

  // Generate statement
  window.generateStatement = function () {
    var d = collectData();
    var html = d.statementLang === "en" ? statementEn(d) : statementNl(d);

    // Show output
    var outputBox = document.getElementById("outputBox");
    var outputContainer = document.getElementById("outputContainer");
    var wizardForm = document.getElementById("wizardForm");
    var progress = document.querySelector(".tool-verklaring__progress");
    var stepIndicator = document.getElementById("stepIndicator");

    if (outputBox) outputBox.innerHTML = html;
    if (outputContainer) outputContainer.classList.add("tool-verklaring__output--active");
    if (wizardForm) wizardForm.style.display = "none";
    if (progress) progress.style.display = "none";
    if (stepIndicator) stepIndicator.style.display = "none";

    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Copy functions
  window.copyAsText = function () {
    var box = document.getElementById("outputBox");
    if (!box) return;
    navigator.clipboard.writeText(box.innerText).then(showCopyFeedback);
  };

  window.copyAsHtml = function () {
    var box = document.getElementById("outputBox");
    if (!box) return;
    try {
      navigator.clipboard
        .write([
          new ClipboardItem({
            "text/html": new Blob([box.innerHTML], { type: "text/html" }),
            "text/plain": new Blob([box.innerText], {
              type: "text/plain",
            }),
          }),
        ])
        .then(showCopyFeedback);
    } catch (e) {
      navigator.clipboard.writeText(box.innerHTML).then(showCopyFeedback);
    }
  };

  function showCopyFeedback() {
    var el = document.getElementById("copyFeedback");
    if (!el) return;
    el.classList.add("tool-verklaring__copy-feedback--show");
    setTimeout(function () {
      el.classList.remove("tool-verklaring__copy-feedback--show");
    }, 2000);
  }

  // Start over / edit
  window.startOver = function () {
    var wizardForm = document.getElementById("wizardForm");
    if (wizardForm) {
      wizardForm.reset();
      wizardForm.style.display = "";
    }
    var issuesList = document.getElementById("issuesList");
    if (issuesList) issuesList.innerHTML = "";
    issueCount = 0;
    var statementDate = document.getElementById("statementDate");
    if (statementDate) statementDate.valueAsDate = new Date();
    var outputContainer = document.getElementById("outputContainer");
    if (outputContainer)
      outputContainer.classList.remove("tool-verklaring__output--active");
    var progress = document.querySelector(".tool-verklaring__progress");
    if (progress) progress.style.display = "";
    var stepIndicator = document.getElementById("stepIndicator");
    if (stepIndicator) stepIndicator.style.display = "";
    updateAuditFields();
    setStep(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  window.editStatement = function () {
    var outputContainer = document.getElementById("outputContainer");
    if (outputContainer)
      outputContainer.classList.remove("tool-verklaring__output--active");
    var wizardForm = document.getElementById("wizardForm");
    if (wizardForm) wizardForm.style.display = "";
    var progress = document.querySelector(".tool-verklaring__progress");
    if (progress) progress.style.display = "";
    var stepIndicator = document.getElementById("stepIndicator");
    if (stepIndicator) stepIndicator.style.display = "";
    setStep(totalSteps);
  };

  // Helpers
  function formatDate(dateStr, lang) {
    if (!dateStr) return "";
    var d = new Date(dateStr + "T00:00:00");
    return d.toLocaleDateString(lang === "en" ? "en-GB" : "nl-NL", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function escapeHtml(text) {
    var div = document.createElement("div");
    div.textContent = text || "";
    return div.innerHTML;
  }
})();
