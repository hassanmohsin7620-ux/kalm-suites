/**
 * Kalm Suites — Interactive Client Application
 * Hydrates UI cleanly from window.KALM_CONFIG (config.js)
 */
(() => {
  "use strict";

  const config = window.KALM_CONFIG;
  if (!config) return;

  // Build mutable media map so owners can test local photo swaps live in session
  const defaultMediaMap = new Map(config.media.map((m) => [m.id, { ...m }]));
  const mediaMap = new Map(config.media.map((m) => [m.id, { ...m }]));
  let activeLogoOverride = config.brand.customLogoSrc || null;

  const AMENITY_ICONS = {
    kitchen: `<path d="M3 3h18v18H3z" stroke-width="1.5"/><path d="M3 10h18M9 10v11" stroke-width="1.5"/><circle cx="7" cy="6.5" r="1"/><circle cx="11" cy="6.5" r="1"/><path d="M15 14h2" stroke-width="1.5" stroke-linecap="round"/>`,
    wifi: `<path d="M5 12.55a11 11 0 0 1 14.08 0M1.42 9a16 16 0 0 1 21.16 0M8.53 16.11a6 6 0 0 1 6.95 0" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="20" r="1.2" fill="currentColor" stroke="none"/>`,
    parking: `<rect x="3" y="3" width="18" height="18" rx="2" stroke-width="1.5"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>`,
    tv: `<rect x="2" y="5" width="20" height="13" rx="2" stroke-width="1.5"/><path d="M8 21h8M12 18v3" stroke-width="1.5" stroke-linecap="round"/>`,
    elevator: `<rect x="4" y="2" width="16" height="20" rx="1.5" stroke-width="1.5"/><path d="M12 2v20M8 10l1.5-2 1.5 2M13 14l1.5 2 1.5-2" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`,
    ac: `<path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93 4.93 19.07" stroke-width="1.4" stroke-linecap="round"/><path d="M9 4l3 3 3-3M9 20l3-3 3 3M4 9l3 3-3 3M20 9l-3 3 3 3" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/>`,
    refrigerator: `<rect x="5" y="2" width="14" height="20" rx="2" stroke-width="1.5"/><path d="M5 10h14M9 6v2M9 13v4" stroke-width="1.5" stroke-linecap="round"/>`,
    laundry: `<rect x="4" y="2" width="16" height="20" rx="2" stroke-width="1.5"/><path d="M4 7h16" stroke-width="1.5"/><circle cx="12" cy="14" r="4.5" stroke-width="1.5"/><path d="M8.5 14.5c1.5-1.5 3.5-1.5 5 0s2.2.8 2 .3" stroke-width="1.3" stroke-linecap="round"/><circle cx="8" cy="4.5" r=".7" fill="currentColor" stroke="none"/><circle cx="11" cy="4.5" r=".7" fill="currentColor" stroke="none"/>`,
    security: `<path d="M23 7l-7 5 7 5V7z" stroke-width="1.5" stroke-linejoin="round"/><rect x="1" y="5" width="15" height="14" rx="2" stroke-width="1.5"/><circle cx="8.5" cy="12" r="2.2" stroke-width="1.4"/>`
  };

  function getMedia(id) {
    return mediaMap.get(id) || { id, label: id, src: "", alt: "", caption: "" };
  }

  /* ------------------------------------------------------------------
     Toast Notifications
     ------------------------------------------------------------------ */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => {
      toastEl.classList.remove("visible");
    }, 3000);
  }

  /* ------------------------------------------------------------------
     Logo Slot Hydration (Supports custom uploaded image or default SVG)
     ------------------------------------------------------------------ */
  const logoDefaultHtml = {};
  document.querySelectorAll("[data-logo-slot]").forEach((el) => {
    logoDefaultHtml[el.dataset.logoSlot] = el.innerHTML;
  });

  function renderLogos() {
    document.querySelectorAll("[data-logo-slot]").forEach((el) => {
      const slot = el.dataset.logoSlot;
      if (activeLogoOverride) {
        const tintClass = config.brand.tintUploadedLogoGold ? " brand-custom-img gold-tinted" : " brand-custom-img";
        el.innerHTML = `<img src="${activeLogoOverride}" alt="${config.brand.name} logo" class="${tintClass.trim()}">`;
      } else {
        el.innerHTML = logoDefaultHtml[slot];
      }
    });
  }

  /* ------------------------------------------------------------------
     Render Suites Grid & Comparison Table
     ------------------------------------------------------------------ */
  const suiteSlidesState = new Map();

  function renderSuites() {
    const grid = document.getElementById("suites-grid");
    if (!grid) return;

    grid.innerHTML = config.suites
      .map((suite, sIdx) => {
        const currentIdx = suiteSlidesState.get(suite.id) || 0;
        const slidesHtml = suite.gallery
          .map((mediaId, i) => {
            const m = getMedia(mediaId);
            return `<img
              src="${m.src}"
              alt="${m.alt}"
              class="suite-slide${i === currentIdx ? " active" : ""}"
              data-media-slot="${m.id}"
              data-suite-id="${suite.id}"
              data-slide-idx="${i}"
              loading="${sIdx === 0 && i === 0 ? "eager" : "lazy"}"
              decoding="async"
            >`;
          })
          .join("");

        const dotsHtml = suite.gallery
          .map(
            (_, i) =>
              `<button type="button" class="carousel-dot${i === currentIdx ? " active" : ""}" aria-label="Show photo ${i + 1} for ${suite.code}" data-dot-suite="${suite.id}" data-dot-idx="${i}"></button>`
          )
          .join("");

        const highlightsHtml = suite.highlights.map((h) => `<li>${h}</li>`).join("");

        return `
          <article class="suite-card reveal" id="${suite.id}">
            <div class="suite-media-wrap" data-carousel-suite="${suite.id}">
              <span class="suite-badge">${suite.code} &middot; ${suite.tag}</span>
              <div class="suite-media-track">
                ${slidesHtml}
              </div>
              <button type="button" class="carousel-btn carousel-prev" data-carousel-nav="${suite.id}" data-dir="-1" aria-label="Previous photo of ${suite.code}">&#8249;</button>
              <button type="button" class="carousel-btn carousel-next" data-carousel-nav="${suite.id}" data-dir="1" aria-label="Next photo of ${suite.code}">&#8250;</button>
              <div class="carousel-dots">${dotsHtml}</div>
            </div>

            <div class="suite-body">
              <div class="suite-meta-top">
                <span class="suite-code">${suite.code} &middot; ${suite.tag}</span>
                <span class="suite-ideal">${suite.idealFor}</span>
              </div>
              <h3 class="suite-title">${suite.title}</h3>
              <p class="suite-summary">${suite.summary}</p>

              <div class="suite-stats tabular">
                <div class="stat-cell">
                  <span class="stat-cell-val">${suite.capacityLabel}</span>
                  <span class="stat-cell-lbl">Capacity</span>
                </div>
                <div class="stat-cell">
                  <span class="stat-cell-val">${suite.bedroomsLabel}</span>
                  <span class="stat-cell-lbl">Bedrooms</span>
                </div>
                <div class="stat-cell">
                  <span class="stat-cell-val">${suite.bedsLabel}</span>
                  <span class="stat-cell-lbl">Beds</span>
                </div>
                <div class="stat-cell">
                  <span class="stat-cell-val">${suite.bathsLabel}</span>
                  <span class="stat-cell-lbl">Bath</span>
                </div>
              </div>

              <p class="suite-note">${suite.bathsNote}</p>

              <ul class="suite-highlights">${highlightsHtml}</ul>

              <div class="suite-actions">
                <a href="${suite.bookingUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold" id="book-${suite.id}-btn">
                  <span>Book on Airbnb</span>
                  <span aria-hidden="true">&nearr;</span>
                </a>
                <button type="button" class="btn btn-outline" data-inquire-suite="${suite.code} — ${suite.title} (${suite.tag})">
                  Direct Inquiry
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Render comparison table
    const tbody = document.getElementById("comparison-tbody");
    if (tbody && config.suites.length >= 2) {
      const [a, b] = config.suites;
      const rows = [
        ["Guest Capacity", a.capacityLabel, b.capacityLabel],
        ["Bedrooms", a.bedroomsLabel, b.bedroomsLabel],
        ["Bed Configuration", a.bedConfig, b.bedConfig],
        ["Bath / Washrooms", `${a.bathsLabel} (${a.bathsNote.replace("*", "")})`, b.bathsLabel],
        ["Lounge & Kitchen", a.livingSpace, b.livingSpace],
        ["Direct Booking", `<a href="${a.bookingUrl}" target="_blank" rel="noopener noreferrer" class="inline-gold-link">Reserve Listing A &nearr;</a>`, `<a href="${b.bookingUrl}" target="_blank" rel="noopener noreferrer" class="inline-gold-link">Reserve Listing B &nearr;</a>`]
      ];
      tbody.innerHTML = rows
        .map(
          ([label, valA, valB]) => `
          <tr>
            <th scope="row">${label}</th>
            <td class="tabular">${valA}</td>
            <td class="tabular">${valB}</td>
          </tr>
        `
        )
        .join("");
    }

    bindSuiteInteractions();
    observeReveals();
  }

  function setSuiteSlide(suiteId, newIndex) {
    const suite = config.suites.find((s) => s.id === suiteId);
    if (!suite) return;
    const total = suite.gallery.length;
    const idx = ((newIndex % total) + total) % total;
    suiteSlidesState.set(suiteId, idx);

    const wrap = document.querySelector(`[data-carousel-suite="${suiteId}"]`);
    if (!wrap) return;
    wrap.querySelectorAll(".suite-slide").forEach((img, i) => {
      img.classList.toggle("active", i === idx);
    });
    wrap.querySelectorAll(".carousel-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === idx);
    });
  }

  function bindSuiteInteractions() {
    document.querySelectorAll("[data-carousel-nav]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const suiteId = btn.dataset.carouselNav;
        const dir = Number(btn.dataset.dir);
        const current = suiteSlidesState.get(suiteId) || 0;
        setSuiteSlide(suiteId, current + dir);
      });
    });

    document.querySelectorAll("[data-dot-suite]").forEach((dot) => {
      dot.addEventListener("click", (e) => {
        e.stopPropagation();
        setSuiteSlide(dot.dataset.dotSuite, Number(dot.dataset.dotIdx));
      });
    });

    document.querySelectorAll(".suite-slide").forEach((img) => {
      img.addEventListener("click", () => {
        const suite = config.suites.find((s) => s.id === img.dataset.suiteId);
        if (!suite) return;
        const items = suite.gallery.map((id) => getMedia(id));
        openLightbox(items, Number(img.dataset.slideIdx));
      });
    });

    document.querySelectorAll("[data-inquire-suite]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const select = document.getElementById("inq-suite");
        if (select) {
          select.value = btn.dataset.inquireSuite;
        }
        const contactSection = document.getElementById("contact");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth" });
          window.setTimeout(() => {
            const nameInput = document.getElementById("inq-name");
            if (nameInput) nameInput.focus({ preventScroll: true });
          }, 550);
        }
      });
    });
  }

  /* ------------------------------------------------------------------
     Render Gallery Strip
     ------------------------------------------------------------------ */
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    const items = config.galleryIds.map((id) => getMedia(id));
    grid.innerHTML = items
      .map(
        (m, idx) => `
        <button type="button" class="gallery-item reveal" data-gallery-idx="${idx}" aria-label="View larger image: ${m.label}">
          <img src="${m.src}" alt="${m.alt}" data-media-slot="${m.id}" loading="eager" decoding="async">
          <span class="gallery-item-overlay">
            <span class="gallery-item-label">${m.label}</span>
            <span class="gallery-item-zoom" aria-hidden="true">+</span>
          </span>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll(".gallery-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        const freshItems = config.galleryIds.map((id) => getMedia(id));
        openLightbox(freshItems, Number(btn.dataset.galleryIdx));
      });
    });
  }

  /* ------------------------------------------------------------------
     Render Amenities & Landmarks
     ------------------------------------------------------------------ */
  function renderAmenities() {
    const grid = document.getElementById("amenities-grid");
    if (!grid) return;
    grid.innerHTML = config.amenities
      .map(
        (item) => `
        <article class="amenity-cell reveal">
          <svg class="amenity-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true">
            ${AMENITY_ICONS[item.id] || AMENITY_ICONS.kitchen}
          </svg>
          <h3 class="amenity-title">${item.title}</h3>
          <p class="amenity-detail">${item.detail}</p>
        </article>
      `
      )
      .join("");
  }

  function renderLandmarks() {
    const list = document.getElementById("landmarks-list");
    if (!list) return;
    list.innerHTML = config.landmarks
      .map(
        (lm) => `
        <div class="landmark-row">
          <span class="landmark-idx tabular">${lm.index}</span>
          <div>
            <div class="landmark-head">
              <h3 class="landmark-title">${lm.title}</h3>
              <span class="landmark-proximity">${lm.proximity}</span>
            </div>
            <p class="landmark-desc">${lm.description}</p>
          </div>
        </div>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------
     Update Static Media Slots (Hero / Exterior)
     ------------------------------------------------------------------ */
  function syncMediaSlots() {
    document.querySelectorAll("img[data-media-slot]").forEach((img) => {
      const m = getMedia(img.dataset.mediaSlot);
      if (m && m.src) {
        img.src = m.src;
        if (m.alt) img.alt = m.alt;
      }
    });
  }

  /* ------------------------------------------------------------------
     Quick Book Modal
     ------------------------------------------------------------------ */
  const bookModal = document.getElementById("book-modal");
  const modalSuitesList = document.getElementById("modal-suites-list");

  function openBookModal() {
    if (!bookModal || !modalSuitesList) return;
    modalSuitesList.innerHTML = config.suites
      .map((s) => {
        const heroMedia = getMedia(s.gallery[0]);
        return `
          <div class="modal-suite-card">
            <img src="${heroMedia.src}" alt="${heroMedia.alt}">
            <div class="modal-suite-body">
              <span class="suite-code">${s.code} &middot; ${s.tag}</span>
              <h3>${s.title}</h3>
              <p>${s.capacityLabel} &middot; ${s.bedroomsLabel} &middot; ${s.bedConfig}</p>
              <a href="${s.bookingUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-gold btn-sm btn-block">Reserve on Airbnb &nearr;</a>
            </div>
          </div>
        `;
      })
      .join("");
    bookModal.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("book-modal-close")?.focus();
  }

  function closeBookModal() {
    if (!bookModal) return;
    bookModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.getElementById("header-book-btn")?.addEventListener("click", openBookModal);
  document.getElementById("mobile-book-btn")?.addEventListener("click", () => {
    closeMobileDrawer();
    openBookModal();
  });
  document.getElementById("book-modal-close")?.addEventListener("click", closeBookModal);
  bookModal?.addEventListener("click", (e) => {
    if (e.target === bookModal) closeBookModal();
  });

  /* ------------------------------------------------------------------
     Lightbox Viewer
     ------------------------------------------------------------------ */
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxCounter = document.getElementById("lightbox-counter");
  let lightboxItems = [];
  let lightboxIdx = 0;

  function renderLightboxFrame() {
    const item = lightboxItems[lightboxIdx];
    if (!item || !lightboxImg) return;
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt || item.label || "";
    lightboxCaption.textContent = item.caption || item.label || "";
    lightboxCounter.textContent = `${lightboxIdx + 1} / ${lightboxItems.length}`;
  }

  function openLightbox(items, startIdx = 0) {
    if (!lightbox || !items.length) return;
    lightboxItems = items;
    lightboxIdx = startIdx;
    renderLightboxFrame();
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  document.getElementById("lightbox-close")?.addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev")?.addEventListener("click", () => {
    lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length;
    renderLightboxFrame();
  });
  document.getElementById("lightbox-next")?.addEventListener("click", () => {
    lightboxIdx = (lightboxIdx + 1) % lightboxItems.length;
    renderLightboxFrame();
  });
  lightbox?.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  /* ------------------------------------------------------------------
     Media Asset Slots Drawer (Live Local Photo / Logo Swapper)
     ------------------------------------------------------------------ */
  const mediaDrawer = document.getElementById("media-drawer");
  const mediaSlotsList = document.getElementById("media-slots-list");

  function renderMediaDrawer() {
    if (!mediaSlotsList) return;

    const logoThumb = activeLogoOverride || "assets/brand-logo-uploaded.png";
    const logoRow = `
      <div class="media-slot-row">
        <img src="${logoThumb}" alt="Brand logo slot preview" class="media-slot-thumb">
        <div class="media-slot-info">
          <strong>Brand Logo Slot</strong>
          <span>${activeLogoOverride ? "Custom image active" : "Minimalist gold SVG active"}</span>
          <label class="media-upload-label">
            Upload Logo
            <input type="file" accept="image/*" class="media-upload-input" id="upload-logo-slot">
          </label>
          ${!activeLogoOverride ? `<button type="button" class="media-upload-label" id="use-uploaded-logo-btn" style="margin-left:0.35rem;">Use Attached</button>` : ""}
        </div>
      </div>
    `;

    const photoRows = Array.from(mediaMap.values())
      .map(
        (m) => `
        <div class="media-slot-row">
          <img src="${m.src}" alt="${m.alt}" class="media-slot-thumb">
          <div class="media-slot-info">
            <strong>${m.label}</strong>
            <span>ID: <code>${m.id}</code></span>
            <label class="media-upload-label">
              Replace Photo
              <input type="file" accept="image/*" class="media-upload-input" data-upload-slot="${m.id}">
            </label>
          </div>
        </div>
      `
      )
      .join("");

    mediaSlotsList.innerHTML = logoRow + photoRows;

    document.getElementById("upload-logo-slot")?.addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const url = URL.createObjectURL(file);
      activeLogoOverride = url;
      renderLogos();
      renderMediaDrawer();
      showToast("Custom brand logo preview applied.");
    });

    document.getElementById("use-uploaded-logo-btn")?.addEventListener("click", () => {
      activeLogoOverride = "assets/brand-logo-uploaded.png";
      renderLogos();
      renderMediaDrawer();
      showToast("Attached brand logo preview applied.");
    });

    mediaSlotsList.querySelectorAll("[data-upload-slot]").forEach((input) => {
      input.addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        const slotId = input.dataset.uploadSlot;
        if (!file || !slotId) return;
        const url = URL.createObjectURL(file);
        const existing = getMedia(slotId);
        mediaMap.set(slotId, { ...existing, src: url });
        syncMediaSlots();
        renderMediaDrawer();
        showToast(`Preview updated for "${existing.label}".`);
      });
    });
  }

  function openMediaDrawer() {
    if (!mediaDrawer) return;
    renderMediaDrawer();
    mediaDrawer.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeMediaDrawer() {
    if (!mediaDrawer) return;
    mediaDrawer.hidden = true;
    document.body.style.overflow = "";
  }

  document.getElementById("open-media-drawer-inline")?.addEventListener("click", openMediaDrawer);
  document.getElementById("open-media-drawer-footer")?.addEventListener("click", openMediaDrawer);
  document.getElementById("media-drawer-close")?.addEventListener("click", closeMediaDrawer);
  document.getElementById("media-drawer-backdrop")?.addEventListener("click", closeMediaDrawer);
  document.getElementById("reset-media-btn")?.addEventListener("click", () => {
    defaultMediaMap.forEach((val, key) => mediaMap.set(key, { ...val }));
    activeLogoOverride = config.brand.customLogoSrc || null;
    renderLogos();
    syncMediaSlots();
    renderMediaDrawer();
    showToast("Default brand SVG and photography restored.");
  });

  /* ------------------------------------------------------------------
     Copy Phone Number + Toast
     ------------------------------------------------------------------ */
  const copyBtn = document.getElementById("copy-phone-btn");
  copyBtn?.addEventListener("click", async () => {
    const number = copyBtn.dataset.copy || config.contact.phoneRaw;
    try {
      await navigator.clipboard.writeText(number);
      showToast(`Copied ${number} to clipboard.`);
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = number;
      tmp.style.position = "fixed";
      tmp.style.opacity = "0";
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      document.body.removeChild(tmp);
      showToast(`Copied ${number} to clipboard.`);
    }
  });

  /* ------------------------------------------------------------------
     Inquiry Form Validation & WhatsApp Handoff
     ------------------------------------------------------------------ */
  const inquiryForm = document.getElementById("inquiry-form");
  const formError = document.getElementById("form-error");
  const confirmationBox = document.getElementById("inquiry-confirmation");
  const confirmSummary = document.getElementById("confirm-summary");
  const confirmWhatsappLink = document.getElementById("confirm-whatsapp-link");

  function buildInquiryPayload() {
    const name = document.getElementById("inq-name")?.value.trim() || "";
    const contact = document.getElementById("inq-contact")?.value.trim() || "";
    const suite = document.getElementById("inq-suite")?.value || "";
    const guests = document.getElementById("inq-guests")?.value || "";
    const checkin = document.getElementById("inq-checkin")?.value || "";
    const checkout = document.getElementById("inq-checkout")?.value || "";
    const notes = document.getElementById("inq-notes")?.value.trim() || "";

    if (!name) {
      return { error: "Please enter your full name so we can address your inquiry." };
    }
    if (!contact) {
      return { error: "Please provide a phone, WhatsApp number, or email address." };
    }
    if (checkin && checkout && checkout <= checkin) {
      return { error: "Check-out date should be after the check-in date." };
    }

    const lines = [
      `Hello Kalm Suites, I would like to inquire about availability:`,
      `• Name: ${name}`,
      `• Contact: ${contact}`,
      `• Suite: ${suite}`,
      `• Guests: ${guests}`
    ];
    if (checkin) lines.push(`• Check-in: ${checkin}`);
    if (checkout) lines.push(`• Check-out: ${checkout}`);
    if (notes) lines.push(`• Notes: ${notes}`);

    const waUrl = `${config.contact.whatsappUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
    return { name, contact, suite, guests, checkin, checkout, notes, waUrl };
  }

  function showConfirmation(payload) {
    if (!inquiryForm || !confirmationBox || !confirmSummary || !confirmWhatsappLink) return;
    inquiryForm.hidden = true;
    confirmationBox.hidden = false;
    const datePart = payload.checkin
      ? ` from ${payload.checkin}${payload.checkout ? ` to ${payload.checkout}` : ""}`
      : "";
    confirmSummary.textContent = `Thank you, ${payload.name}. Your inquiry for ${payload.suite} (${payload.guests}${datePart}) is ready to share with our concierge on WhatsApp or by calling ${config.contact.phoneRaw}.`;
    confirmWhatsappLink.href = payload.waUrl;
  }

  inquiryForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const res = buildInquiryPayload();
    if (res.error) {
      formError.textContent = res.error;
      return;
    }
    formError.textContent = "";
    showConfirmation(res);
    window.open(res.waUrl, "_blank", "noopener,noreferrer");
    showToast("Opening WhatsApp inquiry to +923144389189.");
  });

  document.getElementById("save-inquiry-btn")?.addEventListener("click", () => {
    const res = buildInquiryPayload();
    if (res.error) {
      formError.textContent = res.error;
      return;
    }
    formError.textContent = "";
    try {
      const saved = JSON.parse(localStorage.getItem("kalm_suites_inquiries") || "[]");
      saved.push({ ...res, createdAt: new Date().toISOString() });
      localStorage.setItem("kalm_suites_inquiries", JSON.stringify(saved));
    } catch {
      /* ignore storage restrictions */
    }
    showConfirmation(res);
    showToast("Inquiry recorded locally. Use WhatsApp or call to confirm.");
  });

  document.getElementById("reset-inquiry-btn")?.addEventListener("click", () => {
    inquiryForm.reset();
    inquiryForm.hidden = false;
    confirmationBox.hidden = true;
    formError.textContent = "";
  });

  /* ------------------------------------------------------------------
     Sticky Header, Active Nav & Mobile Drawer
     ------------------------------------------------------------------ */
  const header = document.getElementById("site-header");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const menuToggle = document.getElementById("mobile-menu-toggle");

  function openMobileDrawer() {
    mobileDrawer?.classList.add("open");
    mobileDrawer?.setAttribute("aria-hidden", "false");
    menuToggle?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  function closeMobileDrawer() {
    mobileDrawer?.classList.remove("open");
    mobileDrawer?.setAttribute("aria-hidden", "true");
    menuToggle?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  menuToggle?.addEventListener("click", openMobileDrawer);
  document.getElementById("mobile-drawer-close")?.addEventListener("click", closeMobileDrawer);
  mobileDrawer?.addEventListener("click", (e) => {
    if (e.target === mobileDrawer) closeMobileDrawer();
  });
  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", closeMobileDrawer);
  });

  function updateHeaderOnScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 36);
  }
  window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
  updateHeaderOnScroll();

  /* Keyboard Escape Support */
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (lightbox && !lightbox.hidden) closeLightbox();
      else if (mediaDrawer && !mediaDrawer.hidden) closeMediaDrawer();
      else if (bookModal && !bookModal.hidden) closeBookModal();
      else if (mobileDrawer?.classList.contains("open")) closeMobileDrawer();
    } else if (lightbox && !lightbox.hidden) {
      if (e.key === "ArrowRight") {
        lightboxIdx = (lightboxIdx + 1) % lightboxItems.length;
        renderLightboxFrame();
      } else if (e.key === "ArrowLeft") {
        lightboxIdx = (lightboxIdx - 1 + lightboxItems.length) % lightboxItems.length;
        renderLightboxFrame();
      }
    }
  });

  /* ------------------------------------------------------------------
     Scroll Reveal & Active Navigation Observer
     ------------------------------------------------------------------ */
  let revealObserver = null;
  function observeReveals() {
    const elements = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
    }
    elements.forEach((el) => revealObserver.observe(el));
  }

  function observeSectionsForNav() {
    const sections = ["suites", "amenities", "neighborhood", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (!("IntersectionObserver" in window) || !sections.length) return;

    const navObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            document.querySelectorAll(".main-nav .nav-link").forEach((link) => {
              link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px" }
    );
    sections.forEach((sec) => navObs.observe(sec));
  }

  /* ------------------------------------------------------------------
     Set Default Footer Year & Min Dates
     ------------------------------------------------------------------ */
  function initDefaults() {
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const today = new Date().toISOString().split("T")[0];
    const checkin = document.getElementById("inq-checkin");
    const checkout = document.getElementById("inq-checkout");
    if (checkin) checkin.min = today;
    if (checkout) checkout.min = today;
    checkin?.addEventListener("change", () => {
      if (checkout && checkin.value) {
        checkout.min = checkin.value;
      }
    });
  }

  /* Boot */
  initDefaults();
  renderLogos();
  renderSuites();
  renderGallery();
  renderAmenities();
  renderLandmarks();
  syncMediaSlots();
  observeReveals();
  observeSectionsForNav();
})();
