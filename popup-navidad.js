(function () {
  // Del 24 de diciembre al 7 de enero (ambos incluidos), todos los años.
  function esNavidad(f) {
    return (f.getMonth() === 11 && f.getDate() >= 24) || (f.getMonth() === 0 && f.getDate() <= 7);
  }

  function mostrarPopup() {
    if (!esNavidad(new Date())) return;

    // Toma el fondo y el color de texto de tu web
    const web = getComputedStyle(document.body);
    const transparente = web.backgroundColor === "rgba(0, 0, 0, 0)";
    const fondo = transparente ? "#ffffff" : web.backgroundColor;
    const texto = transparente ? "#1d2b24" : web.color;

    const estilos = document.createElement("style");
    estilos.textContent = `
      #popup-navidad {
        --rojo: #c02636; --verde: #1d6b48; --oro: #e9b949;
        box-sizing: border-box; width: min(90vw, 430px); padding: 0;
        border: 0; border-radius: 22px; overflow: hidden;
        background: ${fondo}; color: ${texto};
        font-family: inherit; text-align: center;
        box-shadow: 0 24px 60px rgba(0,0,0,.4);
      }
      #popup-navidad[open] { animation: pn-entrar .7s cubic-bezier(.2,1.4,.4,1); }
      #popup-navidad::backdrop { background: rgba(8,20,40,.7); backdrop-filter: blur(4px); }
      .pn-luces { display: flex; justify-content: space-around; border-top: 3px solid var(--verde); }
      .pn-luces i {
        width: 12px; height: 17px; border-radius: 50%; background: var(--rojo);
        box-shadow: 0 0 12px currentColor; color: var(--rojo);
        animation: pn-parpadeo 1.4s infinite alternate;
      }
      .pn-luces i:nth-child(3n+2) { background: var(--oro); color: var(--oro); animation-delay: .4s; }
      .pn-luces i:nth-child(3n) { background: var(--verde); color: var(--verde); animation-delay: .8s; }
      .pn-cuerpo { position: relative; padding: 1.5rem 1.75rem 2rem; }
      .pn-arbol { font-size: 4.5rem; line-height: 1.1; transform-origin: bottom; animation: pn-balanceo 2.5s ease-in-out infinite alternate; }
      #popup-navidad h2 { margin: .75rem 0 .5rem; font: inherit; font-size: 2rem; font-weight: 700; color: inherit; }
      #popup-navidad p { margin: 0 0 1.5rem; line-height: 1.6; }
      #popup-navidad button {
        position: relative; z-index: 1; padding: .75rem 2rem; border: 0; border-radius: 999px;
        background: var(--rojo); color: #fff; font: inherit; font-weight: 700; cursor: pointer;
        transition: transform .15s;
      }
      #popup-navidad button:hover { transform: scale(1.06); }
      #popup-navidad button:focus-visible { outline: 3px solid var(--oro); outline-offset: 3px; }
      .pn-nieve { position: absolute; top: -20px; color: #8fc3ea; pointer-events: none; animation: pn-nevar linear infinite; }
      @keyframes pn-entrar { from { opacity: 0; transform: translateY(-60px) scale(.7); } }
      @keyframes pn-parpadeo { to { opacity: .35; box-shadow: none; } }
      @keyframes pn-balanceo { from { transform: rotate(-5deg); } to { transform: rotate(5deg); } }
      @keyframes pn-nevar { to { top: 100%; transform: rotate(360deg); } }
      @media (prefers-reduced-motion: reduce) {
        #popup-navidad, #popup-navidad * { animation: none !important; }
        .pn-nieve { display: none; }
      }
    `;
    document.head.appendChild(estilos);

    const copos = Array.from({ length: 14 }, (_, i) =>
      `<span class="pn-nieve" aria-hidden="true" style="left:${i * 7 + 2}%;animation-duration:${4 + (i % 5)}s;animation-delay:-${(i * 1.3) % 5}s">❄</span>`
    ).join("");

    const popup = document.createElement("dialog");
    popup.id = "popup-navidad";
    popup.setAttribute("aria-labelledby", "pn-titulo");
    popup.innerHTML = `
      <div class="pn-luces" aria-hidden="true">${"<i></i>".repeat(11)}</div>
      <div class="pn-cuerpo">
        ${copos}
        <div class="pn-arbol" aria-hidden="true">🎄</div>
        <h2 id="pn-titulo">¡Felices Fiestas!</h2>
        <p>Te deseamos unos días estupendos y un próspero año nuevo.</p>
        <button type="button">Cerrar</button>
      </div>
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
