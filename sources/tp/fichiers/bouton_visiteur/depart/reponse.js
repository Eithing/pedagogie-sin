const bouton = document.getElementById("boutonReponse");
const texte = document.getElementById("texteReponse");

function repondre() {
  texte.textContent = "Il faut surtout aimer chercher et construire.";
}
bouton.addEventListener("click", repondre);
