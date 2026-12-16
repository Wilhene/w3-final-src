import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, DrawSVGPlugin);

export { gsap, ScrollTrigger, ScrambleTextPlugin, DrawSVGPlugin }

// cherche le titre du hero sur la page
if (document.querySelector("#hero-titre")) {
  // timeline pour jouer les animations en ordre
  const heroTimeline = gsap.timeline();
  // première animation
  heroTimeline.from("#hero-titre", {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power2.out",
  });
  // deuxième animation
  heroTimeline.from("#hero-accroche", {
    opacity: 0,
    y: 30,
    duration: 0.8,
    ease: "power2.out",
  });

  // troisième animation
  heroTimeline.from("#hero-bouton", {
    opacity: 0,
    y: 20,
    duration: 0.6,
    ease: "power2.out",
  });
}

if (document.querySelector("#titre-lancement")) {
  gsap.from("#titre-lancement", {
    opacity: 0,
    y: 40,
    duration: 1,
    ease: "power2.out",
    // active au défilement
    scrollTrigger: {
      // déclencheur de l'animation
      trigger: "#titre-lancement",
      start: "top 85%",
      once: true,
    },
  });
}

if (document.querySelector(".carte-lancement")) {
  gsap.from(".carte-lancement", {
    opacity: 0,
    y: 40,
    duration: 0.8,
    ease: "power2.out",
    scrollTrigger: {
      trigger: ".carte-lancement",
      start: "top 85%",
      once: true,
    },
  });
}

 if (document.querySelector("#slogan")) {
   gsap.to("#slogan", {
     duration: 1.5,
     scrambleText: {
       text: "LE JEU",
       chars: "upperCase",
       revealDelay: 1,
     },
   });
 }

if (document.querySelector("#frequence-svg")) {
  // anime le dessin de la fréquence
  gsap.from("#frequence-svg", {
    // début de la ligne a 0
    drawSVG: "0%",
    duration: 2.5,
    ease: "none",
    // déclenche l'animation
    scrollTrigger: {
      trigger: "#frequence-svg",
      start: "top 85%",
      once: true,
    },
  });
}
