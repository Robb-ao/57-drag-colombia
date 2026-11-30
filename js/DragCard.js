(() => {
    const DRAG_DATA = {
        reinas: [
            {
                nombre: "Reina del Caribe",
                region: "Región Caribe",
                estilo: "Glamour tropical y brillo escénico",
                imagen: "assets/Logo_+57_Drag_Colombia.jpeg",
                url: "DragReinas.html",
            },
            {
                nombre: "Reina de los Andes",
                region: "Región Andina",
                estilo: "Alta costura y elegancia teatral",
                imagen: "assets/Logo_+57_Drag_Colombia.jpeg",
                url: "DragReinas.html",
            },
            {
                nombre: "Reina del Pacífico",
                region: "Región Pacífica",
                estilo: "Ritmo, presencia y poder visual",
                imagen: "assets/Logo_+57_Drag_Colombia.jpeg",
                url: "DragReinas.html",
            },
            {
                nombre: "Reina de la Amazonía",
                region: "Amazonía y Orinoquía",
                estilo: "Fantasía orgánica y color vibrante",
                imagen: "assets/Logo_+57_Drag_Colombia.jpeg",
                url: "DragReinas.html",
            },
        ],

        episodios: [
            {
                numero: "EPISODIO 01",
                titulo: "Bienvenida al Escenario +57",
                sinopsis: "Las primeras reinas pisan la pasarela y presentan su sello colombiano.",
                estado: "Estreno 2027",
                imagen: "assets/hero-key-art.jpg",
                url: "DragEpisodios.html",
            },
            {
                numero: "EPISODIO 02",
                titulo: "Corona Dorada y Alta Costura",
                sinopsis: "Reto de diseño con raíces regionales y pasarela de alto impacto.",
                estado: "Próximamente",
                imagen: "assets/hero-key-art.jpg",
                url: "DragEpisodios.html",
            },
        ],

        partners: [
            {
                rol: "ALIANZA CREATIVA",
                nombre: "Colectivo Escénico +57",
                descripcion: "Dirección artística, vestuario y producción visual del formato.",
                url: "DragPartners.html",
            },
            {
                rol: "COMUNIDAD & DIFUSIÓN",
                nombre: "Canal Oficial +57 Drag",
                descripcion: "Transmisiones especiales, adelantos y contenido detrás de cámaras.",
                url: "DragPartners.html",
            },
        ],
    };

    function plantillaReina(reina) {
        const { escaparHTML } = DragUtils;
        return `
      <article class="drag-card drag-reina-card">
        <a href="${escaparHTML(reina.url)}" class="drag-card-link">
          <div class="drag-card-media">
            <img
              src="${escaparHTML(reina.imagen)}"
              alt="${escaparHTML(reina.nombre)}"
              loading="lazy"
            />
          </div>
          <div class="drag-card-body">
            <span class="drag-card-tag">${escaparHTML(reina.region)}</span>
            <h3 class="drag-card-title">${escaparHTML(reina.nombre)}</h3>
            <p class="drag-card-text">${escaparHTML(reina.estilo)}</p>
          </div>
        </a>
      </article>
    `;
    }

    function plantillaEpisodio(ep) {
        const { escaparHTML } = DragUtils;
        return `
      <article class="drag-card drag-episodio-card">
        <a href="${escaparHTML(ep.url)}" class="drag-card-link drag-episodio-inner">
          <div class="drag-card-media drag-episodio-media">
            <img
              src="${escaparHTML(ep.imagen)}"
              alt="${escaparHTML(ep.titulo)}"
              loading="lazy"
            />
          </div>
          <div class="drag-card-body">
            <span class="drag-card-tag">${escaparHTML(ep.numero)} · ${escaparHTML(ep.estado)}</span>
            <h3 class="drag-card-title">${escaparHTML(ep.titulo)}</h3>
            <p class="drag-card-text">${escaparHTML(ep.sinopsis)}</p>
          </div>
        </a>
      </article>
    `;
    }

    function plantillaPartner(partner) {
        const { escaparHTML } = DragUtils;
        return `
      <article class="drag-card drag-partner-card">
        <a href="${escaparHTML(partner.url)}" class="drag-card-link">
          <div class="drag-card-body">
            <span class="drag-card-tag">${escaparHTML(partner.rol)}</span>
            <h3 class="drag-card-title">${escaparHTML(partner.nombre)}</h3>
            <p class="drag-card-text">${escaparHTML(partner.descripcion)}</p>
          </div>
        </a>
      </article>
    `;
    }

    document.addEventListener("DOMContentLoaded", () => {
        if (typeof DragUtils === "undefined") return;

        const reinasDestacadas = DragUtils.mezclarLista(DRAG_DATA.reinas).slice(0, 4);
        DragUtils.renderizarEn("#reinas-grid", reinasDestacadas, plantillaReina);
        DragUtils.renderizarEn("#episodios-preview", DRAG_DATA.episodios, plantillaEpisodio);
        DragUtils.renderizarEn("#partners-grid", DRAG_DATA.partners, plantillaPartner);
    });
})();