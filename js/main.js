/**
 * LUCAS CARRASCO — Portfolio Interactive Logic
 * Handles separate multi-view page routing (#inicio, #videobook, #escenas, #book, #perfil,
 * #trayectoria, #contacto), trilingual i18n (CAT / ES / EN), dynamic age from
 * DOB (22/12/2002), YouTube screening modal, photo lightbox,
 * filterable credits, and contact actions.
 */

(function () {
  "use strict";

  const DATA = window.ACTOR_DATA;
  if (!DATA) return;

  const VALID_VIEWS = ["inicio", "videobook", "escenas", "book", "perfil", "trayectoria", "contacto"];
  const VALID_LANGS = ["ca", "es", "en"];

  const savedLang = localStorage.getItem("lc_lang");
  const state = {
    lang: VALID_LANGS.includes(savedLang) ? savedLang : DATA.meta.defaultLang || "es",
    activeView: "inicio",
    photoFilter: "all",
    creditFilter: "all",
    sceneFilter: "all",
    lightboxIndex: 0,
    visiblePhotos: DATA.photos.slice()
  };

  /* ------------------------------------------------------------------------
     DOM & Utility Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function getNested(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
  }

  /**
   * Computes exact age dynamically from ISO date string (YYYY-MM-DD).
   */
  function computeAge(isoDate) {
    const parts = String(isoDate || "").split("-").map(Number);
    if (parts.length !== 3 || parts.some(Number.isNaN)) return null;
    const [year, month, day] = parts;
    const now = new Date();
    let age = now.getFullYear() - year;
    const mDiff = now.getMonth() + 1 - month;
    if (mDiff < 0 || (mDiff === 0 && now.getDate() < day)) {
      age -= 1;
    }
    return age;
  }

  function formatDobEuropean(isoDate) {
    const parts = String(isoDate || "").split("-");
    if (parts.length !== 3) return isoDate;
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2600);
  }

  /* ------------------------------------------------------------------------
     Opening Curtain
     ------------------------------------------------------------------------ */
  function initCurtain() {
    const finish = () => {
      document.body.classList.remove("is-loading");
      document.body.classList.add("is-ready");
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    setTimeout(finish, 460);
  }

  /* ------------------------------------------------------------------------
     Multi-View Page Router (Separate Sections)
     ------------------------------------------------------------------------ */
  function normalizeView(raw) {
    const clean = String(raw || "").replace(/^#/, "").trim().toLowerCase();
    if (clean === "" || clean === "top" || clean === "home") return "inicio";
    return VALID_VIEWS.includes(clean) ? clean : "inicio";
  }

  function closeMobileMenu() {
    const toggle = $("#menuToggle");
    const menu = $("#mobileMenu");
    if (!toggle || !menu) return;
    toggle.setAttribute("aria-expanded", "false");
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    document.body.classList.remove("menu-open");
  }

  function showView(viewName, options = {}) {
    const { updateHash = true } = options;
    const target = normalizeView(viewName);

    // Pause the featured YouTube player when navigating away.
    if (state.activeView === "videobook" && target !== "videobook") {
      const mainFrame = $("#mainYouTube");
      if (mainFrame) mainFrame.src = "about:blank";
    }

    if (target === "videobook") {
      const mainFrame = $("#mainYouTube");
      if (mainFrame && (!mainFrame.getAttribute("src") || mainFrame.getAttribute("src") === "about:blank")) {
        mainFrame.src = getYouTubeEmbedUrl(DATA.featuredVideo.youtubeId);
      }
    }

    state.activeView = target;

    // Toggle active page-view
    $$(".page-view").forEach((section) => {
      const match = section.getAttribute("data-view") === target;
      section.classList.toggle("is-active", match);
      section.setAttribute("aria-hidden", String(!match));
    });

    // Update desktop & mobile active nav link highlights
    $$("[data-nav]").forEach((link) => {
      if (link.classList.contains("nav-link") || link.classList.contains("mobile-menu__link")) {
        const isCurrent = link.getAttribute("data-nav") === target;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
          link.setAttribute("aria-current", "page");
        } else {
          link.removeAttribute("aria-current");
        }
      }
    });

    closeMobileMenu();

    if (updateHash) {
      const nextHash = `#${target}`;
      if (window.location.hash !== nextHash) {
        history.pushState({ view: target }, "", nextHash);
      }
    }

    // Always start each separated page cleanly at the top
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function initNavigation() {
    // Delegate all [data-nav] clicks to view router
    document.addEventListener("click", (e) => {
      const link = e.target.closest("[data-nav]");
      if (!link) return;
      e.preventDefault();
      const view = link.getAttribute("data-nav");
      showView(view, { updateHash: true });
    });

    // Support browser Back / Forward & direct hash links
    window.addEventListener("hashchange", () => {
      showView(window.location.hash, { updateHash: false });
    });

    window.addEventListener("popstate", () => {
      showView(window.location.hash, { updateHash: false });
    });

    // Mobile Menu toggle
    const toggle = $("#menuToggle");
    const menu = $("#mobileMenu");
    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
        menu.setAttribute("aria-hidden", String(!isOpen));
        document.body.classList.toggle("menu-open", isOpen);
      });
    }

    // Boot directly into requested hash view or default "inicio"
    showView(window.location.hash || "inicio", { updateHash: false });
  }

  /* ------------------------------------------------------------------------
     Trilingual Rendering (CAT / ES / EN)
     ------------------------------------------------------------------------ */
  function initHeroSlideshow() {
    const image = $("#heroSlideImage");
    const previous = $("#heroSlidePrev");
    const next = $("#heroSlideNext");
    const toggle = $("#heroSlideToggle");
    if (!image) return;

    const slides = [
      "assets/media/photos/lucas-hero-editorial.jpg",
      "assets/media/photos/lucas-portrait-studio.jpg",
      "assets/media/photos/lucas-closeup-intense.jpg",
      "assets/media/photos/lucas-mid-portrait.jpg"
    ];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let activeSlide = 0;
    let paused = reducedMotion;
    let intervalId = null;
    let fadeTimeout = null;

    const updateControls = () => {
      const dict = DATA.i18n[state.lang].hero;
      if (previous) previous.setAttribute("aria-label", dict.slidePrev);
      if (next) next.setAttribute("aria-label", dict.slideNext);
      if (toggle) {
        toggle.setAttribute("aria-label", paused ? dict.playSlides : dict.pauseSlides);
        toggle.textContent = paused ? "▶" : "Ⅱ";
      }
    };

    const showSlide = (offset) => {
      activeSlide = (activeSlide + offset + slides.length) % slides.length;
      image.classList.add("is-fading");
      window.clearTimeout(fadeTimeout);
      fadeTimeout = window.setTimeout(() => {
        image.src = slides[activeSlide];
        image.alt = "Lucas Carrasco";
        image.classList.remove("is-fading");
      }, 320);
    };

    const startRotation = () => {
      window.clearInterval(intervalId);
      if (!paused) intervalId = window.setInterval(() => showSlide(1), 6500);
    };

    if (previous) previous.addEventListener("click", () => {
      showSlide(-1);
      startRotation();
    });
    if (next) next.addEventListener("click", () => {
      showSlide(1);
      startRotation();
    });
    if (toggle) toggle.addEventListener("click", () => {
      paused = !paused;
      startRotation();
      updateControls();
    });

    window._updateHeroSlideLabels = updateControls;
    updateControls();
    startRotation();
  }

  function applyLanguage(lang) {
    state.lang = VALID_LANGS.includes(lang) ? lang : "es";
    localStorage.setItem("lc_lang", state.lang);
    document.documentElement.lang = state.lang;

    const dict = DATA.i18n[state.lang];
    document.title = dict.pageTitle;

    // Update all static data-i18n labels
    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getNested(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    // Update language buttons (header + mobile)
    $$(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    // Update form placeholders & project type options
    const nameInput = $("#inqName");
    const emailInput = $("#inqEmail");
    const msgInput = $("#inqMessage");
    const typeSelect = $("#inqType");
    if (nameInput) nameInput.placeholder = dict.contact.fieldNamePh;
    if (emailInput) emailInput.placeholder = dict.contact.fieldEmailPh;
    if (msgInput) msgInput.placeholder = dict.contact.fieldMessagePh;
    if (typeSelect) {
      typeSelect.innerHTML = dict.contact.fieldTypes
        .map((opt) => `<option value="${opt}">${opt}</option>`)
        .join("");
    }

    // Update location & coordinates
    const locEl = $("#contactLocation");
    if (locEl) locEl.textContent = DATA.meta.location[state.lang];
    if (typeof window._updateHeroSlideLabels === "function") window._updateHeroSlideLabels();

    renderSceneLibrary();
    renderPhotoGrid();
    renderProfile();
    renderCredits();
  }

  /* ------------------------------------------------------------------------
     Videobook Player & Cinema Screening Modal
     ------------------------------------------------------------------------ */
  function getYouTubeEmbedUrl(videoId, autoplay = false) {
    const params = new URLSearchParams({
      rel: "0",
      playsinline: "1",
      enablejsapi: "1"
    });
    if (window.location.origin !== "null") params.set("origin", window.location.origin);
    if (autoplay) params.set("autoplay", "1");
    return "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId) + "?" + params;
  }

  function renderSceneLibrary() {
    const container = $("#sceneLibrary");
    const emptyMessage = $("#sceneLibraryEmpty");
    if (!container) return;

    const lang = state.lang;
    const dict = DATA.i18n[lang].scenes;
    const visibleScenes = DATA.scenes.filter((scene) =>
      state.sceneFilter === "all" || scene.type === state.sceneFilter
    );

    if (emptyMessage) emptyMessage.hidden = visibleScenes.length > 0;
    container.innerHTML = visibleScenes
      .map((scene) =>
        '<button type="button" class="scene-video-card" data-scene-id="' + scene.id + '" aria-label="' + dict.play + ': ' + scene.title[lang] + '">' +
          '<span class="scene-video-card__thumb">' +
            '<img src="https://img.youtube.com/vi/' + scene.youtubeId + '/hqdefault.jpg" alt="" loading="lazy" />' +
            '<span class="scene-video-card__play" aria-hidden="true">▶</span>' +
            '<span class="scene-video-card__num">' + scene.number + '</span>' +
          '</span>' +
          '<span class="scene-video-card__body">' +
            '<span class="scene-video-card__title">' + scene.title[lang] + '</span>' +
            '<span class="scene-video-card__meta">' + scene.category[lang] + '</span>' +
          '</span>' +
        '</button>'
      )
      .join("");

    $$(".scene-video-card", container).forEach((button) => {
      button.addEventListener("click", () => {
        const scene = DATA.scenes.find((item) => item.id === button.getAttribute("data-scene-id"));
        if (scene && typeof window._openYouTubeModal === "function") {
          window._openYouTubeModal(scene.youtubeId, scene.title[lang]);
        }
      });
    });
  }

  function initSceneFilters() {
    $$("#sceneFilters .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.sceneFilter = pill.getAttribute("data-filter");
        $$("#sceneFilters .filter-pill").forEach((item) => {
          const active = item === pill;
          item.classList.toggle("is-active", active);
          item.setAttribute("aria-selected", String(active));
        });
        renderSceneLibrary();
      });
    });
  }

  function initVideoPlayer() {
    const mainFrame = $("#mainYouTube");
    const cinemaModal = $("#cinemaModal");
    const modalFrame = $("#modalYouTube");
    const modalTitle = $("#cinemaModalTitle");

    if (mainFrame && state.activeView === "videobook" && !mainFrame.getAttribute("src")) {
      mainFrame.src = getYouTubeEmbedUrl(DATA.featuredVideo.youtubeId);
    }

    const openYouTubeModal = (videoId, title) => {
      if (!cinemaModal || !modalFrame) return;
      if (modalTitle) modalTitle.textContent = title;
      modalFrame.src = getYouTubeEmbedUrl(videoId, true);
      cinemaModal.classList.add("is-open");
      cinemaModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    };

    const openFeaturedVideo = () => {
      const title = DATA.i18n[state.lang].videobook.featuredTitle;
      openYouTubeModal(DATA.featuredVideo.youtubeId, title);
    };

    const closeCinemaModal = () => {
      if (!cinemaModal || !modalFrame) return;
      modalFrame.src = "about:blank";
      cinemaModal.classList.remove("is-open");
      cinemaModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    };

    ["#headerReelBtn", "#openCinemaModalBtn"].forEach((selector) => {
      const button = $(selector);
      if (button) button.addEventListener("click", openFeaturedVideo);
    });

    $$('[data-close-modal="cinema"]').forEach((element) => {
      element.addEventListener("click", closeCinemaModal);
    });

    window.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && cinemaModal && cinemaModal.classList.contains("is-open")) {
        closeCinemaModal();
      }
    });

    window._openYouTubeModal = openYouTubeModal;
    window._openCinemaModal = openFeaturedVideo;
  }
  /* ------------------------------------------------------------------------
     Editorial Photo Book & Lightbox
     ------------------------------------------------------------------------ */
  function renderPhotoGrid() {
    const grid = $("#lookbookGrid");
    if (!grid) return;

    const lang = state.lang;
    const viewLabel = DATA.i18n[lang].book.viewAction;
    state.visiblePhotos =
      state.photoFilter === "all"
        ? DATA.photos.slice()
        : DATA.photos.filter((p) => p.category === state.photoFilter);

    grid.classList.toggle("is-staggered", state.photoFilter === "all");

    grid.innerHTML = state.visiblePhotos
      .map(
        (photo, idx) => `
          <figure class="photo-card" data-photo-idx="${idx}" tabindex="0" role="button" aria-label="${photo.title[lang]} — ${viewLabel}">
            <div class="photo-card__frame">
              <img
                src="${photo.thumb}"
                alt="${photo.alt[lang]}"
                class="photo-card__img"
                width="840"
                height="1260"
                loading="lazy"
              />
              <div class="photo-card__overlay">
                <span class="photo-card__tag">${photo.tag[lang]}</span>
                <span class="photo-card__zoom">${viewLabel} +</span>
              </div>
            </div>
            <figcaption class="photo-card__caption">
              <span class="photo-card__title">${photo.title[lang]}</span>
              <span class="photo-card__index">${photo.index}</span>
            </figcaption>
          </figure>
        `
      )
      .join("");

    $$(".photo-card", grid).forEach((card) => {
      const open = () => openLightbox(Number(card.getAttribute("data-photo-idx")), state.visiblePhotos);
      card.addEventListener("click", open);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  let activeLightboxList = DATA.photos;

  function openLightbox(index, list = DATA.photos) {
    activeLightboxList = list;
    state.lightboxIndex = (index + list.length) % list.length;
    updateLightboxContent();

    const modal = $("#photoLightbox");
    if (modal) {
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    }
  }

  function updateLightboxContent() {
    const photo = activeLightboxList[state.lightboxIndex];
    if (!photo) return;
    const lang = state.lang;

    const img = $("#lightboxImg");
    const title = $("#lightboxTitle");
    const counter = $("#lightboxCounter");
    const specs = $("#lightboxSpecs");
    const dl = $("#lightboxDownload");

    if (img) {
      img.src = photo.full;
      img.alt = photo.alt[lang];
    }
    if (title) title.textContent = photo.title[lang];
    if (counter) {
      counter.textContent = `${String(state.lightboxIndex + 1).padStart(2, "0")} / ${String(activeLightboxList.length).padStart(2, "0")}`;
    }
    if (specs) specs.textContent = `${photo.tag[lang].toUpperCase()} · ${photo.specs}`;
    if (dl) {
      dl.href = photo.full;
      dl.setAttribute("download", `Lucas-Carrasco-${photo.id}.jpg`);
    }
  }

  function closeLightbox() {
    const modal = $("#photoLightbox");
    if (modal) {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    }
  }

  function initGalleryAndLightbox() {
    $$("#photoFilters .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.photoFilter = pill.getAttribute("data-filter");
        $$("#photoFilters .filter-pill").forEach((p) => {
          const active = p === pill;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-selected", String(active));
        });
        renderPhotoGrid();
      });
    });

    // Hero portraits open directly in full-res Lightbox
    const heroMain = $("#heroMainFigure");
    const heroInset = $("#heroInsetBtn");
    if (heroMain) heroMain.addEventListener("click", () => openLightbox(0, DATA.photos));
    if (heroInset) heroInset.addEventListener("click", () => openLightbox(1, DATA.photos));

    const prev = $("#lightboxPrev");
    const next = $("#lightboxNext");
    if (prev) {
      prev.addEventListener("click", () => {
        state.lightboxIndex = (state.lightboxIndex - 1 + activeLightboxList.length) % activeLightboxList.length;
        updateLightboxContent();
      });
    }
    if (next) {
      next.addEventListener("click", () => {
        state.lightboxIndex = (state.lightboxIndex + 1) % activeLightboxList.length;
        updateLightboxContent();
      });
    }

    $$('[data-close-modal="lightbox"]').forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    window.addEventListener("keydown", (e) => {
      const modal = $("#photoLightbox");
      if (!modal || !modal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft" && prev) prev.click();
      if (e.key === "ArrowRight" && next) next.click();
    });
  }

  /* ------------------------------------------------------------------------
     Profile, Dynamic Age (DOB 22/12/2002), Specs & Skills
     ------------------------------------------------------------------------ */
  function renderProfile() {
    const p = DATA.i18n[state.lang].profile;
    const quoteEl = $("#profileQuote");
    const bioEl = $("#profileBio");
    const specsEl = $("#specsTable");
    const skillsEl = $("#skillsList");

    if (quoteEl) quoteEl.textContent = p.quote;
    if (bioEl) {
      bioEl.innerHTML = p.bioParagraphs.map((para) => `<p>${para}</p>`).join("");
    }

    const dynamicAge = computeAge(DATA.meta.birthDate);
    const formattedDob = formatDobEuropean(DATA.meta.birthDate);
    const ageSpec = {
      label: p.ageLabel,
      value: dynamicAge !== null ? `${dynamicAge} ${p.ageSuffix} (${formattedDob})` : formattedDob
    };

    const fullSpecs = [ageSpec, ...p.specs];

    if (specsEl) {
      specsEl.innerHTML = fullSpecs
        .map(
          (item) => `
          <div class="spec-row">
            <dt>${item.label}</dt>
            <dd>${item.value}</dd>
          </div>
        `
        )
        .join("");
    }
    if (skillsEl) {
      skillsEl.innerHTML = p.skills
        .map((skill) => `<li class="skill-chip">${skill}</li>`)
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Credits & Training Archive
     ------------------------------------------------------------------------ */
  function renderCredits() {
    const rowsEl = $("#creditsRows");
    if (!rowsEl) return;

    const lang = state.lang;
    const filtered =
      state.creditFilter === "all"
        ? DATA.credits
        : DATA.credits.filter((c) => c.category === state.creditFilter);

    const watchBadgeText = DATA.i18n[lang].credits.watchBadge;

    rowsEl.innerHTML = filtered
      .map((item) => {
        const highlightClass = item.highlight ? "is-highlight" : "";
        const badge = item.highlight ? `<span class="credit-row__watch">${watchBadgeText}</span>` : "";
        return `
          <div class="credit-row ${highlightClass}" ${item.highlight ? 'role="button" tabindex="0" data-video-id="' + (item.youtubeId || "") + '" data-video-title="' + item.project[lang] + '"' : ""}>
            <span class="credit-row__year">${item.year}</span>
            <span class="credit-row__project">${item.project[lang]} ${badge}</span>
            <span class="credit-row__role">${item.role[lang]}</span>
            <span class="credit-row__director">${item.director[lang]}</span>
            <span class="credit-row__medium">${item.medium[lang]}</span>
          </div>
        `;
      })
      .join("");

    $$(".credit-row.is-highlight", rowsEl).forEach((row) => {
      const trigger = () => {
        if (typeof window._openCinemaModal === "function") {
          const videoId = row.getAttribute("data-video-id");
          const videoTitle = row.getAttribute("data-video-title");
          if (videoId && typeof window._openYouTubeModal === "function") {
            window._openYouTubeModal(videoId, videoTitle);
          } else {
            window._openCinemaModal();
          }
        }
      };
      row.addEventListener("click", trigger);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger();
        }
      });
    });
  }

  function initCreditsFilters() {
    $$("#creditsFilters .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        state.creditFilter = pill.getAttribute("data-filter");
        $$("#creditsFilters .filter-pill").forEach((p) => {
          const active = p === pill;
          p.classList.toggle("is-active", active);
          p.setAttribute("aria-selected", String(active));
        });
        renderCredits();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Contact, Copy Email, Comp Card Print & Inquiry Mailto
     ------------------------------------------------------------------------ */
  function initContact() {
    const email = DATA.meta.email;
    const emailLink = $("#contactEmailLink");
    const mobileEmail = $("#mobileEmail");
    const copyBtn = $("#copyEmailBtn");
    const copyLabel = $("#copyEmailLabel");
    const form = $("#contactForm");
    const feedback = $("#formFeedback");

    if (emailLink) {
      emailLink.textContent = email;
      emailLink.href = `mailto:${email}`;
    }
    if (mobileEmail) {
      mobileEmail.textContent = email;
      mobileEmail.href = `mailto:${email}`;
    }

    const ig = $("#linkInstagram");
    const youtube = $("#linkYoutube");
    const headerIg = $("#headerInstagram");
    const headerYoutube = $("#headerYoutube");
    const footerIg = $("#footerInstagram");
    const footerYoutube = $("#footerYoutube");
    if (ig) ig.href = DATA.meta.socials.instagram;
    if (youtube) youtube.href = DATA.meta.socials.youtube;
    if (headerIg) headerIg.href = DATA.meta.socials.instagram;
    if (headerYoutube) headerYoutube.href = DATA.meta.socials.youtube;
    if (footerIg) footerIg.href = DATA.meta.socials.instagram;
    if (footerYoutube) footerYoutube.href = DATA.meta.socials.youtube;

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(email);
        } catch (_) {
          const tmp = document.createElement("textarea");
          tmp.value = email;
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand("copy");
          document.body.removeChild(tmp);
        }
        const copiedText = DATA.i18n[state.lang].contact.copiedEmail;
        if (copyLabel) copyLabel.textContent = copiedText;
        showToast(`${copiedText}: ${email}`);
        setTimeout(() => {
          if (copyLabel) copyLabel.textContent = DATA.i18n[state.lang].contact.copyEmail;
        }, 2200);
      });
    }

    ["#printDossierBtn", "#contactDossierBtn"].forEach((sel) => {
      const btn = $(sel);
      if (btn) btn.addEventListener("click", () => window.print());
    });

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = ($("#inqName")?.value || "").trim();
        const sender = ($("#inqEmail")?.value || "").trim();
        const type = $("#inqType")?.value || "";
        const message = ($("#inqMessage")?.value || "").trim();
        const dict = DATA.i18n[state.lang].contact;

        if (!name || !sender || !message) {
          if (feedback) feedback.textContent = dict.formWarn;
          return;
        }

        const subject = encodeURIComponent(`[Casting / Contacto] ${type} — ${name}`);
        const body = encodeURIComponent(
          `Nombre / Productora: ${name}\nEmail: ${sender}\nTipo de proyecto: ${type}\n\n${message}`
        );

        if (feedback) {
          feedback.textContent = `${dict.formSuccess} ${email}`;
        }
        showToast(dict.draftReady);
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      });
    }

    const yearEl = $("#footerYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Language Switcher Bindings (CAT / ES / EN)
     ------------------------------------------------------------------------ */
  function initLanguageSwitcher() {
    $$(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        applyLanguage(lang);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  function init() {
    initCurtain();
    initNavigation();
    initHeroSlideshow();
    initLanguageSwitcher();
    initVideoPlayer();
    initSceneFilters();
    initGalleryAndLightbox();
    initCreditsFilters();
    initContact();
    applyLanguage(state.lang);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
