const DragUtils = {
    mezclarLista(items) {
        if (!Array.isArray(items)) return [];
        const copia = [...items];
        for (let i = copia.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copia[i], copia[j]] = [copia[j], copia[i]];
        }
        return copia;
    },

    irA(selector = "#inicio") {
        const destino = document.querySelector(selector);
        if (destino) {
            destino.scrollIntoView({ behavior: "smooth", block: "start" });
            return;
        }
        window.scrollTo({ top: 0, behavior: "smooth" });
    },

    alternarModal(modalId, mostrar = true) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        modal.hidden = !mostrar;
        modal.setAttribute("aria-hidden", String(!mostrar));
    },

    escaparHTML(texto = "") {
        return String(texto)
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#39;");
    },

    renderizarEn(contenedorSelector, items, plantillaFn, vacioHTML = "") {
        const contenedor =
            typeof contenedorSelector === "string"
                ? document.querySelector(contenedorSelector)
                : contenedorSelector;
        if (!contenedor) return;

        if (!Array.isArray(items) || items.length === 0) {
            contenedor.innerHTML = vacioHTML;
            return;
        }

        contenedor.innerHTML = items.map(plantillaFn).join("");
    },
};