import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger, SplitText);

/* --------------------------------------------------------------------------
   Motion layer.

   Everything is registered inside one gsap.context() so a single revert()
   tears down every tween, ScrollTrigger and SplitText. setupMotion() re-runs
   when the language changes (the page subtree remounts with a new key), so
   the teardown has to be complete — DOM listeners are tracked separately in
   `listeners` since gsap.context() does not know about them.

   prefers-reduced-motion: reduce skips Lenis, the intro, the pinned horizontal
   gallery and every decorative tween; the pre-hide opacity is cleared so the
   content stays fully readable.
   -------------------------------------------------------------------------- */

const EASE = "expo.out";
const EASE_SOFT = "power3.out";

const listeners = [];
const splits = [];
let introPlayed = false;

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const isTouch = () => window.matchMedia("(hover: none), (max-width: 768px)").matches;
const canGoHorizontal = () => window.matchMedia("(min-width: 1025px)").matches && !reduced();

function on(target, type, handler, opts) {
  target.addEventListener(type, handler, opts);
  listeners.push(() => target.removeEventListener(type, handler, opts));
}

/* ---------- smooth scroll (Lenis) ---------- */

function setupLenis() {
  if (reduced() || isTouch()) return null;

  const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.95, lerp: 0.09 });
  lenis.on("scroll", ScrollTrigger.update);

  const raf = (time) => lenis.raf(time * 1000);
  gsap.ticker.add(raf);
  gsap.ticker.lagSmoothing(0);

  lenis.teardown = () => {
    gsap.ticker.remove(raf);
    lenis.destroy();
  };
  return lenis;
}

/* ---------- anchor links routed through Lenis ---------- */

function setupAnchors(lenis) {
  on(document, "click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = link.getAttribute("href");
    if (!hash || hash.length < 2) return;
    const target = document.querySelector(hash);
    if (!target) return;
    e.preventDefault();
    if (lenis) lenis.scrollTo(target, { duration: 1.5, easing: (t) => 1 - Math.pow(1 - t, 4) });
    else target.scrollIntoView({ behavior: reduced() ? "auto" : "smooth" });
  });
}

/* ---------- nav: condense, auto-hide on scroll down, progress bar ---------- */

function setupNav() {
  const nav = document.querySelector("#site-nav");
  const bar = document.querySelector("#scroll-progress");
  if (!nav) return;

  let last = window.scrollY;

  const onScroll = () => {
    const y = window.scrollY;
    nav.classList.toggle("is-scrolled", y > 60);
    // never hide while the mobile drawer is open
    if (!nav.classList.contains("is-locked")) {
      nav.classList.toggle("is-hidden", y > 260 && y > last + 4);
    }
    last = y;
  };

  onScroll();
  on(window, "scroll", onScroll, { passive: true });

  if (bar) {
    gsap.to(bar, {
      scaleX: 1,
      ease: "none",
      scrollTrigger: {
        start: 0,
        end: () => document.body.scrollHeight - window.innerHeight,
        scrub: 0.3,
        invalidateOnRefresh: true,
      },
    });
  }
}

/* ---------- line-splitting helper (masked, font-safe) ---------- */

function splitLines(el) {
  const split = SplitText.create(el, { type: "lines", mask: "lines", linesClass: "split-line" });
  splits.push(split);
  return split;
}

function revertSplits() {
  splits.forEach((s) => s.revert());
  splits.length = 0;
}

/* ---------- intro: five start lights → lights out → hero ---------- */

