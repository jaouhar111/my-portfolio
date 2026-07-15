import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

function setupNavState() {
  const nav = document.querySelector("#site-nav");
  if (!nav) return () => {};

  const onScroll = () => {
    nav.classList.toggle("is-scrolled", window.scrollY > 60);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}

// Skill constellations "power up" as the section scrolls into view: category
// cores pop in first, then the skill orbs cascade. One-shot reveal (not scrubbed).
function setupSkills() {
  const section = document.querySelector("#competences");
  if (!section) return null;

  const ctx = gsap.context(() => {
    gsap.from(".constellation__core", {
      scrollTrigger: { trigger: section, start: "top 72%" },
      opacity: 0,
      scale: 0.6,
      y: 18,
      duration: 0.6,
      ease: "back.out(1.6)",
      stagger: 0.08,
    });
    gsap.from(".orb", {
      scrollTrigger: { trigger: section, start: "top 64%" },
      opacity: 0,
      scale: 0.4,
      duration: 0.5,
      ease: "back.out(2)",
      stagger: 0.02,
    });
  }, section);

  return () => ctx.revert();
}

export function setupMotion() {
  const isMobile = window.matchMedia("(hover: none), (max-width: 768px)").matches;
  const cleanups = [setupNavState()];

  if (isMobile) {
    ScrollTrigger.refresh();
    return () => cleanups.forEach((fn) => fn && fn());
  }

  const lenis = new Lenis({
    duration: 1.1,
    smoothWheel: true,
    wheelMultiplier: 0.95,
  });

  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  const skillsCleanup = setupSkills();
  if (skillsCleanup) cleanups.push(skillsCleanup);

  ScrollTrigger.refresh();

  if (import.meta.env.DEV) {
    window.__lenis = lenis;
    window.__ST = ScrollTrigger;
    window.__bgv = document.querySelector("#bgv");
  }

  return () => {
    cleanups.forEach((fn) => fn && fn());
    lenis.destroy();
  };
}
