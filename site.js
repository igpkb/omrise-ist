/* Integrating Simplification — shared site chrome + helpers + EN/NL language switcher (vanilla JS, file:// safe) */
(function () {
  "use strict";

  /* ---- language ---- */
  var LANG = (function () {
    try { var l = localStorage.getItem("site_lang"); if (l === "en" || l === "nl") return l; } catch (e) {}
    return ((navigator.language || "en").toLowerCase().indexOf("nl") === 0) ? "nl" : "en";
  })();
  window.SITE_LANG = LANG;
  function setLang(l) {
    try { localStorage.setItem("site_lang", l); } catch (e) {}
    window.location.reload();
  }

  var NAV_LABELS = {
    en: { home: "Home", chapters: "Chapters", concepts: "Concepts", teaching: "Teaching", consulting: "Consulting", scan: "Scan", consultants: "Consultants", askai: "Ask AI", downloads: "Downloads", order: "Order", contact: "Contact" },
    nl: { home: "Home", chapters: "Hoofdstukken", concepts: "Begrippen", teaching: "Onderwijs", consulting: "Consulting", scan: "Scan", consultants: "Consultants", askai: "Vraag AI", downloads: "Downloads", order: "Bestellen", contact: "Contact" }
  };
  var FOOT = {
    en: {
      meta: 'Organizational Innovation by Integrating Simplification —<br>Learning from Buurtzorg Nederland.<br>Sharda S. Nandram · Springer, 2015<br>DOI: <a href="https://doi.org/10.1007/978-3-319-11725-6" target="_blank" rel="noopener">10.1007/978-3-319-11725-6</a>',
      explore: "Explore",
      links: [["chapters.html", "Chapters"], ["concepts.html", "Concept browser"], ["scan.html", "Organization Scan"], ["about-scan.html", "How the scan works"], ["downloads.html", "Downloads"], ["order.html", "Order the book"]],
      connect: "Connect",
      disclaimer: 'This is an author-run companion website. For the official book page visit <a href="https://link.springer.com/book/10.1007/978-3-319-11725-6" target="_blank" rel="noopener">link.springer.com</a>. The cover image is used with acknowledgement of the publisher, Springer. No book content is reproduced here; all summaries are the authors&rsquo; own synthesized commentary.'
    },
    nl: {
      meta: 'Organizational Innovation by Integrating Simplification —<br>Lessen van Buurtzorg Nederland.<br>Sharda S. Nandram · Springer, 2015<br>DOI: <a href="https://doi.org/10.1007/978-3-319-11725-6" target="_blank" rel="noopener">10.1007/978-3-319-11725-6</a>',
      explore: "Ontdek",
      links: [["chapters.html", "Hoofdstukken"], ["concepts.html", "Begrippenkader"], ["scan.html", "Organisatiescan"], ["about-scan.html", "Hoe de scan werkt"], ["downloads.html", "Downloads"], ["order.html", "Bestel het boek"]],
      connect: "Verbind",
      disclaimer: 'Dit is een door de auteurs beheerde companion-website. Voor de officiële boekpagina: <a href="https://link.springer.com/book/10.1007/978-3-319-11725-6" target="_blank" rel="noopener">link.springer.com</a>. De omslagafbeelding wordt gebruikt met erkenning van de uitgever, Springer. Er wordt geen boektekst gereproduceerd; alle samenvattingen zijn eigen synthese van de auteurs.'
    }
  };
  var L = NAV_LABELS[LANG], F = FOOT[LANG];

  var NAV_PRIMARY = [
    { href: "index.html", label: L.home }, { href: "chapters.html", label: L.chapters },
    { href: "concepts.html", label: L.concepts }, { href: "teaching.html", label: L.teaching },
    { href: "consulting.html", label: L.consulting }, { href: "scan.html", label: L.scan },
    { href: "consultants.html", label: L.consultants }, { href: "ask-ai.html", label: L.askai }
  ];
  var NAV_UTIL = [
    { href: "downloads.html", label: L.downloads }, { href: "order.html", label: L.order },
    { href: "contact.html", label: L.contact }
  ];

  function currentPage() {
    var p = window.location.pathname.split("/").pop();
    if (!p) p = "index.html";
    return p.toLowerCase();
  }

  function navLinks(items, page) {
    return items.map(function (n) {
      var active = (n.href === page || ((page === "report.html" || page === "about-scan.html") && n.href === "scan.html")) ? " active" : "";
      var beta = (n.href === "scan.html") ? '<sup class="beta-badge">Beta</sup>' : "";
      return '<a class="' + active.trim() + '" href="' + n.href + '">' + n.label + beta + "</a>";
    }).join("");
  }

  function buildHeader() {
    var host = document.getElementById("site-header");
    if (!host) return;
    var page = currentPage();
    host.className = "site-header";
    host.innerHTML =
      '<div class="nav-top"><div class="nav-row">' +
      '<a class="brand" href="index.html"><span class="brand-title">Organizational Innovation by <span class="gold">Integrating Simplification</span></span>' +
      (function () { var bk = window.BOOK_EN || window.BOOK; return (bk && bk.subtitle) ? '<span class="brand-sub">' + bk.subtitle + '</span>' : ''; })() +
      '</a>' +
      '<div class="util-nav">' + navLinks(NAV_UTIL, page) +
      '<span class="lang-switch" role="group" aria-label="Language">' +
      '<button data-lang="en" class="' + (LANG === "en" ? "active" : "") + '">EN</button>' +
      "<i>|</i>" +
      '<button data-lang="nl" class="' + (LANG === "nl" ? "active" : "") + '">NL</button>' +
      "</span>" +
      '<button class="nav-toggle" aria-label="Menu">☰</button>' +
      "</div></div></div>" +
      '<div class="nav-main"><div class="nav-row">' +
      '<nav class="site-nav">' + navLinks(NAV_PRIMARY, page) + '<span class="util-in-menu">' + navLinks(NAV_UTIL, page) + "</span></nav>" +
      "</div></div>";
    var toggle = host.querySelector(".nav-toggle");
    var nav = host.querySelector(".site-nav");
    if (toggle && nav) toggle.addEventListener("click", function () { nav.classList.toggle("open"); });
    host.querySelectorAll(".lang-switch button").forEach(function (b) {
      b.addEventListener("click", function () { if (b.getAttribute("data-lang") !== LANG) setLang(b.getAttribute("data-lang")); });
    });
  }

  function buildFooter() {
    var host = document.getElementById("site-footer");
    if (!host) return;
    host.className = "site-footer";
    host.innerHTML =
      '<div class="wrap"><div class="foot-grid">' +
      "<div><h4>Integrating Simplification</h4><p>" + F.meta + "</p></div>" +
      "<div><h4>" + F.explore + "</h4><ul>" +
      F.links.map(function (l) { return '<li><a href="' + l[0] + '">' + l[1] + "</a></li>"; }).join("") +
      "</ul></div>" +
      "<div><h4>" + F.connect + "</h4><ul>" +
      '<li><a href="https://www.linkedin.com/in/shardanandram/" target="_blank" rel="noopener">Sharda S. Nandram</a></li>' +
      '<li><a href="contact.html">' + (LANG === "nl" ? "Contactpagina" : "Contact page") + "</a></li>" +
      "</ul></div></div>" +
      '<div class="disclaimer">' + F.disclaimer + " &copy; " + new Date().getFullYear() + " S.&nbsp;S.&nbsp;Nandram.</div>" +
      "</div>";
  }

  /* ---- shared helpers ---- */
  window.RU = {
    escapeHtml: function (s) {
      if (s == null) return "";
      return String(s)
        .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    },
    qsParam: function (name) {
      var m = new RegExp("[?&]" + name + "=([^&]*)").exec(window.location.search);
      return m ? decodeURIComponent(m[1].replace(/\+/g, " ")) : null;
    },
    copyText: function (text, btn) {
      function done() {
        if (btn) {
          var old = btn.textContent;
          btn.textContent = (LANG === "nl" ? "Gekopieerd!" : "Copied!");
          setTimeout(function () { btn.textContent = old; }, 1400);
        }
      }
      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text; document.body.appendChild(ta); ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta); done();
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, function () { fallback(); });
      } else { fallback(); }
    },
    initMap: function (mapId, fallbackId, setup) {
      var mapEl = document.getElementById(mapId);
      var fbEl = document.getElementById(fallbackId);
      try {
        if (typeof L === "undefined" || !mapEl) throw new Error("Leaflet not loaded");
        var map = window.L.map(mapId, { scrollWheelZoom: true });
        window.L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          maxZoom: 18,
          attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        }).addTo(map);
        setup(map);
        return true;
      } catch (err) {
        if (mapEl) mapEl.style.display = "none";
        if (fbEl) {
          fbEl.style.display = "block";
          fbEl.innerHTML = LANG === "nl"
            ? "<p><strong>Kaart niet beschikbaar</strong> (offline of de kaartbibliotheek kon niet worden geladen). Dezelfde gegevens staan in de lijst hieronder.</p>"
            : "<p><strong>Map unavailable</strong> (offline or the map library could not be loaded). The same data is shown in the list below.</p>";
        }
        return false;
      }
    }
  };

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-copy-target]") : null;
    if (!btn) return;
    var sel = btn.getAttribute("data-copy-target");
    var el = document.querySelector(sel);
    if (el) window.RU.copyText(el.textContent.trim(), btn);
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () { buildHeader(); buildFooter(); });
  } else {
    buildHeader(); buildFooter();
  }
})();
