/* ==========================================================================
   Streamly4K — interactions
   ========================================================================== */
(function () {
  "use strict";

  var C = window.S4K || {};
  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- 1. Theme ------------------------------------------------- */
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    var m = $('meta[name="theme-color"]');
    if (m) m.setAttribute("content", t === "light" ? "#ffffff" : "#080605");
  }
  var stored = safeGet("s4k-theme");
  applyTheme(stored || "dark");

  $$("[data-theme-toggle]").forEach(function (b) {
    b.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
      applyTheme(next);
      safeSet("s4k-theme", next);
    });
  });

  /* ---------- 2. Contact links ----------------------------------------- */
  function waLink(text) {
    if (!C.whatsapp) return "#";
    return "https://wa.me/" + C.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
  }
  $$("[data-wa]").forEach(function (a) {
    a.setAttribute("href", waLink(a.getAttribute("data-wa") || ""));
    a.setAttribute("target", "_blank");
    a.setAttribute("rel", "noopener");
  });
  $$("[data-mail]").forEach(function (a) { a.setAttribute("href", "mailto:" + C.email); });
  $$("[data-mail-text]").forEach(function (el) { el.textContent = C.email; });
  /* ---------- 2b. Chat launcher panel -----------------------------------
     The floating button opens a short list of reasons rather than dropping
     the visitor into an empty WhatsApp thread. Two things this buys: they
     do not have to compose the first message, and the message that arrives
     already says what they want. Built from C.chatOptions so the wording
     lives in config.js; if that list is empty the button keeps its old
     behaviour and links straight to WhatsApp.
  --------------------------------------------------------------------- */
  (function () {
    var fab = $(".wa-float");
    var opts = Array.isArray(C.chatOptions) ? C.chatOptions : [];
    if (!fab || !opts.length || !C.whatsapp) return;

    var panel = document.createElement("div");
    panel.className = "chatpop";
    panel.id = "chatpop";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-label", "Start a WhatsApp chat");
    panel.hidden = true;

    var html =
      '<div class="chatpop__hd">' +
        '<span class="chatpop__av">' + (fab.querySelector("svg") ? fab.querySelector("svg").outerHTML : "") + "</span>" +
        "<div><b>" + esc(C.brand || "Support") + "</b>" +
        '<small>Typically replies in minutes</small></div>' +
        '<button type="button" class="chatpop__x" aria-label="Close">' +
          '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" ' +
          'stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg></button>' +
      "</div>" +
      '<p class="chatpop__intro">' + esc(C.chatIntro || "What can we help you with?") + "</p>" +
      '<div class="chatpop__opts">';
    opts.forEach(function (o) {
      html += '<a class="chatpop__opt" target="_blank" rel="noopener" href="' +
              esc(waLink(o.text || o.label)) + '"><span>' + esc(o.label) + "</span>" +
              '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" ' +
              'stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
              '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>';
    });
    html += "</div>";
    panel.innerHTML = html;
    fab.parentNode.insertBefore(panel, fab);

    function esc(s) {
      return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
        return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
      });
    }

    var open = false;
    function setOpen(v) {
      open = v;
      panel.hidden = !v;
      // toggled on the next frame so the panel has a box to animate from
      requestAnimationFrame(function () { panel.classList.toggle("is-open", v); });
      fab.setAttribute("aria-expanded", String(v));
      if (v) {
        var first = panel.querySelector(".chatpop__opt");
        if (first) first.focus();
      }
    }

    fab.setAttribute("role", "button");
    fab.setAttribute("aria-expanded", "false");
    fab.setAttribute("aria-controls", "chatpop");
    fab.addEventListener("click", function (e) {
      e.preventDefault();          // the href stays as a no-JS fallback
      setOpen(!open);
    });
    panel.querySelector(".chatpop__x").addEventListener("click", function () {
      setOpen(false); fab.focus();
    });
    // picking a reason opens WhatsApp in a new tab; close behind it so the
    // page is not left with a panel hanging open when they come back
    panel.addEventListener("click", function (e) {
      if (e.target.closest(".chatpop__opt")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && open) { setOpen(false); fab.focus(); }
    });
    document.addEventListener("click", function (e) {
      if (open && !panel.contains(e.target) && !fab.contains(e.target)) setOpen(false);
    });
  })();

  // Printed form of the number, so a visitor can save it rather than only tap it.
  $$("[data-wa-text]").forEach(function (el) {
    if (C.whatsappText) el.textContent = C.whatsappText;
  });

  /* ---------- 3. Header state ------------------------------------------ */
  var header = $(".header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-stuck", window.scrollY > 12); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- 4. Mobile drawer ----------------------------------------- */
  var drawer = $("#drawer");
  function setDrawer(open) {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  $$("[data-drawer-open]").forEach(function (b) { b.addEventListener("click", function () { setDrawer(true); }); });
  $$("[data-drawer-close]").forEach(function (b) { b.addEventListener("click", function () { setDrawer(false); }); });
  if (drawer) $$("a", drawer).forEach(function (a) { a.addEventListener("click", function () { setDrawer(false); }); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") setDrawer(false); });

  /* ---------- 5. Accordions -------------------------------------------- */
  $$(".acc").forEach(function (acc) {
    $$(".acc__q", acc).forEach(function (q) {
      q.addEventListener("click", function () {
        var item = q.closest(".acc__item");
        var open = item.classList.contains("is-open");
        $$(".acc__item", acc).forEach(function (i) { i.classList.remove("is-open"); });
        if (!open) item.classList.add("is-open");
        q.setAttribute("aria-expanded", String(!open));
      });
    });
  });

  /* ---------- 6. Reveal on scroll -------------------------------------- */
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: .08 });
    $$(".reveal").forEach(function (el) { io.observe(el); });
  } else {
    $$(".reveal").forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- 7. Marquee duplication ----------------------------------- */
  $$(".marquee__track").forEach(function (track) {
    if (track.dataset.cloned) return;
    track.innerHTML += track.innerHTML;
    track.dataset.cloned = "1";
  });

  /* ---------- 8. Pricing builder --------------------------------------- */
  var money = function (n) { return C.currency + n.toFixed(2); };
  var planById = function (id) {
    for (var i = 0; i < C.plans.length; i++) if (C.plans[i].id === id) return C.plans[i];
    return C.plans[C.plans.length - 1];
  };

  function computeTotal(plan, devices) {
    return plan.price * (1 + (devices - 1) * C.extraRate);
  }

  var state = { plan: C.defaultPlan, devices: 1 };

  function orderMessage() {
    var p = planById(state.plan);
    var total = computeTotal(p, state.devices);
    return "Hi " + C.brand + "! I'd like to order:\n" +
           "• Plan: " + p.name + " (" + p.tag + ")\n" +
           "• Devices: " + state.devices + "\n" +
           "• Total: " + money(total) + "\n\n" +
           "Please send me the payment details.";
  }

  function renderBuilder() {
    var p = planById(state.plan);
    var total = computeTotal(p, state.devices);
    var perMonth = total / p.months;

    $$("[data-term]").forEach(function (el) {
      el.classList.toggle("is-on", el.getAttribute("data-term") === state.plan);
      el.setAttribute("aria-pressed", String(el.getAttribute("data-term") === state.plan));
    });
    $$("[data-out-devices]").forEach(function (el) {
      el.textContent = state.devices + (state.devices === 1 ? " device" : " devices");
    });
    $$("[data-out-total]").forEach(function (el) { el.textContent = money(total); });
    $$("[data-out-permonth]").forEach(function (el) { el.textContent = "≈ " + money(perMonth) + " / month"; });
    // compact form for the sticky bar, where the long one wraps
    $$("[data-out-permonth-c]").forEach(function (el) { el.textContent = "≈ " + money(perMonth) + "/mo"; });
    $$("[data-out-summary]").forEach(function (el) {
      el.textContent = p.name + " · " + state.devices + (state.devices === 1 ? " device" : " devices");
    });
    $$("[data-out-screens]").forEach(function (el) {
      el.textContent = state.devices === 1
        ? "Watch on one screen at a time"
        : "Watch on " + state.devices + " screens at the same time";
    });
    var minus = $("[data-dev='-1']"), plus = $("[data-dev='1']");
    if (minus) minus.disabled = state.devices <= 1;
    if (plus)  plus.disabled  = state.devices >= (C.maxDevices || 5);

    $$("[data-order-cta]").forEach(function (a) { a.setAttribute("href", waLink(orderMessage())); });
  }

  $$("[data-term]").forEach(function (el) {
    el.addEventListener("click", function () { state.plan = el.getAttribute("data-term"); renderBuilder(); });
  });
  $$("[data-dev]").forEach(function (b) {
    b.addEventListener("click", function () {
      var d = state.devices + parseInt(b.getAttribute("data-dev"), 10);
      state.devices = Math.min(Math.max(d, 1), C.maxDevices || 5);
      renderBuilder();
    });
  });

  /* Fill static plan prices anywhere on the page */
  $$("[data-plan-price]").forEach(function (el) {
    el.textContent = money(planById(el.getAttribute("data-plan-price")).price);
  });
  $$("[data-plan-permonth]").forEach(function (el) {
    var p = planById(el.getAttribute("data-plan-permonth"));
    el.textContent = money(p.price / p.months) + " / month";
  });

  /* The sticky bar's "Order now". On a page that carries the invoice form
     it opens that instead of jumping to WhatsApp, so the order is captured
     with an email address first. The href is left as the WhatsApp link, so
     on a page without the form — and with JS off — it still works. */
  /* On a page with no builder, renderBuilder never runs, so the bar's link
     was left at the markup's placeholder "#" — the button looked live and
     did nothing. Those pages send people to the plans instead. */
  if (!$("[data-term]")) {
    $$("[data-order-cta]").forEach(function (a) { a.setAttribute("href", "/pricing#pricing"); });
  }

  $$("[data-order-cta]").forEach(function (a) {
    a.addEventListener("click", function (ev) {
      var open = $("[data-checkout-open]");
      if (!open) return;                    /* no form here: follow the href */
      ev.preventDefault();
      var anchor = $("#pricing") || $(".wizard");
      if (anchor) anchor.scrollIntoView({ behavior: "smooth", block: "start" });
      setTimeout(function () { open.click(); }, 280);
    });
  });

  /* The three plan cards on /pricing. "Choose 12 Months" should not merely
     scroll to the builder and leave the person to pick the same term a
     second time: it selects that term and opens the invoice form, which is
     the next thing they were going to do anyway.

     The panel is opened by clicking the builder's own "Order now" button
     rather than by calling into the checkout module — that keeps one entry
     point to the panel, so focus handling and the mobile scroll stay in
     the place that owns them. */
  $$("[data-pick]").forEach(function (a) {
    a.addEventListener("click", function () {
      var id = a.getAttribute("data-pick");
      if (!id) return;
      state.plan = id;
      renderBuilder();
      var open = $("[data-checkout-open]");
      /* after the anchor's own jump to #pricing, so the panel opens in view */
      if (open) setTimeout(function () { open.click(); }, 80);
    });
  });

  if ($("[data-term]")) renderBuilder();

  /* ---------- 9. Sticky order bar -------------------------------------- */
  var bar = $(".orderbar");
  if (bar) {
    var anchor = $("#pricing") || $(".builder");
    var toggleBar = function () {
      var past = anchor ? (anchor.getBoundingClientRect().top < -80) : (window.scrollY > 900);
      var atEnd = (window.innerHeight + window.scrollY) > (document.body.offsetHeight - 260);
      bar.classList.toggle("is-on", past && !atEnd);
    };
    toggleBar();
    window.addEventListener("scroll", toggleBar, { passive: true });
  }

  /* ---------- 10. Rating badge (only if real) --------------------------- */
  var R = C.rating || {};
  // A score only counts as publishable when show is on AND both figures are
  // actually filled in — a stray `show: true` must never print "/5" on its own.
  var hasScore = !!(R.show && String(R.score).trim() && String(R.count).trim());

  if (!hasScore) {
    $$("[data-rating]").forEach(function (el) { el.remove(); });
  } else {
    $$("[data-rating-score]").forEach(function (el) { el.textContent = R.score; });
    $$("[data-rating-count]").forEach(function (el) { el.textContent = R.count + " reviews"; });
    $$("[data-rating-platform]").forEach(function (el) { el.textContent = R.platform; });
    $$("[data-rating-link]").forEach(function (el) { el.setAttribute("href", R.url || "#"); });
  }

  /* ---------- 10b. Trustpilot slot --------------------------------------
     Invitation until there is a verified score; the score once there is.
     With no URL configured at all the slot removes itself rather than
     shipping a button that goes nowhere. */
  $$(".tp").forEach(function (slot) {
    var url = (R.url || "").trim();
    if (!url && !hasScore) { slot.remove(); return; }

    var link = slot.querySelector("[data-tp-url]");
    if (link && url) link.setAttribute("href", url);

    /* Trustpilot's own mark, when the official file has been installed.
       We do not draw their logo ourselves — their brand guidelines require
       the asset they publish, and an approximation would be both wrong and
       not permitted. Drop the file in and set rating.logo to its path. */
    var markSrc = (R.logo || "").trim();
    var mark = slot.querySelector("[data-tp-mark]");
    if (mark && markSrc) {
      mark.addEventListener("load", function () {
        mark.hidden = false;
        var star = slot.querySelector(".tp__star");
        if (star) star.hidden = true;                 // the asset carries its own star
        var word = slot.querySelector("[data-tp-rated] strong");
        if (word) word.hidden = true;                 // and its own wordmark
      });
      mark.addEventListener("error", function () { mark.remove(); });
      mark.setAttribute("alt", R.platform || "Trustpilot");
      mark.src = markSrc;
    }

    if (hasScore) {
      var rated = slot.querySelector("[data-tp-rated]");
      var score = slot.querySelector("[data-tp-score]");
      if (rated) rated.hidden = true;
      if (score) score.hidden = false;
      if (link) {
        link.setAttribute("aria-label",
          R.score + " out of 5 on " + (R.platform || "Trustpilot") +
          ", " + R.count + " reviews");
      }
      // Fill only as many stars as the score earns — five gold stars beside
      // a 3.4 is the kind of detail a regulator reads as deceptive.
      var stars = slot.querySelectorAll("[data-tp-stars] svg");
      var filled = Math.round(parseFloat(R.score) || 0);
      Array.prototype.forEach.call(stars, function (s, i) {
        if (i >= filled) s.style.opacity = ".28";
      });
    }
  });

  /* ---------- 11. Year in footer ---------------------------------------- */
  $$("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });

  /* ---------- 12. Hero poster wall --------------------------------------
     Builds the drifting backdrop behind the hero.

       1. C.wallImages  — real poster art (TMDB image CDN). Preferred.
       2. C.wallFallback — the locally generated tiles in /assets/img/wall/,
          used per-image whenever a poster fails to load (CDN down, an
          ad/content blocker, an offline preview).
       3. A procedural gradient tile, if even the local file is missing.

     Degrading one tile at a time means a blocked CDN dulls the backdrop
     instead of emptying it.
     ---------------------------------------------------------------------- */
  var wallGrid = $("#wallgrid");
  if (wallGrid) {
    var imgs = C.wallImages || [];
    var fallbacks = C.wallFallback || [];

    /* Tile size is driven by a target width rather than a fixed column
       count, so the wall stays a wall of SMALL posters at any viewport —
       and the row count is measured off the (now much taller) hero so the
       columns always overflow it and the drift never exposes a gap. */
    var GAP = 6;
    function layout() {
      var narrow = window.matchMedia("(max-width: 760px)").matches;
      var target = narrow ? 76 : 128;               // desired tile width, px
      var w = wallGrid.offsetWidth || window.innerWidth * 1.24;
      var h = wallGrid.offsetHeight || window.innerHeight * 1.4;
      var cols = Math.max(4, Math.round((w + GAP) / (target + GAP)));
      var tileH = ((w - GAP * (cols - 1)) / cols) * 1.5;
      // +2 rows of slack: the column must overrun the hero for the loop to
      // stay seamless while the duplicated half scrolls through.
      var per = Math.max(4, Math.ceil(h / (tileH + GAP)) + 2);
      return { cols: cols, per: per };
    }

    var L = layout();
    var COLS = L.cols, PER = L.per;

    var seed = 20260921;
    function rnd() { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; }

    // Deterministic shuffle: consecutive tiles in a column shouldn't read as
    // the API's popularity order, and the same films shouldn't stack up in
    // the duplicated half of each column.
    var order = imgs.map(function (_, i) { return i; });
    for (var s = order.length - 1; s > 0; s--) {
      var j = Math.floor(rnd() * (s + 1));
      var tmp = order[s]; order[s] = order[j]; order[j] = tmp;
    }

    function paintGradient(el) {
      var h = Math.round(rnd() * 50);              // warm-neutral hues
      var a = Math.round(120 + rnd() * 120);       // gradient angle
      var lo = 4 + rnd() * 16;
      var hi = lo + 16 + rnd() * 40;
      el.style.setProperty("--tile",
        "radial-gradient(130% 85% at " + (18 + rnd() * 64).toFixed(0) + "% " +
        (8 + rnd() * 42).toFixed(0) + "%, hsl(" + h + " 32% " + (hi + 10).toFixed(0) + "%), transparent 62%)," +
        "linear-gradient(" + a + "deg, hsl(" + h + " 26% " + hi.toFixed(0) + "%), hsl(" +
        ((h + 35) % 360) + " 30% " + lo.toFixed(0) + "%))");
    }

    function makeTile(i) {
      var el = document.createElement("div");
      el.className = "walltile";
      var src = imgs.length ? imgs[order[i % order.length]]
              : (fallbacks.length ? fallbacks[i % fallbacks.length] : "");
      if (!src) { paintGradient(el); return el; }

      var im = document.createElement("img");
      im.alt = "";
      im.loading = "lazy";
      im.decoding = "async";
      // Poster art is cross-origin; keep referrers off the request.
      im.referrerPolicy = "no-referrer";
      im.addEventListener("error", function () {
        if (im.dataset.fell) {                    // local tile failed too
          im.remove();
          el.classList.remove("walltile--art");
          paintGradient(el);
          return;
        }
        im.dataset.fell = "1";
        if (fallbacks.length) {
          el.classList.remove("walltile--art");
          im.src = fallbacks[i % fallbacks.length];
        } else {
          im.remove();
          el.classList.remove("walltile--art");
          paintGradient(el);
        }
        // If every poster failed, drop the poster grading too, so the local
        // tiles keep their own warm treatment instead of going flat grey.
        if (!wallGrid.querySelector(".walltile--art")) {
          wallGrid.classList.remove("wallgrid--art");
        }
      });
      if (imgs.length) el.classList.add("walltile--art");
      im.src = src;
      el.appendChild(im);
      return el;
    }

    var frag = document.createDocumentFragment();
    var n = 0;
    for (var c = 0; c < COLS; c++) {
      var col = document.createElement("div");
      col.className = "wallcol" + (c % 2 ? " wallcol--rev" : "");
      col.style.setProperty("--dur", (64 + (c % 4) * 11) + "s");
      var idx = [];
      for (var t = 0; t < PER; t++) idx.push(n++);
      // Built twice rather than cloned, so every copy keeps its own error
      // handler — a cloneNode() duplicate would silently show a broken image.
      idx.forEach(function (i) { col.appendChild(makeTile(i)); });
      idx.forEach(function (i) { col.appendChild(makeTile(i)); });
      frag.appendChild(col);
    }
    wallGrid.appendChild(frag);
    if (imgs.length) wallGrid.classList.add("wallgrid--art");

    // Rebuild only when the viewport change actually alters the grid shape —
    // a phone's address bar collapsing must not restart every animation.
    var rt;
    window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        var next = layout();
        if (next.cols === COLS && next.per === PER) return;
        COLS = next.cols; PER = next.per;
        seed = 20260921;
        wallGrid.textContent = "";
        wallGrid.classList.remove("wallgrid--art");
        var f2 = document.createDocumentFragment(), m = 0;
        for (var k = 0; k < COLS; k++) {
          var c2 = document.createElement("div");
          c2.className = "wallcol" + (k % 2 ? " wallcol--rev" : "");
          c2.style.setProperty("--dur", (64 + (k % 4) * 11) + "s");
          var ix = [];
          for (var q = 0; q < PER; q++) ix.push(m++);
          ix.forEach(function (i) { c2.appendChild(makeTile(i)); });
          ix.forEach(function (i) { c2.appendChild(makeTile(i)); });
          f2.appendChild(c2);
        }
        wallGrid.appendChild(f2);
        if (imgs.length) wallGrid.classList.add("wallgrid--art");
      }, 220);
    });
  }

  /* ---------- 12c. Film rows --------------------------------------------
     Each track holds its films twice, so the 50% translate in the keyframes
     loops seamlessly. Duration is derived from the measured width of one
     set, so both rows travel at the same pixels/second even though they
     hold different numbers of films and run in opposite directions.
     ---------------------------------------------------------------------- */
  var frows = $$("[data-frow]");
  if (frows.length) {
    var ROW_PX_PER_SEC = 26;

    function sizeRow(track) {
      var gap = parseFloat(getComputedStyle(track).gap) || 0;
      var kids = track.children, half = kids.length / 2, w = 0;
      for (var i = 0; i < half; i++) w += kids[i].getBoundingClientRect().width + gap;
      if (!w) return;
      track.style.setProperty("--row-dur", Math.round(w / ROW_PX_PER_SEC) + "s");
      // share the real card width so the second row's half-card offset lands
      if (kids[0]) {
        track.style.setProperty("--fcard-measured",
          Math.round(kids[0].getBoundingClientRect().width) + "px");
      }
    }
    frows.forEach(sizeRow);

    var frt;
    window.addEventListener("resize", function () {
      clearTimeout(frt);
      frt = setTimeout(function () { frows.forEach(sizeRow); }, 220);
    });
  }

  /* ---------- 12a. Collapsing subscription stack ------------------------
     Loops on a 3s cycle: the fan holds briefly, folds away card by card,
     the single card sits for a beat, then everything springs back.

     Two things keep it from being a nuisance: it only runs while the stack
     is actually on screen (an interval animating an invisible element is
     pure battery drain), and prefers-reduced-motion skips the loop entirely
     and just shows the resolved state.
     ---------------------------------------------------------------------- */
  var stackFx = $("[data-stack]");
  if (stackFx) {
    var CYCLE = 3000;      // full loop, ms
    var HOLD  = 1000;      // list fully settled and readable before it strikes
    var nEl   = $("[data-stack-n]", stackFx);
    var wEl   = $("[data-stack-w]", stackFx);
    var full  = nEl ? nEl.textContent : "6";
    var calm  = window.matchMedia("(prefers-reduced-motion: reduce)");
    var tick, hold, loop;

    var rowsEl = $(".srows", stackFx);
    var usRow  = $(".srow--us", stackFx);

    // How far the list must rise so the surviving row ends up centred.
    // Remeasured on resize because row heights are fluid.
    function measure() {
      if (!rowsEl || !usRow) return;
      var listH = rowsEl.getBoundingClientRect().height;
      var usH   = usRow.getBoundingClientRect().height;
      rowsEl.style.setProperty("--shift", Math.round(-(listH - usH) / 2) + "px");
    }
    measure();
    var mrt;
    window.addEventListener("resize", function () {
      clearTimeout(mrt);
      mrt = setTimeout(function () {
        stackFx.classList.remove("is-done");
        rowsEl && rowsEl.style.setProperty("--shift", "0px");
        requestAnimationFrame(measure);
      }, 200);
    });

    function collapse() {
      stackFx.classList.add("is-done");
      if (nEl) nEl.textContent = "1";
      if (wEl) wEl.textContent = "subscription";
    }
    function restore() {
      stackFx.classList.remove("is-done");
      if (nEl) nEl.textContent = full;
      if (wEl) wEl.textContent = "subscriptions";
    }

    function cycle() {
      restore();
      clearTimeout(hold);
      hold = setTimeout(collapse, HOLD);
    }

    function start() {
      if (loop) return;
      if (calm.matches) { collapse(); return; }
      cycle();
      loop = setInterval(cycle, CYCLE);
    }
    function stop() {
      clearInterval(loop); clearTimeout(hold); clearTimeout(tick);
      loop = null;
    }

    if ("IntersectionObserver" in window) {
      var sio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { e.isIntersecting ? start() : stop(); });
      }, { threshold: .3 });
      sio.observe(stackFx);
    } else {
      start();
    }

    // a backgrounded tab throttles timers; resync rather than drift
    document.addEventListener("visibilitychange", function () {
      if (document.hidden) stop();
      else if (stackFx.getBoundingClientRect().top < window.innerHeight) start();
    });
  }

  /* ---------- 12b. Film grid backdrop -----------------------------------
     The poster wash behind the film grid. Same source as the hero wall, but
     the tiles are large and soft — it is scenery, and the veil above it does
     the work of keeping the cards readable.
     ---------------------------------------------------------------------- */
  /* The reviews header uses the same poster wash. Same builder, different
     box — it is handled by the loop below so there is one code path, not
     two that drift apart. */
  ["railwall", "rvwall", "rvshowwall"].forEach(function (wallId) {
  var railWall = document.getElementById(wallId);
  if (railWall) {
    /* Every wall now shows the real poster art, the reviews bands included.
       A tile that fails to load falls back to one of our own generated
       posters instead of removing itself — a hole in a wall that is mostly
       background reads as a broken page. */
    var wfall = C.wallFallback || [];
    var wsrc = (C.wallImages && C.wallImages.length) ? C.wallImages : wfall;
    if (wsrc.length) {
      // Offset the start so this wall never mirrors the hero's first column.
      var skew = Math.floor(wsrc.length / 3);
      var WW = railWall.offsetWidth || window.innerWidth * 1.16;
      var WH = railWall.offsetHeight || 600;
      var WG = 8;
      var wcols = Math.max(4, Math.round((WW + WG) / (210 + WG)));
      var wtileH = ((WW - WG * (wcols - 1)) / wcols) * 1.5;
      var wper = Math.max(2, Math.ceil(WH / (wtileH + WG)) + 1);
      var wfrag = document.createDocumentFragment(), wn = skew;
      for (var wc = 0; wc < wcols; wc++) {
        var wcol = document.createElement("div");
        wcol.className = "wallcol" + (wc % 2 ? " wallcol--rev" : "");
        wcol.style.setProperty("--dur", (96 + (wc % 4) * 15) + "s");
        var wset = [];
        for (var wt = 0; wt < wper; wt++) wset.push(wn++);
        for (var wpass = 0; wpass < 2; wpass++) {
          wset.forEach(function (i) {
            var tile = document.createElement("div");
            tile.className = "walltile walltile--art";
            var im = document.createElement("img");
            im.alt = ""; im.loading = "lazy"; im.decoding = "async";
            /* Posters are 2:3. Stating that reserves the box before the file
               arrives, so a wall of 400 lazy images cannot shift the page
               underneath someone as it fills in. */
            im.width = 185; im.height = 278;
            im.referrerPolicy = "no-referrer";
            (function (tileEl, imgEl, idx) {
              var tried = false;
              imgEl.addEventListener("error", function () {
                if (!tried && wfall.length && wsrc !== wfall) {
                  tried = true;
                  imgEl.src = wfall[idx % wfall.length];
                  return;
                }
                tileEl.remove();
              });
            })(tile, im, i);
            im.src = wsrc[i % wsrc.length];
            tile.appendChild(im);
            wcol.appendChild(tile);
          });
        }
        wfrag.appendChild(wcol);
      }
      railWall.appendChild(wfrag);
    }
  }
  });

  /* ---------- 12d. Checkout (right column of the order card) ------------
     "Order now" swaps the right column from the includes panel to the
     invoice form; "Back" swaps it back. No modal, so the plan and price on
     the left stay visible the whole time.

     The WhatsApp hand-off is NOT conditional on the mail succeeding: if the
     endpoint is missing, slow or erroring, the order still reaches you
     through the chat. Losing an order to a fetch failure would be the worst
     outcome here.
  --------------------------------------------------------------------- */
  (function () {
    var card = $(".wizcols");
    if (!card) return;

    var incl   = $('[data-side="incl"]', card);
    var side   = $('[data-side="cko"]', card);
    var form   = $("[data-checkout-form]", card);
    var done   = $("[data-checkout-done]", card);
    var mail   = $("#cko-mail", card);
    var phone  = $("#cko-phone", card);
    var dial   = $("#cko-dial", card);
    var note   = $("[data-dial-note]", card);
    var submit = $(".cko__submit", card);
    var O = C.order || {};
    if (!side || !form) return;

    /* ---- how mail gets sent ----------------------------------------------
       EmailJS runs in the browser, so it works on a local file and needs no
       deployment — that is the quickest way to get email working. The
       serverless function is the alternative and keeps the key off the page.
       Whichever is configured wins; if neither is, sending is skipped and
       the order still goes to WhatsApp.
    ------------------------------------------------------------------- */
    var EJ = O.emailjs || {};
    var useEmailJS = !!(EJ.publicKey && EJ.serviceId && EJ.templateOrder);
    var useFormSubmit = !useEmailJS && !!O.formsubmit;
    var canMail = useEmailJS || useFormSubmit || !!O.api;
    var ejReady = null;

    /* Why no email arrived — printed to the console, because a silent
       fallback is impossible to debug. Opening the page as a file gives it
       the origin "null", which every mail API rejects; it has to be served
       over http(s), even just localhost. */
    var isFile = location.protocol === "file:";
    function why(extra) {
      if (!window.console || !console.warn) return;
      var lines = ["[Streamly4K] the order went through, but no email was sent."];
      if (isFile) {
        lines.push("  CAUSE: this page is open as a file (" + location.protocol + "), so its origin is 'null'.");
        lines.push("  Mail services reject that. Serve the folder instead:");
        lines.push("      python3 -m http.server 8000");
        lines.push("  then open http://localhost:8000");
      } else if (useFormSubmit) {
        lines.push("  Using FormSubmit -> " + O.formsubmit);
        lines.push("  If this is the first order, FormSubmit has emailed that address a");
        lines.push("  confirmation link. Nothing is delivered until you click it once.");
        lines.push("  If that inbox does not exist, change `formsubmit` in config.js.");
      } else if (useEmailJS) {
        lines.push("  Using EmailJS - check the ids in config.js and the EmailJS dashboard.");
      } else if (O.api) {
        lines.push("  Using " + O.api + " - open it in a browser; 404 means it is not deployed.");
      } else {
        lines.push("  Nothing is configured. See EMAIL-SETUP.md.");
      }
      if (extra) lines.push("  detail: " + extra);
      console.warn(lines.join("\n"));
    }

    function loadEmailJS() {
      if (ejReady) return ejReady;
      ejReady = new Promise(function (resolve, reject) {
        if (window.emailjs) { resolve(window.emailjs); return; }
        var sc = document.createElement("script");
        sc.src = "https://cdn.jsdelivr.net/npm/@emailjs/browser@4/dist/email.min.js";
        sc.onload = function () {
          try { window.emailjs.init({ publicKey: EJ.publicKey }); resolve(window.emailjs); }
          catch (e) { reject(e); }
        };
        sc.onerror = function () { reject(new Error("emailjs script failed")); };
        document.head.appendChild(sc);
      });
      return ejReady;
    }

    /* One flat object; EmailJS templates read these as {{ref}}, {{plan}} … */
    function vars(d, toEmail) {
      return {
        ref: d.ref, plan: d.plan, total: d.total, per_month: d.perMonth,
        customer_email: d.email, customer_phone: d.phone || "not entered",
        page: d.page || "", brand: C.brand || "",
        whatsapp: C.whatsapp ? "https://wa.me/" + C.whatsapp : "",
        placed_at: new Date().toLocaleString(),
        to_email: toEmail || C.email
      };
    }

    /* Resolves true when at least the message to YOU got through. */
    function sendMail(d, kind) {
      if (useEmailJS) {
        return loadEmailJS().then(function (ej) {
          if (kind === "abandoned") {
            if (!EJ.templateAbandoned) return false;
            return ej.send(EJ.serviceId, EJ.templateAbandoned, vars(d, C.email)).then(function () { return true; });
          }
          return ej.send(EJ.serviceId, EJ.templateOrder, vars(d, C.email)).then(function () {
            /* the customer copy is best-effort — never block on it */
            if (EJ.templateCustomer) {
              ej.send(EJ.serviceId, EJ.templateCustomer, vars(d, d.email)).catch(function () {});
            }
            return true;
          });
        }).catch(function () { return false; });
      }
      if (useFormSubmit) {
        /* FormSubmit needs no key and no account. It mails `formsubmit` the
           order, and `_autoresponse` sends the customer their copy — so one
           request covers both. The abandoned notice deliberately omits the
           autoresponse, because the customer must not be mailed about an
           order they did not place.

           The first submission to a new address triggers a one-off
           confirmation link; until that is clicked nothing is delivered. */
        var f = {
          _subject: kind === "abandoned"
            ? "Abandoned checkout - " + d.email
            : "New order " + d.ref + " - " + d.total + " " + d.plan,
          _template: "table",
          _captcha: "false",
          Reference: d.ref,
          Plan: d.plan,
          Total: d.total,
          "Per month": d.perMonth,
          Email: d.email,
          Phone: d.phone || "not entered",
          Page: d.page || "",
          Placed: new Date().toLocaleString()
        };
        if (kind === "abandoned") {
          f._subject = "Abandoned checkout - " + d.email;
          f.Status = "LEFT WITHOUT ORDERING - nothing was sent to them";
        } else {
          /* the field named `email` is the one FormSubmit auto-replies to */
          f.email = d.email;
          if (O.autoReply) f._autoresponse = O.autoReply;
        }
        return fetch("https://formsubmit.co/ajax/" + encodeURIComponent(O.formsubmit), {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify(f)
        }).then(function (r) { return r.ok; }).catch(function () { return false; });
      }

      if (!O.api) return Promise.resolve(false);
      return fetch(O.api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(kind === "abandoned" ? Object.assign({ type: "abandoned" }, d) : d)
      }).then(function (r) { return r.ok; }).catch(function () { return false; });
    }

    /* dial codes from config */
    var codes = Array.isArray(O.dialCodes) ? O.dialCodes
              : [{ code: "US", dial: "+1", label: "United States" }];
    codes.forEach(function (c2) {
      var o = document.createElement("option");
      o.value = c2.dial; o.dataset.label = c2.label; o.dataset.code = c2.code;
      /* The open list shows the country name so it can be found among 240
         entries (and so type-to-search matches "morocco", not just "MA").
         The closed control is re-labelled to the short form below, because
         a full name would blow out the field width. */
      o.textContent = c2.label + " (" + c2.dial + ")";
      if (c2.code === (O.defaultDial || "US")) o.selected = true;
      dial.appendChild(o);
    });
    /* A <select> shows the selected option's own text when closed, so to get
       a narrow "US +1" chip AND findable full names in the list, the chosen
       option is relabelled short while it is selected and restored when it
       is not. */
    var shortened = null;
    function syncNote() {
      var o = dial.options[dial.selectedIndex];
      if (!o) return;
      if (shortened && shortened !== o) {
        shortened.textContent = shortened.dataset.label + " (" + shortened.value + ")";
      }
      o.textContent = o.dataset.code + " " + o.value;
      shortened = o;
      if (note) note.textContent = o.dataset.label + " (" + o.value +
        ") — change it above if you're elsewhere.";
    }
    /* restore the long label while the list is open so it can be read */
    dial.addEventListener("mousedown", function () {
      if (shortened) shortened.textContent = shortened.dataset.label + " (" + shortened.value + ")";
    });
    dial.addEventListener("blur", syncNote);
    dial.addEventListener("change", syncNote); syncNote();

    /* ---- swap the column ---- */
    function show(which) {
      var toCko = which === "cko";
      incl.hidden = toCko;
      side.hidden = !toCko;
      if (toCko) {
        /* on a phone the columns are stacked, so bring it into view */
        if (window.matchMedia("(max-width: 900px)").matches) {
          side.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        setTimeout(function () { mail.focus({ preventScroll: true }); }, 60);
      }
    }
    $$("[data-checkout-open]").forEach(function (b) {
      b.addEventListener("click", function () { show("cko"); });
    });
    $$("[data-checkout-close]", card).forEach(function (b) {
      b.addEventListener("click", function () {
        show("incl");
        var back = $("[data-checkout-open]");
        if (back) back.focus({ preventScroll: true });
      });
    });

    /* ---- validation ---- */
    function err(name, msg) {
      var el = $('[data-err-for="' + name + '"]', card);
      if (!el) return;
      el.textContent = msg || ""; el.hidden = !msg;
    }
    function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
    function digits(v) { return (v || "").replace(/\D/g, ""); }

    /* ---- abandoned checkout -------------------------------------------
       Someone types a valid email, then leaves without pressing Place
       order. One ping goes out with what they had chosen so you can follow
       up. Fired on whichever comes first: the tab being hidden/closed, or
       `delayMs` of sitting idle.

       Guards, because the worst version of this feature is one that mails
       you five times about the same person:
         * only once per browser session, keyed on the email
         * never after the order actually goes through
         * never with an incomplete email
       sendBeacon is used for the leave case — a normal fetch is killed
       when the page unloads, so the ping would simply be lost.
    ------------------------------------------------------------------ */
    var placed = false;
    var idleTimer = null;
    var A = O.abandon || {};

    function abandonKey(mailValue) { return "s4k-ab-" + mailValue.toLowerCase(); }
    function alreadySent(mailValue) {
      try { return sessionStorage.getItem(abandonKey(mailValue)) === "1"; }
      catch (e) { return false; }
    }
    function markSent(mailValue) {
      try { sessionStorage.setItem(abandonKey(mailValue), "1"); } catch (e) {}
    }

    function pingAbandon(useBeacon) {
      if (!A.enabled || placed || !canMail) return;
      if (side.hidden) return;                    /* panel never opened */
      var v = mail.value.trim();
      if (!validEmail(v) || alreadySent(v)) return;
      markSent(v);

      var body = JSON.stringify({
        type: "abandoned",
        ref: "AB-" + Date.now().toString(36).toUpperCase().slice(-5),
        email: v,
        phone: digits(phone.value) ? dial.value + " " + phone.value.trim() : "",
        plan: (($("[data-out-summary]") || {}).textContent || "").trim(),
        total: (($("[data-out-total]") || {}).textContent || "").trim(),
        perMonth: (($("[data-out-permonth]") || {}).textContent || "").trim(),
        page: location.pathname
      });

      if (useEmailJS || useFormSubmit) {
        /* Both of these are ordinary fetches to a third party, so they
           cannot use sendBeacon's endpoint-only form; keepalive inside
           sendMail is what carries them through an unload. */
        sendMail(JSON.parse(body), "abandoned");
      } else if (useBeacon && navigator.sendBeacon) {
        /* a Blob so it arrives as JSON; a bare string posts as text/plain */
        navigator.sendBeacon(O.api, new Blob([body], { type: "application/json" }));
      } else {
        fetch(O.api, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: body,
          keepalive: true
        }).catch(function () {});
      }
    }

    function armIdle() {
      clearTimeout(idleTimer);
      if (!A.enabled || placed) return;
      idleTimer = setTimeout(function () {
        /* Still typing in the panel is not abandoning it. Without this, a
           buyer who pauses to go and find their phone generates an
           "abandoned" alert and then completes the order a minute later —
           two emails about one person. */
        if (side.contains(document.activeElement)) { armIdle(); return; }
        pingAbandon(false);
      }, A.delayMs || 60000);
    }
    [mail, phone, dial].forEach(function (el) {
      el.addEventListener("input", armIdle);
      el.addEventListener("change", armIdle);
    });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") pingAbandon(true);
    });
    window.addEventListener("pagehide", function () { pingAbandon(true); });

    /* ---- submit ---- */
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var okMail = validEmail(mail.value.trim());
      var okTel  = digits(phone.value).length >= 6;
      err("email", okMail ? "" : "Enter an email we can send the invoice to.");
      err("phone", okTel ? "" : "Enter a phone number we can reach you on.");
      mail.classList.toggle("is-bad", !okMail);
      phone.classList.toggle("is-bad", !okTel);
      if (!okMail) { mail.focus(); return; }
      if (!okTel) { phone.focus(); return; }

      var ref = "S4K-" + Date.now().toString(36).toUpperCase().slice(-5) +
                "-" + Math.random().toString(36).slice(2, 5).toUpperCase();
      var payload = {
        ref: ref,
        email: mail.value.trim(),
        phone: dial.value + " " + phone.value.trim(),
        plan: (($("[data-out-summary]") || {}).textContent || "").trim(),
        total: (($("[data-out-total]") || {}).textContent || "").trim(),
        perMonth: (($("[data-out-permonth]") || {}).textContent || "").trim(),
        page: location.pathname
      };
      var waHref = waLink(
        "Hi " + C.brand + "! I just placed order " + ref + ".\n" +
        "• Plan: " + payload.plan + "\n" +
        "• Total: " + payload.total + "\n" +
        "• Email: " + payload.email
      );

      submit.disabled = true;
      $("[data-cko-label]", card).textContent = "Sending…";

      function finish(emailed) {
        placed = true;                 /* stops any abandoned-cart ping */
        clearTimeout(idleTimer);
        form.hidden = true;
        done.hidden = false;
        $("[data-cko-ref]", card).textContent = ref;
        $("[data-cko-wa]", card).setAttribute("href", waHref);
        if (!emailed) {
          $("[data-cko-done-msg]", card).textContent =
            "We have your order. Continue on WhatsApp and we will confirm it there.";
        }
        /* open the chat for them; the button below stays as a fallback if
           the browser blocks the popup */
        window.open(waHref, "_blank", "noopener");
      }

      if (!canMail) { finish(false); return; }

      var timed = false;
      var timer = setTimeout(function () { timed = true; finish(false); }, 8000);
      sendMail(payload, "order").then(function (ok) {
        if (timed) return;
        clearTimeout(timer);
        if (!ok) why();
        finish(ok);
      });
    });
  })();

  /* ---------- 12e. Free-trial form (on /free-trial) ---------------------
     Two fields, posted to the same endpoint the checkout uses with
     type:"trial". The WhatsApp hand-off never waits on the network: if the
     endpoint is slow or missing they still reach the chat, which is the
     part that gets you the customer.
  --------------------------------------------------------------------- */
  (function () {
    var form = $("#trialform");
    if (!form) return;

    var O      = C.order || {};
    var done   = $("#trialdone");
    var mail   = $("[name=email]", form);
    var dial   = $("[name=dial]", form);
    var phone  = $("[name=phone]", form);
    var errBox = $("[data-terr]", form);
    var submit = $("[data-tgo]", form);

    /* the same dial codes the checkout uses */
    var codes = Array.isArray(O.dialCodes) && O.dialCodes.length
      ? O.dialCodes : [{ code: "US", dial: "+1", label: "United States" }];
    codes.forEach(function (c2) {
      var o = document.createElement("option");
      o.value = c2.dial;
      o.textContent = c2.label + " (" + c2.dial + ")";
      o.dataset.full  = c2.label + " (" + c2.dial + ")";
      o.dataset.short = c2.code + " " + c2.dial;
      dial.appendChild(o);
    });
    var want = O.defaultDial || "US";
    for (var i = 0; i < codes.length; i++) {
      if (codes[i].code === want) { dial.selectedIndex = i; break; }
    }
    /* The open list needs full country names — people type "morocco", not
       "MA" — but the closed control has room for about eight characters. */
    function longLabels() {
      Array.prototype.forEach.call(dial.options, function (o) { o.textContent = o.dataset.full; });
    }
    function shortLabel() {
      var k = dial.selectedIndex;
      Array.prototype.forEach.call(dial.options, function (o, n) {
        o.textContent = n === k ? o.dataset.short : o.dataset.full;
      });
      if (dial.options[k]) dial.title = dial.options[k].dataset.full;
    }
    shortLabel();
    dial.addEventListener("change", shortLabel);
    dial.addEventListener("focus", longLabels);
    dial.addEventListener("blur", shortLabel);

    function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
    function digits(v) { return (v || "").replace(/\D/g, ""); }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var em = mail.value.trim(), ph = phone.value.trim();
      var bad = [];
      if (!validEmail(em)) bad.push("an email we can send the login to");
      if (digits(ph).length < 6) bad.push("a phone number we can reach you on");
      if (bad.length) {
        errBox.textContent = "We need " + bad.join(" and ") + ".";
        errBox.hidden = false;
        (validEmail(em) ? phone : mail).focus();
        return;
      }
      errBox.hidden = true;
      submit.disabled = true;
      $("span", submit).textContent = "Sending…";

      var payload = {
        type: "trial",
        ref: "TRIAL-" + Date.now().toString(36).toUpperCase().slice(-5),
        email: em,
        phone: dial.value + " " + ph,
        plan: "", total: "", perMonth: "",
        page: location.pathname
      };
      var wa = $("[data-twa]");
      if (wa) wa.setAttribute("href", waLink(
        "Hi " + (C.brand || "") + "! I just asked for the free trial. My email is " + em + "."));

      function finish() {
        form.hidden = true;
        done.hidden = false;
        var card = $("#trialcard");
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      if (!O.api) { finish(); return; }
      var timer = setTimeout(finish, 7000);
      fetch(O.api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true
      }).then(function () { clearTimeout(timer); finish(); })
        .catch(function () { clearTimeout(timer); finish(); });
    });
  })();

  /* ---------- 12f. The $14.99 month (on /free-trial) --------------------
     The paid door under the trial card. It is a REAL order, not a second
     kind of lead: it posts the same shape the checkout posts, with no
     `type`, so send.php runs the ordinary order path — your copy, the
     customer's invoice with the card link, and a row in the dashboard.

     The plan and the price come off the form's data-* attributes rather
     than living here, so changing the offer means editing one line of the
     page, not this file.

     The WhatsApp hand-off is a button, not an automatic popup: the money
     step is the email, and a chat window opening by itself on top of it
     buries the invoice the customer is meant to read.
  --------------------------------------------------------------------- */
  (function () {
    var form = $("#monthform");
    if (!form) return;

    var O      = C.order || {};
    var done   = $("#monthdone");
    var mail   = $("[name=email]", form);
    var dial   = $("[name=dial]", form);
    var phone  = $("[name=phone]", form);
    var errBox = $("[data-merr]", form);
    var submit = $("[data-mgo]", form);

    var PLAN  = form.getAttribute("data-mplan")  || "1 Month";
    var TOTAL = form.getAttribute("data-mtotal") || "";
    var PER   = form.getAttribute("data-mper")   || "";

    /* the same dial codes the checkout and the trial form use */
    var codes = Array.isArray(O.dialCodes) && O.dialCodes.length
      ? O.dialCodes : [{ code: "US", dial: "+1", label: "United States" }];
    codes.forEach(function (c2) {
      var o = document.createElement("option");
      o.value = c2.dial;
      o.textContent = c2.label + " (" + c2.dial + ")";
      o.dataset.full  = c2.label + " (" + c2.dial + ")";
      o.dataset.short = c2.code + " " + c2.dial;
      dial.appendChild(o);
    });
    var want = O.defaultDial || "US";
    for (var i = 0; i < codes.length; i++) {
      if (codes[i].code === want) { dial.selectedIndex = i; break; }
    }
    function longLabels() {
      Array.prototype.forEach.call(dial.options, function (o) { o.textContent = o.dataset.full; });
    }
    function shortLabel() {
      var k = dial.selectedIndex;
      Array.prototype.forEach.call(dial.options, function (o, n) {
        o.textContent = n === k ? o.dataset.short : o.dataset.full;
      });
      if (dial.options[k]) dial.title = dial.options[k].dataset.full;
    }
    shortLabel();
    dial.addEventListener("change", shortLabel);
    dial.addEventListener("focus", longLabels);
    dial.addEventListener("blur", shortLabel);

    function validEmail(v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v); }
    function digits(v) { return (v || "").replace(/\D/g, ""); }

    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var em = mail.value.trim(), ph = phone.value.trim();
      var bad = [];
      if (!validEmail(em)) bad.push("an email we can send the invoice to");
      if (digits(ph).length < 6) bad.push("a phone number we can reach you on");
      if (bad.length) {
        errBox.textContent = "We need " + bad.join(" and ") + ".";
        errBox.hidden = false;
        (validEmail(em) ? phone : mail).focus();
        return;
      }
      errBox.hidden = true;
      submit.disabled = true;
      $("span", submit).textContent = "Sending…";

      var ref = "S4K-" + Date.now().toString(36).toUpperCase().slice(-5) +
                "-" + Math.random().toString(36).slice(2, 5).toUpperCase();
      var payload = {
        ref: ref,
        email: em,
        phone: dial.value + " " + ph,
        plan: PLAN,
        total: TOTAL,
        perMonth: PER,
        page: location.pathname
      };
      var waHref = waLink(
        "Hi " + (C.brand || "") + "! I just ordered the " + PLAN + " (" + TOTAL + ").\n" +
        "Reference " + ref + "\n" +
        "My email is " + em + "."
      );

      function finish() {
        form.hidden = true;
        done.hidden = false;
        var r = $("[data-mref]");
        if (r) r.textContent = ref;
        var wa = $("[data-mwa]");
        if (wa) wa.setAttribute("href", waHref);
        /* The sticky bar still advertises "12 Months — Order now", which on
           a phone lands on top of the confirmation of the order they just
           placed. Someone who has ordered is done being sold to. */
        var ob = $(".orderbar");
        if (ob && ob.parentNode) ob.parentNode.removeChild(ob);
        var box = $("#monthoffer");
        if (box) box.scrollIntoView({ behavior: "smooth", block: "center" });
      }

      if (!O.api) { finish(); return; }
      var timer = setTimeout(finish, 8000);
      fetch(O.api, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        keepalive: true
      }).then(function () { clearTimeout(timer); finish(); })
        .catch(function () { clearTimeout(timer); finish(); });
    });
  })();

  /* ---------- 13. Order form -> WhatsApp --------------------------------- */
  var form = $("#order-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var lines = ["Hi " + C.brand + "! New order:"];
      data.forEach(function (v, k) { if (String(v).trim()) lines.push("• " + k + ": " + v); });
      window.open(waLink(lines.join("\n")), "_blank", "noopener");
    });
  }

  /* ---------- 13b. Channel search (on /channels) ------------------------
     37,000 rows is too much to ship to someone who came to read the
     prices, so the data is fetched the first time this section comes near
     the viewport — and never at all if the visitor does not scroll to it.

     Search runs over the whole list on every keystroke. That sounds
     expensive and is not: a lowercase substring test across 37k short
     strings is a couple of milliseconds, which is well inside the gap
     between two keys. What does cost is the DOM, so only a page of
     results is rendered at a time.

     Adult channels are in the data but filtered out of every query until
     the switch is on. The filter lives in the query, not in the render,
     so an 18+ name can never appear in a count either.
  --------------------------------------------------------------------- */
  (function () {
    var root = document.querySelector("[data-channels]");
    if (!root) return;

    var PAGE = 300;                 /* rows added per render */
    var ADULT_BIT = 1 << 6;
    var data = null, rows = [], hits = [], shown = 0, loading = false;

    var q = document.getElementById("chq");
    var regionSel = document.getElementById("chregion");
    var adultBox = document.getElementById("chadult");
    var out = root.querySelector("[data-ch-results]");
    var countEl = root.querySelector("[data-ch-count]");
    var moreBtn = root.querySelector("[data-ch-more]");
    var clearBtn = root.querySelector("[data-ch-clear]");
    var groupBtns = [].slice.call(root.querySelectorAll(".chg"));
    var group = "";

    /* "Télé" and "TELE" should find each other, and so should Arabic with
       and without its vowel marks. */
    function fold(s) {
      s = s.toLowerCase();
      if (s.normalize) s = s.normalize("NFD").replace(/[̀-ًͯ-ْ]/g, "");
      return s;
    }

    function nfmt(n) { return n.toLocaleString("en-US"); }

    function load() {
      if (data || loading) return;
      loading = true;
      /* the URL carries a hash of the file, so a year-long cache is safe
         and a new line-up still reaches everyone the day it ships */
      fetch(root.dataset.src || "/assets/data/channels.json", { cache: "force-cache" })
        .then(function (r) { if (!r.ok) throw 0; return r.json(); })
        .then(function (d) {
          data = d;
          rows = d.rows.map(function (r) { return [r[0], fold(r[0]), r[1], r[2], r[3]]; });
          /* Sorted once, here, rather than on every keystroke; every filter
             below preserves this order, so it costs nothing later.

             Plain A-Z opened the page on "#0", "#VAMOS" and forty
             Australian PPV feeds — true, alphabetical, and a terrible first
             screen for an American audience. So the key is: US channels
             first, then names that begin with a letter or a digit, then
             A-Z. Filter to France and the first two tiers are uniform, so
             it falls through to plain A-Z on its own. */
          var us = -1;
          d.regions.forEach(function (r, i) { if (r[0] === "US") us = i; });
          rows.forEach(function (r) {
            r[5] = (r[3] === us ? "0" : "1") + (/^[a-z0-9]/.test(r[1]) ? "0" : "1") + r[1];
          });
          rows.sort(function (a, b) { return a[5] < b[5] ? -1 : a[5] > b[5] ? 1 : 0; });
          d.regions.map(function (r, i) { return [i, r]; })
            .filter(function (p) { return p[1][3] > 0; })
            .sort(function (a, b) { return b[1][3] - a[1][3]; })
            .forEach(function (p) {
              var o = document.createElement("option");
              o.value = p[0];
              o.textContent = p[1][2] + "  " + p[1][1] + "  (" + nfmt(p[1][3]) + ")";
              regionSel.appendChild(o);
            });
          run();
        })
        .catch(function () {
          countEl.textContent = "The channel list could not be loaded. Ask us on WhatsApp and " +
                                "we will check any channel for you.";
          loading = false;
        });
    }

    function run() {
      if (!data) return;
      var needle = fold(q.value.trim());
      var region = regionSel.value === "" ? -1 : +regionSel.value;
      var g = group === "" ? -1 : +group;
      var wantAdult = adultBox.checked;

      /* A plain substring test puts SUNFLOWERS and KONFLIKTE at the top of
         a search for "nfl", which makes the whole list look broken. So a
         hit is scored by where the match falls — start of the name, start
         of a word, anywhere — and the three tiers are concatenated. Recall
         is unchanged; only the order is. */
      var t0 = [], t1 = [], t2 = [];
      for (var i = 0; i < rows.length; i++) {
        var r = rows[i];
        if (!wantAdult && (r[4] & ADULT_BIT)) continue;
        if (region >= 0 && r[3] !== region) continue;
        if (g >= 0 && !(r[4] >> g & 1)) continue;
        if (!needle) { t0.push(r); continue; }
        var at = r[1].indexOf(needle);
        if (at === -1) continue;
        if (at === 0) t0.push(r);
        else if (/[^a-z0-9\u0600-\u06ff]/.test(r[1].charAt(at - 1))) t1.push(r);
        else t2.push(r);
      }
      hits = t0.concat(t1, t2);
      shown = 0;
      out.textContent = "";
      paint();

      var total = hits.length;
      countEl.textContent = total === 0
        ? "Nothing matches that. Try a shorter word, or ask us and we will check."
        : nfmt(total) + (total === 1 ? " channel" : " channels") +
          (needle || region >= 0 || g >= 0 ? " match" : " in the line-up");
      clearBtn.hidden = q.value === "";
    }

    function paint() {
      var frag = document.createDocumentFragment();
      var end = Math.min(shown + PAGE, hits.length);
      for (var i = shown; i < end; i++) {
        var r = hits[i], reg = data.regions[r[3]], cat = data.cats[r[2]];
        var li = document.createElement("div");
        li.className = "chrow" + ((r[4] & ADULT_BIT) ? " is-adult" : "");
        var flag = document.createElement("span");
        flag.className = "chrow__flag";
        flag.textContent = reg ? reg[2] : "";
        var nm = document.createElement("span");
        nm.className = "chrow__name";
        nm.textContent = r[0];
        var meta = document.createElement("span");
        meta.className = "chrow__meta";
        meta.textContent = cat && cat !== "" ? cat : (reg ? reg[1] : "");
        li.appendChild(flag); li.appendChild(nm); li.appendChild(meta);
        frag.appendChild(li);
      }
      out.appendChild(frag);
      shown = end;
      moreBtn.hidden = shown >= hits.length;
      if (!moreBtn.hidden) {
        moreBtn.textContent = "Show more (" + nfmt(hits.length - shown) + " to go)";
      }
    }

    /* typing: wait for the pause, so a fast typist triggers one pass */
    var t;
    function later() { clearTimeout(t); t = setTimeout(run, 120); }

    q.addEventListener("input", later);
    regionSel.addEventListener("change", run);
    adultBox.addEventListener("change", run);
    moreBtn.addEventListener("click", paint);
    clearBtn.addEventListener("click", function () { q.value = ""; q.focus(); run(); });
    groupBtns.forEach(function (b) {
      b.addEventListener("click", function () {
        group = b.dataset.g;
        groupBtns.forEach(function (o) { o.classList.toggle("is-on", o === b); });
        run();
      });
    });

    root.hidden = false;
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (es) {
        if (es[0].isIntersecting) { io.disconnect(); load(); }
      }, { rootMargin: "400px" });
      io.observe(root);
    } else {
      load();
    }
  })();

  /* ---------- 14. Page view -------------------------------------------
     One line to our own collector, once per page. No cookie is set and no
     identifier is kept between days — see hit.php for what is and is not
     stored, and why that matters.

     Anyone who has asked not to be tracked is not tracked: Do Not Track
     and Global Privacy Control are both honoured, and a page opened from
     disk (a preview file) never phones home at all.
  --------------------------------------------------------------------- */
  (function () {
    if (location.protocol === "file:") return;
    var dnt = navigator.doNotTrack === "1" || window.doNotTrack === "1" ||
              navigator.msDoNotTrack === "1" || navigator.globalPrivacyControl === true;
    if (dnt) return;
    if (!C.analytics || C.analytics.enabled === false) return;

    var url = (C.analytics && C.analytics.endpoint) || "/hit.php";
    var body = JSON.stringify({
      p: location.pathname,
      r: document.referrer || "",
      /* the campaign tag only, never the whole query string — that is
         where people accidentally collect email addresses */
      u: (new URLSearchParams(location.search).get("utm_source") || "")
    });

    function send() {
      try {
        if (navigator.sendBeacon) {
          navigator.sendBeacon(url, new Blob([body], { type: "application/json" }));
          return;
        }
        fetch(url, { method: "POST", headers: { "Content-Type": "application/json" },
                     body: body, keepalive: true }).catch(function () {});
      } catch (e) { /* analytics must never break a page */ }
    }
    /* after load, so it never competes with the page rendering */
    if (document.readyState === "complete") setTimeout(send, 400);
    else window.addEventListener("load", function () { setTimeout(send, 400); });
  })();
})();
