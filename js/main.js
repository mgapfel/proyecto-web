/* =====================================================================
   main.js · Interacciones del sitio
   1. Tema claro/oscuro guardado en localStorage
   2. Menú desplegable en móvil
   3. Galería con vista ampliada (<dialog>)
   4. Formulario de contacto demostrativo
   5. Año actual en el pie de página
   ===================================================================== */

/* ---------- 1. Tema: se aplica antes de pintar la página para evitar parpadeos ---------- */
(function aplicarTemaGuardado() {
  let tema = null;
  try {
    tema = localStorage.getItem("tema");
  } catch (e) {
    /* Si el navegador bloquea localStorage, se usa el tema por defecto */
  }
  if (tema === "light") {
    document.documentElement.setAttribute("data-theme", "light");
  }
})();

document.addEventListener("DOMContentLoaded", function () {
  /* Botón de cambio de tema */
  const botonTema = document.querySelector(".theme-toggle");
  if (botonTema) {
    const actualizarTexto = function () {
      const claro = document.documentElement.getAttribute("data-theme") === "light";
      botonTema.textContent = claro ? "☾ Oscuro" : "☀ Claro";
      botonTema.setAttribute("aria-pressed", String(claro));
    };
    actualizarTexto();

    botonTema.addEventListener("click", function () {
      const claro = document.documentElement.getAttribute("data-theme") === "light";
      if (claro) {
        document.documentElement.removeAttribute("data-theme");
      } else {
        document.documentElement.setAttribute("data-theme", "light");
      }
      try {
        localStorage.setItem("tema", claro ? "dark" : "light");
      } catch (e) {
        /* sin persistencia, pero el cambio funciona igual */
      }
      actualizarTexto();
    });
  }

  /* ---------- 2. Menú móvil ---------- */
  const botonMenu = document.querySelector(".menu-toggle");
  const menu = document.getElementById("menu-principal");
  if (botonMenu && menu) {
    botonMenu.addEventListener("click", function () {
      const abierto = menu.classList.toggle("is-open");
      botonMenu.setAttribute("aria-expanded", String(abierto));
    });
  }

  /* ---------- 3. Galería con vista ampliada ---------- */
  const visor = document.getElementById("visor");
  if (visor) {
    const visorImg = visor.querySelector("img");
    const visorTexto = visor.querySelector(".lightbox-text");

    document.querySelectorAll(".gallery-open").forEach(function (boton) {
      boton.addEventListener("click", function () {
        const img = boton.closest("figure").querySelector("img");
        visorImg.src = img.src;
        visorImg.alt = img.alt;
        visorTexto.textContent = img.alt;
        visor.showModal();
      });
    });

    visor.querySelector(".lightbox-close").addEventListener("click", function () {
      visor.close();
    });

    /* Cerrar al hacer clic fuera de la imagen */
    visor.addEventListener("click", function (e) {
      if (e.target === visor) {
        visor.close();
      }
    });
  }

  /* ---------- 4. Formulario demostrativo ---------- */
  const formulario = document.getElementById("form-contacto");
  if (formulario) {
    const resultado = document.getElementById("form-resultado");
    formulario.addEventListener("submit", function (e) {
      /* Si llega aquí, la validación HTML5 ya ha comprobado los datos */
      e.preventDefault();
      const nombre = formulario.elements["nombre"].value.trim();
      resultado.textContent =
        "✓ Gracias, " + nombre + ". Los datos son válidos, pero este formulario es demostrativo y el mensaje no se ha enviado.";
      formulario.reset();
    });
  }

  /* ---------- 5. Año en el pie ---------- */
  document.querySelectorAll(".year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
});
