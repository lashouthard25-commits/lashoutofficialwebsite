// =========================================================
// LASHOUT — comportamiento de la web
// =========================================================

// ---- Botones "Info" de los directos ----
// Cada botón tiene data-target="id-del-detalle".
// Al pulsar, se muestra u oculta ese detalle.
const botonesInfo = document.querySelectorAll(".btn-info");

botonesInfo.forEach((boton) => {
  boton.addEventListener("click", () => {
    const detalle = document.getElementById(boton.dataset.target);
    if (!detalle) return;

    const estaOculto = detalle.hasAttribute("hidden");

    if (estaOculto) {
      detalle.removeAttribute("hidden");
    } else {
      detalle.setAttribute("hidden", "");
    }

    // Para accesibilidad: avisa si el detalle está abierto o cerrado
    boton.setAttribute("aria-expanded", String(estaOculto));
  });
});
