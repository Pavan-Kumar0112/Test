// Shared site behaviour: mobile drawer, back-to-top, WhatsApp link, footer year, analytics stubs.
// Plain script (not a module) so the site works when opened via file://. Depends on config.js.
(function () {
  const { SITE, WHATSAPP_LINK, ANALYTICS, SHOW_DEV_FLAGS } = window.BIA_CONFIG;

  function trackEvent(name, payload = {}) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push({ event: name, ...payload });
  }
  window.biaTrackEvent = trackEvent;

  function trackMetaContact() {
    window.fbq?.("track", "Contact");
  }

  function initDevFlags() {
    if (!SHOW_DEV_FLAGS) document.body.classList.add("hide-dev-flags");
  }

  function initWhatsApp() {
    document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
      el.href = WHATSAPP_LINK;
      el.addEventListener("click", () => {
        trackEvent("whatsapp_click");
        trackMetaContact();
      });
    });
    document.querySelectorAll("[data-call-link]").forEach((el) => {
      el.href = `tel:${SITE.phone.replace(/\s+/g, "")}`;
      el.addEventListener("click", () => {
        trackEvent("call_click");
        trackMetaContact();
      });
    });
    document.querySelectorAll("[data-call-link-secondary]").forEach((el) => {
      el.href = `tel:${SITE.phoneSecondary.replace(/\s+/g, "")}`;
      el.addEventListener("click", () => {
        trackEvent("call_click");
        trackMetaContact();
      });
    });
    document.querySelectorAll("[data-booking-link]").forEach((el) => {
      el.href = SITE.bookingUrl;
    });
    document.querySelectorAll("[data-site-phone]").forEach((el) => { el.textContent = SITE.phone; });
    document.querySelectorAll("[data-site-phone-secondary]").forEach((el) => { el.textContent = SITE.phoneSecondary; });
    document.querySelectorAll("[data-site-email]").forEach((el) => {
      el.textContent = SITE.email;
      if (el.tagName === "A") el.href = `mailto:${SITE.email}`;
    });
    document.querySelectorAll("[data-site-address]").forEach((el) => { el.textContent = SITE.address.full; });
    document.querySelectorAll("[data-site-hours]").forEach((el) => { el.textContent = SITE.hours; });
  }

  // Header starts transparent over the dark hero/page-hero and switches to
  // the glass bar once scrolled past it.
  function initScrollHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;
    const threshold = 80;
    const update = () => {
      header.classList.toggle("scrolled", window.scrollY > threshold);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
  }

  function initMobileDrawer() {
    const toggle = document.querySelector(".menu-toggle");
    const drawer = document.querySelector(".mobile-drawer");
    const closeBtn = document.querySelector(".drawer-close");
    if (!toggle || !drawer) return;

    const open = () => {
      drawer.classList.add("open");
      toggle.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
    };
    const close = () => {
      drawer.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
    };
    toggle.addEventListener("click", () => {
      drawer.classList.contains("open") ? close() : open();
    });
    closeBtn?.addEventListener("click", close);
    drawer.querySelectorAll("a").forEach((a) => a.addEventListener("click", close));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") close();
    });
  }

  function initBackToTop() {
    const btn = document.querySelector(".fab-top");
    if (!btn) return;
    window.addEventListener("scroll", () => {
      btn.classList.toggle("visible", window.scrollY > 500);
    });
    btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  }

  function initFooterYear() {
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
  }

  function initAnalyticsLoaders() {
    // GA4 — only loads if an ID is supplied in config.js
    if (ANALYTICS.ga4Id) {
      const s = document.createElement("script");
      s.async = true;
      s.src = `https://www.googletagmanager.com/gtag/js?id=${ANALYTICS.ga4Id}`;
      document.head.appendChild(s);
      window.dataLayer = window.dataLayer || [];
      window.gtag = function gtag() { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", ANALYTICS.ga4Id);
    }
    // Meta Pixel — only loads if an ID is supplied in config.js
    if (ANALYTICS.metaPixelId) {
      /* eslint-disable */
      (function (f, b) {
        if (f.fbq) return;
        var n = (f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); });
        f._fbq = n; n.push = n; n.loaded = true; n.version = "2.0"; n.queue = [];
        var t = b.createElement("script"); t.async = true; t.src = "https://connect.facebook.net/en_US/fbevents.js";
        b.head.appendChild(t);
      })(window, document);
      window.fbq("init", ANALYTICS.metaPixelId);
      window.fbq("track", "PageView");
      /* eslint-enable */
    }
  }

  // Fades/lifts cards and key blocks into view as they scroll in. Works on
  // content rendered after DOMContentLoaded (programme/article cards, FAQ
  // items) via a MutationObserver, since those are injected asynchronously
  // by other scripts. Respects prefers-reduced-motion via the global
  // transition-duration override in base.css.
  function initScrollReveal() {
    const selector = ".card, .icon-item, .who-chip, .stat, .programme-block, .accordion-item, .faculty-card, .article-card, .testimonial-mini";
    if (!("IntersectionObserver" in window)) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    function wire(el, i) {
      if (el.classList.contains("reveal")) return;
      el.classList.add("reveal");
      el.style.transitionDelay = `${(i % 6) * 90}ms`;
      io.observe(el);
    }

    document.querySelectorAll(selector).forEach(wire);

    const mo = new MutationObserver((mutations) => {
      mutations.forEach((m) => {
        m.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          // A batch of siblings injected together (e.g. a card grid rendered
          // in one innerHTML write) staggers relative to each other, not the
          // whole page, so cards in the same grid fan in one after another.
          if (node.matches?.(selector)) wire(node, 0);
          node.querySelectorAll?.(selector).forEach(wire);
        });
      });
    });
    mo.observe(document.body, { childList: true, subtree: true });
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

  // Hero mouse parallax: the hero image card tilts slightly and the floating
  // badge cards drift with the cursor, for a subtle sense of depth. Desktop
  // pointer devices only; skipped entirely for reduced-motion users.
  function initHeroParallax() {
    const hero = document.querySelector(".hero");
    const media = hero?.querySelector(".hero-media");
    const floatCards = hero?.querySelectorAll(".hero-float-card");
    if (!hero || !media || prefersReducedMotion || !hasFinePointer) return;

    media.style.transition = "transform 300ms ease";
    floatCards.forEach((c) => { c.style.transition = "transform 300ms ease"; });

    hero.addEventListener("mousemove", (e) => {
      const rect = hero.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5; // -0.5..0.5
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      media.style.transform = `perspective(1000px) rotateY(${x * 6}deg) rotateX(${y * -6}deg)`;
      floatCards.forEach((c, i) => {
        const dir = i % 2 === 0 ? 1 : -1;
        c.style.transform = `translate(${x * 14 * dir}px, ${y * 14 * dir}px)`;
      });
    });
    hero.addEventListener("mouseleave", () => {
      media.style.transform = "";
      floatCards.forEach((c) => { c.style.transform = ""; });
    });
  }

  // Magnetic buttons: elements marked [data-magnetic] nudge slightly toward
  // the cursor within their own bounds. Desktop pointer devices only.
  function initMagneticButtons() {
    if (prefersReducedMotion || !hasFinePointer) return;
    document.querySelectorAll("[data-magnetic]").forEach((btn) => {
      btn.style.transition = "transform 200ms ease";
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35 - 2}px)`;
      });
      btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
  }

  // 3D tilt on cards: whichever .card/.icon-item is under the cursor tilts
  // toward it. Delegated to document so it also covers cards rendered later
  // (programme/article grids). Desktop pointer devices only.
  function initCardTilt() {
    if (prefersReducedMotion || !hasFinePointer) return;
    const selector = ".card, .icon-item";
    let current = null;

    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest?.(selector) || null;
      if (card !== current) {
        if (current) current.style.transform = "";
        current = card;
        if (card) card.style.transition = "transform 150ms ease";
      }
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `perspective(700px) rotateY(${x * 7}deg) rotateX(${y * -7}deg) translateY(-4px)`;
    });
    document.addEventListener("mouseleave", () => {
      if (current) { current.style.transform = ""; current = null; }
    });
  }

  // Hero entrance: stagger the badge/headline/sub-copy/actions/media in on
  // load by assigning each an increasing --d delay, picked up by the
  // .hero-enter CSS animation. Split-word headline animates via its own
  // per-word --i custom property, already set in the markup.
  function initHeroEntrance() {
    const items = document.querySelectorAll(".hero .hero-enter");
    items.forEach((el, i) => { el.style.setProperty("--d", `${i * 140 + 80}ms`); });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initDevFlags();
    initWhatsApp();
    initScrollHeader();
    initMobileDrawer();
    initScrollReveal();
    initHeroParallax();
    initMagneticButtons();
    initCardTilt();
    initHeroEntrance();
    initBackToTop();
    initFooterYear();
    initAnalyticsLoaders();
  });
})();
