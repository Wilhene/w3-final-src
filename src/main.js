import "./style.css";
import "./contact.js"
import { initialiserAnimations } from "./gsap.js";
import "./barba.js";
// lance les animations au premier chargement du site.
initialiserAnimations();


const interrupteurSon = document.querySelector("#son");
const musique = document.querySelector("#musique");
const sonClic = document.querySelector("#son-clic");
// lorsque qu'on active ou désactive le son
interrupteurSon.addEventListener("change", () => {
  // si l'interrupteur est activé
  if (interrupteurSon.checked) {
    // reprend la musique.
    musique.play().catch(() => {});
  } else {
    musique.pause();
  }
});
// détecte les clics sur les liens et les boutons du site
document.addEventListener("click", (evenement) => {
  // vérifie si on clique sur un lien ou un bouton
  const bouton = evenement.target.closest("a, button");
  // vérifie si le son est ouvert
  if (interrupteurSon.checked) {
    // recommence le son depuis le début
    sonClic.currentTime = 0;
    // joue le son
    sonClic.play().catch(() => {});
  }
});