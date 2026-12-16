import barba from "@barba/core";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
// importe la fonction qui lance les animations des pages
import { initialiserAnimations } from "./gsap.js";

barba.init({
  transitions: [{
    name: "transition-frequence",
    // animation de disparition de l'ancienne page
    leave(data) {
      // attend que l'animation soit terminée
      return new Promise((resolve) => {
        // faire disparaître le contenu
        gsap.to(data.current.container, {
          opacity: 0,
          duration: 0.4,
          ease: "power2.out",
          onComplete: resolve,
        });
      });
    },
    // prépare la nouvelle page avant son apparition
    beforeEnter(data) {
      // remet le visiteur en haut de page
      window.scrollTo(0, 0);
      // cache le nouveau contenu avant de l'animer
      gsap.set(data.next.container, {
        opacity: 0,
      });
    },
    // animation d'apparition de la nouvelle page
    enter(data) {
      // attend que l'animation soit terminée
      return new Promise((resolve) => {
        // fait apparaître le nouveau contenu
        gsap.to(data.next.container, {
          opacity: 1,
          duration: 0.4,
          ease: "power2.out",
          onComplete: resolve,
        });
      });
    },
    // après le changement de page
    after() {
      // lance les animations de la nouvelle page
      initialiserAnimations();
      // recalcule les positions des animations
      ScrollTrigger.refresh();
    },
  }],
});