function buildHeroTimeline() {
  const tl = gsap.timeline({ defaults: { ease: EASE } });
  const title = document.querySelector(".hero__title");

  if (title) {
    gsap.set(title, { opacity: 1 });
    const split = splitLines(title);
    tl.from(split.lines, { yPercent: 120, duration: 1.4, stagger: 0.12 }, 0);
  }

  tl.fromTo(".hero__badge", { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.1)
    .fromTo(".hero__rule", { scaleX: 0, opacity: 1, transformOrigin: "left center" }, { scaleX: 1, duration: 1.1 }, 0.7)
    .fromTo(".hero__role", { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.8)
    .fromTo(".hero__subtitle", { y: 22, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9 }, 0.9)
    .fromTo(".hero__actions .btn", { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, stagger: 0.08 }, 1)
    .fromTo(".hero__figure", { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 1.4 }, 0.25)
    .fromTo(".hero__panel", { x: 40, opacity: 0 }, { x: 0, opacity: 1, duration: 1 }, 1);

  return tl;
}

function playIntro(lenis) {
  const loader = document.querySelector("#loader");
  const hero = buildHeroTimeline();

  // Plain DOM, not gsap.set: the loader lives outside the keyed subtree, and a
  // ctx.revert() on language change would otherwise un-hide it.
  if (!loader || introPlayed) {
    if (loader) loader.style.display = "none";
    document.body.classList.remove("is-loading");
    introPlayed = true;
    return hero;
  }

  introPlayed = true;
  document.body.classList.add("is-loading");
  lenis?.stop();
  window.scrollTo(0, 0);

  const counter = { value: 0 };
  const out = document.querySelector("#loader-count");

  const tl = gsap.timeline({
    onComplete: () => {
      document.body.classList.remove("is-loading");
      lenis?.start();
      ScrollTrigger.refresh();
    },
  });

  tl.to(".loader__light", { "--on": 1, duration: 0.05, stagger: 0.3 }, 0.2)
    .to(
      counter,
      {
        value: 100,
        duration: 1.5,
        ease: "power2.inOut",
        onUpdate: () => {
          if (out) out.textContent = String(Math.round(counter.value)).padStart(3, "0");
        },
      },
      0.15,
    )
    .to("#loader-fill", { scaleX: 1, duration: 1.5, ease: "power2.inOut" }, 0.15)
    .to(".loader__light", { "--on": 0, duration: 0.05 }, 1.85)
    .to(".loader__inner", { yPercent: -120, opacity: 0, duration: 0.7, ease: "power3.in" }, 1.7)
    .to(
      "#loader",
      {
        yPercent: -100,
        duration: 1.2,
        ease: "expo.inOut",
        onComplete: () => {
          loader.style.display = "none";
        },
      },
      2,
    )
    .fromTo(".nav", { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.9 }, 2.5)
    .add(hero, 2.4);

  return tl;
}

/* ---------- hero: scroll-out parallax ---------- */

function setupHeroScroll() {
  const hero = document.querySelector("#accueil");
  if (!hero) return;

  const drift = (target, vars) =>
    gsap.to(target, {
      ...vars,
      ease: "none",
      scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
    });

  // Children only: the hero timeline already animates the containers.
  drift(".hero__title", { yPercent: 35 });
  drift(".hero__ghost", { yPercent: -25 });
  drift(".pilot", { yPercent: 8 });
}

/* ---------- generic section reveals ---------- */

function setupReveals() {
  gsap.utils.toArray(".section-title").forEach((el) => {
    gsap.set(el, { opacity: 1 });
    const split = splitLines(el);
    gsap.from(split.lines, {
      yPercent: 115,
      duration: 1.1,
      ease: EASE,
      stagger: 0.09,
      scrollTrigger: { trigger: el, start: "top 88%" },
    });
  });

  gsap.utils.toArray(".eyebrow").forEach((el) => {
    gsap.fromTo(
      el,
      { clipPath: "inset(0 100% 0 0)", opacity: 1 },
      {
        clipPath: "inset(0 0% 0 0)",
        duration: 0.9,
        ease: EASE_SOFT,
        scrollTrigger: { trigger: el, start: "top 92%" },
      },
    );
  });

  gsap.utils.toArray("[data-reveal]").forEach((el) => {
    gsap.fromTo(
      el,
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: EASE_SOFT,
        scrollTrigger: { trigger: el, start: "top 90%" },
      },
    );
  });
}

/* ---------- marquee band, driven by scroll velocity ---------- */

function setupMarquee() {
  const track = document.querySelector("#marquee-track");
  if (!track) return;

  const tween = gsap.to(track, { xPercent: -50, duration: 32, ease: "none", repeat: -1 });
  if (reduced()) {
    tween.pause();
    return;
  }

  ScrollTrigger.create({
    onUpdate: (self) => {
      const boost = 1 + Math.min(Math.abs(self.getVelocity()) / 900, 5);
      tween.timeScale(self.direction * boost);
    },
  });
}

/* ---------- journey ---------- */

function setupRoadmap() {
  const section = document.querySelector("#formation");
  if (!section) return;

  gsap.fromTo(
    ".road__line",
    { scaleY: 0 },
    {
      scaleY: 1,
      ease: "none",
      scrollTrigger: { trigger: ".road", start: "top 80%", end: "bottom 78%", scrub: 0.6 },
    },
  );

  gsap.utils.toArray(".road__node").forEach((node) => {
    gsap
      .timeline({ scrollTrigger: { trigger: node, start: "top 88%" } })
      .fromTo(
        node.querySelector(".road__marker"),
        { scale: 0, opacity: 0, rotate: -90 },
        { scale: 1, opacity: 1, rotate: 0, duration: 0.7, ease: "back.out(1.8)" },
      )
      .fromTo(
        node.querySelector(".road__card"),
        { x: -40, opacity: 0 },
        { x: 0, opacity: 1, duration: 1, ease: EASE },
        "-=0.45",
      );
  });

  // the car laps the circuit as the steps scroll by
  const trace = document.querySelector("#circuit-trace");
  const car = document.querySelector("#circuit-car");
  if (!trace || !car) return;

  const turns = gsap.utils.toArray(".circuit__turn");
  const length = trace.getTotalLength();
  const lap = { progress: 0 };
  gsap.set(trace, { strokeDasharray: length, strokeDashoffset: length });

  gsap.to(lap, {
    progress: 1,
    ease: "none",
    scrollTrigger: { trigger: ".road", start: "top 70%", end: "bottom 65%", scrub: 0.6 },
    onUpdate: () => {
      const { x, y } = trace.getPointAtLength(length * lap.progress);
      car.setAttribute("cx", x);
      car.setAttribute("cy", y);
      trace.style.strokeDashoffset = length * (1 - lap.progress);
      turns.forEach((turn, i) =>
        turn.classList.toggle("is-passed", lap.progress >= (i + 0.5) / turns.length),
      );
    },
  });
}

/* ---------- skills ---------- */

function setupSkills() {
  const section = document.querySelector("#competences");
  if (!section) return;

  gsap.fromTo(
    ".telemetry__trace, .telemetry__ghost",
    { strokeDashoffset: 1 },
    {
      strokeDashoffset: 0,
      ease: "none",
      stagger: 0.1,
      scrollTrigger: { trigger: ".telemetry", start: "top 90%", end: "top 35%", scrub: 0.5 },
    },
  );

  gsap.fromTo(
    ".branch__core",
    { opacity: 0, y: 22, scale: 0.9 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: "back.out(1.5)",
      stagger: 0.08,
      scrollTrigger: { trigger: section, start: "top 74%" },
    },
  );

  gsap.utils.toArray(".branch").forEach((branch, i) => {
    gsap.fromTo(
      branch.querySelectorAll(".orb"),
      { opacity: 0, x: -12 },
      {
        opacity: 1,
        x: 0,
        duration: 0.6,
        ease: EASE_SOFT,
        stagger: 0.05,
        delay: i * 0.05,
        scrollTrigger: { trigger: section, start: "top 66%" },
      },
    );
  });
}

/* ---------- projects: pinned horizontal chapter select ---------- */

function setupQuests() {
  const viewport = document.querySelector("#quests-viewport");
  const track = document.querySelector("#quests-track");
  if (!viewport || !track) return;

  const quests = gsap.utils.toArray(".quest");
  const pips = gsap.utils.toArray(".quests__pip");
  const horizontal = canGoHorizontal();
  let container = null;

  if (horizontal) {
    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

    container = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: viewport,
        start: "top top",
        end: () => "+=" + distance(),
        pin: true,
        scrub: 1,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const active = Math.round(self.progress * (quests.length - 1));
          pips.forEach((pip, i) => pip.classList.toggle("is-active", i === active));
        },
      },
    });
  }

  // One trigger factory for both layouts: horizontally the panels are driven by
  // the pin tween (containerAnimation), vertically they behave like any section.
  const triggerFor = (el) =>
    horizontal
      ? { trigger: el, containerAnimation: container, start: "left 82%" }
      : { trigger: el, start: "top 82%" };

  quests.forEach((quest) => {
    gsap.fromTo(
      quest,
      { opacity: 0, y: 40 },
      { opacity: 1, y: 0, duration: 1.1, ease: EASE, scrollTrigger: triggerFor(quest) },
    );

    gsap.fromTo(
      quest.querySelectorAll(".gauge__fill"),
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: 1.1,
        ease: "power3.out",
        stagger: 0.09,
        scrollTrigger: triggerFor(quest),
      },
    );

    // the screenshot drifts against the panel for depth
    const screen = quest.querySelector(".quest__screen");
    if (screen && horizontal) {
      gsap.fromTo(
        screen,
        { xPercent: 6 },
        {
          xPercent: -6,
          ease: "none",
          scrollTrigger: { trigger: quest, containerAnimation: container, start: "left right", end: "right left", scrub: true },
        },
      );
    }
  });

  if (!finePointer() || reduced()) return;

  // pointer tilt on each screenshot
  quests.forEach((quest) => {
    const screen = quest.querySelector(".quest__screen");
    if (!screen) return;
    const rx = gsap.quickTo(screen, "rotationX", { duration: 0.6, ease: "power3" });
    const ry = gsap.quickTo(screen, "rotationY", { duration: 0.6, ease: "power3" });
    gsap.set(screen, { transformPerspective: 900 });

    on(quest, "mousemove", (e) => {
      const r = screen.getBoundingClientRect();
      rx(gsap.utils.mapRange(0, r.height, 7, -7, e.clientY - r.top));
      ry(gsap.utils.mapRange(0, r.width, -9, 9, e.clientX - r.left));
    });
    on(quest, "mouseleave", () => {
      rx(0);
      ry(0);
    });
  });
}

