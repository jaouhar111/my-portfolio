/* Effort split per project (back-end / front-end / architecture / motion).
   Language-independent, so it lives with the images rather than being repeated
   three times below. Values are a deliberate characterisation of where the work
   went, not a benchmark. */
export const projectEffort = {
  // No server: the catalog is generated once by a Node script and shipped as
  // static JSON, so the back-end share covers the transform pipeline only.
  "PADDOCK///CO": [30, 100, 70, 90],
  "Sin'Ka": [95, 85, 90, 40],
  DentalCare: [95, 75, 80, 30],
  "Fides Project": [25, 90, 40, 100],
  // Inferred from the deployed app only (no repository): a Next.js front end on
  // a third-party API, so the back-end share covers data fetching alone.
  Bobine: [35, 100, 55, 60],
};

export const translations = {
  fr: {
    meta: {
      skip: "Aller au contenu",
      menu: "Menu",
      close: "Fermer",
      soundOn: "Couper l'ambiance",
      soundOff: "Activer l'ambiance",
    },
    nav: { formation: "Parcours", competences: "Compétences", projets: "Projets", contact: "Contact" },
    hero: {
      eyebrow: "Disponible",
      role: "Développeur Full Stack — .NET & Angular",
      subtitle:
        "Du cadrage technique au déploiement : modules applicatifs, API REST, bases SQL Server et développement augmenté par l'IA.",
      cta1: "Me contacter",
      cta2: "Voir le parcours",
      portrait: "Portrait d'El Mehdi Jaouhar en pilote, casque numéro 11",
    },
    roadmap: {
      eyebrow: "Parcours",
      title: "Le tour du circuit",
      youAreHere: "En piste",
      steps: [
        {
          level: "Virage 1",
          period: "2016 – 2018",
          title: "Technicien Spécialisé — Développement Informatique",
          org: "ISTA Hay Al Adarissa, Fès",
        },
        {
          level: "Virage 2",
          period: "2019 – 2020",
          title: "Licence professionnelle — Génie Logiciel & Multimédia",
          org: "Faculté des Sciences de Fès",
        },
        {
          level: "Virage 3",
          period: "2022 – 2024",
          title: "Master — Ingénierie Full Stack & Management Digital",
          org: "ENSA Fès",
        },
        {
          level: "Virage 4",
          period: "Mars 2024 — aujourd'hui",
          title: "Développeur Full Stack — Atrebo",
          org: "Fès, Maroc · plateforme télécom",
          current: true,
        },
      ],
      footnote:
        "En parallèle du Master : développeur informatique chez Convotis (Fès, Maroc), avril 2021 – mars 2024 — développement et maintenance d'applications internes, back-end et front-end.",
    },
    skills: {
      eyebrow: "Télémétrie",
      title: "La stack",
      categories: [
        { name: "Back-end", items: ["C#", "ASP.NET Core", ".NET", "Entity Framework Core", "Web API / REST", "LINQ"] },
        { name: "Front-end", items: ["Angular", "TypeScript", "RxJS", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"] },
        { name: "Bases de données", items: ["SQL Server", "PostgreSQL"] },
        { name: "IA / Dev augmenté", items: ["Intégration LLM via API", "IA générative (GitHub Copilot)", "Agents & workflows IA"] },
        { name: "Outils & méthodes", items: ["Git / GitHub", "CI/CD", "Clean Architecture", "CQRS", "Tests unitaires", "Agile / Scrum"] },
      ],
      certifications: "Certifications : L'essentiel d'Angular · SQL avancé",
      languages: "Langues : Arabe (natif) · Français (courant) · Anglais (intermédiaire)",
    },
    projects: {
      eyebrow: "Projets",
      title: "Cinq Grands Prix disputés",
      hint: "Défilez pour parcourir",
      chapter: "Manche",
      labels: {
        context: "Contexte",
        challenge: "Défi",
        solution: "Approche",
        result: "Résultat",
        stack: "Stack",
        effort: "Répartition de l'effort",
        visit: "Voir le site",
        private: "Code privé",
        role: "Rôle",
      },
      effortAxes: ["Back-end", "Front-end", "Architecture", "Motion"],
      items: [
        {
          name: "PADDOCK///CO",
          type: "Boutique concept — merchandising F1 d'occasion",
          year: "2026",
          role: "Concept, direction artistique & développement",
          tagline: "Une marque fictive construite de A à Z, sur un catalogue réel de 600 produits.",
          context:
            "Le merchandising officiel des écuries de F1 se revend sur des places de marché génériques, où une combinaison de course a la même vitrine qu'un grille-pain. PADDOCK///CO est un projet concept : la marque de revente que ce produit mériterait, poussée de l'identité jusqu'au catalogue.",
          challenge:
            "Faire tenir 600 produits sur onze écuries — recherche instantanée, filtres, panier, wishlist, bilingue — entièrement côté client, sans serveur ni base de données.",
          solution:
            "Un script Node transforme les données brutes en catalogue statique : 600 références, 11 écuries, 11 catégories. Le front React 19 / React Router 7 fait le reste — recherche instantanée par nom, écurie ou catégorie, pages collection filtrables, panier et wishlist partagés entre les routes via React Context, i18n EN/FR persistée en localStorage. Motion GSAP + ScrollTrigger et Lenis, Framer Motion pour l'UI, CSS maison sans framework.",
          result:
            "Onze pages d'écurie, une page « Studio » cinématique pilotée au scroll et une recherche instantanée sur 600 références — le tout servi en statique.",
          metrics: [
            { value: "600", label: "produits" },
            { value: "11", label: "écuries" },
            { value: "EN · FR", label: "bilingue" },
          ],
          stack: ["React 19", "React Router 7", "Vite 8", "GSAP", "Lenis", "Framer Motion"],
          url: "https://ecommerce-f1-rosy.vercel.app/",
        },
        {
          name: "Sin'Ka",
          type: "Site & back-office sur mesure — coaching et formation",
          year: "2026",
          role: "Conception, développement full stack & design system",
          tagline: "Trois surfaces pour une consultante : un site, un back-office, un moteur de rendez-vous.",
          context:
            "Sin'Ka accompagne dirigeants et particuliers dans leurs transitions. Sa consultante devait pouvoir modifier ses contenus et ses créneaux sans passer par un développeur — et sans empiler un CMS loué sur un outil de rendez-vous tiers.",
          challenge:
            "Construire soi-même ce qu'un CMS et un Cal.com auraient fourni — authentification, base de données, calendrier de disponibilités, emails transactionnels — sans que les pages publiques le paient en performance.",
          solution:
            "Next.js 16 en App Router : contenu public rendu en statique / ISR, back-office et moteur de RDV dynamiques mais tenus hors du chemin de rendu visiteur. Prisma et PostgreSQL sur neuf modèles, authentification JWT (jose) et bcrypt, emails transactionnels via Resend, limitation de débit en base et tâche cron. Design system dérivé de la charte graphique de la cliente — terracotta, sable, noir — avec les ratios de contraste WCAG vérifiés token par token. Tests unitaires Vitest, e2e Puppeteer, tests de charge autocannon.",
          result:
            "Deux parcours distincts — particuliers et professionnels — un back-office complet, et un premier échange de 15 minutes réservable en ligne. La cliente est autonome sur son contenu et son agenda.",
          metrics: [
            { value: "3", label: "surfaces" },
            { value: "0", label: "CMS externe" },
            { value: "15 min", label: "RDV d'entrée" },
          ],
          stack: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Tailwind 4", "Resend"],
          url: "https://sinka-five.vercel.app/",
        },
        {
          name: "DentalCare",
          type: "SaaS — réceptionniste IA pour cabinet dentaire",
          year: "2026",
          role: "Conception & développement full stack",
          tagline: "Un réceptionniste WhatsApp qui répond à 22 h, pour que le praticien puisse soigner.",
          context:
            "Un cabinet dentaire encaisse 30 à 50 messages WhatsApp par jour. Entre deux patients, personne ne répond : les rendez-vous se perdent et les relances de détartrage sont oubliées.",
          challenge:
            "Confier la prise de rendez-vous à un bot sans qu'il se trompe — comprendre le français, l'anglais et la darija, tenir l'agenda réel du cabinet, et rester configurable par un praticien en quelques minutes.",
          solution:
            "Un bot WhatsApp qui prend les rendez-vous à la place du cabinet, 24 h/24 et dans trois langues, adossé à l'agenda réel. Rappels J-1 et recalls détartrage automatiques. Espace praticien avec essai gratuit de quatorze jours, tarification en ligne et mise en route d'un cabinet en cinq minutes.",
          result:
            "Le cabinet annonce -42 % de no-shows en moyenne grâce au rappel J-1 automatique — et plus un seul message laissé sans réponse la nuit.",
          metrics: [
            { value: "-42 %", label: "de no-shows" },
            { value: "24/7", label: "de réponse" },
            { value: "3", label: "langues" },
          ],
          stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind"],
          url: "https://dentalcare-phi.vercel.app/fr",
        },
        {
          name: "Fides Project",
          type: "Site vitrine cinématique",
          year: "2025",
          role: "Design & développement",
          tagline: "Raconter une méthode de conseil sans jargon, en une seule page.",
          context:
            "Fides Project, cabinet belge d'optimisation business, avait besoin d'une vitrine à la hauteur de ses clients — pas d'un template de plus.",
          challenge:
            "Rendre lisible une méthode de conseil abstraite, sur une page unique, sans perdre le visiteur en route.",
          solution:
            "Une page pilotée entièrement au scroll : vidéo cinématique scrubbée image par image, chapitres qui s'enchaînent au rythme du lecteur, contenu et branding réels du client. React + Vite, GSAP / ScrollTrigger, Lenis pour le smooth scroll.",
          result:
            "Site en ligne, en light mode, conçu et développé de bout en bout — direction artistique comprise — avec Claude Code.",
          metrics: [
            { value: "1", label: "page" },
            { value: "Live", label: "en production" },
            { value: "0", label: "template" },
          ],
          stack: ["React", "Vite", "GSAP", "Lenis", "ScrollTrigger"],
          url: "https://fides-project.vercel.app/",
        },
        {
          name: "Bobine",
          type: "Interface de catalogue cinéma — exercice d'UI",
          year: "2026",
          role: "Développement front-end",
          tagline: "La grammaire d'un service de streaming, reconstruite sur l'API TMDB.",
          context:
            "Les interfaces de streaming — hero plein écran, rangées horizontales, jaquettes qui s'agrandissent — sont devenues une grammaire à part entière, que tout le monde sait lire et que peu de gens ont écrite.",
          challenge:
            "Tenir des dizaines de rangées de jaquettes chargées à la volée depuis une API tierce sans saccade au défilement horizontal, et garder une liste personnelle cohérente d'une visite à l'autre.",
          solution:
            "Next.js branché sur l'API TMDB : hero sur le titre en tendance, rangées horizontales par catalogue — films, séries, animés — avec note et année sur chaque jaquette, page « Ma liste » persistée côté client, emplacements publicitaires réservés dans la maquette. Tailwind avec un thème de tokens sur mesure. Attribution TMDB en pied de page, comme leurs conditions l'exigent.",
          result:
            "Une grammaire d'interface exigeante reproduite de bout en bout, sur des données réelles plutôt que sur des placeholders.",
          metrics: [
            { value: "3", label: "catalogues" },
            { value: "TMDB", label: "données réelles" },
            { value: "0", label: "donnée factice" },
          ],
          stack: ["Next.js", "React", "Tailwind CSS", "API TMDB"],
          url: "https://bobine-clone-gamma.vercel.app/",
        },
      ],
    },
    contact: {
      eyebrow: "Radio du stand",
      title: "Discutons de votre projet.",
      photo: "El Mehdi Jaouhar adossé à une Mercedes noire, de nuit",
      subtitle: "Disponible immédiatement pour une nouvelle mission.",
      email: "Email",
      phone: "Téléphone",
      location: "Localisation",
      locationValue: "Fès, Maroc",
      links: "Profils",
    },
    footer: {
      concept: "Concept personnel, sans lien avec l'écurie ni la Formule 1",
      text: "Développeur Full Stack — .NET & Angular",
    },
  },

  en: {
    meta: {
      skip: "Skip to content",
      menu: "Menu",
      close: "Close",
      soundOn: "Mute ambience",
      soundOff: "Play ambience",
    },
    nav: { formation: "Journey", competences: "Skills", projets: "Projects", contact: "Contact" },
    hero: {
      eyebrow: "Available",
      role: "Full Stack Developer — .NET & Angular",
      subtitle:
        "From technical scoping to deployment: application modules, REST APIs, SQL Server databases and AI-augmented development.",
      cta1: "Get in touch",
      cta2: "See the journey",
      portrait: "Portrait of El Mehdi Jaouhar as a racing driver, helmet number 11",
    },
    roadmap: {
      eyebrow: "Journey",
      title: "The lap so far",
      youAreHere: "On track",
      steps: [
        {
          level: "Turn 1",
          period: "2016 – 2018",
          title: "Specialized Technician — Software Development",
          org: "ISTA Hay Al Adarissa, Fès",
        },
        {
          level: "Turn 2",
          period: "2019 – 2020",
          title: "Professional Bachelor's — Software Engineering & Multimedia",
          org: "Faculty of Sciences, Fès",
        },
        {
          level: "Turn 3",
          period: "2022 – 2024",
          title: "Master's — Full Stack Engineering & Digital Management",
          org: "ENSA Fès",
        },
        {
          level: "Turn 4",
          period: "March 2024 — present",
          title: "Full Stack Developer — Atrebo",
          org: "Fès, Morocco · telecom platform",
          current: true,
        },
      ],
      footnote:
        "Alongside the Master's: software developer at Convotis (Fès, Morocco), April 2021 – March 2024 — building and maintaining internal back-end and front-end applications.",
    },
    skills: {
      eyebrow: "Telemetry",
      title: "The stack",
      categories: [
        { name: "Back-end", items: ["C#", "ASP.NET Core", ".NET", "Entity Framework Core", "Web API / REST", "LINQ"] },
        { name: "Front-end", items: ["Angular", "TypeScript", "RxJS", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"] },
        { name: "Databases", items: ["SQL Server", "PostgreSQL"] },
        { name: "AI / Augmented dev", items: ["LLM integration via API", "Generative AI (GitHub Copilot)", "AI agents & workflows"] },
        { name: "Tools & methods", items: ["Git / GitHub", "CI/CD", "Clean Architecture", "CQRS", "Unit tests", "Agile / Scrum"] },
      ],
      certifications: "Certifications: Angular Essentials · Advanced SQL",
      languages: "Languages: Arabic (native) · French (fluent) · English (intermediate)",
    },
    projects: {
      eyebrow: "Projects",
      title: "Five Grands Prix raced",
      hint: "Scroll to browse",
      chapter: "Round",
      labels: {
        context: "Context",
        challenge: "Challenge",
        solution: "Approach",
        result: "Outcome",
        stack: "Stack",
        effort: "Where the work went",
        visit: "Visit site",
        private: "Private code",
        role: "Role",
      },
      effortAxes: ["Back-end", "Front-end", "Architecture", "Motion"],
      items: [
        {
          name: "PADDOCK///CO",
          type: "Concept storefront — pre-owned F1 merchandise",
          year: "2026",
          role: "Concept, art direction & development",
          tagline: "A fictional brand built end to end, on a real 600-product catalogue.",
          context:
            "Official F1 team merchandise resells on generic marketplaces, where a race suit gets the same shop window as a toaster. PADDOCK///CO is a concept project: the resale brand that product deserves, taken from identity through to catalogue.",
          challenge:
            "Hold 600 products across eleven teams — instant search, filters, cart, wishlist, bilingual — entirely client-side, with no server and no database.",
          solution:
            "A Node script transforms the raw data into a static catalogue: 600 items, 11 teams, 11 categories. The React 19 / React Router 7 front end does the rest — instant search by name, team or category, filterable collection pages, cart and wishlist shared across routes through React Context, EN/FR i18n persisted to localStorage. GSAP + ScrollTrigger and Lenis for motion, Framer Motion for UI, hand-written CSS with no framework.",
          result:
            "Eleven team pages, a scroll-driven cinematic \"Studio\" page and instant search over 600 items — all served statically.",
          metrics: [
            { value: "600", label: "products" },
            { value: "11", label: "teams" },
            { value: "EN · FR", label: "bilingual" },
          ],
          stack: ["React 19", "React Router 7", "Vite 8", "GSAP", "Lenis", "Framer Motion"],
          url: "https://ecommerce-f1-rosy.vercel.app/",
        },
        {
          name: "Sin'Ka",
          type: "Custom site & back office — coaching and training",
          year: "2026",
          role: "Design, full stack development & design system",
          tagline: "Three surfaces for one consultant: a site, a back office, a booking engine.",
          context:
            "Sin'Ka guides executives and individuals through transitions. Its consultant needed to edit her own content and availability without going through a developer — and without stacking a rented CMS on top of a third-party booking tool.",
          challenge:
            "Build in-house what a CMS and a Cal.com would have handed over — authentication, database, availability calendar, transactional email — without the public pages paying for it in performance.",
          solution:
            "Next.js 16 on the App Router: public content rendered static / ISR, back office and booking engine dynamic but kept off the visitor render path. Prisma and PostgreSQL across nine models, JWT auth (jose) with bcrypt, transactional email through Resend, database-backed rate limiting and a cron job. Design system derived from the client's own brand charter — terracotta, sand, black — with WCAG contrast ratios checked token by token. Vitest unit tests, Puppeteer e2e, autocannon load tests.",
          result:
            "Two distinct paths — individuals and organisations — a complete back office, and a free 15-minute first conversation bookable online. The client owns her content and her calendar.",
          metrics: [
            { value: "3", label: "surfaces" },
            { value: "0", label: "external CMS" },
            { value: "15 min", label: "entry meeting" },
          ],
          stack: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Tailwind 4", "Resend"],
          url: "https://sinka-five.vercel.app/",
        },
        {
          name: "DentalCare",
          type: "SaaS — AI receptionist for dental practices",
          year: "2026",
          role: "Design & full stack development",
          tagline: "A WhatsApp receptionist that answers at 10pm, so the dentist can treat patients.",
          context:
            "A dental practice takes 30 to 50 WhatsApp messages a day. Between two patients nobody answers: appointments slip away and scaling recalls get forgotten.",
          challenge:
            "Hand appointment booking to a bot without it getting things wrong — understand French, English and Darija, hold the practice's real calendar, and stay configurable by a dentist in minutes.",
          solution:
            "A WhatsApp bot that books appointments on the practice's behalf, around the clock and in three languages, wired to the real calendar. Automatic day-before reminders and scaling recalls. A practitioner area with a fourteen-day free trial, online pricing, and a five-minute setup for a new practice.",
          result:
            "The practice reports 42% fewer no-shows on average thanks to the automatic day-before reminder — and not one message left unanswered overnight.",
          metrics: [
            { value: "-42%", label: "no-shows" },
            { value: "24/7", label: "answering" },
            { value: "3", label: "languages" },
          ],
          stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind"],
          url: "https://dentalcare-phi.vercel.app/",
        },
        {
          name: "Fides Project",
          type: "Cinematic showcase site",
          year: "2025",
          role: "Design & development",
          tagline: "Telling a consulting method without jargon, on a single page.",
          context:
            "Fides Project, a Belgian business-optimization firm, needed a showcase worthy of its clients — not another template.",
          challenge:
            "Make an abstract consulting method legible on one page, without losing the visitor along the way.",
          solution:
            "A fully scroll-driven page: cinematic video scrubbed frame by frame, chapters unfolding at the reader's own pace, real client content and branding. React + Vite, GSAP / ScrollTrigger, Lenis for smooth scroll.",
          result:
            "Live site in light mode, designed and built end to end — art direction included — with Claude Code.",
          metrics: [
            { value: "1", label: "page" },
            { value: "Live", label: "in production" },
            { value: "0", label: "templates" },
          ],
          stack: ["React", "Vite", "GSAP", "Lenis", "ScrollTrigger"],
          url: "https://fides-project.vercel.app/",
        },
        {
          name: "Bobine",
          type: "Film catalogue interface — UI exercise",
          year: "2026",
          role: "Front-end development",
          tagline: "The grammar of a streaming service, rebuilt on the TMDB API.",
          context:
            "Streaming interfaces — full-bleed hero, horizontal rows, posters that grow on hover — have become a grammar of their own: everyone can read it, few have written it.",
          challenge:
            "Hold dozens of poster rows fetched on the fly from a third-party API without the horizontal scroll stuttering, and keep a personal list coherent from one visit to the next.",
          solution:
            "Next.js wired to the TMDB API: hero on the trending title, horizontal rows per catalogue — films, series, anime — with rating and year on every poster, a client-persisted \"My list\" page, and ad slots reserved in the layout. Tailwind on a custom token theme. TMDB attribution in the footer, as their terms require.",
          result:
            "A demanding interface grammar reproduced end to end, on real data rather than placeholders.",
          metrics: [
            { value: "3", label: "catalogues" },
            { value: "TMDB", label: "live data" },
            { value: "0", label: "dummy data" },
          ],
          stack: ["Next.js", "React", "Tailwind CSS", "TMDB API"],
          url: "https://bobine-clone-gamma.vercel.app/",
        },
      ],
    },
    contact: {
      eyebrow: "Pit radio",
      title: "Let's talk about your project.",
      photo: "El Mehdi Jaouhar leaning on a black Mercedes at night",
      subtitle: "Available immediately for a new mission.",
      email: "Email",
      phone: "Phone",
      location: "Location",
      locationValue: "Fès, Morocco",
      links: "Profiles",
    },
    footer: {
      concept: "Personal concept, not affiliated with the team or Formula 1",
      text: "Full Stack Developer — .NET & Angular",
    },
  },

  es: {
    meta: {
      skip: "Ir al contenido",
      menu: "Menú",
      close: "Cerrar",
      soundOn: "Silenciar ambiente",
      soundOff: "Activar ambiente",
    },
    nav: { formation: "Trayectoria", competences: "Habilidades", projets: "Proyectos", contact: "Contacto" },
    hero: {
      eyebrow: "Disponible",
      role: "Desarrollador Full Stack — .NET & Angular",
      subtitle:
        "Del análisis técnico al despliegue: módulos de aplicación, APIs REST, bases SQL Server y desarrollo aumentado con IA.",
      cta1: "Contactar",
      cta2: "Ver la trayectoria",
      portrait: "Retrato de El Mehdi Jaouhar como piloto, casco número 11",
    },
    roadmap: {
      eyebrow: "Trayectoria",
      title: "La vuelta al circuito",
      youAreHere: "En pista",
      steps: [
        {
          level: "Curva 1",
          period: "2016 – 2018",
          title: "Técnico Especializado — Desarrollo Informático",
          org: "ISTA Hay Al Adarissa, Fez",
        },
        {
          level: "Curva 2",
          period: "2019 – 2020",
          title: "Licenciatura profesional — Ingeniería de Software y Multimedia",
          org: "Facultad de Ciencias de Fez",
        },
        {
          level: "Curva 3",
          period: "2022 – 2024",
          title: "Máster — Ingeniería Full Stack y Gestión Digital",
          org: "ENSA Fez",
        },
        {
          level: "Curva 4",
          period: "Marzo 2024 — actualidad",
          title: "Desarrollador Full Stack — Atrebo",
          org: "Fez, Marruecos · plataforma de telecomunicaciones",
          current: true,
        },
      ],
      footnote:
        "En paralelo al Máster: desarrollador informático en Convotis (Fez, Marruecos), abril 2021 – marzo 2024 — desarrollo y mantenimiento de aplicaciones internas, back-end y front-end.",
    },
    skills: {
      eyebrow: "Telemetría",
      title: "El stack",
      categories: [
        { name: "Back-end", items: ["C#", "ASP.NET Core", ".NET", "Entity Framework Core", "Web API / REST", "LINQ"] },
        { name: "Front-end", items: ["Angular", "TypeScript", "RxJS", "JavaScript", "HTML5", "CSS3", "Tailwind CSS"] },
        { name: "Bases de datos", items: ["SQL Server", "PostgreSQL"] },
        { name: "IA / Desarrollo aumentado", items: ["Integración de LLM vía API", "IA generativa (GitHub Copilot)", "Agentes y flujos IA"] },
        { name: "Herramientas y métodos", items: ["Git / GitHub", "CI/CD", "Clean Architecture", "CQRS", "Pruebas unitarias", "Agile / Scrum"] },
      ],
      certifications: "Certificaciones: Fundamentos de Angular · SQL avanzado",
      languages: "Idiomas: Árabe (nativo) · Francés (fluido) · Inglés (intermedio)",
    },
    projects: {
      eyebrow: "Proyectos",
      title: "Cinco Grandes Premios disputados",
      hint: "Desliza para explorar",
      chapter: "Ronda",
      labels: {
        context: "Contexto",
        challenge: "Desafío",
        solution: "Enfoque",
        result: "Resultado",
        stack: "Stack",
        effort: "Reparto del esfuerzo",
        visit: "Ver el sitio",
        private: "Código privado",
        role: "Rol",
      },
      effortAxes: ["Back-end", "Front-end", "Arquitectura", "Motion"],
      items: [
        {
          name: "PADDOCK///CO",
          type: "Tienda concepto — merchandising F1 de segunda mano",
          year: "2026",
          role: "Concepto, dirección artística y desarrollo",
          tagline: "Una marca ficticia construida de cero, sobre un catálogo real de 600 productos.",
          context:
            "El merchandising oficial de las escuderías de F1 se revende en marketplaces genéricos, donde un mono de carreras tiene el mismo escaparate que una tostadora. PADDOCK///CO es un proyecto concepto: la marca de reventa que ese producto merecería, llevada de la identidad hasta el catálogo.",
          challenge:
            "Sostener 600 productos de once escuderías — búsqueda instantánea, filtros, carrito, wishlist, bilingüe — íntegramente en el cliente, sin servidor ni base de datos.",
          solution:
            "Un script Node transforma los datos brutos en un catálogo estático: 600 referencias, 11 escuderías, 11 categorías. El front React 19 / React Router 7 hace el resto — búsqueda instantánea por nombre, escudería o categoría, páginas de colección filtrables, carrito y wishlist compartidos entre rutas mediante React Context, i18n EN/FR persistida en localStorage. Motion con GSAP + ScrollTrigger y Lenis, Framer Motion para la UI, CSS propio sin framework.",
          result:
            "Once páginas de escudería, una página «Studio» cinematográfica guiada por el scroll y búsqueda instantánea sobre 600 referencias — todo servido en estático.",
          metrics: [
            { value: "600", label: "productos" },
            { value: "11", label: "escuderías" },
            { value: "EN · FR", label: "bilingüe" },
          ],
          stack: ["React 19", "React Router 7", "Vite 8", "GSAP", "Lenis", "Framer Motion"],
          url: "https://ecommerce-f1-rosy.vercel.app/",
        },
        {
          name: "Sin'Ka",
          type: "Sitio y back-office a medida — coaching y formación",
          year: "2026",
          role: "Concepción, desarrollo full stack y design system",
          tagline: "Tres superficies para una consultora: un sitio, un back-office, un motor de citas.",
          context:
            "Sin'Ka acompaña a directivos y particulares en sus transiciones. Su consultora necesitaba editar sus contenidos y sus huecos de agenda sin pasar por un desarrollador — y sin apilar un CMS de alquiler sobre una herramienta de citas de terceros.",
          challenge:
            "Construir en casa lo que un CMS y un Cal.com habrían dado — autenticación, base de datos, calendario de disponibilidad, correos transaccionales — sin que las páginas públicas lo paguen en rendimiento.",
          solution:
            "Next.js 16 con App Router: contenido público renderizado en estático / ISR, back-office y motor de citas dinámicos pero fuera de la ruta de renderizado del visitante. Prisma y PostgreSQL sobre nueve modelos, autenticación JWT (jose) con bcrypt, correos transaccionales vía Resend, limitación de tasa en base de datos y tarea cron. Design system derivado de la carta gráfica de la clienta — terracota, arena, negro — con los ratios de contraste WCAG verificados token a token. Pruebas unitarias con Vitest, e2e con Puppeteer, carga con autocannon.",
          result:
            "Dos recorridos distintos — particulares y profesionales — un back-office completo y una primera conversación de 15 minutos reservable en línea. La clienta es autónoma con su contenido y su agenda.",
          metrics: [
            { value: "3", label: "superficies" },
            { value: "0", label: "CMS externo" },
            { value: "15 min", label: "cita de entrada" },
          ],
          stack: ["Next.js 16", "TypeScript", "Prisma", "PostgreSQL", "Tailwind 4", "Resend"],
          url: "https://sinka-five.vercel.app/",
        },
        {
          name: "DentalCare",
          type: "SaaS — recepcionista IA para clínicas dentales",
          year: "2026",
          role: "Concepción y desarrollo full stack",
          tagline: "Un recepcionista de WhatsApp que responde a las 22 h, para que el dentista pueda tratar.",
          context:
            "Una clínica dental recibe de 30 a 50 mensajes de WhatsApp al día. Entre dos pacientes no responde nadie: las citas se pierden y los recordatorios de limpieza se olvidan.",
          challenge:
            "Confiar la gestión de citas a un bot sin que se equivoque — entender francés, inglés y dariya, respetar la agenda real de la clínica y seguir siendo configurable por un dentista en minutos.",
          solution:
            "Un bot de WhatsApp que gestiona las citas en lugar de la clínica, 24/7 y en tres idiomas, conectado a la agenda real. Recordatorios el día antes y recalls de limpieza automáticos. Área para el profesional con prueba gratuita de catorce días, tarifas en línea y puesta en marcha de una clínica en cinco minutos.",
          result:
            "La clínica declara un -42 % de no-shows de media gracias al recordatorio automático del día antes — y ni un solo mensaje sin respuesta por la noche.",
          metrics: [
            { value: "-42 %", label: "de no-shows" },
            { value: "24/7", label: "de respuesta" },
            { value: "3", label: "idiomas" },
          ],
          stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Tailwind"],
          url: "https://dentalcare-phi.vercel.app/es",
        },
        {
          name: "Fides Project",
          type: "Sitio vitrina cinematográfico",
          year: "2025",
          role: "Diseño y desarrollo",
          tagline: "Contar un método de consultoría sin jerga, en una sola página.",
          context:
            "Fides Project, consultora belga de optimización de negocios, necesitaba una vitrina a la altura de sus clientes — no otra plantilla.",
          challenge:
            "Hacer legible un método de consultoría abstracto en una única página, sin perder al visitante por el camino.",
          solution:
            "Una página guiada por completo por el scroll: vídeo cinematográfico fotograma a fotograma, capítulos que avanzan al ritmo del lector, contenido y marca reales del cliente. React + Vite, GSAP / ScrollTrigger, Lenis para el smooth scroll.",
          result:
            "Sitio en línea en light mode, diseñado y desarrollado de principio a fin — dirección artística incluida — con Claude Code.",
          metrics: [
            { value: "1", label: "página" },
            { value: "Live", label: "en producción" },
            { value: "0", label: "plantillas" },
          ],
          stack: ["React", "Vite", "GSAP", "Lenis", "ScrollTrigger"],
          url: "https://fides-project.vercel.app/",
        },
        {
          name: "Bobine",
          type: "Interfaz de catálogo de cine — ejercicio de UI",
          year: "2026",
          role: "Desarrollo front-end",
          tagline: "La gramática de un servicio de streaming, reconstruida sobre la API de TMDB.",
          context:
            "Las interfaces de streaming — hero a sangre, filas horizontales, carátulas que crecen al pasar — se han convertido en una gramática propia: todo el mundo sabe leerla, poca gente la ha escrito.",
          challenge:
            "Sostener decenas de filas de carátulas cargadas al vuelo desde una API de terceros sin que el desplazamiento horizontal se entrecorte, y mantener una lista personal coherente entre visitas.",
          solution:
            "Next.js conectado a la API de TMDB: hero sobre el título en tendencia, filas horizontales por catálogo — películas, series, anime — con nota y año en cada carátula, página «Mi lista» persistida en el cliente y espacios publicitarios reservados en la maqueta. Tailwind sobre un tema de tokens propio. Atribución a TMDB en el pie, como exigen sus condiciones.",
          result:
            "Una gramática de interfaz exigente reproducida de principio a fin, sobre datos reales en lugar de placeholders.",
          metrics: [
            { value: "3", label: "catálogos" },
            { value: "TMDB", label: "datos reales" },
            { value: "0", label: "dato ficticio" },
          ],
          stack: ["Next.js", "React", "Tailwind CSS", "API TMDB"],
          url: "https://bobine-clone-gamma.vercel.app/",
        },
      ],
    },
    contact: {
      eyebrow: "Radio de boxes",
      title: "Hablemos de tu proyecto.",
      photo: "El Mehdi Jaouhar apoyado en un Mercedes negro, de noche",
      subtitle: "Disponible de inmediato para una nueva misión.",
      email: "Email",
      phone: "Teléfono",
      location: "Ubicación",
      locationValue: "Fez, Marruecos",
      links: "Perfiles",
    },
    footer: {
      concept: "Concepto personal, sin relación con la escudería ni la Fórmula 1",
      text: "Desarrollador Full Stack — .NET & Angular",
    },
  },
};

export const languageNames = { fr: "FR", en: "EN", es: "ES" };
