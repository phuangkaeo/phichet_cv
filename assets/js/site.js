/* ==========================================================================
   Phichet Phuangkaeo — site behaviour
   No dependencies. Everything degrades to a readable static page.
   ========================================================================== */
(function () {
  "use strict";

  var doc = document;
  var root = doc.documentElement;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ----------------------------------------------------------------------
     1. Ready flag — unlocks the hero line masks
     ---------------------------------------------------------------------- */
  function ready() {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        doc.body.classList.add("is-ready");
      });
    });
  }

  if (doc.readyState === "complete") ready();
  else window.addEventListener("load", ready, { once: true });
  /* Failsafe: never leave the hero masked if a resource hangs. */
  setTimeout(function () { doc.body.classList.add("is-ready"); }, 1200);

  /* ----------------------------------------------------------------------
     2. Reveal on scroll
     ---------------------------------------------------------------------- */
  var revealables = doc.querySelectorAll("[data-reveal], [data-clip]");

  if (!("IntersectionObserver" in window) || reduce.matches) {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  } else {
    var revealIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealIO.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    revealables.forEach(function (el) {
      /* A [data-clip] element starts fully clipped, so its own visible area is 0
         and the threshold is never reached in Chromium. Watch its parent instead
         and reveal the clipped child when the parent comes into view. */
      if (el.hasAttribute("data-clip") && el.parentElement) {
        var parent = el.parentElement;
        var clipIO = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            el.classList.add("is-in");
            clipIO.disconnect();
          });
        }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });
        clipIO.observe(parent);
      } else {
        revealIO.observe(el);
      }
    });
    /* Failsafe: anything still hidden after load + 4 s gets shown. */
    window.addEventListener("load", function () {
      setTimeout(function () {
        doc.querySelectorAll("[data-clip]:not(.is-in)").forEach(function (el) {
          var r = el.getBoundingClientRect();
          if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("is-in");
        });
      }, 4000);
    });
  }

  /* ----------------------------------------------------------------------
     3. Counters
     ---------------------------------------------------------------------- */
  var counters = doc.querySelectorAll("[data-count]");

  function runCounter(el) {
    var target = parseFloat(el.dataset.count);
    var decimals = (el.dataset.decimals | 0) || (String(target).split(".")[1] || "").length;
    var prefix = el.dataset.prefix || "";
    var suffix = el.dataset.suffix || "";
    var group = el.dataset.group;
    var dur = reduce.matches ? 0 : 1500;
    var t0 = performance.now();

    function fmt(v) {
      var s = v.toFixed(decimals);
      if (group) {
        var parts = s.split(".");
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, "\u00a0");
        s = parts.join(".");
      }
      return prefix + s.replace(".", ",") + suffix;
    }

    if (!dur) { el.textContent = fmt(target); return; }

    function tick(now) {
      var p = Math.min(1, (now - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(target * eased);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = fmt(target);
    }
    requestAnimationFrame(tick);
  }

  if (!("IntersectionObserver" in window)) {
    counters.forEach(runCounter);
  } else {
    var countIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          runCounter(entry.target);
          countIO.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    counters.forEach(function (el) { countIO.observe(el); });
  }

  /* ----------------------------------------------------------------------
     4. Nav state, scroll progress, timeline rail
     ---------------------------------------------------------------------- */
  var nav = doc.querySelector(".nav");
  var bar = doc.querySelector(".progress");
  var rail = doc.querySelector(".timeline__rail");
  var ticking = false;

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    var max = doc.documentElement.scrollHeight - window.innerHeight;

    if (nav) nav.classList.toggle("is-stuck", y > 12);
    if (bar) bar.style.transform = "scaleX(" + (max > 0 ? y / max : 0) + ")";

    if (rail) {
      var tl = rail.parentElement;
      var box = tl.getBoundingClientRect();
      var p = (window.innerHeight * 0.62 - box.top) / box.height;
      rail.style.setProperty("--p", Math.max(0, Math.min(1, p)).toFixed(4));
    }

    if (parallaxItems.length) {
      parallaxItems.forEach(function (el) {
        var rect = el.getBoundingClientRect();
        var mid = rect.top + rect.height / 2 - window.innerHeight / 2;
        var amt = parseFloat(el.dataset.parallax) || 0.06;
        el.style.transform = "translate3d(0," + (-mid * amt).toFixed(2) + "px,0)";
      });
    }

    ticking = false;
  }

  var parallaxItems = reduce.matches ? [] : [].slice.call(doc.querySelectorAll("[data-parallax]"));

  function requestScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onScroll);
  }

  window.addEventListener("scroll", requestScroll, { passive: true });
  window.addEventListener("resize", requestScroll, { passive: true });
  onScroll();

  /* ----------------------------------------------------------------------
     5. Hero spotlight
     ---------------------------------------------------------------------- */
  var hero = doc.querySelector(".hero");
  var spot = doc.querySelector(".hero__spot");

  if (hero && spot && !reduce.matches && window.matchMedia("(hover: hover)").matches) {
    hero.addEventListener(
      "pointermove",
      function (e) {
        var r = hero.getBoundingClientRect();
        spot.style.setProperty("--mx", ((e.clientX - r.left) / r.width) * 100 + "%");
        spot.style.setProperty("--my", ((e.clientY - r.top) / r.height) * 100 + "%");
      },
      { passive: true }
    );
  }

  /* ----------------------------------------------------------------------
     6. Active nav link
     ---------------------------------------------------------------------- */
  var navLinks = [].slice.call(doc.querySelectorAll(".nav__link[href^='#']"));
  if (navLinks.length && "IntersectionObserver" in window) {
    var byId = {};
    navLinks.forEach(function (a) { byId[a.getAttribute("href").slice(1)] = a; });

    var sections = Object.keys(byId)
      .map(function (id) { return doc.getElementById(id); })
      .filter(Boolean);

    var navIO = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (a) { a.classList.remove("is-active"); });
          var link = byId[entry.target.id];
          if (link) link.classList.add("is-active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) { navIO.observe(s); });
  }

  /* ----------------------------------------------------------------------
     7. Smooth anchors (with nav offset)
     ---------------------------------------------------------------------- */
  doc.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[href^='#']");
    if (!a) return;
    var id = a.getAttribute("href");
    if (id === "#" || id.length < 2) return;
    var el = doc.querySelector(id);
    if (!el) return;
    e.preventDefault();
    var top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: top, behavior: reduce.matches ? "auto" : "smooth" });
    history.replaceState(null, "", id);
  });

  /* ----------------------------------------------------------------------
     8. Bilingual FR / EN
     The markup ships in French. English lives in the page's i18n file
     (window.__I18N__) and is swapped in place; the French source is kept in
     a dataset attribute so switching back is lossless.
     ---------------------------------------------------------------------- */
  var STORE = "pp-lang";
  var dict = Object.assign({}, window.__I18N_SHARED__ || {}, window.__I18N__ || {});

  function snapshot() {
    doc.querySelectorAll("[data-i18n]").forEach(function (el) {
      if (el.dataset.frSrc === undefined) el.dataset.frSrc = el.innerHTML;
    });
    doc.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      if (el.dataset.frAttrs === undefined) {
        el.dataset.frAttrs = el.getAttribute("data-i18n-attr");
      }
    });
  }

  function applyAttrs(el, lang) {
    var spec = el.getAttribute("data-i18n-attr");
    if (!spec) return;
    spec.split("|").forEach(function (pair) {
      var bits = pair.split(":");
      var attr = bits[0].trim();
      var key = bits.slice(1).join(":").trim();
      var val = lang === "en" ? dict[key] : null;
      if (val == null) return;
      el.setAttribute(attr, val);
    });
  }

  function apply(lang, persist) {
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang);

    doc.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var fr = el.dataset.frSrc;
      if (fr === undefined) return;
      if (lang === "en" && dict[key] != null) el.innerHTML = dict[key];
      else el.innerHTML = fr;
    });

    doc.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      if (lang !== "en") return;
      applyAttrs(el, lang);
    });

    doc.querySelectorAll("[data-lang-opt]").forEach(function (o) {
      o.classList.toggle("is-on", o.getAttribute("data-lang-opt") === lang);
    });

    var toggle = doc.querySelector("[data-lang-toggle]");
    if (toggle) {
      toggle.setAttribute("aria-label", lang === "en" ? "Passer en français" : "Switch to English");
      toggle.setAttribute("title", lang === "en" ? "Passer en français" : "Switch to English");
    }

    if (persist !== false) {
      try { localStorage.setItem(STORE, lang); } catch (err) {}
    }
    root.classList.add("i18n-ready");
  }

  snapshot();

  var saved = null;
  try { saved = localStorage.getItem(STORE); } catch (err) {}
  var fromUrl = null;
  try { fromUrl = new URLSearchParams(location.search).get("lang"); } catch (err) {}
  var initial =
    fromUrl === "en" || fromUrl === "fr"
      ? fromUrl
      : saved === "en" || saved === "fr"
        ? saved
        : root.getAttribute("data-lang") || "fr";
  apply(initial, false);

  doc.addEventListener("click", function (e) {
    var t = e.target.closest && e.target.closest("[data-lang-toggle]");
    if (!t) return;
    var next = root.getAttribute("data-lang") === "en" ? "fr" : "en";
    apply(next, true);
  });

  /* ----------------------------------------------------------------------
     9. Fail-safe for project links: mark external ones
     ---------------------------------------------------------------------- */
  doc.querySelectorAll("a[target='_blank']").forEach(function (a) {
    a.setAttribute("rel", "noopener noreferrer");
  });

  /* ----------------------------------------------------------------------
     10. ?nolazy — force every image to load (used for visual QA shots)
     ---------------------------------------------------------------------- */
  if (location.search.indexOf("nolazy") !== -1) {
    doc.querySelectorAll("img[loading='lazy']").forEach(function (img) {
      img.removeAttribute("loading");
    });
  }
})();