/* ---------- contact ---------- */

function setupContact() {
  const grid = document.querySelector(".contact__grid");
  if (!grid) return;

  gsap.fromTo(
    ".contact-card",
    { y: 40, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: EASE,
      stagger: 0.09,
      scrollTrigger: { trigger: grid, start: "top 88%" },
    },
  );
}

/* ---------- footer ---------- */

function setupFooter() {
  const footer = document.querySelector(".footer");
  if (!footer) return;

  gsap.fromTo(
    ".footer__logo",
    { yPercent: 40, opacity: 0 },
    {
      yPercent: 0,
      opacity: 1,
      duration: 1.2,
      ease: EASE,
      scrollTrigger: { trigger: footer, start: "top 94%" },
    },
  );
}

/* ---------- magnetic elements ---------- */

function setupMagnetic() {
  if (!finePointer() || reduced()) return;

  gsap.utils.toArray("[data-magnetic]").forEach((el) => {
    const strength = parseFloat(el.dataset.magnetic) || 0.3;
    const xTo = gsap.quickTo(el, "x", { duration: 0.55, ease: "power3" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.55, ease: "power3" });

    on(el, "mousemove", (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    });
    on(el, "mouseleave", () => {
      xTo(0);
      yTo(0);
    });
  });
}

/* ---------- custom cursor ---------- */

