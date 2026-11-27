/* House in Dafundo — gallery, language switch and lightbox.
   All copy lives in content.js; this file only renders it. */

(function () {
  "use strict";

  var SITE = window.SITE;
  var $ = function (sel) { return document.querySelector(sel); };

  /* ----- language ----------------------------------------------------- */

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
  var t = SITE.i18n[lang];

  function setLang(next) {
    lang = next;
    t = SITE.i18n[lang];
    try { localStorage.setItem(STORE_KEY, lang); } catch (e) { /* ignore */ }
    render();
  }

  /* ----- rendering ---------------------------------------------------- */

  var activeRoom = "all";

  function applyStaticText() {
    document.documentElement.lang = t.lang;
    document.title = t.title;
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", t.metaDescription);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = t[el.getAttribute("data-i18n")];
      if (typeof value === "string") el.textContent = value;
    });

    var toggle = $("#lang-toggle");
    toggle.querySelector(".lang-on").textContent = t.langName;
    toggle.querySelector(".lang-off").textContent = SITE.i18n[lang === "en" ? "pt" : "en"].langName;
    toggle.setAttribute("aria-label", t.switchLang);

    $("#lb-close").setAttribute("aria-label", t.close);
    $("#lb-prev").setAttribute("aria-label", t.previous);
    $("#lb-next").setAttribute("aria-label", t.next);
  }

  /* A fact value is either a plain string (same in both languages) or an
     { en, pt } object when it needs translating — "/ month" vs "/ mês". */
  function localise(value) {
    if (value && typeof value === "object") return value[lang];
    return value;
  }

  /* The strip is driven by the keys of SITE.facts, in the order they are
     written there, so a row can be added or removed from content.js alone.
     Each key needs a matching label, e.g. "area" -> t.factArea. */
  function renderFacts() {
    $("#fact-grid").innerHTML = Object.keys(SITE.facts).map(function (key) {
      var label = t["fact" + key.charAt(0).toUpperCase() + key.slice(1)] || key;
      var value = localise(SITE.facts[key]);
      var empty = value === null || value === undefined || value === "";
      return '<div class="fact">' +
        "<dt>" + escapeHtml(label) + "</dt>" +
        '<dd' + (empty ? ' class="empty"' : "") + ">" +
        (empty ? "&mdash;" : escapeHtml(String(value))) + "</dd></div>";
    }).join("");
  }

  function roomKeys() {
    var seen = ["all"];
    SITE.photos.forEach(function (p) {
      if (seen.indexOf(p.room) === -1) seen.push(p.room);
    });
    return seen;
  }

  function countFor(room) {
    return room === "all"
      ? SITE.photos.length
      : SITE.photos.filter(function (p) { return p.room === room; }).length;
  }

  function renderFilters() {
    $("#filters").innerHTML = roomKeys().map(function (room) {
      return '<button class="filter" type="button" role="tab" data-room="' + room + '"' +
        ' aria-selected="' + (room === activeRoom) + '">' +
        escapeHtml(t.rooms[room] || room) +
        '<span class="count">' + countFor(room) + "</span></button>";
    }).join("");
  }

  /* Photos currently on screen — the lightbox walks this list. */
  var visible = [];

  function renderGrid() {
    visible = SITE.photos.filter(function (p) {
      return activeRoom === "all" || p.room === activeRoom;
    });

    $("#grid").innerHTML = visible.map(function (p, i) {
      var caption = escapeHtml(p[lang]);
      return '<figure class="tile" tabindex="0" role="button" data-index="' + i + '"' +
        ' aria-label="' + caption + '">' +
        "<picture>" +
        '<source srcset="media/thumb/' + p.slug + '.webp" type="image/webp">' +
        '<img src="media/thumb/' + p.slug + '.jpg" alt="' + caption + '"' +
        ' width="600" height="800" loading="' + (i < 4 ? "eager" : "lazy") + '" decoding="async">' +
        "</picture>" +
        "<figcaption>" + caption + "</figcaption></figure>";
    }).join("");
  }

  function renderFeatures() {
    $("#features").innerHTML = t.features.map(function (f) {
      return "<li>" + escapeHtml(f) + "</li>";
    }).join("");
  }

  /* Brand glyphs, drawn inline so the page pulls nothing from a CDN.
     WhatsApp mark from Simple Icons (CC0). */
  var ICONS = {
    email:
      '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4.2-8 4.8-8-4.8V6l8 4.8L20 6v2.2Z"/></svg>',
    plans:
      '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M3 3h18v18H3V3Zm2 2v14h6v-4h2v4h6V5h-6v6h-2V9H9V7h2V5H5Z"/></svg>',
    whatsapp:
      '<svg class="ico ico-whatsapp" viewBox="0 0 24 24" aria-hidden="true">' +
      '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15' +
      '-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475' +
      '-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52' +
      '.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207' +
      '-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372' +
      '-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487' +
      '.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413' +
      '.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1' +
      '-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884' +
      ' 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884' +
      'm8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24' +
      'l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0 0 20.885 3.4"/></svg>',
  };

  function renderContact() {
    var c = SITE.contact;
    var rows = [];
    if (c.email) {
      rows.push(["email", t.contactEmail, c.email,
        "mailto:" + c.email + "?subject=" + encodeURIComponent(t.contactEmailSubject)]);
    }
    if (SITE.plans && SITE.plans.length) {
      rows.push(["plans", t.contactPlans, t.contactPlansValue, "plantas.html"]);
    }
    if (c.whatsapp) {
      var wa = c.whatsapp;
      rows.push(["whatsapp", t.contactWhatsapp, wa.display || "+" + wa.number,
        "https://wa.me/" + String(wa.number).replace(/\D/g, "") +
        "?text=" + encodeURIComponent(t.contactWhatsappMessage)]);
    }
    $("#contact-list").innerHTML = rows.map(function (r) {
      return '<li><a class="contact-' + r[0] + '" href="' + escapeHtml(r[3]) + '">' +
        ICONS[r[0]] +
        '<span class="label">' + escapeHtml(r[1]) + "</span>" +
        '<span class="value">' + escapeHtml(r[2]) + "</span></a></li>";
    }).join("");
  }

  /* The YouTube player only loads once someone asks for it, so the page
     stays light and no third-party script runs before then. */
  function renderVideo() {
    var frame = $("#video-frame");
    if (frame.querySelector("iframe")) return;   // already playing — leave it be
    var id = SITE.videoId;
    var poster = SITE.videoPoster;
    frame.innerHTML =
      '<button class="video-facade" type="button" aria-label="' + escapeHtml(t.videoPlay) + '">' +
      "<picture>" +
      '<source srcset="media/full/' + poster + '.webp" type="image/webp">' +
      '<img src="media/full/' + poster + '.jpg" alt="" loading="lazy" decoding="async">' +
      "</picture>" +
      '<span class="play"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>' +
      '<span class="video-label">' + escapeHtml(t.videoPlay) + "</span></button>";

    frame.querySelector(".video-facade").addEventListener("click", function () {
      frame.innerHTML =
        '<iframe src="https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&rel=0"' +
        ' title="' + escapeHtml(t.videoTitle) + '" allow="accelerometer; autoplay; clipboard-write;' +
        ' encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>';
    });
  }

  function render() {
    applyStaticText();
    renderFacts();
    renderFilters();
    renderGrid();
    renderFeatures();
    renderContact();
    renderVideo();
    if (!$("#lightbox").hidden) showPhoto(lbIndex);
  }

  /* ----- lightbox ------------------------------------------------------ */

  var lbIndex = 0;
  var lastFocus = null;

  function showPhoto(i) {
    lbIndex = (i + visible.length) % visible.length;
    var p = visible[lbIndex];
    var img = $("#lb-img");
    img.src = "media/full/" + p.slug + ".jpg";
    img.alt = p[lang];
    $("#lb-caption").textContent = p[lang];
    $("#lb-count").textContent = (lbIndex + 1) + " / " + visible.length;

    // Warm the neighbours so arrowing through feels instant.
    [lbIndex + 1, lbIndex - 1].forEach(function (n) {
      var neighbour = visible[(n + visible.length) % visible.length];
      new Image().src = "media/full/" + neighbour.slug + ".jpg";
    });
  }

  function openLightbox(i) {
    lastFocus = document.activeElement;
    $("#lightbox").hidden = false;
    document.body.classList.add("lb-open");
    showPhoto(i);
    $("#lb-close").focus();
  }

  function closeLightbox() {
    $("#lightbox").hidden = true;
    document.body.classList.remove("lb-open");
    $("#lb-img").removeAttribute("src");   // "" would re-request the page
    if (lastFocus) lastFocus.focus();
  }

  /* ----- events -------------------------------------------------------- */

  function bind() {
    $("#lang-toggle").addEventListener("click", function () {
      setLang(lang === "en" ? "pt" : "en");
    });
    $("#lang-toggle-footer").addEventListener("click", function () {
      setLang(lang === "en" ? "pt" : "en");
    });

    $("#filters").addEventListener("click", function (e) {
      var btn = e.target.closest(".filter");
      if (!btn) return;
      activeRoom = btn.dataset.room;
      renderFilters();
      renderGrid();
    });

    $("#grid").addEventListener("click", function (e) {
      var tile = e.target.closest(".tile");
      if (tile) openLightbox(Number(tile.dataset.index));
    });

    $("#grid").addEventListener("keydown", function (e) {
      if (e.key !== "Enter" && e.key !== " ") return;
      var tile = e.target.closest(".tile");
      if (!tile) return;
      e.preventDefault();
      openLightbox(Number(tile.dataset.index));
    });

    $("#lb-close").addEventListener("click", closeLightbox);
    $("#lb-prev").addEventListener("click", function () { showPhoto(lbIndex - 1); });
    $("#lb-next").addEventListener("click", function () { showPhoto(lbIndex + 1); });

    $("#lightbox").addEventListener("click", function (e) {
      if (e.target === e.currentTarget || e.target.classList.contains("lb-figure")) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", function (e) {
      if ($("#lightbox").hidden) return;
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowRight") showPhoto(lbIndex + 1);
      else if (e.key === "ArrowLeft") showPhoto(lbIndex - 1);
    });

    // Swipe between photos on touch devices.
    var startX = null;
    var lb = $("#lightbox");
    lb.addEventListener("touchstart", function (e) {
      startX = e.changedTouches[0].clientX;
    }, { passive: true });
    lb.addEventListener("touchend", function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 50) showPhoto(lbIndex + (dx < 0 ? 1 : -1));
      startX = null;
    }, { passive: true });
  }

  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  render();
  bind();
})();
