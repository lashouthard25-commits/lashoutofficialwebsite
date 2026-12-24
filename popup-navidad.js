(function () {
  // Activo del 24 de diciembre al 7 de enero (ambos incluidos), todos los años.
  function esNavidad(fecha) {
    const mes = fecha.getMonth(); // 0 = enero, 11 = diciembre
    const dia = fecha.getDate();
    return (mes === 11 && dia >= 24) || (mes === 0 && dia <= 7);
  }

  function mostrarPopup() {
    if (!esNavidad(new Date())) return;

    const estilos = document.createElement("style");
    estilos.textContent = `
      #popup-navidad {
        box-sizing: border-box;
        width: min(90vw, 420px);
        padding: 2.5rem 1.75rem 2rem;
        border: 4px double #e8c36a;
        border-radius: 18px;
        background: #14503a;
        color: #fff8ea;
        text-align: center;
        font-family: Georgia, "Times New Roman", serif;
      }
      #popup-navidad::backdrop { background: rgba(5, 20, 35, .75); }
      #popup-navidad .icono { font-size: 3.5rem; line-height: 1; }
      #popup-navidad h2 { margin: 1rem 0 .5rem; font-size: 2rem; color: #fff8ea; }
      #popup-navidad p { margin: 0 0 1.5rem; line-height: 1.6; }
      #popup-navidad button {
        padding: .7rem 1.8rem;
        border: 0;
        border-radius: 999px;
        background: #b3212f;
        color: #fff;
        font: bold 1rem Georgia, serif;
        cursor: pointer;
      }
      #popup-navidad button:hover { background: #d02a3a; }
      #popup-navidad button:focus-visible { outline: 3px solid #e8c36a; outline-offset: 3px; }
    `;
    document.head.appendChild(estilos);

    const popup = document.createElement("dialog");
    popup.id = "popup-navidad";
    popup.setAttribute("aria-labelledby", "popup-navidad-titulo");
    popup.innerHTML = `
      <div class="icono" aria-hidden="true">🎄</div>
      <h2 id="popup-navidad-titulo">¡Feliz Navidad!</h2>
      <p>Te deseamos unas felices fiestas y un próspero año nuevo.</p>
      <button type="button">Cerrar</button>
    `;
    document.body.appendChild(popup);

    popup.querySelector("button").addEventListener("click", () => popup.close());
    popup.showModal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mostrarPopup);
  } else {
    mostrarPopup();
  }
})();
