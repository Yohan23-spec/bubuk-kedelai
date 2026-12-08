/* ==========================================================================
   IBU RIZAL — Interactions
   --------------------------------------------------------------------------
   Modules
     1. Header state
     2. Mobile navigation
     3. Scroll spy
     4. Scroll reveal
     5. Product variant
     6. Gallery lightbox
     7. Contact form
     8. Utilities
   ========================================================================== */
(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const focusableSelector =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  /* ------------------------------------------------------------------------
     1. Header state
     ------------------------------------------------------------------------ */
  function initHeader() {
    const header = document.getElementById("siteHeader");
    if (!header) return;

    let ticking = false;
    const update = () => {
      header.classList.toggle("is-scrolled", window.scrollY > 24);
      ticking = false;
    };

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          window.requestAnimationFrame(update);
          ticking = true;
        }
      },
      { passive: true }
    );

    update();
  }

  /* ------------------------------------------------------------------------
     2. Mobile navigation
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const toggle = document.getElementById("navToggle");
    const drawer = document.getElementById("navDrawer");
    if (!toggle || !drawer) return;

    const links = Array.from(drawer.querySelectorAll(".nav-drawer__link"));
    let isOpen = false;
    let lastFocused = null;

    const setOpen = (open) => {
      isOpen = open;
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Tutup menu navigasi" : "Buka menu navigasi");
      drawer.setAttribute("aria-hidden", String(!open));
      drawer.classList.toggle("is-open", open);
      drawer.toggleAttribute("inert", !open);
      document.body.classList.toggle("is-locked", open);

      links.forEach((link, index) => {
        link.style.transitionDelay = open ? `${90 + index * 55}ms` : "0ms";
      });

      if (open) {
        lastFocused = document.activeElement;
        window.setTimeout(() => links[0] && links[0].focus(), 420);
        document.addEventListener("keydown", onKeydown);
      } else {
        document.removeEventListener("keydown", onKeydown);
        if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
      }
    };

    const onKeydown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;

      const items = Array.from(drawer.querySelectorAll(focusableSelector));
      if (!items.length) return;

      const first = items[0];
      const last = items[items.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    toggle.addEventListener("click", () => setOpen(!isOpen));

    links.forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    drawer.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024 && isOpen) setOpen(false);
    });
  }

  /* ------------------------------------------------------------------------
     3. Scroll spy
     ------------------------------------------------------------------------ */
  function initScrollSpy() {
    const links = Array.from(document.querySelectorAll(".nav__link"));
    if (!links.length || !("IntersectionObserver" in window)) return;

    const map = new Map();
    links.forEach((link) => {
      const id = link.getAttribute("href");
      if (!id || !id.startsWith("#")) return;
      const section = document.querySelector(id);
      if (section) map.set(section, link);
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => link.classList.remove("is-active"));
          const active = map.get(entry.target);
          if (active) active.classList.add("is-active");
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    map.forEach((_, section) => observer.observe(section));
  }

  /* ------------------------------------------------------------------------
     4. Scroll reveal
     ------------------------------------------------------------------------ */
  function initReveal() {
    const items = Array.from(document.querySelectorAll("[data-reveal]"));
    if (!items.length) return;

    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
    );

    items.forEach((item) => observer.observe(item));
  }

  /* ------------------------------------------------------------------------
     5. Product variant
     ------------------------------------------------------------------------ */
  function initVariants() {
    const buttons = Array.from(document.querySelectorAll(".variant"));
    const note = document.getElementById("priceNote");
    if (!buttons.length) return;

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((item) => {
          item.classList.remove("is-active");
          item.setAttribute("aria-pressed", "false");
        });
        button.classList.add("is-active");
        button.setAttribute("aria-pressed", "true");

        if (note) {
          const size = button.dataset.variant || "";
          note.textContent = size ? `ukuran ${size} g · contoh` : "ukuran contoh";
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     6. Gallery lightbox
     ------------------------------------------------------------------------ */
  function initLightbox() {
    const grid = document.getElementById("galleryGrid");
    const lightbox = document.getElementById("lightbox");
    if (!grid || !lightbox) return;

    const triggers = Array.from(grid.querySelectorAll(".gallery__item"));
    const image = document.getElementById("lightboxImage");
    const caption = document.getElementById("lightboxCaption");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");
    let index = 0;
    let lastFocused = null;

    const render = (nextIndex) => {
      index = (nextIndex + triggers.length) % triggers.length;
      const trigger = triggers[index];
      const source = trigger.dataset.full;
      const text = trigger.dataset.caption || "";
      const inner = trigger.querySelector("img");

      image.src = source;
      image.alt = inner ? inner.alt : text;
      caption.textContent = `${text} — ${index + 1} / ${triggers.length}`;
    };

    const open = (nextIndex) => {
      lastFocused = document.activeElement;
      render(nextIndex);
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      lightbox.removeAttribute("inert");
      document.body.classList.add("is-locked");
      closeBtn.focus();
      document.addEventListener("keydown", onKeydown);
    };

    const close = () => {
      lightbox.classList.remove("is-open");
      lightbox.setAttribute("aria-hidden", "true");
      lightbox.setAttribute("inert", "");
      document.body.classList.remove("is-locked");
      document.removeEventListener("keydown", onKeydown);
      image.removeAttribute("src");
      if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
    };

    const onKeydown = (event) => {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key === "ArrowRight") {
        render(index + 1);
        return;
      }
      if (event.key === "ArrowLeft") {
        render(index - 1);
        return;
      }
      if (event.key === "Tab") {
        const items = [closeBtn, prevBtn, nextBtn];
        const current = items.indexOf(document.activeElement);
        if (current === -1) return;
        event.preventDefault();
        const direction = event.shiftKey ? -1 : 1;
        items[(current + direction + items.length) % items.length].focus();
      }
    };

    triggers.forEach((trigger, i) => {
      trigger.addEventListener("click", () => open(i));
    });

    closeBtn.addEventListener("click", close);
    prevBtn.addEventListener("click", () => render(index - 1));
    nextBtn.addEventListener("click", () => render(index + 1));

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) close();
    });

    // Touch swipe support
    let touchStartX = 0;
    lightbox.addEventListener(
      "touchstart",
      (event) => {
        touchStartX = event.changedTouches[0].clientX;
      },
      { passive: true }
    );
    lightbox.addEventListener(
      "touchend",
      (event) => {
        const delta = event.changedTouches[0].clientX - touchStartX;
        if (Math.abs(delta) < 50) return;
        render(index + (delta < 0 ? 1 : -1));
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     7. Contact form (WhatsApp, no backend)
     ------------------------------------------------------------------------ */
  function initForm() {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");
    if (!form) return;

    const showStatus = (message, isError) => {
      if (!status) return;
      status.hidden = false;
      status.textContent = message;
      status.style.borderColor = isError ? "rgba(169, 103, 63, 0.4)" : "";
      status.style.color = isError ? "#8c4b28" : "";
      status.style.background = isError ? "rgba(169, 103, 63, 0.1)" : "";
    };

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const name = form.elements.namedItem("name");
      const contact = form.elements.namedItem("contact");
      const topic = form.elements.namedItem("topic");
      const message = form.elements.namedItem("message");

      const fields = [name, contact, message];
      const invalid = fields.find((field) => !field.value.trim());

      if (invalid) {
        showStatus("Mohon lengkapi nama, kontak, dan pesan terlebih dahulu.", true);
        invalid.focus();
        return;
      }

      const text = [
        `Halo Ibu Rizal, saya ${name.value.trim()}.`,
        `Kontak: ${contact.value.trim()}`,
        `Tujuan: ${topic.value}`,
        "",
        message.value.trim(),
        "",
        "— Dikirim dari situs Bubuk Kedelai Ibu Rizal"
      ].join("\n");

      const waUrl = `https://wa.me/6281931458545?text=${encodeURIComponent(text)}`;

      showStatus(
        "WhatsApp akan terbuka di tab baru dengan pesan yang sudah terisi. Jika tidak terbuka, hubungi +62 819-3145-8545 secara manual.",
        false
      );

      window.open(waUrl, "_blank", "noopener");
    });
  }

  /* ------------------------------------------------------------------------
     8. Utilities
     ------------------------------------------------------------------------ */
  function initYear() {
    const year = document.getElementById("year");
    if (year) year.textContent = String(new Date().getFullYear());
  }

  function initSmoothAnchors() {
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;
      const target = document.querySelector(targetId);
      if (!target) return;

      anchor.addEventListener("click", (event) => {
        if (prefersReducedMotion) return;
        event.preventDefault();
        const header = document.getElementById("siteHeader");
        const offset = (header ? header.offsetHeight : 0) + 8;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;

        window.scrollTo({ top, behavior: "smooth" });
        history.replaceState(null, "", targetId);

        // Move focus for keyboard and screen reader users
        target.setAttribute("tabindex", "-1");
        target.focus({ preventScroll: true });
        target.addEventListener(
          "blur",
          () => target.removeAttribute("tabindex"),
          { once: true }
        );
      });
    });
  }

  /* ------------------------------------------------------------------------ */
  const boot = () => {
    initHeader();
    initNavigation();
    initScrollSpy();
    initReveal();
    initVariants();
    initLightbox();
    initForm();
    initYear();
    initSmoothAnchors();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
