nav_music: "Música",
nav_gallery: "Galería",
nav_gigs: "Directos",
    nav_merch: "Merch",
nav_social: "Redes",
nav_contact: "Contacto",
hero_stamp: "BARNA HC",
@@ -61,6 +62,11 @@ const traducciones = {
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
@@ -76,6 +82,7 @@ const traducciones = {
nav_music: "Music",
nav_gallery: "Gallery",
nav_gigs: "Live",
    nav_merch: "Merch",
nav_social: "Socials",
nav_contact: "Contact",
hero_stamp: "BARNA HC",
@@ -108,6 +115,11 @@ const traducciones = {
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
@@ -123,6 +135,7 @@ const traducciones = {
nav_music: "Música",
nav_gallery: "Galeria",
nav_gigs: "Directes",
    nav_merch: "Merch",
nav_social: "Xarxes",
nav_contact: "Contacte",
hero_stamp: "BARNA HC",
@@ -155,6 +168,11 @@ const traducciones = {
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
// Botones "Info" de Directos
document.querySelectorAll('.btn-info').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var detail = document.getElementById(btn.dataset.target);
    if (!detail) return;
    var abierto = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!abierto));
    detail.hidden = abierto;
  });
});
