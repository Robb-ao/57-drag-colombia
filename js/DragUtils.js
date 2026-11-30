const DragUtils = {
    /**
     * Devuelve una copia mezclada aleatoriamente de un arreglo.
     */
    mezclarLista(items) {
        if (!Array.isArray(items)) return [];
        const copia = [...items];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    },

    /**
     * Desplaza la ventana suavemente hacia una sección o hacia arriba del todo.
     */
    irA(selector = "#inicio") {
        const destino = document.querySelector(selector);
        if (destino) {
            destino.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
    },

    /**
     * Muestra u oculta un elemento modal por su ID.
     */
    alternarModal(modalId, mostrar = true) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        modal.hidden = !mostrar;
        modal.setAttribute("aria-hidden", String(!mostrar));
    },

    /**
     * Escapa texto plano para insertarlo de forma segura en HTML.
     */
    escaparHTML(texto = "") {
        return String(texto)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    },

    /**
     * Renderiza un arreglo de elementos en un contenedor del DOM.
     */
    renderizarEn(contenedorSelector, items, plantillaFn, vacioHTML = "") {
        const contenedor = typeof contenedorSelector === "string"
            ? document.querySelector(contenedorSelector)
            : contenedorSelector;
        if (!contenedor) return;

        if (!Array.isArray(items) || items.length === 0) {
            contenedor.innerHTML = vacioHTML;
            return;
        }

        contenedor.innerHTML = items.map(plantillaFn).join("");
    }
};

// Conectar el logo del footer para que haga scroll suave hacia arriba
document.addEventListener("DOMContentLoaded", () => {
    const logoFooter = document.querySelector("#drag-footer a[href='#inicio']");
    if (logoFooter) {
        logoFooter.addEventListener("click", (evento) => {
            evento.preventDefault();
            DragUtils.irA("#inicio");
        });
    }
});