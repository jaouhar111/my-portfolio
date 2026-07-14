import { useEffect, useState } from "react";
import "./styles.css";
import { setupMotion } from "./motion.js";
import { useLanguage } from "./i18n/LanguageContext.jsx";
import { languageNames } from "./i18n/translations.js";
import { projectImages } from "./data/projectImages.js";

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
        <li><a href="#parcours" onClick={close}>{t.nav.parcours}</a></li>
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
      <div className="hero__panel">
        <span className="eyebrow">{t.hero.eyebrow}</span>
        <h1 className="hero__title">
          El Mehdi <em>Jaouhar</em>
        </h1>
        <p className="hero__subtitle">{t.hero.subtitle}</p>
        <div className="hero__actions">
          <a className="btn btn--primary" href="#contact">{t.hero.cta1}</a>
          <a className="btn btn--ghost" href="#parcours">{t.hero.cta2}</a>
        </div>
      </div>
      <div className="scroll-cue">
        <span>Scroll</span>
        <span className="scroll-cue__line" />
      </div>
    </section>
  );
}

function Reveal() {
  const { t } = useLanguage();
  const c = t.chapters;
  return (
    <section id="parcours">
      <div className="reveal__pin">
        <div className="reveal__content">
          <div className="reveal__beat reveal__beat--origins">
            <span className="reveal__tag">{c.origins.tag}</span>
            <span className="reveal__period">{c.origins.period}</span>
            <h2 className="reveal__heading">{c.origins.title}</h2>
            <div className="reveal__org">
              <strong>{c.origins.org1}</strong>
              <span>{c.origins.org1sub}</span>
            </div>
            <div className="reveal__org">
              <strong>{c.origins.org2}</strong>
              <span>{c.origins.org2sub}</span>
            </div>
            <div className="reveal__org">
              <strong>{c.origins.org3}</strong>
              <span>{c.origins.org3sub}</span>
            </div>
            <p className="reveal__footnote">{c.origins.footnote}</p>
          </div>

          <div className="reveal__beat reveal__beat--levelup">
            <span className="reveal__tag">{c.levelup.tag}</span>
            <span className="reveal__period">{c.levelup.period}</span>
            <h2 className="reveal__heading">{c.levelup.title}</h2>
            <span className="reveal__org-sub">{c.levelup.subtitle}</span>
            <ul className="reveal__bullets">
              {c.levelup.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>

          <div className="reveal__beat reveal__beat--finale">
            <span className="reveal__tag">{c.finale.tag}</span>
            <h2 className="reveal__heading">{c.finale.title}</h2>
            <p className="reveal__text">{c.finale.text}</p>
            <a className="btn btn--primary" href="#contact">{t.hero.cta1}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const { t } = useLanguage();
  return (
    <section id="competences" className="section section--solid">
      <div className="section__inner">
        <span className="eyebrow">{t.skills.eyebrow}</span>
        <h2 className="section-title">{t.skills.title}</h2>
        <div className="skills__grid">
          {t.skills.categories.map((cat) => (
            <div className="skill-category" key={cat.name}>
              <h3 className="skill-category__name">{cat.name}</h3>
              <div className="skill-category__items">
                {cat.items.map((item) => (
                  <span className="chip" key={item}>{item}</span>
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
    <section id="projets" className="section section--tint">
      <div className="section__inner">
        <span className="eyebrow">{t.projects.eyebrow}</span>
        <h2 className="section-title">{t.projects.title}</h2>
        <div className="projects__scroller">
          {t.projects.items.map((p) => {
            const image = projectImages[p.name];
            return (
              <article className="project-card" key={p.name}>
                <div className="project-card__media" aria-hidden={!image}>
                  {image ? (
                    <img src={image} alt={`${p.name} — screenshot`} loading="lazy" />
                  ) : (
                    <span className="project-card__media-placeholder">{p.name}</span>
                  )}
                </div>
                <h3 className="project-card__name">
                  {p.url ? (
                    <a href={p.url} target="_blank" rel="noreferrer">{p.name} ↗</a>
                  ) : (
                    p.name
                  )}
                </h3>
                <span className="project-card__tagline">{p.tagline}</span>
                <p className="project-card__desc">{p.desc}</p>
                <div className="project-card__stack">
                  {p.stack.map((s) => (
                    <span className="chip chip--outline" key={s}>{s}</span>
                  ))}
                </div>
              </article>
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
        muted
        playsInline
        preload="auto"
        poster="/img/hero-fes-dawn.png"
      />
      <div className="bg-poster" aria-hidden="true" />
      <div className="bg-tint" aria-hidden="true" />

      <Nav />

      <div className="page">
        <div id="video-stage">
          <Hero />
          <Reveal />
        </div>
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default App;