function setupCursor() {
  const dot = document.querySelector("#cursor-dot");
  const ring = document.querySelector("#cursor-ring");
  const label = document.querySelector("#cursor-label");
  if (!dot || !ring || !finePointer() || reduced()) return;

  document.documentElement.classList.add("has-custom-cursor");
  listeners.push(() => document.documentElement.classList.remove("has-custom-cursor"));

  const dx = gsap.quickTo(dot, "x", { duration: 0.12, ease: "power3" });
  const dy = gsap.quickTo(dot, "y", { duration: 0.12, ease: "power3" });
  const rx = gsap.quickTo(ring, "x", { duration: 0.5, ease: "power3" });
  const ry = gsap.quickTo(ring, "y", { duration: 0.5, ease: "power3" });

  on(
    window,
    "mousemove",
    (e) => {
      dx(e.clientX);
      dy(e.clientY);
      rx(e.clientX);
      ry(e.clientY);
    },
    { passive: true },
  );

  const HOVERABLE = "a, button, [data-cursor-label]";

  on(document, "mouseover", (e) => {
    const hit = e.target.closest(HOVERABLE);
    if (!hit) return;
    const text = hit.dataset.cursorLabel;
    if (text && label) {
      label.textContent = text;
      ring.classList.add("has-label");
    } else {
      ring.classList.add("is-active");
    }
  });

  on(document, "mouseout", (e) => {
    if (!e.target.closest(HOVERABLE)) return;
    ring.classList.remove("is-active", "has-label");
  });

  gsap.to([dot, ring], { opacity: 1, duration: 0.4, delay: 0.3 });
}

