
const DragCard = {
    /**
     * Crea una tarjeta de Reina con foto, nombre y acciones de presentación/detalle.
     */
    crearReinaCard(reina) {
        const article = document.createElement("article");
        article.className = "drag-card-elevated";
        article.style.padding = "16px";

        const foto = reina.foto || "assets/reina-placeholder.jpg";
        const nombre = reina.nombre || "Reina +57";
        const ciudad = reina.ciudad || "Colombia";

        article.innerHTML = `
      <img
        src="${foto}"
        alt="${nombre} — ${ciudad}"
        style="width: 100%; aspect-ratio: 3 / 4; object-fit: cover; border-radius: 12px; margin-bottom: 12px;"
      />
      <h3 class="t-title-lg" style="margin: 0 0 4px;">${nombre}</h3>
      <p class="t-mono-sm" style="color: var(--gold-bright); margin: 0 0 12px;">${ciudad}</p>
      <div style="display: flex; gap: 8px; flex-wrap: wrap;">
        <button
          type="button"
          class="drag-btn-primary"
          data-accion="presentacion"
          data-reina-id="${reina.id || ""}"
        >
          Ver presentación
        </button>
        <button
          type="button"
          class="drag-badge-pill t-label-sm"
          data-accion="detalle"
          data-reina-id="${reina.id || ""}"
          style="cursor: pointer;"
        >
          Ver detalle
        </button>
      </div>
    `;

        return article;
    },

    /**
     * Renderiza una lista de reinas en un contenedor (opcionalmente mezclada y limitada).
     */
    renderReinas(contenedorId, reinas, { aleatorio = true, limite = null } = {}) {
        const contenedor = document.getElementById(contenedorId);
        if (!contenedor || !Array.isArray(reinas)) return;

        let lista = aleatorio ? DragUtils.mezclarLista(reinas) : [...reinas];
        if (typeof limite === "number" && limite > 0) {
            lista = lista.slice(0, limite);
        }

        contenedor.innerHTML = "";
        lista.forEach((reina) => {
            contenedor.appendChild(this.crearReinaCard(reina));
        });
    },

    /**
     * Crea una tarjeta de Partner horizontal con borde dorado fino:
     * imagen cuadrada a la izquierda, título en fucsia, descripción y categoría/ciudad en dorado.
     */
    crearPartnerCard(partner) {
        const article = document.createElement("article");
        article.className = "drag-partner-card";

        const logo = partner.logo || "assets/partner-placeholder.jpg";
        const nombre = partner.nombre || "Partner Oficial";
        const descripcion = partner.descripcion || "";
        const meta = partner.meta || "Colombia";

        article.innerHTML = `
      <img src="${logo}" alt="${nombre}" class="drag-partner-card__thumb" />
      <div>
        <h3 class="t-title-md drag-partner-card__title">${nombre}</h3>
        <p class="t-body-md drag-partner-card__desc">${descripcion}</p>
        <p class="t-mono-sm drag-partner-card__meta">${meta}</p>
      </div>
    `;

        return article;
    },

    /**
     * Renderiza una lista de partners en un contenedor.
     */
    renderPartners(contenedorId, partners) {
        const contenedor = document.getElementById(contenedorId);
        if (!contenedor || !Array.isArray(partners)) return;

        contenedor.innerHTML = "";
        partners.forEach((partner) => {
            contenedor.appendChild(this.crearPartnerCard(partner));
        });
    }
};