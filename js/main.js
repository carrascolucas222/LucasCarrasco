/**
 * LUCAS CARRASCO — Portfolio Interactive Logic
 * Handles bilingual i18n (ES/EN), custom cinema video player, screening modal,
 * staggered editorial photo lookbook & lightbox, filterable credits, and contact actions.
 */

(function () {
  "use strict";

  const DATA = window.ACTOR_DATA;
  if (!DATA) return;

  const state = {
    lang: localStorage.getItem("lc_lang") || DATA.meta.defaultLang || "es",
    photoFilter: "all",
    creditFilter: "all",
    activeSceneIndex: 0,
    lightboxIndex: 0,
    visiblePhotos: DATA.photos.slice()
  };

  /* ------------------------------------------------------------------------
     DOM Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function getNested(obj, path) {
    return path.split(".").reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : null), obj);
  }

  function formatTime(seconds) {
    if (!Number.isFinite(seconds) || seconds < 0) return "00:00";
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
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
     Opening Curtain & Scroll Reveals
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
    setTimeout(finish, 480);
  }

  function initScrollReveal() {
    const targets = $$(".reveal");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    targets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Header Scroll State, Active Section & Mobile Menu
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = $("#siteHeader");
    const navLinks = $$(".site-nav .nav-link");
    const sections = ["videobook", "book", "perfil", "trayectoria", "contacto"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const onScroll = () => {
      if (header) {
        header.classList.toggle("is-scrolled", window.scrollY > 28);
      }
      const scrollPos = window.scrollY + 180;
      let activeId = "";
      sections.forEach((sec) => {
        if (scrollPos >= sec.offsetTop) {
          activeId = sec.id;
        }
      });
      navLinks.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${activeId}`);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Mobile Menu
    const toggle = $("#menuToggle");
    const menu = $("#mobileMenu");
    const closeMenu = () => {
      if (!toggle || !menu) return;
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      document.body.classList.remove("menu-open");
    };

    if (toggle && menu) {
      toggle.addEventListener("click", () => {
        const isOpen = menu.classList.toggle("is-open");
        toggle.setAttribute("aria-expanded", String(isOpen));
        menu.setAttribute("aria-hidden", String(!isOpen));
        document.body.classList.toggle("menu-open", isOpen);
      });

      $$(".mobile-menu__link", menu).forEach((link) => {
        link.addEventListener("click", closeMenu);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Custom Editorial Cursor (Fine-Pointer Desktop Only)
     ------------------------------------------------------------------------ */
  function initCursor() {
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const cursor = $("#customCursor");
    const label = $("#cursorLabel");
    if (!cursor || !label) return;

    let mx = -100;
    let my = -100;
    let cx = -100;
    let cy = -100;

    document.addEventListener("mousemove", (e) => {
      mx = e.clientX;
      my = e.clientY;
      cursor.classList.add("is-visible");
    });

    document.addEventListener("mouseleave", () => {
      cursor.classList.remove("is-visible");
    });

    document.addEventListener("mouseover", (e) => {
      const target = e.target.closest("[data-cursor]");
      if (target) {
        label.textContent = target.getAttribute("data-cursor");
        cursor.classList.add("is-active");
      } else {
        cursor.classList.remove("is-active");
      }
    });

    const tick = () => {
      cx += (mx - cx) * 0.2;
      cy += (my - cy) * 0.2;
      cursor.style.left = `${cx}px`;
      cursor.style.top = `${cy}px`;
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  /* ------------------------------------------------------------------------
     Bilingual Rendering (ES / EN)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    state.lang = lang === "en" ? "en" : "es";
    localStorage.setItem("lc_lang", state.lang);
    document.documentElement.lang = state.lang;

    const dict = DATA.i18n[state.lang];
    document.title =
      state.lang === "es"
        ? "Lucas Carrasco — Actor · Cine & Teatro"
        : "Lucas Carrasco — Actor · Film & Theater";

    // Update all static data-i18n labels
    $$("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      const val = getNested(dict, key);
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    // Update language buttons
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

    // Update meta fields
    const locEl = $("#contactLocation");
    if (locEl) locEl.textContent = DATA.meta.location[state.lang];

    renderActiveSceneMeta();
    renderScenePlaylist();
    renderPhotoGrid();
    renderProfile();
    renderCredits();
  }

  /* ------------------------------------------------------------------------
     Videobook Player & Cinema Screening Modal
     ------------------------------------------------------------------------ */
  function renderActiveSceneMeta() {
    const scene = DATA.scenes[state.activeSceneIndex] || DATA.scenes[0];
    const lang = state.lang;
    const titleEl = $("#activeSceneTitle");
    const durEl = $("#activeSceneDuration");
    const durMetaEl = $("#activeSceneDurationMeta");
    const overlayTitle = $("#overlaySceneTitle");
    const overlayMeta = $("#overlaySceneMeta");
    const descEl = $("#activeSceneDesc");
    const coStarEl = $("#activeSceneCoStar");
    const modalTitle = $("#cinemaModalTitle");

    if (titleEl) titleEl.textContent = scene.title[lang];
    if (durEl) durEl.textContent = scene.duration;
    if (durMetaEl) durMetaEl.textContent = scene.duration;
    if (overlayTitle) overlayTitle.textContent = scene.title[lang];
    if (overlayMeta) overlayMeta.textContent = `${scene.category[lang]} · ${scene.duration}`;
    if (descEl) descEl.textContent = scene.description[lang];
    if (coStarEl) coStarEl.textContent = scene.coStar;
    if (modalTitle) modalTitle.textContent = `${scene.title[lang]} — ${scene.category[lang]} (${scene.duration})`;
  }

  function renderScenePlaylist() {
    const container = $("#scenePlaylist");
    if (!container) return;
    const lang = state.lang;

    container.innerHTML = DATA.scenes
      .map((scene, idx) => {
        const activeClass = idx === state.activeSceneIndex ? "is-active" : "";
        const upcomingClass = scene.available ? "" : "is-upcoming";
        const disabledAttr = scene.available ? "" : "disabled";
        return `
          <button type="button" class="scene-card ${activeClass} ${upcomingClass}" data-scene-idx="${idx}" ${disabledAttr}>
            <div class="scene-card__thumb">
              <img src="${scene.posterSrc}" alt="${scene.title[lang]}" loading="lazy" />
              <span class="scene-card__num">${scene.number}</span>
            </div>
            <div class="scene-card__body">
              <span class="scene-card__title">${scene.title[lang]}</span>
              <span class="scene-card__meta">${scene.category[lang]} · ${scene.duration}</span>
            </div>
          </button>
        `;
      })
      .join("");

    $$(".scene-card:not(.is-upcoming)", container).forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-scene-idx"));
        if (idx === state.activeSceneIndex) {
          const video = $("#mainVideo");
          if (video && video.paused) video.play();
          return;
        }
        state.activeSceneIndex = idx;
        const scene = DATA.scenes[idx];
        const video = $("#mainVideo");
        if (video && scene.videoSrc) {
          video.src = scene.videoSrc;
          video.poster = scene.posterSrc;
          video.load();
          video.play().catch(() => {});
        }
        renderActiveSceneMeta();
        renderScenePlaylist();
      });
    });
  }

  function initVideoPlayer() {
    const player = $("#inlinePlayer");
    const video = $("#mainVideo");
    const overlayBtn = $("#playerOverlayBtn");
    const playPauseBtn = $("#playPauseBtn");
    const muteBtn = $("#muteBtn");
    const volumeSlider = $("#volumeSlider");
    const progressTrack = $("#progressTrack");
    const progressFill = $("#progressFill");
    const progressBuffer = $("#progressBuffer");
    const progressThumb = $("#progressThumb");
    const timecode = $("#timecode");
    const fullscreenBtn = $("#fullscreenBtn");

    if (!player || !video) return;

    const togglePlay = () => {
      if (video.paused || video.ended) {
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    };

    if (overlayBtn) {
      overlayBtn.addEventListener("click", togglePlay);
    }

    if (playPauseBtn) {
      playPauseBtn.addEventListener("click", togglePlay);
    }

    video.addEventListener("click", togglePlay);

    video.addEventListener("play", () => {
      player.classList.add("is-playing", "has-started");
      player.setAttribute("data-cursor", "PAUSE");
    });

    video.addEventListener("pause", () => {
      player.classList.remove("is-playing");
      player.setAttribute("data-cursor", "PLAY");
    });

    video.addEventListener("ended", () => {
      player.classList.remove("is-playing");
      player.setAttribute("data-cursor", "REPLAY");
    });

    const syncTime = () => {
      const dur = video.duration || 213;
      const cur = video.currentTime || 0;
      const pct = Math.min(100, Math.max(0, (cur / dur) * 100));
      if (progressFill) progressFill.style.width = `${pct}%`;
      if (progressThumb) progressThumb.style.left = `${pct}%`;
      if (progressTrack) progressTrack.setAttribute("aria-valuenow", String(Math.round(pct)));
      if (timecode) timecode.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
    };

    video.addEventListener("loadedmetadata", syncTime);
    video.addEventListener("timeupdate", syncTime);

    video.addEventListener("progress", () => {
      if (video.duration > 0 && video.buffered.length > 0 && progressBuffer) {
        const end = video.buffered.end(video.buffered.length - 1);
        progressBuffer.style.width = `${Math.min(100, (end / video.duration) * 100)}%`;
      }
    });

    // Scrubbing
    if (progressTrack) {
      let dragging = false;
      const seekAt = (clientX) => {
        const rect = progressTrack.getBoundingClientRect();
        const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
        if (video.duration) {
          video.currentTime = ratio * video.duration;
          syncTime();
        }
      };

      progressTrack.addEventListener("mousedown", (e) => {
        dragging = true;
        seekAt(e.clientX);
      });
      window.addEventListener("mousemove", (e) => {
        if (dragging) seekAt(e.clientX);
      });
      window.addEventListener("mouseup", () => {
        dragging = false;
      });
      progressTrack.addEventListener("keydown", (e) => {
        if (!video.duration) return;
        if (e.key === "ArrowRight") {
          video.currentTime = Math.min(video.duration, video.currentTime + 5);
        } else if (e.key === "ArrowLeft") {
          video.currentTime = Math.max(0, video.currentTime - 5);
        }
      });
    }

    // Audio
    const syncMute = () => {
      player.classList.toggle("is-muted", video.muted || video.volume === 0);
    };

    if (muteBtn) {
      muteBtn.addEventListener("click", () => {
        video.muted = !video.muted;
        if (!video.muted && video.volume === 0) {
          video.volume = 0.8;
          if (volumeSlider) volumeSlider.value = "0.8";
        }
        syncMute();
      });
    }

    if (volumeSlider) {
      volumeSlider.addEventListener("input", () => {
        video.volume = Number(volumeSlider.value);
        video.muted = video.volume === 0;
        syncMute();
      });
    }

    // Fullscreen
    if (fullscreenBtn) {
      fullscreenBtn.addEventListener("click", () => {
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        } else if (player.requestFullscreen) {
          player.requestFullscreen().catch(() => {});
        } else if (video.webkitEnterFullscreen) {
          video.webkitEnterFullscreen();
        }
      });
    }

    // Cinema Modal Triggers
    const cinemaModal = $("#cinemaModal");
    const modalVideo = $("#modalVideo");

    const openCinemaModal = () => {
      if (!cinemaModal || !modalVideo) return;
      const currentPos = video.currentTime || 0;
      video.pause();
      cinemaModal.classList.add("is-open");
      cinemaModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
      if (currentPos > 0 && Number.isFinite(modalVideo.duration)) {
        modalVideo.currentTime = currentPos;
      }
      modalVideo.play().catch(() => {});
    };

    const closeCinemaModal = () => {
      if (!cinemaModal || !modalVideo) return;
      modalVideo.pause();
      cinemaModal.classList.remove("is-open");
      cinemaModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    };

    ["#headerReelBtn", "#heroPlayBtn", "#openCinemaModalBtn"].forEach((sel) => {
      const btn = $(sel);
      if (btn) btn.addEventListener("click", openCinemaModal);
    });

    $$('[data-close-modal="cinema"]').forEach((el) => {
      el.addEventListener("click", closeCinemaModal);
    });

    window.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && cinemaModal && cinemaModal.classList.contains("is-open")) {
        closeCinemaModal();
      }
    });

    window._openCinemaModal = openCinemaModal;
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
          <figure class="photo-card" data-photo-idx="${idx}" data-cursor="VIEW" tabindex="0" role="button" aria-label="${photo.title[lang]} — ${viewLabel}">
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
    // Filter pills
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

    // Lightbox controls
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
     Profile, Specs & Skills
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
    if (specsEl) {
      specsEl.innerHTML = p.specs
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

    const watchBadgeText = lang === "es" ? "▶ VER ESCENA" : "▶ WATCH SCENE";

    rowsEl.innerHTML = filtered
      .map((item) => {
        const highlightClass = item.highlight ? "is-highlight" : "";
        const badge = item.highlight ? `<span class="credit-row__watch">${watchBadgeText}</span>` : "";
        return `
          <div class="credit-row ${highlightClass}" ${item.highlight ? 'role="button" tabindex="0"' : ""}>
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
          window._openCinemaModal();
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

    // Social links
    const ig = $("#linkInstagram");
    const imdb = $("#linkImdb");
    const vimeo = $("#linkVimeo");
    if (ig) ig.href = DATA.meta.socials.instagram;
    if (imdb) imdb.href = DATA.meta.socials.imdb;
    if (vimeo) vimeo.href = DATA.meta.socials.vimeo;

    // Copy email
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

    // Print Casting Dossier / Comp Card
    ["#printDossierBtn", "#contactDossierBtn"].forEach((sel) => {
      const btn = $(sel);
      if (btn) btn.addEventListener("click", () => window.print());
    });

    // Inquiry form -> opens clean pre-filled email client draft & shows feedback
    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = ($("#inqName")?.value || "").trim();
        const sender = ($("#inqEmail")?.value || "").trim();
        const type = $("#inqType")?.value || "";
        const message = ($("#inqMessage")?.value || "").trim();

        if (!name || !sender || !message) {
          const warn =
            state.lang === "es"
              ? "Por favor, completa nombre, correo y detalles del proyecto."
              : "Please complete your name, email, and project details.";
          if (feedback) feedback.textContent = warn;
          return;
        }

        const subject = encodeURIComponent(`[Casting / Contacto] ${type} — ${name}`);
        const body = encodeURIComponent(
          `Nombre / Productora: ${name}\nEmail: ${sender}\nTipo de proyecto: ${type}\n\n${message}`
        );

        if (feedback) {
          feedback.textContent = `${DATA.i18n[state.lang].contact.formSuccess} ${email}`;
        }
        showToast(state.lang === "es" ? "Borrador de correo listo" : "Email draft ready");
        window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
      });
    }

    const yearEl = $("#footerYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     Language Switcher Bindings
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
    initCursor();
    initLanguageSwitcher();
    initVideoPlayer();
    initGalleryAndLightbox();
    initCreditsFilters();
    initContact();
    applyLanguage(state.lang);
    initScrollReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
