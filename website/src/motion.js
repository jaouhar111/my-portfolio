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

// Scroll-scrubbed video background, driven by #video-stage's own scroll progress.
// IMPORTANT: seeks are queued behind the video's `seeked` event instead of being
// fired unconditionally on every scroll tick. Firing `currentTime = t` on every tick
// works fine on localhost (instant seeks) but causes a request/abort storm over real
// network latency — each new seek aborts the previous still-in-flight Range request,
// so the video never finishes loading and gets permanently stuck. Learned the hard
// way on a previous project's production deploy; baked in correctly from the start
// here.
function setupVideoScrub(stage) {
  const bgVideo = document.querySelector("#bgv");
  if (!bgVideo || !stage) return null;

  let pendingT = null;
  let seeking = false;

  const applyNext = () => {
    if (pendingT === null || !bgVideo.duration) return;
    seeking = true;
    bgVideo.currentTime = pendingT;
    pendingT = null;
  };

  const onSeeked = () => {
    seeking = false;
    applyNext();
  };

  const onError = () => {
    seeking = false;
    applyNext();
  };

  bgVideo.addEventListener("seeked", onSeeked);
  bgVideo.addEventListener("error", onError);
  bgVideo.pause();

  const updateVideo = (progress) => {
    if (!bgVideo.duration) return;
    pendingT = progress * (bgVideo.duration - 0.05);
    if (!seeking) applyNext();
  };

  const trigger = ScrollTrigger.create({
    trigger: stage,
    start: "top top",
    end: "bottom bottom",
    scrub: true,
    onUpdate: (self) => updateVideo(self.progress),
  });

  const onLoaded = () => {
    bgVideo.currentTime = 0;
    ScrollTrigger.refresh();
  };
  bgVideo.addEventListener("loadedmetadata", onLoaded);

  return () => {
    trigger.kill();
    bgVideo.removeEventListener("seeked", onSeeked);
    bgVideo.removeEventListener("error", onError);
    bgVideo.removeEventListener("loadedmetadata", onLoaded);
  };
}

// 3 chapters, each a window of the pin's own 0-1 scrub progress. Matches the 3-clip
// video chain: Ouverture->Origins, Origins->LevelUp, LevelUp->Finale.
const REVEAL_BEATS = {
  origins: [0.0, 0.36],
  levelup: [0.3, 0.72],
  finale: [0.66, 1.08],
};

function beatStrength(p, [start, end], fade = 0.05) {
  if (p <= start || p >= end) return 0;
  const fadeIn = gsap.utils.clamp(0, 1, (p - start) / fade);
  const fadeOut = gsap.utils.clamp(0, 1, (end - p) / fade);
  return Math.min(fadeIn, fadeOut);
}

function paintBeat(el, strength) {
  if (!el) return;
  el.style.opacity = strength;
  el.style.transform = `translateY(${(1 - strength) * 16}px)`;
  el.style.pointerEvents = strength > 0.5 ? "auto" : "none";
}

function setupRevealSection() {
  const section = document.querySelector("#parcours");
  const pin = section?.querySelector(".reveal__pin");
  if (!section || !pin) return null;

  const beatEls = {
    origins: section.querySelector(".reveal__beat--origins"),
    levelup: section.querySelector(".reveal__beat--levelup"),
    finale: section.querySelector(".reveal__beat--finale"),
  };

  function render(p) {
    Object.entries(REVEAL_BEATS).forEach(([key, win]) => {
      paintBeat(beatEls[key], beatStrength(p, win));
    });
  }

  render(0);

  const trigger = ScrollTrigger.create({
    trigger: section,
    start: "top top",
    end: () => "+=" + window.innerHeight * 1.8,
    pin,
    scrub: 1,
    invalidateOnRefresh: true,
    onUpdate: (self) => render(self.progress),
  });

  return () => trigger.kill();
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

  const revealCleanup = setupRevealSection();
  if (revealCleanup) cleanups.push(revealCleanup);

  const stage = document.querySelector("#video-stage");
  const videoCleanup = setupVideoScrub(stage);
  if (videoCleanup) cleanups.push(videoCleanup);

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
