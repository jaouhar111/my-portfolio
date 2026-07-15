export const translations = {
  fr: {
    nav: { parcours: "Parcours", formation: "Formation", competences: "Compétences", projets: "Projets", contact: "Contact" },
    hero: {
      eyebrow: "Développeur Full Stack — .NET & Angular",
      title: "El Mehdi Jaouhar",
      subtitle:
        "Du cadrage technique au déploiement : modules applicatifs, API REST, bases de données SQL Server, et développement augmenté par l'IA. Disponible immédiatement.",
      cta1: "Me contacter",
      cta2: "Voir le parcours",
      available: "Disponible",
    },
    chapters: {
      eyebrow: "Le parcours",
      origins: {
        tag: "Chapitre 1 — Origines",
        period: "2016 — 2024",
        title: "Les fondations",
        teaser: "Technicien, licence, puis master — huit ans à construire les bases, un diplôme à la fois.",
      },
      levelup: {
        tag: "Chapitre 2 — Level Up",
        period: "Mars 2024 — Présent",
        title: "Développeur Full Stack — Atrebo",
        subtitle: "Fès, Maroc · plateforme télécom",
        bullets: [
          "Module de business intelligence en self-service : sources hétérogènes (SQL Server, Excel), master tables, dashboards interactifs.",
          "Moteur de notifications multicanal centralisé (Firebase, Teams, WhatsApp, SMS/Twilio, email).",
          "Service de classification documentaire assisté par IA : OCR + LLM, avec boucle de validation humaine.",
          "Optimisation de modèles de données et requêtes SQL Server sur les écrans critiques.",
        ],
      },
      finale: {
        tag: "Chapitre 3 — Prêt pour la suite",
        title: "Disponible immédiatement.",
        text: "Une nouvelle mission, une nouvelle équipe — prêt à contribuer dès maintenant.",
      },
    },
    roadmap: {
      eyebrow: "Formation",
      title: "La feuille de route",
      youAreHere: "Vous êtes ici",
      steps: [
        {
          level: "Niveau 1",
          period: "2016 – 2018",
          title: "Technicien Spécialisé — Développement Informatique",
          org: "ISTA Hay Al Adarissa, Fès",
        },
        {
          level: "Niveau 2",
          period: "2019 – 2020",
          title: "Licence professionnelle — Génie Logiciel & Multimédia",
          org: "Faculté des Sciences de Fès",
        },
        {
          level: "Niveau 3",
          period: "2022 – 2024",
          title: "Master — Ingénierie Full Stack & Management Digital",
          org: "ENSA Fès",
          current: true,
        },
      ],
      footnote: "En parallèle du Master : réceptionniste chez Cnexia (Bell Canada), temps plein, pour financer les études.",
    },
    skills: {
      eyebrow: "Compétences",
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
      eyebrow: "Side quests",
      title: "Projets personnels",
      items: [
        {
          name: "Fides Project",
          tagline: "Site vitrine cinématique pour un cabinet de conseil",
          desc: "Site one-page scroll-driven pour Fides Project (optimisation business, Belgique) : vidéo cinématique scroll-scrubbée, contenu et branding réels, en light mode. Conçu et développé avec Claude Code.",
          stack: ["React", "Vite", "GSAP", "Lenis", "ScrollTrigger"],
          url: "https://fides-project.vercel.app/",
        },
        {
          name: "TourVente",
          tagline: "SaaS de gestion de tournées commerciales",
          desc: "Application multi-rôles (super-admin / admin / livreur) digitalisant le cycle d'un vendeur itinérant : chargement, tournée, ventes/refus, clôture et rapport PDF automatique. Clean Architecture / CQRS, isolation multi-tenant, PWA offline-first avec synchronisation au retour réseau.",
          stack: ["C#", "ASP.NET Core 9", "EF Core 9", "TypeScript", "PostgreSQL"],
        },
        {
          name: "DentalCare",
          tagline: "SaaS de gestion de cabinet dentaire",
          desc: "Application multi-rôles (patients, rendez-vous, facturation PDF, tableau de bord analytique), interface multilingue, authentification sécurisée et notifications automatisées par WhatsApp et email.",
          stack: ["TypeScript", "Prisma", "PostgreSQL", "Tailwind"],
          url: "https://dentalcare-phi.vercel.app/fr",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Discutons de votre projet.",
      subtitle: "Disponible immédiatement pour une nouvelle mission.",
      email: "Email",
      phone: "Téléphone",
      location: "Localisation",
      locationValue: "Fès, Maroc",
      links: "Profils",
    },
    footer: {
      text: "Développeur Full Stack — .NET & Angular",
    },
  },

  en: {
    nav: { parcours: "Journey", formation: "Education", competences: "Skills", projets: "Projects", contact: "Contact" },
    hero: {
      eyebrow: "Full Stack Developer — .NET & Angular",
      title: "El Mehdi Jaouhar",
      subtitle:
        "From technical scoping to deployment: application modules, REST APIs, SQL Server databases, and AI-augmented development. Available immediately.",
      cta1: "Get in touch",
      cta2: "See the journey",
      available: "Available",
    },
    chapters: {
      eyebrow: "The journey",
      origins: {
        tag: "Chapter 1 — Origins",
        period: "2016 — 2024",
        title: "The foundations",
        teaser: "Technician, bachelor's, then master's — eight years building the fundamentals, one degree at a time.",
      },
      levelup: {
        tag: "Chapter 2 — Level Up",
        period: "March 2024 — Present",
        title: "Full Stack Developer — Atrebo",
        subtitle: "Fès, Morocco · telecom platform",
        bullets: [
          "Self-service business intelligence module: heterogeneous sources (SQL Server, Excel), master tables, interactive dashboards.",
          "Centralized multichannel notification engine (Firebase, Teams, WhatsApp, SMS/Twilio, email).",
          "AI-assisted document classification service: OCR + LLM, with a human validation loop.",
          "Data model and SQL Server query optimization on critical screens.",
        ],
      },
      finale: {
        tag: "Chapter 3 — Ready for what's next",
        title: "Available immediately.",
        text: "A new mission, a new team — ready to contribute right away.",
      },
    },
    roadmap: {
      eyebrow: "Education",
      title: "The road so far",
      youAreHere: "You are here",
      steps: [
        {
          level: "Level 1",
          period: "2016 – 2018",
          title: "Specialized Technician — Computer Science Development",
          org: "ISTA Hay Al Adarissa, Fès",
        },
        {
          level: "Level 2",
          period: "2019 – 2020",
          title: "Professional Bachelor's — Software Engineering & Multimedia",
          org: "Faculty of Sciences of Fès",
        },
        {
          level: "Level 3",
          period: "2022 – 2024",
          title: "Master's — Full Stack Engineering & Digital Management",
          org: "ENSA Fès",
          current: true,
        },
      ],
      footnote: "Alongside the Master's: full-time receptionist at Cnexia (Bell Canada), to fund studies.",
    },
    skills: {
      eyebrow: "Skills",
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
      eyebrow: "Side quests",
      title: "Personal projects",
      items: [
        {
          name: "Fides Project",
          tagline: "Cinematic showcase site for a consulting firm",
          desc: "One-page scroll-driven site for Fides Project (business optimization, Belgium): scroll-scrubbed cinematic video, real content and branding, light mode. Designed and built with Claude Code.",
          stack: ["React", "Vite", "GSAP", "Lenis", "ScrollTrigger"],
          url: "https://fides-project.vercel.app/",
        },
        {
          name: "TourVente",
          tagline: "SaaS for sales tour management",
          desc: "Multi-role application (super-admin / admin / delivery) digitizing a traveling salesperson's cycle: loading, tour, sales/refusals, closing and automatic PDF report. Clean Architecture / CQRS, multi-tenant isolation, offline-first PWA with sync on reconnect.",
          stack: ["C#", "ASP.NET Core 9", "EF Core 9", "TypeScript", "PostgreSQL"],
        },
        {
          name: "DentalCare",
          tagline: "SaaS for dental practice management",
          desc: "Multi-role application (patients, appointments, PDF billing, analytics dashboard), multilingual interface, secure authentication and automated WhatsApp/email notifications.",
          stack: ["TypeScript", "Prisma", "PostgreSQL", "Tailwind"],
          url: "https://dentalcare-phi.vercel.app/",
        },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let's talk about your project.",
      subtitle: "Available immediately for a new mission.",
      email: "Email",
      phone: "Phone",
      location: "Location",
      locationValue: "Fès, Morocco",
      links: "Profiles",
    },
    footer: {
      text: "Full Stack Developer — .NET & Angular",
    },
  },

  es: {
    nav: { parcours: "Trayectoria", formation: "Formación", competences: "Habilidades", projets: "Proyectos", contact: "Contacto" },
    hero: {
      eyebrow: "Desarrollador Full Stack — .NET & Angular",
      title: "El Mehdi Jaouhar",
      subtitle:
        "Desde el análisis técnico hasta el despliegue: módulos de aplicación, APIs REST, bases de datos SQL Server y desarrollo aumentado con IA. Disponible de inmediato.",
      cta1: "Contactar",
      cta2: "Ver la trayectoria",
      available: "Disponible",
    },
    chapters: {
      eyebrow: "La trayectoria",
      origins: {
        tag: "Capítulo 1 — Orígenes",
        period: "2016 — 2024",
        title: "Los cimientos",
        teaser: "Técnico, licenciatura y luego máster — ocho años construyendo las bases, un título a la vez.",
      },
      levelup: {
        tag: "Capítulo 2 — Subida de Nivel",
        period: "Marzo 2024 — Presente",
        title: "Desarrollador Full Stack — Atrebo",
        subtitle: "Fez, Marruecos · plataforma de telecomunicaciones",
        bullets: [
          "Módulo de inteligencia de negocio self-service: fuentes heterogéneas (SQL Server, Excel), master tables, dashboards interactivos.",
          "Motor de notificaciones multicanal centralizado (Firebase, Teams, WhatsApp, SMS/Twilio, email).",
          "Servicio de clasificación documental asistido por IA: OCR + LLM, con bucle de validación humana.",
          "Optimización de modelos de datos y consultas SQL Server en pantallas críticas.",
        ],
      },
      finale: {
        tag: "Capítulo 3 — Listo para lo que sigue",
        title: "Disponible de inmediato.",
        text: "Una nueva misión, un nuevo equipo — listo para contribuir desde ya.",
      },
    },
    roadmap: {
      eyebrow: "Formación",
      title: "El camino recorrido",
      youAreHere: "Estás aquí",
      steps: [
        {
          level: "Nivel 1",
          period: "2016 – 2018",
          title: "Técnico Especializado — Desarrollo Informático",
          org: "ISTA Hay Al Adarissa, Fez",
        },
        {
          level: "Nivel 2",
          period: "2019 – 2020",
          title: "Licenciatura profesional — Ingeniería de Software y Multimedia",
          org: "Facultad de Ciencias de Fez",
        },
        {
          level: "Nivel 3",
          period: "2022 – 2024",
          title: "Máster — Ingeniería Full Stack y Gestión Digital",
          org: "ENSA Fez",
          current: true,
        },
      ],
      footnote: "En paralelo al Máster: recepcionista a tiempo completo en Cnexia (Bell Canada), para financiar los estudios.",
    },
    skills: {
      eyebrow: "Habilidades",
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
      eyebrow: "Misiones secundarias",
      title: "Proyectos personales",
      items: [
        {
          name: "Fides Project",
          tagline: "Sitio vitrina cinematográfico para una consultora",
          desc: "Sitio de una página scroll-driven para Fides Project (optimización de negocios, Bélgica): vídeo cinematográfico scroll-scrubbed, contenido y marca reales, en light mode. Diseñado y desarrollado con Claude Code.",
          stack: ["React", "Vite", "GSAP", "Lenis", "ScrollTrigger"],
          url: "https://fides-project.vercel.app/",
        },
        {
          name: "TourVente",
          tagline: "SaaS de gestión de rutas comerciales",
          desc: "Aplicación multi-rol (super-admin / admin / repartidor) que digitaliza el ciclo de un vendedor itinerante: carga, ruta, ventas/rechazos, cierre e informe PDF automático. Clean Architecture / CQRS, aislamiento multi-tenant, PWA offline-first con sincronización al reconectar.",
          stack: ["C#", "ASP.NET Core 9", "EF Core 9", "TypeScript", "PostgreSQL"],
        },
        {
          name: "DentalCare",
          tagline: "SaaS de gestión de clínicas dentales",
          desc: "Aplicación multi-rol (pacientes, citas, facturación PDF, panel analítico), interfaz multilingüe, autenticación segura y notificaciones automatizadas por WhatsApp y email.",
          stack: ["TypeScript", "Prisma", "PostgreSQL", "Tailwind"],
          url: "https://dentalcare-phi.vercel.app/es",
        },
      ],
    },
    contact: {
      eyebrow: "Contacto",
      title: "Hablemos de tu proyecto.",
      subtitle: "Disponible de inmediato para una nueva misión.",
      email: "Email",
      phone: "Teléfono",
      location: "Ubicación",
      locationValue: "Fez, Marruecos",
      links: "Perfiles",
    },
    footer: {
      text: "Desarrollador Full Stack — .NET & Angular",
    },
  },
};

export const languageNames = { fr: "FR", en: "EN", es: "ES" };
