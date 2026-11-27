/* House in Dafundo — the floor plans page.
   The rows come from SITE.plans in content.js; this file only renders them.
   The language choice is shared with the main page through localStorage. */

(function () {
  "use strict";

  var SITE = window.SITE;
  var $ = function (sel) { return document.querySelector(sel); };
  var STORE_KEY = "dafundo.lang";

  function initialLang() {
    try {
      var saved = localStorage.getItem(STORE_KEY);
      if (saved === "en" || saved === "pt") return saved;
    } catch (e) { /* private mode — fall through */ }
    var nav = (navigator.languages || [navigator.language || "en"]).join(",").toLowerCase();
    return nav.indexOf("pt") === 0 || nav.indexOf(",pt") > -1 ? "pt" : "en";
  }

  var lang = initialLang();

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function render() {
    var t = SITE.i18n[lang];
    document.documentElement.lang = t.lang;
    document.title = t.plansPageTitle;

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t[el.getAttribute("data-i18n")];
      if (typeof value === "string") el.textContent = value;
    });

    var toggle = $("#lang-toggle");
    toggle.querySelector(".lang-on").textContent = t.langName;
    toggle.querySelector(".lang-off").textContent = SITE.i18n[lang === "en" ? "pt" : "en"].langName;
    toggle.setAttribute("aria-label", t.switchLang);

    $("#plan-list").innerHTML = (SITE.plans || []).map(function (p) {
      var name = escapeHtml(p[lang]);
      return "<li>" +
        '<div class="plan-body"><h3>' + name + "</h3>" +
        "<p>" + escapeHtml(p[lang + "Text"]) + "</p></div>" +
        '<a class="btn btn-primary" href="plans/' + encodeURI(p.file) + '"' +
        ' target="_blank" rel="noopener" aria-label="' + escapeHtml(t.plansView) + ": " + name + '">' +
        escapeHtml(t.plansView) + "</a></li>";
    }).join("");
  }

  function toggleLang() {
    lang = lang === "en" ? "pt" : "en";
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* ignore */ }
    render();
  }

  $("#lang-toggle").addEventListener("click", toggleLang);
  $("#lang-toggle-footer").addEventListener("click", toggleLang);

  render();
})();
