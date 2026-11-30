(() => {
    const TEASER_MAX_SECONDS = 10;
    const SLIDE_DURATIONS_MS = [6000, 10000]; // 6s banner, 10s teaser

    const DRAG_HERO_MEDIA = {
        bannerSrc: "assets/hero-key-art.jpg",
        bannerAlt: "+57 Drag Colombia — Escenario y arte oficial",
        logoSrc: "assets/Logo_+57_Drag_Colombia.jpeg",
        logoAlt: "Emblema +57 Drag Colombia",
        kicker: "TEMPORADA INAUGURAL · MARZO / ABRIL 2027",
        headline: 'Un reality de <span>drag</span><br />con <span>sello colombiano</span>',
        tagline:
            "Arte escénico, moda de alta costura y el orgullo de nuestras regiones reunidos bajo una misma corona dorada.",
        teaserSrc: "assets/DragVideo.mp4",
        teaserPoster: "assets/hero-key-art.jpg",
        liveUrl: "https://www.youtube.com/@57DragColombia",
        liveLabel: "EN DIRECTO / PRÓXIMAMENTE",
    };

    function renderNavbar() {
        const host = document.getElementById("drag-navbar");
        if (!host) return;

        const currentPage = window.location.pathname.split("/").pop() || "index.html";
        const navItems = [
            { label: "Inicio", href: "index.html" },
            { label: "Reinas", href: "DragReinas.html" },
            { label: "Episodios", href: "DragEpisodios.html" },
            { label: "Partners", href: "DragPartners.html" },
            { label: "Acerca de", href: "DragAcercaDe.html" },
        ];

        host.innerHTML = `
      <div class="drag-container drag-nav-inner">
        <a href="index.html" class="drag-brand" aria-label="+57 Drag Colombia Inicio">
          <img
            src="${DRAG_HERO_MEDIA.logoSrc}"
            alt="${DRAG_HERO_MEDIA.logoAlt}"
            class="drag-brand-logo"
            onerror="this.style.display='none'; this.nextElementSibling.style.display='inline';"
          />
          <span class="drag-brand-fallback">+57 DRAG COLOMBIA</span>
          <span class="drag-brand-text">
            <strong>+57 Drag Colombia</strong>
            <small>Estreno 2027</small>
          </span>
        </a>

        <button
          type="button"
          class="drag-nav-toggle"
          aria-label="Abrir o cerrar menú de navegación"
          aria-expanded="false"
        >
          <span class="drag-nav-burger"></span>
        </button>

        <nav class="drag-nav-menu" aria-label="Navegación principal">
          <ul class="drag-nav-list">
            ${navItems
                .map((item) => {
                    const isActive = currentPage === item.href;
                    return `
                  <li>
                    <a
                      href="${item.href}"
                      class="drag-nav-link ${isActive ? "is-active" : ""}"
                    >
                      ${item.label}
                    </a>
                  </li>
                `;
                })
                .join("")}
          </ul>

          <a
            href="${DRAG_HERO_MEDIA.liveUrl}"
            target="_blank"
            rel="noopener noreferrer"
            class="drag-live-badge"
          >
            <span class="drag-live-dot" aria-hidden="true"></span>
            <span>${DRAG_HERO_MEDIA.liveLabel}</span>
          </a>
        </nav>
      </div>
    `;

        const toggle = host.querySelector(".drag-nav-toggle");
        const menu = host.querySelector(".drag-nav-menu");
        toggle?.addEventListener("click", () => {
            const isOpen = menu?.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
        });
    }

    function renderHeroSlider() {
        const host = document.getElementById("hero-slider");
        if (!host) return;

        const slides = [
            {
                id: "banner",
                html: `
          <div class="drag-hero-stage">
            <img
              src="${DRAG_HERO_MEDIA.bannerSrc}"
              alt="${DRAG_HERO_MEDIA.bannerAlt}"
              class="drag-hero-bg-img"
            />
            <div class="drag-hero-scrim" aria-hidden="true"></div>

            <div class="drag-container drag-hero-layout">
              <div class="drag-hero-left">
                <img
                  src="${DRAG_HERO_MEDIA.logoSrc}"
                  alt="${DRAG_HERO_MEDIA.logoAlt}"
                  class="drag-hero-emblem"
                />
              </div>

              <div class="drag-hero-right">
                <span class="drag-hero-pill">${DRAG_HERO_MEDIA.kicker}</span>
                <h1 class="drag-hero-main-title">${DRAG_HERO_MEDIA.headline}</h1>
                <p class="drag-hero-desc">${DRAG_HERO_MEDIA.tagline}</p>
                <div class="drag-hero-cta-group">
                  <button type="button" class="drag-cta-pink" data-action="open-teaser">
                    ▶ Ver teaser oficial
                  </button>
                  <a href="DragReinas.html" class="drag-cta-ghost">
                    Conocer a las Reinas
                  </a>
                </div>
              </div>
            </div>
          </div>
        `,
            },
            {
                id: "teaser",
                html: `
          <div class="drag-hero-stage" style="min-height: clamp(320px, 52vw, 560px);">
            <video
              src="${DRAG_HERO_MEDIA.teaserSrc}"
              poster="${DRAG_HERO_MEDIA.teaserPoster}"
              class="drag-hero-bg-img"
              autoplay
              muted
              playsinline
            ></video>
            <div class="drag-hero-scrim" aria-hidden="true"></div>
            <button type="button" class="drag-audio-btn" data-action="toggle-mute">
              Activar sonido
            </button>
          </div>
        `,
            },
        ];

        let activeIndex = 0;
        let autoSlideTimer = null;

        host.innerHTML = `
      <div class="drag-slider">
        <div class="drag-slider-track">
          ${slides
                .map(
                    (slide, idx) => `
                <article class="drag-slide ${idx === 0 ? "is-active" : ""}">
                  ${slide.html}
                </article>
              `
                )
                .join("")}
        </div>

        <div class="drag-slider-controls">
          <div class="drag-slider-bars" role="tablist" aria-label="Seleccionar diapositiva">
            ${slides
                .map(
                    (_, idx) => `
                  <button
                    type="button"
                    class="drag-slider-bar ${idx === 0 ? "is-active" : ""}"
                    aria-label="Diapositiva ${idx + 1}"
                    data-slide-to="${idx}"
                  ></button>
                `
                )
                .join("")}
          </div>

          <button type="button" class="drag-nav-arrow" data-action="prev" aria-label="Anterior">
            &lsaquo;
          </button>
          <button type="button" class="drag-nav-arrow" data-action="next" aria-label="Siguiente">
            &rsaquo;
          </button>
        </div>
      </div>
    `;

        const slideEls = Array.from(host.querySelectorAll(".drag-slide"));
        const barEls = Array.from(host.querySelectorAll(".drag-slider-bar"));
        const video = host.querySelector("video");
        const muteBtn = host.querySelector('[data-action="toggle-mute"]');

        function isUnmutedTeaserPlaying() {
            return Boolean(video && activeIndex === 1 && !video.muted && !video.paused);
        }

        function stopAutoSlide() {
            if (autoSlideTimer !== null) {
                window.clearTimeout(autoSlideTimer);
                autoSlideTimer = null;
            }
        }

        function startAutoSlide() {
            stopAutoSlide();
            if (isUnmutedTeaserPlaying()) return;
            const delay = SLIDE_DURATIONS_MS[activeIndex] ?? 6000;
            autoSlideTimer = window.setTimeout(() => {
                if (isUnmutedTeaserPlaying()) return;
                setSlide(activeIndex + 1, false);
            }, delay);
        }

        function handleTeaserTimeLimit() {
            if (!video || activeIndex !== 1) return;
            if (video.currentTime >= TEASER_MAX_SECONDS) {
                video.pause();
                video.currentTime = 0;
                video.muted = true;
                if (muteBtn) muteBtn.textContent = "Activar sonido";
                startAutoSlide();
            }
        }

        video?.addEventListener("timeupdate", handleTeaserTimeLimit);

        function setSlide(index, resetTimer = true) {
            activeIndex = (index + slideEls.length) % slideEls.length;
            slideEls.forEach((el, i) => el.classList.toggle("is-active", i === activeIndex));
            barEls.forEach((el, i) => el.classList.toggle("is-active", i === activeIndex));

            if (video) {
                if (activeIndex === 1) {
                    video.currentTime = 0;
                    video.play().catch(() => { });
                } else {
                    video.pause();
                    video.muted = true;
                    if (muteBtn) muteBtn.textContent = "Activar sonido";
                }
            }

            if (resetTimer) {
                startAutoSlide();
            } else {
                startAutoSlide();
            }
        }

        host.querySelector('[data-action="prev"]')?.addEventListener("click", (e) => {
            e.preventDefault();
            setSlide(activeIndex - 1);
        });

        host.querySelector('[data-action="next"]')?.addEventListener("click", (e) => {
            e.preventDefault();
            setSlide(activeIndex + 1);
        });

        barEls.forEach((bar) => {
            bar.addEventListener("click", () => {
                setSlide(Number(bar.dataset.slideTo));
            });
        });

        host.querySelector('[data-action="open-teaser"]')?.addEventListener("click", () => {
            setSlide(1);
        });

        muteBtn?.addEventListener("click", () => {
            if (!video) return;
            video.muted = !video.muted;
            muteBtn.textContent = video.muted ? "Activar sonido" : "Silenciar";
            if (video.muted) {
                startAutoSlide();
            } else {
                stopAutoSlide();
            }
        });

        startAutoSlide();
    }

    document.addEventListener("DOMContentLoaded", () => {
        renderNavbar();
        renderHeroSlider();
    });
})();