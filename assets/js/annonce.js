/* GENVI — message temporaire de fermeture (1er janvier 2027)
   - visible le vendredi 01/01/2027 jusqu'à 23 h 59 (heure de Paris), puis plus rien : rien à retirer à la main ;
   - ce jour-là, les boutons « Commander » n'ouvrent pas la commande en ligne : ils affichent le message. */
(function () {
  var DEBUT = Date.parse('2027-01-01T00:00:00+01:00');
  var FIN = Date.parse('2027-01-02T00:00:00+01:00');
  var box = document.getElementById('notice-fermeture');
  function ferme() { var now = Date.now(); return now >= DEBUT && now < FIN; }
  if (!box || !ferme()) return;
  box.hidden = false;
  box.querySelector('.notice__close').addEventListener('click', function () { box.hidden = true; });
  document.addEventListener('click', function (e) {
    if (!ferme()) return;
    var a = e.target.closest ? e.target.closest('a[href*="restogen.fr/commander"]') : null;
    if (!a) return;
    e.preventDefault();
    box.hidden = false;
    box.classList.remove('is-flash');
    void box.offsetWidth;
    box.classList.add('is-flash');
  });
})();
