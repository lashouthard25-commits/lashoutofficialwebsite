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
    socials_title:
