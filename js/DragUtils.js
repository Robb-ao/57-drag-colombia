/* ==========================================================================
   +57 Drag Colombia — Utilidades base (DragUtils.js)
   ========================================================================== */

const DragUtils = {
  /**
   * Devuelve una copia mezclada aleatoriamente de un arreglo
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