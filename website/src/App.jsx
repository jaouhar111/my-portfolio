import { useEffect, useRef, useState } from "react";
import "./styles.css";
import "./race.css";
import { setupMotion } from "./motion.js";
import { useLanguage } from "./i18n/LanguageContext.jsx";
import { languageNames, projectEffort } from "./i18n/translations.js";
import { projectImages } from "./data/projectImages.js";
import { contactPhoto, livery, pilotImages } from "./data/livery.js";
import { HelmetReveal } from "./components/HelmetReveal.jsx";
import { Circuit } from "./components/Circuit.jsx";

const round = (index) => String(index + 1).padStart(2, "0");

/* ---------- chrome ---------- */

function Preloader() {
  return (
    <div className="loader" id="loader" aria-hidden="true">
      <div className="loader__lights">
        {[0, 1, 2, 3, 4].map((i) => (
          <span className="loader__light" key={i} />
        ))}
      </div>
      <div className="loader__inner">
        <span className="loader__name">El Mehdi Jaouhar</span>
        <span className="loader__count" id="loader-count">000</span>
      </div>
      <div className="loader__bar">
        <span className="loader__fill" id="loader-fill" />
      </div>
    </div>
  );
}

function Cursor() {
  return (
    <div className="cursor" aria-hidden="true">
      <span className="cursor__dot" id="cursor-dot" />
      <span className="cursor__ring" id="cursor-ring">
        <span className="cursor__label" id="cursor-label" />
      </span>
    </div>
  );
}

// Ambience is opt-in and only offered when the file is actually deployed —
// a dead audio button is worse than no button at all.
function SoundToggle() {
  const { t } = useLanguage();
  const [available, setAvailable] = useState(false);
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    let alive = true;
    // The content-type check matters: an SPA fallback answers 200 with index.html
    // for a missing file, which would otherwise show a button that plays nothing.
    fetch("/ambient.mp3", { method: "HEAD" })
      .then((r) => {
        if (alive && r.ok && r.headers.get("content-type")?.startsWith("audio")) setAvailable(true);
      })
      .catch(() => {});
    return () => {
      alive = false;
      audioRef.current?.pause();
    };
  }, []);

  if (!available) return null;

  const toggle = () => {
    if (!audioRef.current) {
      const audio = new Audio("/ambient.mp3");
      audio.loop = true;
      audio.volume = 0.28;
      audioRef.current = audio;
    }
    if (playing) audioRef.current.pause();
    else audioRef.current.play().catch(() => {});
    setPlaying((v) => !v);
  };

  return (
    <button
      type="button"
      className={`sound ${playing ? "is-playing" : ""}`}
      onClick={toggle}
      aria-pressed={playing}
      aria-label={playing ? t.meta.soundOn : t.meta.soundOff}
    >
      {[0, 1, 2, 3].map((i) => (
        <span className="sound__bar" key={i} />
      ))}
    </button>
  );
}

function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const navRef = useRef(null);
  const close = () => setIsOpen(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    // motion.js auto-hides the bar on scroll-down; freeze that while the drawer is open
    navRef.current?.classList.toggle("is-locked", isOpen);
    if (isOpen) navRef.current?.classList.remove("is-hidden");
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const langSwitch = (extraClass = "") => (
    <div className={`nav__lang ${extraClass}`} role="group" aria-label="Language">
      {Object.keys(languageNames).map((code) => (
        <button
          key={code}
          type="button"
          className={`lang-btn ${lang === code ? "is-active" : ""}`}
          onClick={() => setLang(code)}
          aria-current={lang === code ? "true" : undefined}
        >
          {languageNames[code]}
        </button>
      ))}
    </div>
  );

  return (
    <nav className="nav" id="site-nav" ref={navRef} aria-label={t.meta.menu}>
      <a className="nav__logo" href="#accueil" onClick={close} data-magnetic="0.2">
        <span className="nav__number" aria-hidden="true">{livery.number}</span>
        <span className="nav__wordmark">El Mehdi Jaouhar</span>
      </a>

      <div className={`nav__scrim ${isOpen ? "is-open" : ""}`} onClick={close} />

      <ul className={`nav__links ${isOpen ? "is-open" : ""}`}>
        <li><a href="#formation" onClick={close}>{t.nav.formation}</a></li>
        <li><a href="#competences" onClick={close}>{t.nav.competences}</a></li>
        <li><a href="#projets" onClick={close}>{t.nav.projets}</a></li>
        <li><a href="#contact" onClick={close}>{t.nav.contact}</a></li>
        <li className="nav__lang-slot">{langSwitch("nav__lang--mobile")}</li>
      </ul>

      <div className="nav__right">
        {langSwitch()}
        <button
          type="button"
          className="nav__toggle"
          aria-label={isOpen ? t.meta.close : t.meta.menu}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
        >
          <span className={`nav__burger ${isOpen ? "is-open" : ""}`} aria-hidden="true">
            <i />
            <i />
          </span>
        </button>
      </div>
    </nav>
  );
}

