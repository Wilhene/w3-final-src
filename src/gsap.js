import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin);

export { gsap, ScrollTrigger, ScrambleTextPlugin }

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
      markers: true,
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
      markers: true,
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
