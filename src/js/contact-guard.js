// Antispam del modulo contatti, senza CAPTCHA né servizi esterni: una
// "trappola al contrario". Il campo nascosto bot-field (netlify-honeypot)
// parte PIENO, e Netlify scarta in silenzio ogni invio in cui è pieno.
// Questo script lo svuota solo se qualcuno ha davvero scritto nel modulo
// (eventi di input veri, non valori impostati da uno script): i bot che
// mandano il POST senza eseguire JavaScript, o che riempiono i campi da
// codice, restano col campo pieno e vengono scartati.
// Chi scrive in fretta non viene mai respinto: se invia prima di 3 secondi
// dall'apertura della pagina, l'invio aspetta il tempo che manca e poi parte.
(function () {
  var form = document.querySelector("form.contact-form");
  var trap = form && form.querySelector('input[name="bot-field"]');
  if (!trap) return;

  var start = Date.now();
  var touched = false;

  form.addEventListener("input", function (e) {
    if (e.isTrusted) touched = true;
  });

  form.addEventListener("submit", function (e) {
    if (!touched) return; // nessuna digitazione vera: il campo resta pieno
    trap.value = "";
    var wait = 3000 - (Date.now() - start);
    if (wait > 0) {
      e.preventDefault();
      setTimeout(function () {
        form.submit();
      }, wait);
    }
  });
})();