/* ---------- hero ---------- */

function LocalTime({ label }) {
  const { lang } = useLanguage();
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="hero__clock">
      <span>{label}</span>
      <b>
        {now.toLocaleTimeString(lang, { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Africa/Casablanca" })}
      </b>
    </div>
  );
}

function Hero() {
  const { t } = useLanguage();
  return (
    <section id="accueil" className="hero" aria-labelledby="hero-title">
      <span className="hero__ghost" aria-hidden="true">{livery.number}</span>

      <h1 className="hero__title" id="hero-title">
        <span className="hero__line hero__line--first">El Mehdi</span>
        <span className="hero__line">Jaouhar</span>
      </h1>

      <div className="hero__figure">
        <HelmetReveal face={pilotImages.face} helmet={pilotImages.helmet} alt={t.hero.portrait} />
      </div>

      <div className="hero__banner">
        <span className="hero__badge">
          <i aria-hidden="true" />
          {t.hero.eyebrow}
        </span>
        <p className="hero__role">{t.hero.role}</p>
        <div className="hero__rule" aria-hidden="true" />
        <p className="hero__subtitle">{t.hero.subtitle}</p>
        <div className="hero__actions">
          <a className="btn btn--crystal" href="#contact" data-magnetic="0.28">
            {t.hero.cta1}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12 5l7 7-7 7" /></svg>
          </a>
          <a className="btn btn--ghost" href="#formation" data-magnetic="0.28">
            {t.hero.cta2}
          </a>
        </div>
      </div>

      <aside className="hero__panel">
        {livery.team && (
          <p className="hero__team">
            {livery.team} <b>{livery.season}</b>
          </p>
        )}
        {livery.logos.length > 0 && (
          <div className="hero__logos">
            {livery.logos.map((logo) => (
              <img src={logo.src} alt={logo.alt} key={logo.src} />
            ))}
          </div>
        )}
        <ol className="hero__specs">
          {t.skills.categories.map((cat, i) => (
            <li key={cat.name} style={{ "--i": i }}>{cat.name}</li>
          ))}
        </ol>
        <LocalTime label={t.contact.locationValue} />
      </aside>
    </section>
  );
}

const MARQUEE_WORDS = [
  "C# / .NET",
  "Angular",
  "SQL Server",
  "Clean Architecture",
  "Entity Framework",
  "TypeScript",
  "CQRS",
  "REST API",
  "AI-augmented dev",
  "PostgreSQL",
];

// Infinite ticker: the word list is rendered twice so a -50% shift loops
// seamlessly. Speed and direction follow scroll velocity (see setupMarquee).
function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track" id="marquee-track">
        {["a", "b"].map((copy) => (
          <span className="marquee__row" key={copy}>
            {MARQUEE_WORDS.map((w) => (
              <span className="marquee__item" key={w}>
                {w}
                <i className="marquee__sep" />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- journey ---------- */

function Roadmap() {
  const { t } = useLanguage();
  const r = t.roadmap;
  return (
    <section id="formation" className="section" aria-labelledby="formation-title">
      <div className="section__inner">
        <span className="eyebrow">{r.eyebrow}</span>
        <h2 className="section-title" id="formation-title">{r.title}</h2>

        <div className="circuit">
        <Circuit count={r.steps.length} />
        <div className="road">
          <span className="road__line" aria-hidden="true" />
          <ol className="road__list">
          {r.steps.map((s, i) => (
            <li className={`road__node ${s.current ? "is-current" : ""}`} key={s.title}>
              <span className="road__marker" aria-hidden="true">
                <span className="road__turn">{i + 1}</span>
                {s.current && <span className="road__pulse" />}
              </span>
              <div className="pane road__card">
                <span className="road__level">
                  {s.level}
                  {s.current && <em className="road__here"> · {r.youAreHere}</em>}
                </span>
                <span className="road__period">{s.period}</span>
                <h3 className="road__title">{s.title}</h3>
                <span className="road__org">{s.org}</span>
              </div>
            </li>
          ))}
          </ol>
        </div>
        </div>

        <p className="footnote" data-reveal>{r.footnote}</p>
      </div>
    </section>
  );
}

/* ---------- skills ---------- */

const SKILL_ICONS = [
  <svg key="server" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <rect x="3" y="4" width="18" height="6" rx="1.5" />
    <rect x="3" y="14" width="18" height="6" rx="1.5" />
    <circle cx="7" cy="7" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="7" cy="17" r="0.8" fill="currentColor" stroke="none" />
  </svg>,
  <svg key="code" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M8 5 3 12l5 7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 5l5 7-5 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  <svg key="db" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <ellipse cx="12" cy="6" rx="7.5" ry="3" />
    <path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
    <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
  </svg>,
  <svg key="ai" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4" strokeLinecap="round" />
    <path d="M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" strokeLinecap="round" />
    <circle cx="12" cy="12" r="2.6" />
  </svg>,
  <svg key="tools" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
    <path
      d="M14.7 6.3a4 4 0 0 0-5.4 4.6L4 16.2V20h3.8l5.3-5.3a4 4 0 0 0 4.6-5.4l-2.6 2.6-2-2 2.6-2.6z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>,
];

function Skills() {
  const { t } = useLanguage();
  return (
    <section id="competences" className="section" aria-labelledby="competences-title">
      <div className="section__inner">
        <span className="eyebrow">{t.skills.eyebrow}</span>
        <h2 className="section-title" id="competences-title">{t.skills.title}</h2>

        <svg className="telemetry" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true">
          <path className="telemetry__grid" d="M0 30H1200M0 60H1200M0 90H1200M240 0V120M480 0V120M720 0V120M960 0V120" />
          <path className="telemetry__ghost" pathLength="1" d="M0 78 90 40 170 34 200 98 262 92 340 44 430 30 470 88 530 96 610 50 690 38 730 104 800 90 880 42 980 26 1020 80 1090 70 1200 32" />
          <path className="telemetry__trace" pathLength="1" d="M0 86 80 34 178 22 204 104 254 100 330 36 438 18 466 98 520 102 600 42 700 26 726 110 790 96 870 34 988 14 1014 92 1080 78 1200 20" />
        </svg>

        <div className="grimoire">
          {t.skills.categories.map((cat, i) => (
            <div className="branch" key={cat.name}>
              <div className="branch__core">
                <span className="branch__sigil">{SKILL_ICONS[i % SKILL_ICONS.length]}</span>
                <span className="branch__name">{cat.name}</span>
              </div>
              <ul className="branch__list">
                {cat.items.map((item) => (
                  <li className="orb" key={item}>
                    <span className="orb__gem" aria-hidden="true" />
                    <span className="orb__label">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="footnote" data-reveal>{t.skills.certifications}</p>
        <p className="footnote" data-reveal>{t.skills.languages}</p>
      </div>
    </section>
  );
}

/* ---------- projects — pinned horizontal race calendar ---------- */

function Quest({ item, index, labels, axes, chapterWord }) {
  const cover = projectImages[item.name];
  const effort = projectEffort[item.name] || [];
  const brief = [
    [labels.context, item.context],
    [labels.challenge, item.challenge],
    [labels.solution, item.solution],
    [labels.result, item.result],
  ];

  return (
    <article className="quest" data-quest={index}>
      <div className="quest__visual">
        <span className="quest__numeral" aria-hidden="true">{round(index)}</span>
        <figure className="quest__screen">
          {cover ? (
            <img src={cover} alt={`${item.name} — aperçu de l'interface`} loading="lazy" decoding="async" />
          ) : (
            <span className="quest__empty">{item.name}</span>
          )}
          <span className="quest__frame" aria-hidden="true" />
        </figure>
        <ul className="quest__metrics">
          {item.metrics.map((m) => (
            <li key={m.label}>
              <b>{m.value}</b>
              <span>{m.label}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="quest__body">
        <span className="quest__chapter">
          {chapterWord} {round(index)} — {item.type} · {item.year}
        </span>
        <h3 className="quest__name">{item.name}</h3>
        <p className="quest__tagline">{item.tagline}</p>

        <dl className="quest__brief">
          {brief.map(([label, text]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>

        <div className="quest__effort">
          <span className="quest__effort-label">{labels.effort}</span>
          {axes.map((axis, i) => (
            <div className="gauge" key={axis}>
              <span className="gauge__name">{axis}</span>
              <span className="gauge__track">
                <span className="gauge__fill" style={{ "--to": `${effort[i] ?? 0}%` }} />
              </span>
            </div>
          ))}
        </div>

        <ul className="quest__stack">
          {item.stack.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>

        {item.url ? (
          <a
            className="btn btn--crystal btn--sm"
            href={item.url}
            target="_blank"
            rel="noreferrer"
            data-cursor-label="VIEW"
          >
            {labels.visit}
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
          </a>
        ) : (
          <span className="quest__private">{labels.private}</span>
        )}
      </div>
    </article>
  );
}

function Quests() {
  const { t } = useLanguage();
  const p = t.projects;
  return (
    <section id="projets" className="quests" aria-labelledby="projets-title">
      <div className="section__inner quests__intro">
        <span className="eyebrow">{p.eyebrow}</span>
        <h2 className="section-title" id="projets-title">{p.title}</h2>
        <span className="quests__hint" data-reveal>{p.hint}</span>
      </div>

      <div className="quests__viewport" id="quests-viewport">
        <div className="quests__track" id="quests-track">
          {p.items.map((item, i) => (
            <Quest
              key={item.name}
              item={item}
              index={i}
              labels={p.labels}
              axes={p.effortAxes}
              chapterWord={p.chapter}
            />
          ))}
        </div>

        <ol className="quests__rail" aria-hidden="true">
          {p.items.map((item, i) => (
            <li className="quests__pip" key={item.name} data-pip={i}>
              <span>{round(i)}</span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ---------- contact ---------- */

function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="section" aria-labelledby="contact-title">
      <div className="section__inner">
        <img className="contact__photo" src={contactPhoto} width="1086" height="1159" alt={t.contact.photo} loading="lazy" decoding="async" />
        <span className="eyebrow">{t.contact.eyebrow}</span>
        <h2 className="section-title section-title--xl" id="contact-title">{t.contact.title}</h2>
        <p className="section-lead" data-reveal>{t.contact.subtitle}</p>

        <div className="radio" aria-hidden="true">
          {Array.from({ length: 48 }, (_, i) => (
            <i key={i} style={{ "--h": 0.25 + 0.75 * Math.abs(Math.sin(i * 1.7) * Math.cos(i * 0.6)), "--d": i % 7 }} />
          ))}
        </div>

        <div className="contact__grid">
          <a className="pane contact-card" href="mailto:elmehdijaouhar@gmail.com">
            <span className="contact-card__label">{t.contact.email}</span>
            <span className="contact-card__value">elmehdijaouhar@gmail.com</span>
          </a>
          <a className="pane contact-card" href="tel:+212663448449">
            <span className="contact-card__label">{t.contact.phone}</span>
            <span className="contact-card__value">+212 663 448 449</span>
          </a>
          <div className="pane contact-card">
            <span className="contact-card__label">{t.contact.location}</span>
            <span className="contact-card__value">{t.contact.locationValue}</span>
          </div>
          <div className="pane contact-card">
            <span className="contact-card__label">{t.contact.links}</span>
            <span className="contact-card__value contact-card__links">
              <a href="https://linkedin.com/in/elmehdijaouhar" target="_blank" rel="noreferrer">LinkedIn</a>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__logo">El Mehdi Jaouhar</div>
        <span className="footer__tagline">{t.footer.text}</span>
      </div>
      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} El Mehdi Jaouhar — Fès, Maroc</span>
        {livery.team && <span>{t.footer.concept}</span>}
      </div>
    </footer>
  );
}

/* ---------- app ---------- */

function App() {
  const { lang, t } = useLanguage();

  // Re-run on language change: the keyed subtree below remounts, so every
  // SplitText/ScrollTrigger built on the old text has to be rebuilt.
  useEffect(() => setupMotion(), [lang]);

  return (
    <>
      <Preloader />
      <Cursor />
      <span className="scroll-progress" id="scroll-progress" aria-hidden="true" />

      <div className="bg" aria-hidden="true">
        <div className="bg__veil" />
        <div className="bg__grain" />
      </div>

      <div key={lang}>
        <a className="skip-link" href="#main">{t.meta.skip}</a>
        <Nav />
        <SoundToggle />

        <main className="page" id="main" tabIndex={-1}>
          <Hero />
          <Marquee />
          <Roadmap />
          <Skills />
          <Quests />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
