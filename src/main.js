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

document.querySelectorAll("a, svg, button").forEach((element) => {
  element.addEventListener("click", () => {
    sonClic.currentTime = 0;
    sonClic.play();
  });
});