(() => {
  const DragFooter = {
    plantillaRedesSociales() {
      return `
        <div class="drag-social-links" aria-label="Redes sociales de +57 Drag Colombia">
          <a href="https://www.instagram.com/57drag_oficial/" rel="noopener noreferrer" aria-label="Instagram" title="Instagram">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <rect x="2.5" y="2.5" width="19" height="19" rx="5"></rect>
              <circle cx="12" cy="12" r="4.2"></circle>
              <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle>
            </svg>
          </a>
          <a href="https://www.tiktok.com/@57dragcolombiaofficial" rel="noopener noreferrer" aria-label="TikTok" title="TikTok">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"></path>
            </svg>
          </a>
          <a href="https://www.youtube.com/@57DragColombia" rel="noopener noreferrer" aria-label="YouTube" title="YouTube">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
              <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"></path>
            </svg>
          </a>
        </div>
      `;
    },

    montar(mountSelector = "#drag-footer-mount") {
      const mount = document.querySelector(mountSelector);
      if (!mount || document.getElementById("drag-footer")) return;

      mount.innerHTML = `
        <footer id="drag-footer" class="drag-footer">
          <div class="drag-container drag-footer-bar">
            <a href="#inicio" class="drag-footer-brand" aria-label="+57 Drag Colombia — Inicio">
              <img
                src="assets/Logo_+57_Drag_Colombia.jpeg"
                alt="Logo +57 Drag Colombia"
                class="drag-footer-logo"
              />
            </a>

            <div class="drag-footer-center">
              ${this.plantillaRedesSociales()}

              <span class="drag-footer-sep" aria-hidden="true"></span>

              <nav aria-label="Enlaces legales" class="drag-footer-legal">
                <a href="terminos-y-condiciones.html">Términos y condiciones</a>
                <a href="politica-de-privacidad.html">Política de privacidad</a>
              </nav>
            </div>

            <div class="drag-footer-flag-brush" aria-hidden="true"></div>
          </div>
        </footer>
      `;

      const esMovil = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      const enlacesSociales = mount.querySelectorAll("#drag-footer .drag-social-links a");

      enlacesSociales.forEach((enlace) => {
        if (!esMovil) {
          enlace.setAttribute("target", "_blank");
        } else {
          enlace.removeAttribute("target");
        }

        enlace.addEventListener(
          "click",
          (evento) => {
            evento.preventDefault();
            evento.stopPropagation();

            const redSocial =
              enlace.getAttribute("title") ||
              enlace.getAttribute("aria-label") ||
              "esta red social";
            const url = enlace.getAttribute("href");
            if (!url) return false;

            const confirma = window.confirm(
              `Vas a ver ${redSocial} de +57 Drag Colombia. Si luego quieres, podrás abrirlo en tu app. ¿Continuar?`
            );

            if (!confirma) {
              return false;
            }

            if (esMovil) {
              window.location.href = url;
            } else {
              window.open(url, "_blank", "noopener,noreferrer");
            }
          },
          true
        );
      });

      const logoFooter = mount.querySelector("#drag-footer a[href='#inicio']");
      if (logoFooter && typeof DragUtils !== "undefined") {
        logoFooter.addEventListener("click", (evento) => {
          evento.preventDefault();
          DragUtils.irA("#inicio");
        });
      }
    },
  };

  window.DragFooter = DragFooter;

  document.addEventListener("DOMContentLoaded", () => {
    DragFooter.montar();
  });
})();