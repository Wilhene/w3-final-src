import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";

gsap.registerPlugin(ScrollTrigger, ScrambleTextPlugin, DrawSVGPlugin);

export { gsap, ScrollTrigger, ScrambleTextPlugin, DrawSVGPlugin }

export function initialiserAnimations() {
  if (document.querySelector("#hero-titre")) {
    const heroTimeline = gsap.timeline();
    heroTimeline.from("#hero-titre", {
      opacity: 0,
      y: 40,
      duration: 1,
      ease: "power2.out",
    });
    heroTimeline.from("#hero-accroche", {
      opacity: 0,
      y: 30,
      duration: 0.8,
      ease: "power2.out",
    });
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

  if (document.querySelector(".carte-parcours")) {
    gsap.from(".carte-parcours", {
      opacity: 0,
      x: -40,
      duration: 0.8,
      ease: "power2.out",
      stagger: "0.5",
      scrollTrigger: {
        trigger: ".carte-parcours",
        start: "top 85%",
        once: true,
      },
    });
  }

  if (document.querySelector(".controles-liste")) {
    gsap.from(".controles-liste", {
      opacity: 0,
      x: -40,
      duration: 0.8,
      ease: "power2.out",
      stagger: "0.5",
      scrollTrigger: {
        trigger: ".controles-liste",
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
    gsap.from("#frequence-svg", {
      // début de la ligne a 0
      drawSVG: "0%",
      duration: 2.5,
      ease: "none",
      scrollTrigger: {
        trigger: "#frequence-svg",
        start: "top 85%",
        once: true,
      },
    });
  }
}