/* Everything `.js-motion` pre-hides, so a reduced-motion visitor still gets a
   complete page. */
const PREHIDDEN =
  ".section-title, [data-reveal], .hero__badge, .hero__title, .hero__rule, .hero__role, .hero__subtitle, .hero__actions .btn, .hero__figure, .hero__panel, .contact-card, .quest, .branch__core, .orb, .road__card, .road__marker, .footer__logo";

/* ---------- orchestrator ---------- */

export function setupMotion() {
  let cancelled = false;
  let lenis = null;
  let ctx = null;

  document.documentElement.classList.add("js-motion");

  const start = () => {
    if (cancelled) return;

    lenis = setupLenis();

    ctx = gsap.context(() => {
      // inside the context so their ScrollTriggers are reverted too
      setupAnchors(lenis);
      setupNav();

      if (reduced()) {
        gsap.set(PREHIDDEN, { opacity: 1, clearProps: "transform" });
        const loader = document.querySelector("#loader");
        if (loader) loader.style.display = "none";
        document.body.classList.remove("is-loading");
        introPlayed = true;
        setupMarquee();
        return;
      }

      playIntro(lenis);
      setupHeroScroll();
      setupReveals();
      setupMarquee();
      setupRoadmap();
      setupSkills();
      setupQuests();
      setupContact();
      setupFooter();
      setupMagnetic();
      setupCursor();

      ScrollTrigger.refresh();
    });
  };

  const safeStart = () => {
    try {
      start();
    } catch (err) {
      // Never leave the page stuck behind the pre-hide styles.
      console.error("[motion] setup failed", err);
      document.documentElement.classList.remove("js-motion");
      document.body.classList.remove("is-loading");
      const loader = document.querySelector("#loader");
      if (loader) loader.style.display = "none";
    }
  };

  // Splitting before the webfonts land produces wrong line breaks.
  if (document.fonts?.ready) document.fonts.ready.then(safeStart);
  else safeStart();

  return () => {
    cancelled = true;
    listeners.forEach((fn) => fn());
    listeners.length = 0;
    revertSplits();
    ctx?.revert();
    lenis?.teardown();
    document.body.classList.remove("is-loading");
  };
}
