import { useEffect, useState } from "react";
import "./styles.css";
import { setupMotion } from "./motion.js";
import { useLanguage } from "./i18n/LanguageContext.jsx";
import { languageNames } from "./i18n/translations.js";
import { projectImages } from "./data/projectImages.js";
import { islandImages } from "./data/islandImages.js";

function Nav() {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);
  const { lang, setLang, t } = useLanguage();

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <nav className="nav" id="site-nav">
      <a className="nav__logo" href="#accueil" aria-label="El Mehdi Jaouhar" onClick={close}>
        <span>EJ</span>
        <span className="nav__logo-dot">/</span>
        <span>DEV</span>
      </a>

      <div className={`nav__scrim ${isOpen ? "is-open" : ""}`} onClick={close} />

      <ul className={`nav__links ${isOpen ? "is-open" : ""}`}>
        <li><a href="#formation" onClick={close}>{t.nav.formation}</a></li>
        <li><a href="#competences" onClick={close}>{t.nav.competences}</a></li>
        <li><a href="#projets" onClick={close}>{t.nav.projets}</a></li>
        <li><a href="#contact" onClick={close}>{t.nav.contact}</a></li>
        <li className="nav__lang-switch nav__lang-switch--mobile">
          {Object.keys(languageNames).map((code) => (
            <button
              key={code}
              type="button"
              className={`lang-btn ${lang === code ? "is-active" : ""}`}
              onClick={() => setLang(code)}
            >
              {languageNames[code]}
            </button>
          ))}
        </li>
      </ul>

      <div className="nav__right">
        <div className="nav__lang-switch">
          {Object.keys(languageNames).map((code) => (
            <button
              key={code}
              type="button"
              className={`lang-btn ${lang === code ? "is-active" : ""}`}
              onClick={() => setLang(code)}
            >
              {languageNames[code]}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="nav__toggle"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          onClick={() => setIsOpen((v) => !v)}
        >
          {isOpen ? (
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
              <line x1="5" y1="5" x2="19" y2="19" />
              <line x1="19" y1="5" x2="5" y2="19" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          )}
        </button>
      </div>
    </nav>
  );
}

function Hero() {
  const { t } = useLanguage();
  return (
    <section id="accueil">
      <div className="hero__banner">
        <span className="hero__badge">{t.hero.eyebrow}</span>
        <h1 className="hero__title">
          El Mehdi <em>Jaouhar</em>
        </h1>
        <div className="hero__meta">
          <span className="hero__meta-item hero__meta-item--live">{t.hero.available}</span>
          <span className="hero__meta-item">.NET · Angular</span>
          <span className="hero__meta-item">SQL Server</span>
          <span className="hero__meta-item">FR · EN · ES</span>
        </div>
        <p className="hero__subtitle">{t.hero.subtitle}</p>
        <div className="hero__actions">
          <a className="btn btn--play" href="#contact">
            <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">
              <path d="M8 5v14l11-7z" fill="currentColor" />
            </svg>
            {t.hero.cta1}
          </a>
          <a className="btn btn--info" href="#formation">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 11v5M12 8h.01" strokeLinecap="round" />
            </svg>
            {t.hero.cta2}
          </a>
        </div>
      </div>
      <div className="scroll-cue">
        <span>Scroll</span>
        <span className="scroll-cue__line" />
      </div>
    </section>
  );
}

function Roadmap() {
  const { t } = useLanguage();
  const r = t.roadmap;
  return (
    <section id="formation" className="section section--tint">
      <div className="section__inner">
        <span className="eyebrow">{r.eyebrow}</span>
        <h2 className="section-title">{r.title}</h2>
        <div className="roadmap">
          <div className="roadmap__line" aria-hidden="true" />
          {r.steps.map((s, i) => (
            <div className={`roadmap__node ${s.current ? "is-current" : ""}`} key={s.title}>
              <div className="roadmap__marker">
                <span className="roadmap__marker-index">{i + 1}</span>
                {s.current && <span className="roadmap__marker-pulse" aria-hidden="true" />}
              </div>
              <div className="roadmap__card">
                <span className="roadmap__level">
                  {s.level}
                  {s.current && <span className="roadmap__here"> · {r.youAreHere}</span>}
                </span>
                <span className="roadmap__period">{s.period}</span>
                <h3 className="roadmap__title">{s.title}</h3>
                <span className="roadmap__org">{s.org}</span>
              </div>
            </div>
          ))}
        </div>
        <p className="skills__footnote">{r.footnote}</p>
      </div>
    </section>
  );
}

const SKILL_ICONS = [
  // Back-end — server
  <svg key="server" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <rect x="3" y="4" width="18" height="6" rx="1.5" />
    <rect x="3" y="14" width="18" height="6" rx="1.5" />
    <circle cx="7" cy="7" r="0.8" fill="currentColor" stroke="none" />
    <circle cx="7" cy="17" r="0.8" fill="currentColor" stroke="none" />
  </svg>,
  // Front-end — code brackets
  <svg key="code" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M8 5 3 12l5 7" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M16 5l5 7-5 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>,
  // Databases — cylinder
  <svg key="db" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <ellipse cx="12" cy="6" rx="7.5" ry="3" />
    <path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6" />
    <path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
  </svg>,
  // AI — spark
  <svg key="ai" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M12 3v4M12 17v4M3 12h4M17 12h4" strokeLinecap="round" />
    <path d="M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" strokeLinecap="round" />
    <circle cx="12" cy="12" r="2.6" />
  </svg>,
  // Tools — wrench
  <svg key="tools" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path
      d="M14.7 6.3a4 4 0 0 0-5.4 4.6L4 16.2V20h3.8l5.3-5.3a4 4 0 0 0 4.6-5.4l-2.6 2.6-2-2 2.6-2.6z"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>,
];

const QUEST_RANKS = ["S", "A", "B"];

// Decorative floating-island base (grass cap + rock underside), drawn in SVG so
// no art needs generating. Solid fills only — no <defs> ids to collide across the
// three instances.
const ISLAND_BASE = (
  <svg className="isle__rock" viewBox="0 0 240 150" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
    <path d="M24 36c40 20 152 20 192 0l-64 96c-18 22-46 20-62-2L24 36Z" fill="#7a5c40" />
    <path d="M24 36c40 20 152 20 192 0l-30 44c-30 14-100 14-132-2L24 36Z" fill="#8a6a48" />
    <ellipse cx="120" cy="36" rx="98" ry="24" fill="#7cb85c" />
    <ellipse cx="120" cy="31" rx="92" ry="17" fill="#9bd472" />
    <circle cx="70" cy="78" r="3.5" fill="#6b4f38" />
    <circle cx="172" cy="72" r="3" fill="#6b4f38" />
  </svg>
);

function Skills() {
  const { t } = useLanguage();
  const categories = t.skills.categories;
  return (
    <section id="competences" className="section section--solid">
      <div className="section__inner">
        <span className="eyebrow">{t.skills.eyebrow}</span>
        <h2 className="section-title">{t.skills.title}</h2>
        <div className="skilltree">
          {categories.map((cat, i) => (
            <div className="constellation" key={cat.name}>
              <div className="constellation__core">
                <span className="constellation__coreSphere">
                  {SKILL_ICONS[i % SKILL_ICONS.length]}
                </span>
                <span className="constellation__name">{cat.name}</span>
              </div>
              <div className="constellation__branch">
                {cat.items.map((item) => (
                  <div className="orb" key={item}>
                    <span className="orb__sphere" aria-hidden="true" />
                    <span className="orb__label">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="skills__footnote">{t.skills.certifications}</p>
        <p className="skills__footnote">{t.skills.languages}</p>
      </div>
    </section>
  );
}

function Projects() {
  const { t } = useLanguage();
  return (
    <section id="projets" className="section">
      <div className="section__inner">
        <span className="eyebrow">{t.projects.eyebrow}</span>
        <h2 className="section-title">{t.projects.title}</h2>
        <div className="isles">
          {t.projects.items.map((p, i) => {
            const image = projectImages[p.name];
            const rank = QUEST_RANKS[i % QUEST_RANKS.length];
            const Tag = p.url ? "a" : "div";
            const linkProps = p.url ? { href: p.url, target: "_blank", rel: "noreferrer" } : {};
            return (
              <Tag className={`isle isle--${i} ${p.url ? "isle--link" : ""}`} key={p.name} {...linkProps}>
                <div className="isle__float">
                  <span className={`isle__rank isle__rank--${rank.toLowerCase()}`}>{rank}</span>
                  <div className="isle__billboard">
                    {image ? (
                      <img src={image} alt={`${p.name} — aperçu`} loading="lazy" />
                    ) : (
                      <span className="isle__placeholder">{p.name}</span>
                    )}
                    <span className="isle__frame" aria-hidden="true" />
                  </div>
                  {islandImages[p.name] ? (
                    <img
                      className="isle__rock isle__rock--img"
                      src={islandImages[p.name]}
                      alt=""
                      aria-hidden="true"
                      loading="lazy"
                    />
                  ) : (
                    ISLAND_BASE
                  )}
                  <div className="isle__plate">
                    <h3 className="isle__name">
                      {p.name}
                      {p.url && <span className="isle__go" aria-hidden="true"> ↗</span>}
                    </h3>
                    <span className="isle__tagline">{p.tagline}</span>
                  </div>
                  <div className="isle__panel">
                    <p className="isle__desc">{p.desc}</p>
                    <div className="isle__stack">
                      {p.stack.map((s) => (
                        <span className="isle__chip" key={s}>{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <span className="isle__shadow" aria-hidden="true" />
              </Tag>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const { t } = useLanguage();
  return (
    <section id="contact" className="section section--solid">
      <div className="section__inner">
        <span className="eyebrow">{t.contact.eyebrow}</span>
        <h2 className="section-title">{t.contact.title}</h2>
        <p className="section-lead">{t.contact.subtitle}</p>
        <div className="contact__grid">
          <a className="contact-card" href="mailto:elmehdijaouhar@gmail.com">
            <div className="contact-card__label">{t.contact.email}</div>
            <div className="contact-card__value">elmehdijaouhar@gmail.com</div>
          </a>
          <a className="contact-card" href="tel:+212663448449">
            <div className="contact-card__label">{t.contact.phone}</div>
            <div className="contact-card__value">+212 663 448 449</div>
          </a>
          <div className="contact-card">
            <div className="contact-card__label">{t.contact.location}</div>
            <div className="contact-card__value">{t.contact.locationValue}</div>
          </div>
          <div className="contact-card">
            <div className="contact-card__label">{t.contact.links}</div>
            <div className="contact-card__value contact-card__links">
              <a href="https://linkedin.com/in/elmehdijaouhar" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/elmehdijaouhar" target="_blank" rel="noreferrer">GitHub</a>
            </div>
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
      <div className="footer__top">
        <div className="footer__logo">El Mehdi Jaouhar</div>
        <span className="footer__tagline">{t.footer.text}</span>
      </div>
      <div className="footer__bottom">
        <span>© {new Date().getFullYear()} El Mehdi Jaouhar — Fès, Maroc</span>
      </div>
    </footer>
  );
}

function App() {
  useEffect(() => {
    const cleanup = setupMotion();
    return cleanup;
  }, []);

  return (
    <>
      <video
        id="bgv"
        className="bg-video"
        src="/bg.mp4"
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster="/img/hero-islands.jpg"
      />
      <div className="bg-poster" aria-hidden="true" />
      <div className="bg-tint" aria-hidden="true" />

      <Nav />

      <div className="page">
        <Hero />
        <Roadmap />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default App;
