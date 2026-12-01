(() => {
  const { reinas = [], patrocinadores = [], logoRespaldo = "assets/Logo_+57_Drag_Colombia.jpeg" } =
    window.DRAG_DATA || {};

  function crearCardReina(item, { destacada = false } = {}) {
    const { escaparHTML } = DragUtils;
    const imgSrc = (item.imagen || "").trim() || logoRespaldo;

    return `
      <div class="drag-reina-slide ${destacada ? "is-realzada" : ""}">
        <article class="drag-card drag-reina-card">
          <div class="drag-card-media">
            <img src="${escaparHTML(imgSrc)}" alt="${escaparHTML(item.nombre)}"
                 onerror="this.onerror=null;this.src='${escaparHTML(logoRespaldo)}';" />
          </div>
          <div class="drag-card-body">
            <h3 class="drag-card-title">${escaparHTML(item.nombre)}</h3>
          </div>
        </article>
      </div>`;
  }

  // En PC (3 visibles) resalta la del centro; en móvil (1 visible) resalta la única
  function calcularDestacadaIndex(pos, vista, total) {
    if (vista === 3 && total >= 3) return (pos + 1) % total;
    return pos % total;
  }

  function calcularVista(totalActivas) {
    if (window.innerWidth < 900) return 1;
    return Math.min(3, totalActivas);
  }

  function montarSlider(selector, listaBase) {
    const wrap = document.querySelector(selector);
    if (!wrap) return;

    const activas = listaBase
      .filter((r) => r.visible !== false)
      .sort((a, b) => (a.orden ?? 999) - (b.orden ?? 999));

    if (!activas.length) {
      wrap.innerHTML = `<p class="drag-proximamente">Próximamente</p>`;
      return;
    }

    const n = activas.length;
    let pos = 0;

    // Construimos una pista circular con duplicados para que el desplazamiento sea fluido sin cortes
    const vueltas = n > 1 ? 3 : 1;
    const pistaDatos = Array.from({ length: n * vueltas }, (_, i) => activas[i % n]);
    const offsetBase = n > 1 ? n : 0;

    const controlesHTML =
      n > 1
        ? `
      <div class="drag-reinas-controls">
        <button type="button" class="drag-nav-arrow drag-reinas-prev" aria-label="Anterior">&lsaquo;</button>
        <div class="drag-reinas-dots">
          ${activas
          .map((_, i) => `<button type="button" class="drag-reinas-dot${i === 0 ? " is-active" : ""}" data-i="${i}"></button>`)
          .join("")}
        </div>
        <button type="button" class="drag-nav-arrow drag-reinas-next" aria-label="Siguiente">&rsaquo;</button>
      </div>`
        : "";

    wrap.innerHTML = `
      <div class="drag-reinas-viewport">
        <div class="drag-reinas-track"></div>
      </div>${controlesHTML}`;

    const track = wrap.querySelector(".drag-reinas-track");
    const dots = [...wrap.querySelectorAll(".drag-reinas-dot")];

    function actualizarDestacadas(vista) {
      const idxRealzadaLogico = calcularDestacadaIndex(pos, vista, n);
      const slides = [...track.children];
      slides.forEach((slide, i) => {
        const esRealzada = i % n === idxRealzadaLogico;
        slide.classList.toggle("is-realzada", esRealzada);
      });
    }

    function actualizarDots() {
      dots.forEach((dot, i) => dot.classList.toggle("is-active", i === pos));
    }

    function aplicarTransform(animado = true) {
      const vista = calcularVista(n);
      wrap.style.setProperty("--reinas-por-vista", String(vista));

      const primerSlide = track.firstElementChild;
      const slideAncho = primerSlide ? primerSlide.getBoundingClientRect().width : 0;
      const gapValor = parseFloat(getComputedStyle(track).gap) || 0;
      const pasoPx = slideAncho + gapValor;

      track.style.transition = animado ? "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)" : "none";
      track.style.transform = `translateX(${-(offsetBase + pos) * pasoPx}px)`;

      actualizarDestacadas(vista);
      actualizarDots();
    }

    function renderSlides() {
      const vista = calcularVista(n);
      const idxRealzadaLogico = calcularDestacadaIndex(pos, vista, n);
      track.innerHTML = pistaDatos
        .map((item, i) => crearCardReina(item, { destacada: i % n === idxRealzadaLogico }))
        .join("");
      aplicarTransform(false);
    }

    function siguiente(paso = 1) {
      if (n <= 1) return;
      pos += paso;

      // Si nos pasamos del bloque central, reajustamos sin animación para mantener el bucle infinito
      if (pos >= n) {
        aplicarTransform(true);
        window.setTimeout(() => {
          pos %= n;
          aplicarTransform(false);
        }, 560);
        return;
      }

      if (pos < 0) {
        pos = ((pos % n) + n) % n;
        aplicarTransform(false);
        return;
      }

      aplicarTransform(true);
    }

    renderSlides();

    wrap.querySelector(".drag-reinas-prev")?.addEventListener("click", () => {
      pos = pos === 0 ? n - 1 : pos - 1;
      aplicarTransform(true);
    });

    wrap.querySelector(".drag-reinas-next")?.addEventListener("click", () => siguiente(1));

    dots.forEach((dot) => {
      dot.addEventListener("click", () => {
        pos = Number(dot.dataset.i) || 0;
        aplicarTransform(true);
      });
    });

    if (n > 1) {
      let timer = window.setInterval(() => siguiente(1), 4000);
      wrap.addEventListener("mouseenter", () => window.clearInterval(timer));
      wrap.addEventListener("mouseleave", () => {
        window.clearInterval(timer);
        timer = window.setInterval(() => siguiente(1), 4000);
      });
    }

    window.addEventListener("resize", () => renderSlides());
  }

  function montarPatrocinadores(selector, items) {
    const el = document.querySelector(selector);
    if (!el || !items.length) return;
    const { escaparHTML } = DragUtils;

    // Repetimos la lista dentro de cada grupo para que supere el ancho de pantallas anchas
    const anchoContenedor = el.clientWidth || window.innerWidth || 1200;
    const anchoEstimadoTarjeta = 210;
    const tarjetasPorGrupo = Math.max(items.length * 2, Math.ceil((anchoContenedor * 1.5) / anchoEstimadoTarjeta));
    const grupoItems = Array.from({ length: tarjetasPorGrupo }, (_, i) => items[i % items.length]);

    const html = grupoItems
      .map(
        (p) => `
      <div class="drag-sponsor-card">
        <img src="${escaparHTML(p.logo || logoRespaldo)}" alt="Logo de ${escaparHTML(p.nombre)}" class="drag-sponsor-logo" loading="lazy" />
        <span class="drag-sponsor-name">${escaparHTML(p.nombre)}</span>
      </div>`
      )
      .join("");
    el.innerHTML = `<div class="drag-sponsors-track"><div class="drag-sponsors-group">${html}</div><div class="drag-sponsors-group" aria-hidden="true">${html}</div></div>`;
  }

  document.addEventListener("DOMContentLoaded", () => {
    if (typeof DragUtils === "undefined") return;
    montarSlider("#reinas-slider", reinas);
    const ep = document.querySelector("#episodios-preview");
    if (ep) ep.innerHTML = `<p class="drag-proximamente">Próximamente</p>`;
    montarPatrocinadores("#partners-grid", patrocinadores);
  });
})();