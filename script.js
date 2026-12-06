/* ==========================================================================
   DELCY.STUDIO — Interactive Portfolio Logic
   ========================================================================== */

(() => {
  "use strict";

  const PROJECTS = [
    {
      id: "maggi",
      category: "Social Media Post Design",
      title: "Sale Season — Maggi 70gm Retail Promo",
      image: "assets/social-maggi.png",
      description:
        "High-energy promotional social post built around a tactile receipt-pop framing device, bold 33% price tag, and playful Memphis checkerboard/squiggle elements to drive retail offers.",
      tags: ["Social Creative", "Promo Layout", "3D Tag Manipulation", "Typography"],
      swatches: ["#146B3A", "#FFD600", "#1E1E1B", "#F4A287"],
    },
    {
      id: "kurkure",
      category: "Social Media Post Design",
      title: "Special Offers — Kurkure 50% Off",
      image: "assets/social-kurkure.png",
      description:
        "Scroll-stopping FMCG campaign visual pairing saturated citrus orange and forest green typography with dynamic pack layering and a crisp 50% OFF hero callout.",
      tags: ["FMCG Social", "Color Contrast", "Pack Compositing", "Ad Creative"],
      swatches: ["#FF7300", "#1C5D2D", "#FFFFFF", "#F7B500"],
    },
    {
      id: "personalize",
      category: "Social Media Post Design",
      title: "Next Level Personalization — Passport Wallet",
      image: "assets/social-personalize.png",
      description:
        "Product spotlight designed for Personalize Hub, combining fresh lime gradients with clean benefit pills (Premium Quality Charms, Comfortable Design, Personalized Engraving).",
      tags: ["E-Commerce Post", "Product Spotlight", "Feature Callouts", "Visual Hierarchy"],
      swatches: ["#74B72E", "#1A1A1A", "#D7B46A", "#F4F7EF"],
    },
    {
      id: "santa",
      category: "Social Media Post Design",
      title: "Office Secret Santa Campaign",
      image: "assets/social-secret-santa.png",
      description:
        "Festive storytelling creative using conversational messaging bubbles alongside composite gift-box photography and a Christmas stocking focal point.",
      tags: ["Seasonal Campaign", "Photo Manipulation", "Conversational Copy", "Social Post"],
      swatches: ["#0B4F3B", "#C81D25", "#242A2B", "#D9A441"],
    },
    {
      id: "anniversary",
      category: "Social Media Post Design",
      title: "Work Anniversary — Corporate Spotlight",
      image: "assets/social-anniversary.png",
      description:
        "Clean corporate appreciation layout pairing an editorial monochrome portrait with energetic orange display typography and structured teal role badges.",
      tags: ["Corporate Branding", "Editorial Portrait", "Employee Spotlight", "LinkedIn Creative"],
      swatches: ["#F97316", "#1E6F8C", "#2A2A2A", "#FFFFFF"],
    },
    {
      id: "valentine",
      category: "Social Media Post Design",
      title: "Valentine’s Day Calendar Countdown",
      image: "assets/social-valentine.png",
      description:
        "Conceptual calendar-grid post drawing immediate attention to February 14th with a pinned custom gift box card, hand-script accent typography, and sparkling heart cutouts.",
      tags: ["Seasonal Teaser", "Grid Composition", "Conversion CTA", "Gifting Promo"],
      swatches: ["#73A839", "#C41E2E", "#4A2C22", "#F4F1EA"],
    },
    {
      id: "nexatech",
      category: "Logo Design & Brand Identity",
      title: "NexaTech — Geometric Tech Monogram",
      image: "assets/logo-nexatech.jpg",
      description:
        "Modern technology brand identity fusing an architectural ‘N’ monogram with subtle circuit nodes, showcased across stacked dark, light, and cobalt 3D cube mockups.",
      tags: ["Logo Design", "Tech Monogram", "3D Brand Mockup", "Visual Identity"],
      swatches: ["#1466F5", "#111216", "#F4F5F7", "#38BDF8"],
    },
    {
      id: "mayur",
      category: "Logo Design & Brand Identity",
      title: "Mayur Fashion — Peacock Emblem & Packaging",
      image: "assets/logo-mayur.png",
      description:
        "Luxury apparel identity uniting an ornate emerald-sapphire peacock illustration with a refined gold serif wordmark, translated onto boutique shopping bags and garments.",
      tags: ["Fashion Identity", "Custom Illustration", "Gold Typography", "Retail Packaging"],
      swatches: ["#0A1238", "#D49B35", "#1E8E7E", "#4C2359"],
    },
    {
      id: "jiyacha",
      category: "Logo Design & Brand Identity",
      title: "Jiya Cha — Assam Tea Identity & Packaging",
      image: "assets/logo-jiyacha.png",
      description:
        "Warm heritage beverage branding blending rolling Assam tea hills and fresh leaves with a steaming teacup icon, applied across kraft stand-up pouches and metal tins.",
      tags: ["Packaging Design", "Beverage Branding", "Icon Synthesis", "Print Mockup"],
      swatches: ["#164227", "#D9A441", "#C69C6D", "#F4F6F0"],
    },
    {
      id: "mulshi",
      category: "UI / UX Design Case Study",
      title: "Mulshi Hours — Real Estate Web Experience",
      image: "assets/uiux-mulshi-laptop.png",
      isUiUx: true,
      description:
        "Comprehensive landing page UI/UX for Siddhi Buildcon / Bhoomi: featuring a split terracotta hero, Project Overview, Location Highlights map, curated Amenities cards, Visual Poetry residence gallery, and RERA footer.",
      tags: ["UI/UX Design", "Landing Page", "Design System", "Real Estate Web"],
      swatches: ["#9A440E", "#FAF0E6", "#2B2118", "#5F7A52"],
    },
  ];

  // DOM helpers
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  // Toast utility
  const toastEl = $("#toast");
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("visible"), 2200);
  }

  // 1. Theme Toggle
  const rootEl = document.documentElement;
  const themeBtn = $("#themeToggle");
  const savedTheme = localStorage.getItem("delcy-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    rootEl.setAttribute("data-theme", savedTheme);
  }
  themeBtn?.addEventListener("click", () => {
    const next = rootEl.getAttribute("data-theme") === "dark" ? "light" : "dark";
    rootEl.setAttribute("data-theme", next);
    localStorage.setItem("delcy-theme", next);
    showToast(next === "dark" ? "Obsidian Studio Mode" : "Warm Paper Gallery Mode");
  });

  // 2. Artboard Grid Overlay Toggle
  const gridToggle = $("#gridToggle");
  gridToggle?.addEventListener("click", () => {
    const active = document.body.classList.toggle("show-grid");
    gridToggle.setAttribute("aria-pressed", String(active));
    showToast(active ? "12-Column Artboard Grid: ON" : "12-Column Artboard Grid: OFF");
  });

  // 3. Mobile Navigation Drawer
  const menuToggle = $("#menuToggle");
  const navLinks = $("#navLinks");
  menuToggle?.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });
  $$("#navLinks a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle?.setAttribute("aria-expanded", "false");
    });
  });

  // 4. Custom Studio Cursor & Live X/Y Coordinate Readout
  const cursor = $(".studio-cursor");
  const cursorLabel = $(".studio-cursor-label");
  const coordReadout = $("#coordReadout");

  if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    window.addEventListener("mousemove", (e) => {
      if (cursor) {
        cursor.classList.add("active");
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
      }
      if (coordReadout) {
        const x = String(Math.round(e.clientX)).padStart(4, "0");
        const y = String(Math.round(e.clientY)).padStart(4, "0");
        coordReadout.textContent = `X:${x} Y:${y}`;
      }
    });

    $$("[data-cursor]").forEach((target) => {
      target.addEventListener("mouseenter", () => {
        if (!cursor || !cursorLabel) return;
        cursor.classList.add("has-label");
        cursorLabel.textContent = target.dataset.cursor || "";
      });
      target.addEventListener("mouseleave", () => {
        if (!cursor) return;
        cursor.classList.remove("has-label");
      });
    });
  }

  // 5. Interactive Polaroid 3D Tilt
  const polaroid = $("#polaroidTilt");
  if (polaroid && window.matchMedia("(hover: hover)").matches) {
    polaroid.addEventListener("mousemove", (e) => {
      const rect = polaroid.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      const rx = (-py * 12).toFixed(2);
      const ry = (px * 12).toFixed(2);
      polaroid.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg) rotate(1.5deg)`;
    });
    polaroid.addEventListener("mouseleave", () => {
      polaroid.style.transform = "rotate(2.5deg)";
    });
  }

  // 6. Scroll Reveal & Nav Active Spy
  const revealEls = $$(".reveal");
  const revealInViewport = () => {
    const triggerBottom = window.innerHeight * 1.05;
    revealEls.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= triggerBottom) {
        el.classList.add("is-visible");
      }
    });
  };

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px -4% 0px" }
  );
  revealEls.forEach((el) => revealObserver.observe(el));

  let revealScheduled = false;
  const scheduleRevealCheck = () => {
    if (revealScheduled) return;
    revealScheduled = true;
    requestAnimationFrame(() => {
      revealScheduled = false;
      revealInViewport();
    });
  };
  window.addEventListener("scroll", scheduleRevealCheck, { passive: true });
  window.addEventListener("hashchange", () => setTimeout(revealInViewport, 50));
  window.addEventListener("load", revealInViewport);
  revealInViewport();

  const sections = $$("section[id]");
  const navSpy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          $$("#navLinks a").forEach((a) => {
            a.classList.toggle("active", a.dataset.section === id);
          });
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px" }
  );
  sections.forEach((s) => navSpy.observe(s));

  // 7. Portfolio Category Filtering
  const filterBtns = $$(".filter-btn");
  const workCards = $$(".work-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      workCards.forEach((card) => {
        const match = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !match);
        if (match) card.classList.add("is-visible");
      });
    });
  });

  // 8. Inline UI/UX Prototype Preview Switcher (Laptop vs Scroll Full Page)
  const uiModeBtns = $$("[data-ui-preview]");
  const laptopPane = $("#uiPreviewLaptop");
  const scrollPane = $("#uiPreviewScroll");

  uiModeBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const mode = btn.dataset.uiPreview;
      uiModeBtns.forEach((b) => b.classList.toggle("active", b === btn));
      laptopPane?.classList.toggle("active", mode === "laptop");
      scrollPane?.classList.toggle("active", mode === "scroll");
    });
  });

  // 9. Designer Artboard Lightbox Modal
  const modal = $("#lightboxModal");
  const lbCat = $("#lightboxCat");
  const lbTitle = $("#lightboxTitle");
  const lbImg = $("#lightboxImg");
  const lbScrollWrap = $("#lightboxScrollWrap");
  const lbDesc = $("#lightboxDesc");
  const lbTags = $("#lightboxTags");
  const lbSwatches = $("#lightboxSwatches");
  const lbUiBlock = $("#lightboxUiToggleBlock");
  const lbViewLaptop = $("#lbViewLaptop");
  const lbViewFull = $("#lbViewFull");

  let activeIndex = 0;

  function setLightboxUiView(mode) {
    const showFull = mode === "scroll";
    lbImg.hidden = showFull;
    lbScrollWrap.hidden = !showFull;
    lbViewLaptop?.classList.toggle("active", !showFull);
    lbViewFull?.classList.toggle("active", showFull);
  }

  function renderModal(index) {
    activeIndex = (index + PROJECTS.length) % PROJECTS.length;
    const item = PROJECTS[activeIndex];
    lbCat.textContent = item.category.toUpperCase();
    lbTitle.textContent = item.title;
    lbImg.src = item.image;
    lbImg.alt = item.title;
    lbDesc.textContent = item.description;

    lbTags.innerHTML = item.tags.map((t) => `<span class="chip">${t}</span>`).join("");

    lbSwatches.innerHTML = item.swatches
      .map(
        (hex) => `
      <button type="button" class="swatch-chip" data-copy="${hex}" title="Copy ${hex}">
        <i style="background:${hex}"></i>
        <span>${hex}</span>
      </button>
    `
      )
      .join("");

    $$(".swatch-chip", lbSwatches).forEach((chip) => {
      chip.addEventListener("click", () => copyText(chip.dataset.copy));
    });

    if (item.isUiUx) {
      lbUiBlock.hidden = false;
      setLightboxUiView("laptop");
    } else {
      lbUiBlock.hidden = true;
      lbImg.hidden = false;
      lbScrollWrap.hidden = true;
    }
  }

  function openModalById(id) {
    const idx = PROJECTS.findIndex((p) => p.id === id);
    if (idx === -1) return;
    renderModal(idx);
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  workCards.forEach((card) => {
    if (card.classList.contains("work-card-featured")) return;
    card.addEventListener("click", () => openModalById(card.dataset.id));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModalById(card.dataset.id);
      }
    });
  });

  $(".open-mulshi")?.addEventListener("click", (e) => {
    e.stopPropagation();
    openModalById("mulshi");
  });

  lbViewLaptop?.addEventListener("click", () => setLightboxUiView("laptop"));
  lbViewFull?.addEventListener("click", () => setLightboxUiView("scroll"));

  $("#lightboxClose")?.addEventListener("click", closeModal);
  $(".lightbox-backdrop")?.addEventListener("click", closeModal);
  $("#lightboxPrev")?.addEventListener("click", () => renderModal(activeIndex - 1));
  $("#lightboxNext")?.addEventListener("click", () => renderModal(activeIndex + 1));

  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") closeModal();
    if (e.key === "ArrowLeft") renderModal(activeIndex - 1);
    if (e.key === "ArrowRight") renderModal(activeIndex + 1);
  });

  // 10. Copy to Clipboard (Email, Phone, Swatches)
  async function copyText(val) {
    try {
      await navigator.clipboard.writeText(val);
      showToast(`Copied to clipboard: ${val}`);
    } catch {
      showToast(`Selected: ${val}`);
    }
  }

  $$(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", () => copyText(btn.dataset.copy));
  });

  // 11. Contact Brief Composer
  const contactForm = $("#contactForm");
  contactForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $("#senderName").value.trim();
    const focus = $("#projectType").value;
    const msg = $("#senderMsg").value.trim();

    if (!name || !msg) {
      showToast("Please enter your name and message.");
      return;
    }

    const subject = encodeURIComponent(`[Portfolio Inquiry] ${focus} — ${name}`);
    const body = encodeURIComponent(`Hi Delcy,\n\n${msg}\n\nBest,\n${name}`);
    window.location.href = `mailto:delcyjivrajani07@gmail.com?subject=${subject}&body=${body}`;
    showToast("Opening your email client...");
  });
})();
