// =========================================================
// LASHOUT — comportamiento de la web
// =========================================================

// ---- 1. Botones "Info" de los directos ----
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

    boton.setAttribute("aria-expanded", String(estaOculto));
  });
});

// ---- 2. Traducciones ES / EN / CA ----
const traducciones = {
  es: {
    nav_about: "Sobre nosotros",
    nav_music: "Música",
    nav_gallery: "Galería",
    nav_gigs: "Directos",
    nav_merch: "Merch",
    nav_social: "Redes",
    nav_contact: "Contacto",
    hero_stamp: "BARNA HC",
    hero_diy: "DIY UNDERGROUND",
    hero_sub: "Hardcore from Barcelona.",
    hero_yt: "Ver en YouTube",
    hero_ig: "Seguir en Instagram",
    about_title: "Sobre nosotros",
    about_sub: "Hardcore from BARNA",
    about_p1: "LASHOUT es una banda de hardcore punk de Barcelona, formada en 2025, por 4 chavales jóvenes de entre 17 y 19 años de la escena DIY underground, con un sonido crudo y directo agresivo. Estamos influenciados por bandas como Speed, Turnstile, Title Fight, Drain, etc",
    about_p2: 'Directos íntegros, ensayos y grabaciones caseras. El mismo ruido del local, sin filtros de estudio. Nuestro lema es "Beautiful Things Can Be Aggressive" (Cosas bonitas pueden ser agresivas). La música es nuestra forma de expresarnos y conectar con la gente. Queremos transmitir energía y pasión en cada canción y en cada concierto.',
    fact_city: "Ciudad",
    fact_style: "Estilo",
    fact_scene: "Escena",
    music_title: "Música",
    music_official: "CANAL OFICIAL — @LASHOUT-HC",
    music_play: "▶ REPRODUCIR EN YOUTUBE",
    music_live: "GRABACIONES EN DIRECTO",
    music_live_h: "RAW HC LIVE TAPES",
    music_live_p: "Directos íntegros, ensayos y grabaciones caseras desde salas y ateneos de Barcelona. Sin filtros de estudio.",
    music_latest: "Últimos vídeos en @lashout-hc",
    music_btn: "Ir al canal @lashout-hc",
    gallery_title: "Galería",
    gallery_sub: "FOTOS DE DIRECTO / DIY",
    gallery_credits_label: "FOTOS POR:",
    gigs_title: "Directos",
    gigs_season: "TEMPORADA 2026",
    gigs_next: "PRÓXIMAS FECHAS",
    gigs_empty: "No hay fechas anunciadas todavía. Si quieres que toquemos en tu sala o en tu evento, escríbenos.",
    gigs_booking: "Contratación",
    gigs_archive: "ARCHIVO DE DIRECTOS RECIENTES",
    gig_info_btn: "Info",
    merch_title: "Merch",
    merch_sub: "PRÓXIMAMENTE / COMING SOON",
    merch_soon_label: "EN PRODUCCIÓN",
    merch_soon_text: "Actualmente Lashout están trabajando en futuro merchandising. Manteneos atentos a nuestras redes sociales :)",
    merch_back_btn: "Volver al inicio",
    socials_title: "Redes",
    contact_label: "CONTACTO",
    contact_text: "Conciertos, entrevistas, colaboraciones y prensa.",
    contact_name: "Nombre / Banda",
    contact_email: "Email",
    contact_subject: "Asunto",
    contact_message: "Mensaje",
    contact_send: "Enviar mensaje",
    contact_or: "O si lo prefieres, escríbenos directamente a:"
  },
  en: {
    nav_about: "About us",
    nav_music: "Music",
    nav_gallery: "Gallery",
    nav_gigs: "Live",
    nav_merch: "Merch",
    nav_social: "Socials",
    nav_contact: "Contact",
    hero_stamp: "BARNA HC",
    hero_diy: "DIY UNDERGROUND",
    hero_sub: "Hardcore from Barcelona.",
    hero_yt: "Watch on YouTube",
    hero_ig: "Follow on Instagram",
    about_title: "About us",
    about_sub: "Hardcore from BARNA",
    about_p1: "LASHOUT is a hardcore punk band from Barcelona, formed in 2025 by 4 young kids between 17 and 19 years old from the DIY underground scene, with a raw and aggressive direct sound. We are influenced by bands like Speed, Turnstile, Title Fight, Drain, etc.",
    about_p2: 'Full live sets, rehearsals and home recordings. The same noise from the rehearsal room, with no studio filters. Our motto is "Beautiful Things Can Be Aggressive". Music is our way of expressing ourselves and connecting with people. We want to transmit energy and passion in every song and at every show.',
    fact_city: "City",
    fact_style: "Style",
    fact_scene: "Scene",
    music_title: "Music",
    music_official: "OFFICIAL CHANNEL — @LASHOUT-HC",
    music_play: "▶ PLAY ON YOUTUBE",
    music_live: "LIVE RECORDINGS",
    music_live_h: "RAW HC LIVE TAPES",
    music_live_p: "Full live sets, rehearsals and home recordings from venues and social centers in Barcelona. No studio filters.",
    music_latest: "Latest videos on @lashout-hc",
    music_btn: "Go to @lashout-hc channel",
    gallery_title: "Gallery",
    gallery_sub: "LIVE / DIY PHOTOS",
    gallery_credits_label: "PHOTOS BY:",
    gigs_title: "Live",
    gigs_season: "2026 SEASON",
    gigs_next: "UPCOMING DATES",
    gigs_empty: "No dates announced yet. If you want us to play at your venue or event, get in touch.",
    gigs_booking: "Booking",
    gigs_archive: "RECENT SHOWS ARCHIVE",
    gig_info_btn: "Info",
    merch_title: "Merch",
    merch_sub: "COMING SOON",
    merch_soon_label: "IN PRODUCTION",
    merch_soon_text: "Lashout are currently working on future merch. Stay tuned to our social media :)",
    merch_back_btn: "Back to home",
    socials_title: "Socials",
    contact_label: "CONTACT",
    contact_text: "Shows, interviews, collaborations and press.",
    contact_name: "Name / Band",
    contact_email: "Email",
    contact_subject: "Subject",
    contact_message: "Message",
    contact_send: "Send message",
    contact_or: "Or if you prefer, email us directly at:"
  },
  ca: {
    nav_about: "Sobre nosaltres",
    nav_music: "Música",
    nav_gallery: "Galeria",
    nav_gigs: "Directes",
    nav_merch: "Merch",
    nav_social: "Xarxes",
    nav_contact: "Contacte",
    hero_stamp: "BARNA HC",
    hero_diy: "DIY UNDERGROUND",
    hero_sub: "Hardcore from Barcelona.",
    hero_yt: "Veure a YouTube",
    hero_ig: "Seguir a Instagram",
    about_title: "Sobre nosaltres",
    about_sub: "Hardcore from BARNA",
    about_p1: "LASHOUT és una banda de hardcore punk de Barcelona, formada el 2025, per 4 joves d'entre 17 i 19 anys de l'escena DIY underground, amb un so cru i directe agressiu. Estem influenciats per bandes com Speed, Turnstile, Title Fight, Drain, etc.",
    about_p2: 'Directes íntegres, assajos i gravacions casolanes. El mateix soroll del local, sense filtres d\'estudi. El nostre lema és "Beautiful Things Can Be Aggressive" (Les coses boniques poden ser agressives). La música és la nostra manera d\'expressar-nos i connectar amb la gent. Volem transmetre energia i passió en cada cançó i en cada concert.',
    fact_city: "Ciutat",
    fact_style: "Estil",
    fact_scene: "Escena",
    music_title: "Música",
    music_official: "CANAL OFICIAL — @LASHOUT-HC",
    music_play: "▶ REPRODUIR A YOUTUBE",
    music_live: "GRAVACIONS EN DIRECTE",
    music_live_h: "RAW HC LIVE TAPES",
    music_live_p: "Directes íntegres, assajos i gravacions casolanes des de sales i ateneus de Barcelona. Sense filtres d'estudi.",
    music_latest: "Últims vídeos a @lashout-hc",
    music_btn: "Anar al canal @lashout-hc",
    gallery_title: "Galeria",
    gallery_sub: "FOTOS DE DIRECTE / DIY",
    gallery_credits_label: "FOTOS PER:",
    gigs_title: "Directes",
    gigs_season: "TEMPORADA 2026",
    gigs_next: "PROPERES DATES",
    gigs_empty: "Encara no hi ha dates anunciades. Si vols que toquem a la teva sala o esdeveniment, escriu-nos.",
    gigs_booking: "Contractació",
    gigs_archive: "ARXIU DE DIRECTES RECENTS",
    gig_info_btn: "Info",
    merch_title: "Merch",
    merch_sub: "PROPERAMENT / COMING SOON",
    merch_soon_label: "EN PRODUCCIÓ",
    merch_soon_text: "Actualment Lashout estan treballant en futur marxandatge. Mantingueu-vos atents a les nostres xarxes socials :)",
    merch_back_btn: "Tornar a l'inici",
    socials_title: "Xarxes",
    contact_label: "CONTACTE",
    contact_text: "Concerts, entrevistes, col·laboracions i premsa.",
    contact_name: "Nom / Banda",
    contact_email: "Email",
    contact_subject: "Assumpte",
    contact_message: "Missatge",
    contact_send: "Enviar missatge",
    contact_or: "O si ho prefereixes, escriu-nos directament a:"
  }
};

