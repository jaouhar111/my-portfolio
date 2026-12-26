import { useEffect, useRef, useState } from "react";
import "./styles.css";
import "./race.css";
import { setupMotion } from "./motion.js";
import { useLanguage } from "./i18n/LanguageContext.jsx";
import { languageNames } from "./i18n/translations.js";
import { projectImages } from "./data/projectImages.js";
import { contactPhoto, garagePhoto, livery, pilotImages, portraitPhoto } from "./data/livery.js";
import { HelmetReveal } from "./components/HelmetReveal.jsx";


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

// One short clip: a call from the pit wall, then the car going past. Browsers
// only allow sound after a click, so it never starts by itself.
function PitRadio() {
  const { t } = useLanguage();
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => () => audioRef.current?.pause(), []);

  const toggle = () => {
    if (playing) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      setPlaying(false);
      return;
    }
    if (!audioRef.current) {
      const audio = new Audio("/audio/box-box.mp3");
      audio.volume = 0.7;
      audio.addEventListener("ended", () => setPlaying(false));
      audioRef.current = audio;
    }
    setPlaying(true);
    audioRef.current.play().catch(() => setPlaying(false));
  };

  return (
    <button type="button" className={`sound ${playing ? "is-playing" : ""}`} onClick={toggle}>
      <span className="sound__bars" aria-hidden="true">
        {[0, 1, 2, 3].map((i) => (
          <span className="sound__bar" key={i} />
        ))}
      </span>
      {playing ? t.meta.radioStop : t.meta.radioPlay}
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
        <li><a href="#projets" onClick={close}>{t.nav.projets}</a></li>
        <li><a href="#formation" onClick={close}>{t.nav.formation}</a></li>
        <li><a href="#competences" onClick={close}>{t.nav.competences}</a></li>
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
          <a className="btn btn--ghost" href="#projets" data-magnetic="0.28">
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

/* ---------- the garage: who he is ---------- */

function Garage() {
  const { t } = useLanguage();
  const g = t.garage;
  return (
    <section className="garage" id="profil" aria-labelledby="garage-title">
      <div className="garage__stage">
        <img className="garage__photo" src={garagePhoto} width="1344" height="756" alt={g.photo} />
        <div className="garage__dark" aria-hidden="true" />
        <div className="garage__text">
          <h2 className="section-title" id="garage-title">{g.title}</h2>
          <p data-reveal>{g.text}</p>
        </div>
        <dl className="garage__facts">
          {g.facts.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* ---------- projects ---------- */

function Case({ item, labels }) {
  return (
    <article className="case">
      <a className="case__screen" href={item.url} target="_blank" rel="noreferrer" data-cursor-label="VIEW" tabIndex={-1} aria-hidden="true">
        <img src={projectImages[item.name]} width="1600" height="1000" alt="" loading="lazy" decoding="async" />
      </a>

      <div className="case__head">
        <h3 className="case__name">{item.name}</h3>
        <p className="case__type">{item.type} · {item.year}</p>
        <p className="case__tagline">{item.tagline}</p>
        <a className="btn btn--dark" href={item.url} target="_blank" rel="noreferrer" aria-label={`${labels.visit} : ${item.name}`}>
          {labels.visit}
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M9 7h8v8" /></svg>
        </a>
      </div>

      <div className="case__story">
        <dl>
          <dt>{labels.challenge}</dt>
          <dd>{item.challenge}</dd>
          <dt>{labels.result}</dt>
          <dd>{item.result}</dd>
        </dl>
        <details>
          <summary>{labels.solution}</summary>
          <p>{item.solution}</p>
          <p className="case__stack">{item.stack.join(", ")}</p>
        </details>
      </div>

      <ul className="case__metrics">
        {item.metrics.map((m) => (
          <li key={m.label}>
            <b>{m.value}</b> {m.label}
          </li>
        ))}
      </ul>
    </article>
  );
}

function Projects() {
  const { t } = useLanguage();
  const p = t.projects;
  return (
    <section id="projets" className="section cases" aria-labelledby="projets-title">
      <div className="section__inner">
        <h2 className="section-title section-title--xl" id="projets-title">{p.title}</h2>
        {p.items.map((item) => (
          <Case key={item.name} item={item} labels={p.labels} />
        ))}
      </div>
    </section>
  );
}

/* ---------- career and skills, beside one portrait ---------- */

function Career() {
  const { t } = useLanguage();
  return (
    <section className="section career">
      <div className="section__inner career__grid">
        <figure className="career__portrait">
          <img src={portraitPhoto} width="1200" height="1600" alt={t.roadmap.photo} loading="lazy" decoding="async" />
        </figure>

        <div>
          <h2 className="section-title" id="formation">{t.roadmap.title}</h2>
          <ol className="steps">
            {t.roadmap.steps.map((s) => (
              <li className={`step ${s.current ? "is-current" : ""}`} key={s.title}>
                <span className="step__period">{s.period}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.org}</p>
                </div>
              </li>
            ))}
          </ol>

          <h2 className="section-title career__second" id="competences">{t.skills.title}</h2>
          <dl className="skills">
            {t.skills.categories.map((cat) => (
              <div className="skills__row" key={cat.name}>
                <dt>{cat.name}</dt>
                <dd>{cat.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
          <p className="footnote" data-reveal>{t.skills.certifications}</p>
          <p className="footnote" data-reveal>{t.skills.languages}</p>
        </div>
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
        <h2 className="section-title section-title--xl" id="contact-title">{t.contact.title}</h2>
        <p className="section-lead" data-reveal>{t.contact.subtitle}</p>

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
        <PitRadio />

        <main className="page" id="main" tabIndex={-1}>
          <Hero />
          <Garage />
          <Projects />
          <Career />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}

export default App;
