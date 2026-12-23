/* GENVI — message temporaire de fermeture (Noël 2026)
   - visible jusqu'au vendredi 25/12/2026 à 23 h 59 (heure de Paris), puis plus rien : rien à retirer à la main ;
   - les jeudi 24 et vendredi 25/12, les boutons « Commander » n'ouvrent pas la commande en ligne : ils affichent le message. */
(function () {
  var FIN = Date.parse('2026-12-26T00:00:00+01:00');
  var FERME_DEBUT = Date.parse('2026-12-24T00:00:00+01:00');
  var box = document.getElementById('notice-noel');
  if (!box || Date.now() >= FIN) return;
  box.hidden = false;
  box.querySelector('.notice__close').addEventListener('click', function () { box.hidden = true; });
  document.addEventListener('click', function (e) {
    var now = Date.now();
    if (now < FERME_DEBUT || now >= FIN) return;
    var a = e.target.closest ? e.target.closest('a[href*="restogen.fr/commander"]') : null;
    if (!a) return;
    e.preventDefault();
    box.hidden = false;
    box.classList.remove('is-flash');
    void box.offsetWidth;
    box.classList.add('is-flash');
  });
})();