let idiomaActual = localStorage.getItem("lashout-lang") || "es";

function aplicarIdioma(idioma) {
  const textos = traducciones[idioma];
  if (!textos) return;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const clave = el.dataset.i18n;
    if (textos[clave]) {
      if (el.tagName === "P" && el.querySelector("br, a")) {
        for (const node of el.childNodes) {
          if (node.nodeType === Node.TEXT_NODE && node.textContent.trim() !== "") {
            node.textContent = textos[clave] + " ";
            break;
          }
        }
      } else {
        el.textContent = textos[clave];
      }
    }
  });

  const inputNombre = document.getElementById("nombre");
  const inputEmail = document.getElementById("email");
  const textareaMensaje = document.getElementById("mensaje");
  const selectAsunto = document.getElementById("asunto");

  if (idioma === "en") {
    if (inputNombre) inputNombre.placeholder = "Your name or band name";
    if (inputEmail) inputEmail.placeholder = "you@email.com";
    if (textareaMensaje) textareaMensaje.placeholder = "Tell us what you need...";
    if (selectAsunto) {
      selectAsunto.options[0].text = "Select a reason...";
      selectAsunto.options[1].text = "Show / Booking";
      selectAsunto.options[2].text = "Interview / Press";
      selectAsunto.options[3].text = "Collaboration";
      selectAsunto.options[4].text = "Other";
    }
  } else if (idioma === "ca") {
    if (inputNombre) inputNombre.placeholder = "El teu nom o el de la teva banda";
    if (inputEmail) inputEmail.placeholder = "tu@email.com";
    if (textareaMensaje) textareaMensaje.placeholder = "Explica'ns què necessites...";
    if (selectAsunto) {
      selectAsunto.options[0].text = "Selecciona un motiu...";
      selectAsunto.options[1].text = "Concert / Booking";
      selectAsunto.options[2].text = "Entrevista / Premsa";
      selectAsunto.options[3].text = "Col·laboració";
      selectAsunto.options[4].text = "Altre";
    }
  } else {
    if (inputNombre) inputNombre.placeholder = "Tu nombre o el de tu banda";
    if (inputEmail) inputEmail.placeholder = "tu@email.com";
    if (textareaMensaje) textareaMensaje.placeholder = "Cuéntanos qué necesitas...";
    if (selectAsunto) {
      selectAsunto.options[0].text = "Selecciona un motivo...";
      selectAsunto.options[1].text = "Concierto / Booking";
      selectAsunto.options[2].text = "Entrevista / Prensa";
      selectAsunto.options[3].text = "Colaboración";
      selectAsunto.options[4].text = "Otro";
    }
  }

  const btn = document.getElementById("lang-toggle");
  if (btn) {
    btn.textContent = idioma === "es" ? "EN" : idioma === "en" ? "CA" : "ES";
  }

  document.documentElement.lang = idioma;
  localStorage.setItem("lashout-lang", idioma);
  idiomaActual = idioma;
}

const langBtn = document.getElementById("lang-toggle");
if (langBtn) {
  langBtn.addEventListener("click", () => {
    if (idiomaActual === "es") {
      aplicarIdioma("en");
    } else if (idiomaActual === "en") {
      aplicarIdioma("ca");
    } else {
      aplicarIdioma("es");
    }
  });
}

aplicarIdioma(idiomaActual);

// ---- 3. Modal de la galería ----
const galleryItems = document.querySelectorAll(".gallery-item");
const modal = document.getElementById("gallery-modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const modalDate = document.getElementById("modal-date");
const modalDesc = document.getElementById("modal-desc");
const closeModalBtn = document.getElementById("close-modal");

if (modal) {
  galleryItems.forEach((item) => {
    item.addEventListener("click", () => {
      const img = item.querySelector("img");
      if (!img) return;

      modalImg.src = img.src;
      modalImg.alt = img.alt;
      modalTitle.textContent = item.dataset.title || "";
      modalDate.textContent = item.dataset.date || "";
      modalDesc.textContent = item.dataset.info || "";

      modal.showModal();
    });
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener("click", () => modal.close());
  }

  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
}
