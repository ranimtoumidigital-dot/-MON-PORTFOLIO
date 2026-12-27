export type Lang = "fr" | "en" | "ar";

export type SkillCategory = "all" | "web" | "marketing" | "design" | "tools";

export interface WorkSlide {
  id: string;
  tag: string;
  category: string;
  title: string;
  organization: string;
  period: string;
  metric?: string;
  summary: string;
  bullets: string[];
  tools: string[];
  image?: string;
  imageAlt?: string;
  isFeatured?: boolean;
  liveUrl?: string;
  codeUrl?: string;
  tone: 1 | 2 | 3;
}

export interface ExpertiseTile {
  id: string;
  symbol: string;
  code: string;
  name: string;
  category: Exclude<SkillCategory, "all">;
  categoryLabel: string;
  level: string;
  description: string;
  appliedIn: string[];
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  summary: string;
}

export interface EducationItem {
  period: string;
  title: string;
  school: string;
  note?: string;
}

export interface PortfolioContent {
  dir: "ltr" | "rtl";
  skipToContent: string;
  cvHref: string;
  portfolioPdfHref: string;
  nav: {
    about: string;
    work: string;
    expertise: string;
    systems: string;
    contact: string;
    menu: string;
    close: string;
  };
  hero: {
    welcome: string;
    location: string;
    ghostName: string;
    eyebrow: string;
    headlineStart: string;
    headlineAccent: string;
    pitch: string;
    primaryCta: string;
    rightTagline: string;
    rightCta: string;
    stats: { value: string; label: string }[];
    bottomLeftTop: string;
    bottomLeftSub: string;
    scrollLabel: string;
    bottomRight: string;
    photoBadge: string;
  };
  marquee: {
    eyebrow: string;
    items: string[];
  };
  about: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    bio: string;
    cvButton: string;
    portfolioButton: string;
    idCard: {
      badgeTitle: string;
      sticker: string;
      name: string;
      role: string;
      location: string;
      diploma: string;
      signature: string;
      backTag: string;
      backTitle: string;
      backPoints: string[];
      backHint: string;
      frontHint: string;
    };
    factsTitle: string;
    facts: { label: string; value: string }[];
    quote: string;
  };
  work: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    prevLabel: string;
    nextLabel: string;
    liveLabel: string;
    codeLabel: string;
    detailsLabel: string;
    slides: WorkSlide[];
  };
  expertise: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    filters: { id: SkillCategory; label: string }[];
    inspectorLabel: string;
    appliedLabel: string;
    tiles: ExpertiseTile[];
  };
  audience: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    cards: {
      id: string;
      tone: "peach" | "lavender";
      title: string;
      subtitle: string;
      description: string;
      pills: string[];
      cta: string;
      href: string;
    }[];
  };
  creative: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    paragraphs: string[];
    signature: string;
    imageAlt: string;
  };
  journey: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    intro: string;
    experiencesTitle: string;
    educationTitle: string;
    languagesTitle: string;
    interestsTitle: string;
    signature: string;
    experiences: ExperienceItem[];
    education: EducationItem[];
    languages: { name: string; level: string }[];
    interests: string[];
  };
  systems: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    subtitle: string;
    cards: {
      index: string;
      title: string;
      metric: string;
      description: string;
      tags: string[];
      tone: 1 | 2 | 3;
    }[];
    summaryLead: string;
    summaryAccent: string;
    liveLabel: string;
    codeLabel: string;
    liveUrl: string;
    codeUrl: string;
  };
  contact: {
    eyebrow: string;
    titleStart: string;
    titleAccent: string;
    badgeText: string;
    primaryCta: string;
    secondaryCta: string;
    cards: {
      label: string;
      value: string;
      href: string;
      external?: boolean;
    }[];
    form: {
      toggleOpen: string;
      toggleClose: string;
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjects: string[];
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      submitDirectLabel: string;
      submittingLabel: string;
      successMessage: string;
      directSuccessMessage: string;
      errorMessage: string;
      copyEmail: string;
      copiedEmail: string;
    };
  };
  footer: {
    copyright: string;
    centerNote: string;
    downloadPortfolio: string;
    downloadCv: string;
    backToTop: string;
  };
}

export const CONTACT_INFO = {
  email: "ranimtoumi.digital@gmail.com",
  phoneDisplay: "+216 21 816 699",
  phoneHref: "tel:+21621816699",
  linkedinUrl: "https://linkedin.com/in/ranim-toumi",
  linkedinDisplay: "linkedin.com/in/ranim-toumi",
  githubUrl: "https://github.com/hamtun24/jawebni",
  githubDisplay: "github.com/hamtun24/jawebni",
  jawebniUrl: "https://jawebni.iconecef.tn/",
};

export const PORTFOLIO_CONTENT: Record<Lang, PortfolioContent> = {
  fr: {
    dir: "ltr",
    skipToContent: "Aller au contenu principal",
    cvHref: "/cv/CV_Ranim_Toumi_.pdf",
    portfolioPdfHref: "/cv/Portfolio_Ranim_Toumi.pdf",
    nav: {
      about: "À propos",
      work: "Projets",
      expertise: "Expertise",
      systems: "Jawebni",
      contact: "Contact",
      menu: "Menu",
      close: "Fermer",
    },
    hero: {
      welcome: "BIENVENUE SUR MON PORTFOLIO",
      location: "ARIANA, TUNIS",
      ghostName: "RANIM",
      eyebrow: "DU CODE AU LANCEMENT PRODUIT",
      headlineStart: "Développeuse web\u00A0&",
      headlineAccent: "marketing digital.",
      pitch:
        "Technicienne Supérieure en Multimédia et Marketing Digital (BTS, mention Excellent). Je conçois des solutions web, des identités visuelles et des actions de communication de la réalisation technique au lancement.",
      primaryCta: "Explorer mes projets",
      rightTagline: "Du code qui fonctionne, un message qui convertit.",
      rightCta: "Discutons",
      stats: [
        { value: "+10", label: "Identités & supports créés" },
        { value: "+15 %", label: "Hausse des vues vidéo" },
      ],
      bottomLeftTop: "RANIM TOUMI",
      bottomLeftSub: "PORTFOLIO",
      scrollLabel: "DÉFILER POUR DÉCOUVRIR",
      bottomRight: "ARIANA, TUNISIE",
      photoBadge: "BTS Mention Excellent",
    },
    marquee: {
      eyebrow: "EXPÉRIENCES, PROJETS & FORMATIONS",
      items: [
        "ICONE Tunis",
        "JAWEBNI SaaS",
        "Otopex Solutions",
        "Éditator",
        "Société d’infographie",
        "Tunisie Télécom",
        "CSFT Tunisie",
        "GrowCoach",
      ],
    },
    about: {
      eyebrow: "À PROPOS DE RANIM",
      titleStart: "De la technique",
      titleAccent: "à la communication.",
      bio: "Diplômée BTS Technicien Supérieur en Multimédia et Marketing Digital (mention Excellent), je combine développement web, marketing digital et création de contenus. J’interviens sur la conception d’interfaces web accessibles (WCAG 2.1 AA), la valorisation de produits numériques et le lancement bilingue français / arabe.",
      cvButton: "Télécharger mon CV (PDF)",
      portfolioButton: "Portfolio PDF",
      idCard: {
        badgeTitle: "PROFIL ID",
        sticker: "CRÉONS\nENSEMBLE",
        name: "Ranim Toumi",
        role: "Développeuse web & marketing digital",
        location: "ARIANA, TUNIS",
        diploma: "BTS · EXCELLENT",
        signature: "Ranim.",
        backTag: "EN RÉSUMÉ",
        backTitle: "Un pont entre dev, design & marketing.",
        backPoints: [
          "Web : Next.js, React, TypeScript, Laravel, WordPress",
          "Marketing : SEO bilingue FR/AR, acquisition B2B",
          "Design & vidéo : Figma, Adobe Suite, RTL/LTR",
        ],
        frontHint: "SURVOLER OU CLIQUER POUR RETOURNER",
        backHint: "CLIQUER POUR REVENIR",
      },
      factsTitle: "UN PEU PLUS SUR MOI",
      facts: [
        { label: "Expériences", value: "5 stages & missions" },
        { label: "Formation", value: "BTS CSFT · Mention Excellent" },
        { label: "Localisation", value: "Ariana, Tunis" },
        { label: "Langues", value: "Arabe · Français · Anglais" },
        { label: "Certificat", value: "Marketing Digital · GrowCoach" },
      ],
      quote: "« Du code clair, une identité cohérente et une communication qui parle aux vrais clients. »",
    },
    work: {
      eyebrow: "PROJETS & EXPÉRIENCES",
      titleStart: "Des réalisations qui",
      titleAccent: "marquent l’esprit.",
      subtitle:
        "Une sélection de mes missions en développement web, identité visuelle, montage vidéo et marketing digital.",
      prevLabel: "Projet précédent",
      nextLabel: "Projet suivant",
      liveLabel: "Voir la plateforme",
      codeLabel: "Code source GitHub",
      detailsLabel: "Aperçu du projet",
      slides: [
        {
          id: "jawebni",
          tag: "PROJET PHARE · SAAS IA",
          category: "Web & Marketing",
          title: "JAWEBNI — Plateforme SaaS avec assistant IA",
          organization: "ICONE, Tunis",
          period: "Septembre – 12 décembre 2026",
          metric: "4 langues · 6 mois",
          summary:
            "Plateforme de chat web et WhatsApp destinée aux PME tunisiennes, prenant en charge le français, l’arabe, la derja et l’arabizi.",
          bullets: [
            "Contribution au développement web (Next.js, TypeScript, PostgreSQL) en équipe de 3.",
            "Identité visuelle, typographie bilingue RTL / LTR et attention accessibilité (WCAG 2.1 AA).",
            "Plan de lancement 6 mois, vidéos 16:9 et 9:16 et QR code vers l’essai gratuit de 14 jours.",
          ],
          tools: ["Next.js", "TypeScript", "PostgreSQL", "RTL/LTR", "SEO bilingue"],
          isFeatured: true,
          liveUrl: "https://jawebni.iconecef.tn/",
          codeUrl: "https://github.com/hamtun24/jawebni",
          tone: 2,
        },
        {
          id: "otopex",
          tag: "DÉVELOPPEMENT WEB",
          category: "Full-Stack",
          title: "Sites WordPress & applications Laravel",
          organization: "Otopex Solutions",
          period: "Avril – Juin 2026",
          metric: "MySQL · Laravel",
          summary:
            "Développement et personnalisation de sites WordPress, conception et gestion de bases de données MySQL et projets sur mesure.",
          bullets: [
            "Développement et personnalisation de sites WordPress.",
            "Conception et gestion de bases de données MySQL.",
            "Réalisation de projets web avec HTML5, CSS3 et Laravel.",
          ],
          tools: ["WordPress", "Laravel", "MySQL", "HTML5", "CSS3"],
          image: "/projects/otopex-web.svg",
          imageAlt: "Aperçu du projet Otopex Solutions : WordPress, Laravel et MySQL",
          tone: 1,
        },
        {
          id: "editator",
          tag: "VIDÉO & POST-PRODUCTION",
          category: "Réseaux sociaux",
          title: "Montage vidéo réseaux sociaux",
          organization: "Éditator",
          period: "Octobre – Décembre 2025",
          metric: "+15 % de vues",
          summary:
            "Montage dynamique de vidéos destinées aux réseaux sociaux avec un impact mesurable sur la visibilité.",
          bullets: [
            "Montage de vidéos pour les réseaux sociaux (+15 % de vues).",
            "Réalisation de l’étalonnage et du titrage.",
            "Intégration d’effets visuels pour renforcer la rétention.",
          ],
          tools: ["Premiere Pro", "After Effects", "Étalonnage", "VFX"],
          image: "/projects/editator-video.svg",
          imageAlt: "Aperçu montage vidéo Éditator avec hausse de 15 % des vues",
          tone: 3,
        },
        {
          id: "infographie",
          tag: "DESIGN & BRANDING",
          category: "Identité visuelle",
          title: "Identités visuelles & supports marketing",
          organization: "Société d’infographie",
          period: "Janvier – Mars 2025",
          metric: "+10 projets",
          summary:
            "Conception de logos, chartes graphiques et supports de communication adaptés à différents secteurs clients.",
          bullets: [
            "Création d’identités visuelles et de logos.",
            "Réalisation de supports marketing variés.",
            "Plus de 10 projets livrés avec cohérence graphique.",
          ],
          tools: ["Illustrator", "Photoshop", "InDesign", "Branding"],
          image: "/projects/infographie-branding.svg",
          imageAlt: "Aperçu identités visuelles et supports marketing",
          tone: 1,
        },
        {
          id: "tunisie-telecom",
          tag: "MARKETING DIGITAL",
          category: "Campagnes",
          title: "Appui aux campagnes digitales",
          organization: "Tunisie Télécom",
          period: "Janvier – Février 2022",
          metric: "Analyse & Veille",
          summary:
            "Accompagnement opérationnel des campagnes digitales, analyse de l’engagement et suivi concurrentiel.",
          bullets: [
            "Appui aux campagnes digitales de la marque.",
            "Analyse des indicateurs d’engagement.",
            "Veille concurrentielle structurée.",
          ],
          tools: ["Réseaux sociaux", "Analytics", "Veille concurrentielle"],
          image: "/projects/tunisie-telecom.svg",
          imageAlt: "Aperçu campagnes digitales Tunisie Télécom",
          tone: 2,
        },
      ],
    },
    expertise: {
      eyebrow: "EXPERTISE & OUTILS",
      titleStart: "La technique rencontre",
      titleAccent: "la stratégie.",
      subtitle:
        "Cliquez sur une tuile pour explorer chaque compétence et voir où je l’ai mise en pratique.",
      filters: [
        { id: "all", label: "Tout" },
        { id: "web", label: "Web" },
        { id: "marketing", label: "Marketing" },
        { id: "design", label: "Design & Vidéo" },
        { id: "tools", label: "Outils & IA" },
      ],
      inspectorLabel: "Détail de la compétence",
      appliedLabel: "Mis en pratique chez",
      tiles: [
        {
          id: "nextjs",
          symbol: "Nx",
          code: "01",
          name: "Next.js",
          category: "web",
          categoryLabel: "Développement web",
          level: "Interfaces & SaaS",
          description: "Développement d’applications web modernes, rapides et orientées SEO.",
          appliedIn: ["ICONE · Jawebni", "Portfolio personnel"],
        },
        {
          id: "react",
          symbol: "Re",
          code: "02",
          name: "React",
          category: "web",
          categoryLabel: "Développement web",
          level: "Composants UI",
          description: "Conception d’interfaces interactives modulaires et accessibles.",
          appliedIn: ["ICONE · Jawebni", "Portfolio personnel"],
        },
        {
          id: "typescript",
          symbol: "Ts",
          code: "03",
          name: "TypeScript",
          category: "web",
          categoryLabel: "Développement web",
          level: "Typage robuste",
          description: "Code maintenable et fiable pour des projets collaboratifs en équipe.",
          appliedIn: ["ICONE · Jawebni", "Portfolio personnel"],
        },
        {
          id: "htmlcss",
          symbol: "Hc",
          code: "04",
          name: "HTML5 / CSS3",
          category: "web",
          categoryLabel: "Développement web",
          level: "Intégration",
          description: "Mise en page responsive, sémantique et fidèle aux maquettes.",
          appliedIn: ["Otopex Solutions", "ICONE · Jawebni"],
        },
        {
          id: "laravel",
          symbol: "Lv",
          code: "05",
          name: "Laravel",
          category: "web",
          categoryLabel: "Développement web",
          level: "Back-end PHP",
          description: "Réalisation de projets web dynamiques et structuration back-end.",
          appliedIn: ["Otopex Solutions"],
        },
        {
          id: "wordpress",
          symbol: "Wp",
          code: "06",
          name: "WordPress",
          category: "web",
          categoryLabel: "Développement web",
          level: "CMS & Sites vitrines",
          description: "Développement et personnalisation de sites WordPress adaptés aux clients.",
          appliedIn: ["Otopex Solutions"],
        },
        {
          id: "db",
          symbol: "Db",
          code: "07",
          name: "MySQL / PostgreSQL",
          category: "web",
          categoryLabel: "Développement web",
          level: "Bases de données",
          description: "Conception, modélisation et gestion de bases de données relationnelles.",
          appliedIn: ["Otopex Solutions", "ICONE · Jawebni"],
        },
        {
          id: "wcag",
          symbol: "Ac",
          code: "08",
          name: "WCAG 2.1 AA",
          category: "web",
          categoryLabel: "Accessibilité",
          level: "Standards web",
          description: "Attention portée au contraste, à la navigation clavier et à la lisibilité bilingue.",
          appliedIn: ["ICONE · Jawebni", "Portfolio personnel"],
        },
        {
          id: "seo",
          symbol: "Se",
          code: "09",
          name: "SEO bilingue",
          category: "marketing",
          categoryLabel: "Marketing digital",
          level: "FR / AR",
          description: "Optimisation de contenus et structure éditoriale en français et en arabe.",
          appliedIn: ["ICONE · Jawebni", "GrowCoach"],
        },
        {
          id: "copy",
          symbol: "Cw",
          code: "10",
          name: "Copywriting",
          category: "marketing",
          categoryLabel: "Marketing digital",
          level: "Multilingue",
          description: "Rédaction de contenus de présentation produit et de transfert vers conseiller humain.",
          appliedIn: ["ICONE · Jawebni"],
        },
        {
          id: "launch",
          symbol: "Ls",
          code: "11",
          name: "Stratégie lancement",
          category: "marketing",
          categoryLabel: "Marketing digital",
          level: "Plan 6 mois",
          description: "Communication structurée autour de l’acquisition et d’un essai gratuit de 14 jours.",
          appliedIn: ["ICONE · Jawebni"],
        },
        {
          id: "b2b",
          symbol: "B2",
          code: "12",
          name: "Acquisition B2B",
          category: "marketing",
          categoryLabel: "Marketing digital",
          level: "Réseaux sociaux",
          description: "Actions de visibilité et génération d’intérêt ciblées pour PME tunisiennes.",
          appliedIn: ["ICONE · Jawebni", "Tunisie Télécom"],
        },
        {
          id: "analytics",
          symbol: "Ve",
          code: "13",
          name: "Engagement & Veille",
          category: "marketing",
          categoryLabel: "Marketing digital",
          level: "Analyse",
          description: "Suivi des performances sociales et veille concurrentielle pour guider les décisions.",
          appliedIn: ["Tunisie Télécom", "GrowCoach"],
        },
        {
          id: "figma",
          symbol: "Fg",
          code: "14",
          name: "Figma",
          category: "design",
          categoryLabel: "Design & vidéo",
          level: "UI & Prototypage",
          description: "Conception d’interfaces et cohérence graphique avant développement.",
          appliedIn: ["ICONE · Jawebni"],
        },
        {
          id: "adobe-design",
          symbol: "Ai",
          code: "15",
          name: "Ps / Ai / Id",
          category: "design",
          categoryLabel: "Design & vidéo",
          level: "Branding & Print",
          description: "Photoshop, Illustrator et InDesign pour logos, identités visuelles et supports marketing.",
          appliedIn: ["Société d’infographie (+10 projets)"],
        },
        {
          id: "video",
          symbol: "Pr",
          code: "16",
          name: "Premiere Pro",
          category: "design",
          categoryLabel: "Design & vidéo",
          level: "Montage & Étalonnage",
          description: "Montage réseaux sociaux aux formats 16:9 et vertical 9:16, étalonnage et titrage.",
          appliedIn: ["Éditator (+15 % vues)", "ICONE · Jawebni"],
        },
        {
          id: "motion",
          symbol: "Ae",
          code: "17",
          name: "After Effects",
          category: "design",
          categoryLabel: "Design & vidéo",
          level: "Motion & VFX",
          description: "Motion design, titrage animé et effets visuels pour capter l’attention.",
          appliedIn: ["Éditator", "ICONE · Jawebni"],
        },
        {
          id: "rtl",
          symbol: "Rl",
          code: "18",
          name: "Design RTL / LTR",
          category: "design",
          categoryLabel: "Design & vidéo",
          level: "Bilingue AR / FR",
          description: "Typographie, hiérarchie et adaptation fluide entre lecture droite-gauche et gauche-droite.",
          appliedIn: ["ICONE · Jawebni", "Portfolio personnel"],
        },
        {
          id: "agile",
          symbol: "Ag",
          code: "19",
          name: "Agile / Scrum",
          category: "tools",
          categoryLabel: "Outils & méthodes",
          level: "Travail en équipe",
          description: "Collaboration structurée, suivi de tâches et itérations courtes en équipe.",
          appliedIn: ["ICONE · Équipe de 3"],
        },
        {
          id: "ai-tools",
          symbol: "Ia",
          code: "20",
          name: "Claude & OpenCode",
          category: "tools",
          categoryLabel: "Outils & IA",
          level: "Productivité & rédaction",
          description: "Outils d’IA pour le développement, la rédaction et les contenus d’assistants IA.",
          appliedIn: ["ICONE · Jawebni"],
        },
      ],
    },
    audience: {
      eyebrow: "POURQUOI COLLABORER",
      titleStart: "Vous apportez la vision.",
      titleAccent: "Je relie le code et l’image.",
      cards: [
        {
          id: "pme",
          tone: "peach",
          title: "Pour les PME & startups.",
          subtitle: "Du produit technique au lancement.",
          description:
            "Besoin d’un profil polyvalent capable de contribuer à votre site ou plateforme SaaS tout en préparant son identité visuelle, ses vidéos promo et son SEO bilingue FR/AR.",
          pills: ["Next.js / Laravel", "WordPress", "Identité visuelle", "SEO FR / AR"],
          cta: "Me proposer un projet",
          href: "#contact",
        },
        {
          id: "teams",
          tone: "lavender",
          title: "Pour les agences & équipes.",
          subtitle: "Un relais fluide entre dev, design & marketing.",
          description:
            "Je parle le langage des développeurs, des designers et de l’équipe marketing : intégration soignée, respect WCAG 2.1 AA, montage réseaux sociaux et collaboration Agile / Scrum.",
          pills: ["WCAG 2.1 AA", "Design RTL / LTR", "Premiere / After Effects", "Agile / Scrum"],
          cta: "Discuter d’une opportunité",
          href: "#contact",
        },
      ],
    },
    creative: {
      eyebrow: "AU-DELÀ DU CODE",
      titleStart: "Un esprit créatif.",
      titleAccent: "En code comme en image.",
      paragraphs: [
        "Je ne sépare pas la technique de l’émotion visuelle : construire une interface claire en Next.js ou Laravel, puis imaginer sa charte graphique, ses vidéos promo et son SEO bilingue font partie du même métier.",
        "Curieuse de nature, je nourris ma créativité au quotidien grâce à la veille technologique, au sport, aux voyages et à la musique — toujours prête à transformer une idée en projet concret.",
      ],
      signature: "Ranim.",
      imageAlt: "Illustration de Ranim Toumi travaillant sur le développement web et le marketing digital",
    },
    journey: {
      eyebrow: "PARCOURS & FORMATION",
      titleStart: "Un profil construit",
      titleAccent: "sur le terrain.",
      intro:
        "Entre développement web, infographie, montage vidéo et marketing digital, chaque expérience m’a appris à penser un produit dans sa globalité — technique, visuelle et humaine.",
      experiencesTitle: "Expériences",
      educationTitle: "Formation & Certifications",
      languagesTitle: "Langues",
      interestsTitle: "Centres d’intérêt",
      signature: "Ranim.",
      experiences: [
        {
          period: "Sept – 12 déc 2026",
          role: "Stagiaire Développement Web & Marketing",
          company: "ICONE, Tunis",
          summary: "Plateforme SaaS Jawebni (Next.js, TypeScript, PostgreSQL), identité visuelle et stratégie de lancement.",
        },
        {
          period: "Avr – Juin 2026",
          role: "Stagiaire Développement Web",
          company: "Otopex Solutions",
          summary: "Sites WordPress, bases de données MySQL, projets HTML5, CSS3 et Laravel.",
        },
        {
          period: "Oct – Déc 2025",
          role: "Monteuse vidéo",
          company: "Éditator",
          summary: "Montage réseaux sociaux (+15 % de vues), étalonnage, titrage et effets visuels.",
        },
        {
          period: "Jan – Mar 2025",
          role: "Designer graphique",
          company: "Société d’infographie",
          summary: "Identités visuelles, logos et supports marketing (+10 projets réalisés).",
        },
        {
          period: "Jan – Fév 2022",
          role: "Stagiaire Marketing",
          company: "Tunisie Télécom",
          summary: "Appui aux campagnes digitales, analyse de l’engagement et veille concurrentielle.",
        },
      ],
      education: [
        {
          period: "2024 – 2026",
          title: "BTS Technicien Supérieur en Multimédia et Marketing Digital",
          school: "CSFT, Tunisie",
          note: "Mention Excellent",
        },
        {
          period: "Mars 2026",
          title: "Certificat en Marketing Digital",
          school: "GrowCoach",
        },
        {
          period: "Bureautique",
          title: "Certificats Microsoft",
          school: "Word, Excel et PowerPoint",
        },
        {
          period: "Antérieur",
          title: "Parcours Licence en Informatique",
          school: "ISET Kasserine",
          note: "Cursus non achevé",
        },
        {
          period: "2021",
          title: "Baccalauréat Économique",
          school: "Tunisie",
        },
      ],
      languages: [
        { name: "Arabe", level: "Langue maternelle" },
        { name: "Français", level: "Opérationnel" },
        { name: "Anglais", level: "Intermédiaire" },
      ],
      interests: ["Veille technologique", "Sport", "Voyages", "Musique"],
    },
    systems: {
      eyebrow: "ZOOM SUR LE PROJET PHARE",
      titleStart: "Au cœur de",
      titleAccent: "Jawebni.",
      subtitle:
        "Une plateforme SaaS avec assistant IA conçue en équipe de trois chez ICONE, Tunis, pour les PME tunisiennes.",
      cards: [
        {
          index: "01",
          title: "Web & Assistant IA multilingue",
          metric: "FR · AR · Derja · Arabizi",
          description:
            "Contribution au développement web (Next.js, TypeScript, PostgreSQL), aux contenus de transfert vers un conseiller humain et à la présentation du produit.",
          tags: ["Chat web", "WhatsApp", "WCAG 2.1 AA"],
          tone: 1,
        },
        {
          index: "02",
          title: "Identité visuelle & Vidéo promo",
          metric: "16:9 & 9:16 + QR code",
          description:
            "Participation au logo, à la palette et à la typographie bilingue RTL / LTR, plus création de vidéos promotionnelles et d’un QR code vers l’essai gratuit.",
          tags: ["Logo & Palette", "RTL / LTR", "Motion"],
          tone: 2,
        },
        {
          index: "03",
          title: "Plan de lancement 6 mois",
          metric: "Essai gratuit 14 jours",
          description:
            "Participation au plan de lancement : SEO bilingue français / arabe, acquisition B2B et communication structurée autour de l’essai gratuit.",
          tags: ["SEO bilingue", "Acquisition B2B", "Go-to-market"],
          tone: 3,
        },
      ],
      summaryLead: "Un projet complet, ",
      summaryAccent: "du code au lancement.",
      liveLabel: "Ouvrir jawebni.iconecef.tn",
      codeLabel: "Voir le code sur GitHub",
      liveUrl: "https://jawebni.iconecef.tn/",
      codeUrl: "https://github.com/hamtun24/jawebni",
    },
    contact: {
      eyebrow: "PRENONS CONTACT",
      titleStart: "Pas besoin de",
      titleAccent: "compliquer les choses.",
      badgeText: "DISCUTONS · SAY HELLO · ",
      primaryCta: "Envoyer un email",
      secondaryCta: "Télécharger mon CV",
      cards: [
        {
          label: "Email",
          value: "ranimtoumi.digital@gmail.com",
          href: "mailto:ranimtoumi.digital@gmail.com",
        },
        {
          label: "Téléphone",
          value: "+216 21 816 699",
          href: "tel:+21621816699",
        },
        {
          label: "LinkedIn",
          value: "linkedin.com/in/ranim-toumi",
          href: "https://linkedin.com/in/ranim-toumi",
          external: true,
        },
        {
          label: "GitHub (Jawebni)",
          value: "github.com/hamtun24/jawebni",
          href: "https://github.com/hamtun24/jawebni",
          external: true,
        },
      ],
      form: {
        toggleOpen: "Écrire un message rapide",
        toggleClose: "Masquer le formulaire",
        nameLabel: "Nom complet",
        namePlaceholder: "Votre nom",
        emailLabel: "Votre email",
        emailPlaceholder: "vous@exemple.com",
        subjectLabel: "Objet",
        subjects: [
          "Opportunité emploi / stage",
          "Projet Développement Web",
          "Marketing Digital & Contenu",
          "Design & Montage vidéo",
        ],
        messageLabel: "Message",
        messagePlaceholder: "Parlez-moi de votre besoin ou de votre équipe...",
        submitLabel: "Préparer l’email",
        submitDirectLabel: "Envoyer le message",
        submittingLabel: "Envoi en cours...",
        successMessage:
          "Votre messagerie s’ouvre avec le message pré-rempli. Vous pouvez aussi copier mon adresse email.",
        directSuccessMessage:
          "Merci ! Votre message a bien été envoyé. Je vous répondrai rapidement.",
        errorMessage:
          "L’envoi a échoué. Vous pouvez réessayer ou écrire directement à ranimtoumi.digital@gmail.com.",
        copyEmail: "Copier l’email",
        copiedEmail: "Copié",
      },
    },
    footer: {
      copyright: "© 2026 Ranim Toumi",
      centerNote: "Conçu avec Next.js, TypeScript & attention WCAG 2.1 AA",
      downloadPortfolio: "Portfolio PDF",
      downloadCv: "Télécharger CV",
      backToTop: "Haut de page",
    },
  },
  en: {
    dir: "ltr",
    skipToContent: "Skip to main content",
    cvHref: "/cv/CV_Ranim_Toumi_EN.pdf",
    portfolioPdfHref: "/cv/Portfolio_Ranim_Toumi.pdf",
    nav: {
      about: "About",
      work: "Work",
      expertise: "Expertise",
      systems: "Jawebni",
      contact: "Contact",
      menu: "Menu",
      close: "Close",
    },
    hero: {
      welcome: "WELCOME TO MY PORTFOLIO",
      location: "ARIANA, TUNIS",
      ghostName: "RANIM",
      eyebrow: "FROM CODE TO PRODUCT LAUNCH",
      headlineStart: "Web developer\u00A0&",
      headlineAccent: "digital marketer.",
      pitch:
        "Higher Technician in Multimedia & Digital Marketing (BTS, Excellent Honors). I combine web development, digital marketing, and content creation—from technical build to product launch.",
      primaryCta: "Explore my work",
      rightTagline: "Clean code, clear story, real impact.",
      rightCta: "Let's talk",
      stats: [
        { value: "+10", label: "Identities & assets delivered" },
        { value: "+15%", label: "Increase in video views" },
      ],
      bottomLeftTop: "RANIM TOUMI",
      bottomLeftSub: "PORTFOLIO",
      scrollLabel: "SCROLL TO DISCOVER",
      bottomRight: "ARIANA, TUNISIA",
      photoBadge: "BTS Excellent Honors",
    },
    marquee: {
      eyebrow: "EXPERIENCE, PROJECTS & CREDENTIALS",
      items: [
        "ICONE Tunis",
        "JAWEBNI SaaS",
        "Otopex Solutions",
        "Éditator",
        "Société d’infographie",
        "Tunisie Télécom",
        "CSFT Tunisia",
        "GrowCoach",
      ],
    },
    about: {
      eyebrow: "ABOUT RANIM",
      titleStart: "Connecting engineering",
      titleAccent: "with storytelling.",
      bio: "With a Higher Technician Diploma (BTS) in Multimedia & Digital Marketing (Excellent Honors), I bridge web development, bilingual marketing, and visual production. I build accessible web solutions (WCAG 2.1 AA), craft RTL/LTR brand assets, and support product launches.",
      cvButton: "Download CV (PDF)",
      portfolioButton: "Portfolio PDF",
      idCard: {
        badgeTitle: "CREATOR ID",
        sticker: "LET'S\nCREATE",
        name: "Ranim Toumi",
        role: "Web developer & digital marketer",
        location: "ARIANA, TUNIS",
        diploma: "BTS · EXCELLENT",
        signature: "Ranim.",
        backTag: "IN SHORT",
        backTitle: "Bridging dev, design & marketing.",
        backPoints: [
          "Web: Next.js, React, TypeScript, Laravel, WordPress",
          "Marketing: Bilingual SEO FR/AR, B2B acquisition",
          "Design & video: Figma, Adobe Suite, RTL/LTR",
        ],
        frontHint: "HOVER OR TAP TO FLIP",
        backHint: "CLICK TO FLIP BACK",
      },
      factsTitle: "A LITTLE MORE ABOUT ME",
      facts: [
        { label: "Experience", value: "5 internships & roles" },
        { label: "Education", value: "BTS CSFT · Excellent Honors" },
        { label: "Location", value: "Ariana, Tunis" },
        { label: "Languages", value: "Arabic · French · English" },
        { label: "Certificate", value: "Digital Marketing · GrowCoach" },
      ],
      quote: "“Clear code, cohesive visuals, and communication built for real people.”",
    },
    work: {
      eyebrow: "SELECTED WORK",
      titleStart: "Work that",
      titleAccent: "doesn't blend in.",
      subtitle:
        "Highlights from my hands-on experience in web development, branding, video post-production, and digital marketing.",
      prevLabel: "Previous project",
      nextLabel: "Next project",
      liveLabel: "Visit platform",
      codeLabel: "GitHub source",
      detailsLabel: "Project preview",
      slides: [
        {
          id: "jawebni",
          tag: "FLAGSHIP PROJECT · AI SAAS",
          category: "Web & Marketing",
          title: "JAWEBNI — SaaS Platform with AI Assistant",
          organization: "ICONE, Tunis",
          period: "September – December 12, 2026",
          metric: "4 languages · 6 months",
          summary:
            "Web and WhatsApp chat platform for Tunisian SMEs supporting French, Arabic, Derja, and Arabizi.",
          bullets: [
            "Contributed to web development (Next.js, TypeScript, PostgreSQL) in a 3-person team.",
            "Visual identity, bilingual RTL / LTR typography, and WCAG 2.1 AA accessibility focus.",
            "6-month launch plan, 16:9 & 9:16 promo videos, and QR code for the 14-day free trial.",
          ],
          tools: ["Next.js", "TypeScript", "PostgreSQL", "RTL/LTR", "Bilingual SEO"],
          isFeatured: true,
          liveUrl: "https://jawebni.iconecef.tn/",
          codeUrl: "https://github.com/hamtun24/jawebni",
          tone: 2,
        },
        {
          id: "otopex",
          tag: "WEB DEVELOPMENT",
          category: "Full-Stack",
          title: "WordPress Sites & Laravel Apps",
          organization: "Otopex Solutions",
          period: "April – June 2026",
          metric: "MySQL · Laravel",
          summary:
            "Developed and customized WordPress websites, managed MySQL databases, and built web projects with Laravel.",
          bullets: [
            "WordPress development and customization.",
            "MySQL database design and management.",
            "Web projects built with HTML5, CSS3, and Laravel.",
          ],
          tools: ["WordPress", "Laravel", "MySQL", "HTML5", "CSS3"],
          image: "/projects/otopex-web.svg",
          imageAlt: "Otopex Solutions preview: WordPress, Laravel and MySQL",
          tone: 1,
        },
        {
          id: "editator",
          tag: "VIDEO & POST-PRODUCTION",
          category: "Social Media",
          title: "Social Media Video Editing",
          organization: "Éditator",
          period: "October – December 2025",
          metric: "+15% views",
          summary:
            "Edited social media video content with color grading, titling, and visual effects to boost audience reach.",
          bullets: [
            "Social media video editing (+15% views).",
            "Color grading and clean titling.",
            "Visual effects for stronger retention.",
          ],
          tools: ["Premiere Pro", "After Effects", "Color Grading", "VFX"],
          image: "/projects/editator-video.svg",
          imageAlt: "Éditator video editing preview showing +15% views",
          tone: 3,
        },
        {
          id: "infographie",
          tag: "DESIGN & BRANDING",
          category: "Visual Identity",
          title: "Visual Identities & Marketing Collateral",
          organization: "Société d’infographie",
          period: "January – March 2025",
          metric: "10+ projects",
          summary:
            "Created logos, visual identities, and marketing assets across more than 10 client projects.",
          bullets: [
            "Visual identity systems and logo design.",
            "Print and digital marketing collateral.",
            "Over 10 projects delivered.",
          ],
          tools: ["Illustrator", "Photoshop", "InDesign", "Branding"],
          image: "/projects/infographie-branding.svg",
          imageAlt: "Visual identity and marketing collateral preview",
          tone: 1,
        },
        {
          id: "tunisie-telecom",
          tag: "DIGITAL MARKETING",
          category: "Campaigns",
          title: "Digital Campaign Support",
          organization: "Tunisie Télécom",
          period: "January – February 2022",
          metric: "Analytics & Intel",
          summary:
            "Supported digital marketing campaigns, analyzed engagement metrics, and tracked competitors.",
          bullets: [
            "Digital campaign execution support.",
            "Engagement analysis.",
            "Competitive monitoring.",
          ],
          tools: ["Social Media", "Analytics", "Competitive Intel"],
          image: "/projects/tunisie-telecom.svg",
          imageAlt: "Tunisie Télécom digital campaigns preview",
          tone: 2,
        },
      ],
    },
    expertise: {
      eyebrow: "EXPERTISE & TOOLKIT",
      titleStart: "Technical craft meets",
      titleAccent: "strategy.",
      subtitle:
        "Select any tile to inspect each skill and see where I applied it in real work.",
      filters: [
        { id: "all", label: "All" },
        { id: "web", label: "Web" },
        { id: "marketing", label: "Marketing" },
        { id: "design", label: "Design & Video" },
        { id: "tools", label: "Tools & AI" },
      ],
      inspectorLabel: "Skill details",
      appliedLabel: "Applied at",
      tiles: [
        { id: "nextjs", symbol: "Nx", code: "01", name: "Next.js", category: "web", categoryLabel: "Web development", level: "UI & SaaS", description: "Fast, SEO-friendly modern web apps with App Router.", appliedIn: ["ICONE · Jawebni", "Personal portfolio"] },
        { id: "react", symbol: "Re", code: "02", name: "React", category: "web", categoryLabel: "Web development", level: "Components", description: "Reusable, interactive, and accessible UI components.", appliedIn: ["ICONE · Jawebni", "Personal portfolio"] },
        { id: "typescript", symbol: "Ts", code: "03", name: "TypeScript", category: "web", categoryLabel: "Web development", level: "Type safety", description: "Reliable, maintainable code for collaborative teams.", appliedIn: ["ICONE · Jawebni", "Personal portfolio"] },
        { id: "htmlcss", symbol: "Hc", code: "04", name: "HTML5 / CSS3", category: "web", categoryLabel: "Web development", level: "Responsive UI", description: "Semantic markup and clean responsive styling.", appliedIn: ["Otopex Solutions", "ICONE · Jawebni"] },
        { id: "laravel", symbol: "Lv", code: "05", name: "Laravel", category: "web", categoryLabel: "Web development", level: "PHP Backend", description: "Dynamic web projects and structured back-end logic.", appliedIn: ["Otopex Solutions"] },
        { id: "wordpress", symbol: "Wp", code: "06", name: "WordPress", category: "web", categoryLabel: "Web development", level: "CMS", description: "Custom WordPress websites tailored to client needs.", appliedIn: ["Otopex Solutions"] },
        { id: "db", symbol: "Db", code: "07", name: "MySQL / PostgreSQL", category: "web", categoryLabel: "Web development", level: "Databases", description: "Relational database design and management.", appliedIn: ["Otopex Solutions", "ICONE · Jawebni"] },
        { id: "wcag", symbol: "Ac", code: "08", name: "WCAG 2.1 AA", category: "web", categoryLabel: "Accessibility", level: "Standards", description: "Focus on contrast, keyboard navigation, and bilingual legibility.", appliedIn: ["ICONE · Jawebni", "Personal portfolio"] },
        { id: "seo", symbol: "Se", code: "09", name: "Bilingual SEO", category: "marketing", categoryLabel: "Digital marketing", level: "FR / AR", description: "Content optimization in both French and Arabic.", appliedIn: ["ICONE · Jawebni", "GrowCoach"] },
        { id: "copy", symbol: "Cw", code: "10", name: "Copywriting", category: "marketing", categoryLabel: "Digital marketing", level: "Multilingual", description: "Product presentation copy and human-handoff messaging.", appliedIn: ["ICONE · Jawebni"] },
        { id: "launch", symbol: "Ls", code: "11", name: "Launch Strategy", category: "marketing", categoryLabel: "Digital marketing", level: "6-month plan", description: "Go-to-market messaging around a 14-day free trial.", appliedIn: ["ICONE · Jawebni"] },
        { id: "b2b", symbol: "B2", code: "12", name: "B2B Acquisition", category: "marketing", categoryLabel: "Digital marketing", level: "Social media", description: "Targeted outreach and awareness for Tunisian SMEs.", appliedIn: ["ICONE · Jawebni", "Tunisie Télécom"] },
        { id: "analytics", symbol: "Ve", code: "13", name: "Engagement & Intel", category: "marketing", categoryLabel: "Digital marketing", level: "Analytics", description: "Engagement tracking and structured competitive research.", appliedIn: ["Tunisie Télécom", "GrowCoach"] },
        { id: "figma", symbol: "Fg", code: "14", name: "Figma", category: "design", categoryLabel: "Design & video", level: "UI Design", description: "Interface layouts and visual consistency before development.", appliedIn: ["ICONE · Jawebni"] },
        { id: "adobe-design", symbol: "Ai", code: "15", name: "Ps / Ai / Id", category: "design", categoryLabel: "Design & video", level: "Branding & Print", description: "Photoshop, Illustrator, and InDesign for logos and marketing assets.", appliedIn: ["Société d’infographie (10+ projects)"] },
        { id: "video", symbol: "Pr", code: "16", name: "Premiere Pro", category: "design", categoryLabel: "Design & video", level: "Video Editing", description: "16:9 and 9:16 social video editing, color grading, and titling.", appliedIn: ["Éditator (+15% views)", "ICONE · Jawebni"] },
        { id: "motion", symbol: "Ae", code: "17", name: "After Effects", category: "design", categoryLabel: "Design & video", level: "Motion & VFX", description: "Motion graphics, animated titles, and visual effects.", appliedIn: ["Éditator", "ICONE · Jawebni"] },
        { id: "rtl", symbol: "Rl", code: "18", name: "RTL / LTR Design", category: "design", categoryLabel: "Design & video", level: "Bilingual UI", description: "Smooth typographic hierarchy across Arabic and French.", appliedIn: ["ICONE · Jawebni", "Personal portfolio"] },
        { id: "agile", symbol: "Ag", code: "19", name: "Agile / Scrum", category: "tools", categoryLabel: "Methods", level: "Teamwork", description: "Structured collaboration and short iterations.", appliedIn: ["ICONE · 3-person team"] },
        { id: "ai-tools", symbol: "Ia", code: "20", name: "Claude & OpenCode", category: "tools", categoryLabel: "AI Tools", level: "Dev & Copy", description: "AI tools for development, writing, and AI assistant content.", appliedIn: ["ICONE · Jawebni"] },
      ],
    },
    audience: {
      eyebrow: "WHY WORK WITH ME",
      titleStart: "You bring the vision.",
      titleAccent: "I connect code & brand.",
      cards: [
        {
          id: "pme",
          tone: "peach",
          title: "For SMEs & startups.",
          subtitle: "From technical build to product launch.",
          description:
            "Need a versatile profile who can contribute to your website or SaaS platform while crafting its visual identity, promo videos, and bilingual FR/AR SEO?",
          pills: ["Next.js / Laravel", "WordPress", "Visual Identity", "FR / AR SEO"],
          cta: "Start a project",
          href: "#contact",
        },
        {
          id: "teams",
          tone: "lavender",
          title: "For agencies & teams.",
          subtitle: "A seamless bridge between dev, design & growth.",
          description:
            "I speak the language of developers, designers, and marketers: accessible interfaces, RTL/LTR polish, social video editing, and Agile / Scrum teamwork.",
          pills: ["WCAG 2.1 AA", "RTL / LTR Design", "Premiere / After Effects", "Agile / Scrum"],
          cta: "Discuss an opportunity",
          href: "#contact",
        },
      ],
    },
    creative: {
      eyebrow: "BEYOND THE CODE",
      titleStart: "A creative mind.",
      titleAccent: "In code and on screen.",
      paragraphs: [
        "I never separate engineering from visual storytelling: building a clean Next.js or Laravel interface, then shaping its visual identity, promo videos, and bilingual SEO are all part of the same craft.",
        "Naturally curious, I stay inspired through tech watch, sports, travel, and music—always ready to turn an idea into a clear, human-centered digital product.",
      ],
      signature: "Ranim.",
      imageAlt: "Illustration of Ranim Toumi working on web development and digital marketing",
    },
    journey: {
      eyebrow: "BACKGROUND & EDUCATION",
      titleStart: "Built through",
      titleAccent: "hands-on work.",
      intro:
        "Across web development, graphic design, video editing, and digital marketing, every role taught me to look at products holistically—technical, visual, and human.",
      experiencesTitle: "Experience",
      educationTitle: "Education & Certificates",
      languagesTitle: "Languages",
      interestsTitle: "Interests",
      signature: "Ranim.",
      experiences: [
        { period: "Sep – Dec 12, 2026", role: "Web Development & Marketing Intern", company: "ICONE, Tunis", summary: "Jawebni SaaS platform (Next.js, TypeScript, PostgreSQL), visual identity, and launch strategy." },
        { period: "Apr – Jun 2026", role: "Web Development Intern", company: "Otopex Solutions", summary: "WordPress sites, MySQL databases, and HTML5/CSS3/Laravel projects." },
        { period: "Oct – Dec 2025", role: "Video Editor", company: "Éditator", summary: "Social video editing (+15% views), color grading, titling, and VFX." },
        { period: "Jan – Mar 2025", role: "Graphic Designer", company: "Société d’infographie", summary: "Visual identities, logos, and marketing collateral (10+ projects)." },
        { period: "Jan – Feb 2022", role: "Marketing Intern", company: "Tunisie Télécom", summary: "Digital campaign support, engagement analysis, and competitive monitoring." },
      ],
      education: [
        { period: "2024 – 2026", title: "BTS Higher Technician in Multimedia & Digital Marketing", school: "CSFT, Tunisia", note: "Excellent Honors" },
        { period: "March 2026", title: "Digital Marketing Certificate", school: "GrowCoach" },
        { period: "Office", title: "Microsoft Certificates", school: "Word, Excel & PowerPoint" },
        { period: "Earlier", title: "Bachelor's Program in Computer Science", school: "ISET Kasserine", note: "Not completed" },
        { period: "2021", title: "Baccalaureate in Economics", school: "Tunisia" },
      ],
      languages: [
        { name: "Arabic", level: "Native" },
        { name: "French", level: "Professional working proficiency" },
        { name: "English", level: "Intermediate" },
      ],
      interests: ["Tech Watch", "Sports", "Travel", "Music"],
    },
    systems: {
      eyebrow: "FLAGSHIP DEEP DIVE",
      titleStart: "Inside",
      titleAccent: "Jawebni.",
      subtitle:
        "An AI-powered SaaS platform built in a three-person team at ICONE, Tunis, for Tunisian SMEs.",
      cards: [
        {
          index: "01",
          title: "Web & Multilingual AI Assistant",
          metric: "FR · AR · Derja · Arabizi",
          description:
            "Contributed to web development (Next.js, TypeScript, PostgreSQL), human-handoff content, and product presentation.",
          tags: ["Web chat", "WhatsApp", "WCAG 2.1 AA"],
          tone: 1,
        },
        {
          index: "02",
          title: "Visual Identity & Promo Video",
          metric: "16:9 & 9:16 + QR code",
          description:
            "Co-created the logo, palette, bilingual RTL / LTR typography, promotional videos, and a free-trial QR code.",
          tags: ["Logo & Palette", "RTL / LTR", "Motion"],
          tone: 2,
        },
        {
          index: "03",
          title: "6-Month Launch Plan",
          metric: "14-day free trial",
          description:
            "Supported bilingual French / Arabic SEO, B2B acquisition, and communication around the 14-day free trial.",
          tags: ["Bilingual SEO", "B2B Acquisition", "Go-to-market"],
          tone: 3,
        },
      ],
      summaryLead: "One complete product, ",
      summaryAccent: "from code to launch.",
      liveLabel: "Open jawebni.iconecef.tn",
      codeLabel: "View GitHub source",
      liveUrl: "https://jawebni.iconecef.tn/",
      codeUrl: "https://github.com/hamtun24/jawebni",
    },
    contact: {
      eyebrow: "LET'S CONNECT",
      titleStart: "No need to",
      titleAccent: "overthink it.",
      badgeText: "SAY HELLO · LET'S TALK · ",
      primaryCta: "Email me",
      secondaryCta: "Download CV",
      cards: [
        { label: "Email", value: "ranimtoumi.digital@gmail.com", href: "mailto:ranimtoumi.digital@gmail.com" },
        { label: "Phone", value: "+216 21 816 699", href: "tel:+21621816699" },
        { label: "LinkedIn", value: "linkedin.com/in/ranim-toumi", href: "https://linkedin.com/in/ranim-toumi", external: true },
        { label: "GitHub (Jawebni)", value: "github.com/hamtun24/jawebni", href: "https://github.com/hamtun24/jawebni", external: true },
      ],
      form: {
        toggleOpen: "Write a quick message",
        toggleClose: "Hide message form",
        nameLabel: "Full name",
        namePlaceholder: "Your name",
        emailLabel: "Email address",
        emailPlaceholder: "you@example.com",
        subjectLabel: "Subject",
        subjects: [
          "Full-time / Internship role",
          "Web Development project",
          "Digital Marketing & Content",
          "Design & Video Editing",
        ],
        messageLabel: "Message",
        messagePlaceholder: "Tell me about your team or project...",
        submitLabel: "Open email draft",
        submitDirectLabel: "Send message",
        submittingLabel: "Sending...",
        successMessage:
          "Your email app should open with your message pre-filled. You can also copy my email address.",
        directSuccessMessage:
          "Thank you! Your message has been sent. I will get back to you soon.",
        errorMessage:
          "Sending failed. Please try again or email ranimtoumi.digital@gmail.com directly.",
        copyEmail: "Copy email",
        copiedEmail: "Copied",
      },
    },
    footer: {
      copyright: "© 2026 Ranim Toumi",
      centerNote: "Built with Next.js, TypeScript & WCAG 2.1 AA focus",
      downloadPortfolio: "Portfolio PDF",
      downloadCv: "Download CV",
      backToTop: "Back to top",
    },
  },
  ar: {
    dir: "rtl",
    skipToContent: "الانتقال إلى المحتوى الرئيسي",
    cvHref: "/cv/CV_Ranim_Toumi_.pdf",
    portfolioPdfHref: "/cv/Portfolio_Ranim_Toumi.pdf",
    nav: {
      about: "عني",
      work: "الأعمال",
      expertise: "المهارات",
      systems: "جاوبني",
      contact: "تواصل",
      menu: "القائمة",
      close: "إغلاق",
    },
    hero: {
      welcome: "مرحباً بكم في معرض أعمالي",
      location: "أريانة، تونس",
      ghostName: "RANIM",
      eyebrow: "من البرمجة إلى إطلاق المنتج",
      headlineStart: "مطوّرة ويب و",
      headlineAccent: "تسويق رقمي.",
      pitch:
        "تقنية سامية في الوسائط المتعددة والتسويق الرقمي (امتياز). أجمع بين تطوير الويب والتسويق الرقمي وصناعة المحتوى من التنفيذ التقني حتى الإطلاق.",
      primaryCta: "استكشف أعمالي",
      rightTagline: "كود متقن ورسالة تسويقية مؤثرة.",
      rightCta: "لنتحدث",
      stats: [
        { value: "+10", label: "هويات بصرية ومواد منجزة" },
        { value: "+15%", label: "ارتفاع مشاهدات الفيديو" },
      ],
      bottomLeftTop: "رنيم التومي",
      bottomLeftSub: "معرض الأعمال",
      scrollLabel: "مرّر للاستكشاف",
      bottomRight: "أريانة، تونس",
      photoBadge: "شهادة تقني سامٍ بامتياز",
    },
    marquee: {
      eyebrow: "الخبرات والمشاريع والشهادات",
      items: [
        "ICONE Tunis",
        "JAWEBNI SaaS",
        "Otopex Solutions",
        "Éditator",
        "Société d’infographie",
        "Tunisie Télécom",
        "CSFT تونس",
        "GrowCoach",
      ],
    },
    about: {
      eyebrow: "عن رنيم",
      titleStart: "ربط التقنية",
      titleAccent: "بالتواصل البصري.",
      bio: "حاصلة على شهادة تقني سامٍ في الوسائط المتعددة والتسويق الرقمي (ملاحظة امتياز). أشارك في تصميم وتطوير حلول ويب متاحة للجميع (WCAG 2.1 AA)، وتعزيز المنتجات الرقمية وتنفيذ حملات تواصل ثنائية اللغة.",
      cvButton: "تحميل السيرة الذاتية (PDF)",
      portfolioButton: "معرض الأعمال PDF",
      idCard: {
        badgeTitle: "بطاقة الملف",
        sticker: "لنُبدع\nمعاً",
        name: "رنيم التومي",
        role: "مطوّرة ويب وتسويق رقمي",
        location: "أريانة، تونس",
        diploma: "تقني سامٍ · امتياز",
        signature: "رنيم.",
        backTag: "باختصار",
        backTitle: "جسر بين التطوير والتصميم والتسويق.",
        backPoints: [
          "الويب: Next.js، React، TypeScript، Laravel، WordPress",
          "التسويق: SEO ثنائي اللغة (عربي/فرنسي)، استقطاب B2B",
          "التصميم والفيديو: Figma، حزمة Adobe، RTL/LTR",
        ],
        frontHint: "مرّر أو انقر للقلب",
        backHint: "انقر للعودة",
      },
      factsTitle: "نبذة إضافية",
      facts: [
        { label: "الخبرات", value: "5 تجارب ومهام" },
        { label: "التكوين", value: "BTS CSFT · امتياز" },
        { label: "الموقع", value: "أريانة، تونس" },
        { label: "اللغات", value: "العربية · الفرنسية · الإنجليزية" },
        { label: "الشهادات", value: "التسويق الرقمي · GrowCoach" },
      ],
      quote: "«كود واضح، هوية متناسقة، وتواصل يصل فعلاً إلى الجمهور.»",
    },
    work: {
      eyebrow: "أبرز الأعمال والخبرات",
      titleStart: "مشاريع تترك",
      titleAccent: "أثراً واضحاً.",
      subtitle: "مختارات من تجاربي في تطوير الويب والتصميم الجرافيكي ومونتاج الفيديو والتسويق الرقمي.",
      prevLabel: "المشروع السابق",
      nextLabel: "المشروع التالي",
      liveLabel: "زيارة المنصة",
      codeLabel: "الكود على GitHub",
      detailsLabel: "معاينة المشروع",
      slides: [
        {
          id: "jawebni",
          tag: "المشروع الرئيسي · SAAS",
          category: "ويب وتسويق",
          title: "JAWEBNI — منصة SaaS مع مساعد ذكاء اصطناعي",
          organization: "ICONE، تونس",
          period: "سبتمبر – 12 ديسمبر 2026",
          metric: "4 لغات · 6 أشهر",
          summary: "منصة دردشة ويب وواتساب موجهة للشركات الصغرى والمتوسطة في تونس وتدعم الفرنسية والعربية والدارجة والأرابيزي.",
          bullets: [
            "المساهمة في تطوير الويب (Next.js، TypeScript، PostgreSQL) ضمن فريق من 3 أشخاص.",
            "الهوية البصرية، الخطوط ثنائية اللغة RTL / LTR، والاهتمام بمعيار WCAG 2.1 AA.",
            "خطة إطلاق لمدة 6 أشهر، فيديوهات 16:9 و 9:16 ورمز QR للتجربة المجانية (14 يوماً).",
          ],
          tools: ["Next.js", "TypeScript", "PostgreSQL", "RTL/LTR", "SEO ثنائي اللغة"],
          isFeatured: true,
          liveUrl: "https://jawebni.iconecef.tn/",
          codeUrl: "https://github.com/hamtun24/jawebni",
          tone: 2,
        },
        {
          id: "otopex",
          tag: "تطوير الويب",
          category: "مشاريع ويب",
          title: "مواقع WordPress وتطبيقات Laravel",
          organization: "Otopex Solutions",
          period: "أبريل – يونيو 2026",
          metric: "MySQL · Laravel",
          summary: "تطوير وتخصيص مواقع WordPress، وتصميم وإدارة قواعد بيانات MySQL، وإنجاز مشاريع بـ Laravel.",
          bullets: ["تطوير وتخصيص مواقع WordPress.", "تصميم وإدارة قواعد بيانات MySQL.", "إنجاز مشاريع ويب بـ HTML5 و CSS3 و Laravel."],
          tools: ["WordPress", "Laravel", "MySQL", "HTML5", "CSS3"],
          image: "/projects/otopex-web.svg",
          imageAlt: "معاينة مشروع Otopex Solutions",
          tone: 1,
        },
        {
          id: "editator",
          tag: "الفيديو والمونتاج",
          category: "منصات التواصل",
          title: "مونتاج فيديو لمنصات التواصل",
          organization: "Éditator",
          period: "أكتوبر – ديسمبر 2025",
          metric: "+15% مشاهدات",
          summary: "مونتاج فيديوهات للشبكات الاجتماعية مع زيادة بنسبة 15% في المشاهدات.",
          bullets: ["مونتاج فيديو لمنصات التواصل (+15% مشاهدات).", "تعديل الألوان وإضافة العناوين.", "المؤثرات البصرية لتحسين الاحتفاظ بالمشاهد."],
          tools: ["Premiere Pro", "After Effects", "تعديل الألوان", "VFX"],
          image: "/projects/editator-video.svg",
          imageAlt: "معاينة مشروع Éditator",
          tone: 3,
        },
        {
          id: "infographie",
          tag: "التصميم والهوية",
          category: "هوية بصرية",
          title: "هويات بصرية ومواد تسويقية",
          organization: "Société d’infographie",
          period: "يناير – مارس 2025",
          metric: "+10 مشاريع",
          summary: "تصميم هويات بصرية وشعارات ومواد تسويقية لأكثر من 10 مشاريع.",
          bullets: ["إنشاء الهويات البصرية والشعارات.", "تصميم المواد التسويقية.", "إنجاز أكثر من 10 مشاريع."],
          tools: ["Illustrator", "Photoshop", "InDesign", "Branding"],
          image: "/projects/infographie-branding.svg",
          imageAlt: "معاينة مشاريع التصميم والهوية البصرية",
          tone: 1,
        },
        {
          id: "tunisie-telecom",
          tag: "التسويق الرقمي",
          category: "حملات",
          title: "دعم الحملات الرقمية",
          organization: "Tunisie Télécom",
          period: "يناير – فبراير 2022",
          metric: "تحليل ورصد",
          summary: "دعم الحملات الرقمية وتحليل التفاعل ورصد المنافسين.",
          bullets: ["دعم الحملات الرقمية.", "تحليل التفاعل.", "الرصد التنافسي."],
          tools: ["Social Media", "Analytics", "رصد المنافسين"],
          image: "/projects/tunisie-telecom.svg",
          imageAlt: "معاينة دعم الحملات الرقمية",
          tone: 2,
        },
      ],
    },
    expertise: {
      eyebrow: "المهارات والأدوات",
      titleStart: "الإتقان التقني مع",
      titleAccent: "الرؤية الاستراتيجية.",
      subtitle: "اضغط على أي مربع لاستعراض تفاصيل المهارة وأين تم تطبيقها.",
      filters: [
        { id: "all", label: "الكل" },
        { id: "web", label: "الويب" },
        { id: "marketing", label: "التسويق" },
        { id: "design", label: "التصميم والفيديو" },
        { id: "tools", label: "الأدوات والذكاء الاصطناعي" },
      ],
      inspectorLabel: "تفاصيل المهارة",
      appliedLabel: "طُبّقت في",
      tiles: [
        { id: "nextjs", symbol: "Nx", code: "01", name: "Next.js", category: "web", categoryLabel: "تطوير الويب", level: "واجهات و SaaS", description: "بناء تطبيقات ويب حديثة وسريعة ومهيأة لمحركات البحث.", appliedIn: ["ICONE · Jawebni", "معرض الأعمال"] },
        { id: "react", symbol: "Re", code: "02", name: "React", category: "web", categoryLabel: "تطوير الويب", level: "مكوّنات", description: "تصميم واجهات تفاعلية مرنة وقابلة للوصول.", appliedIn: ["ICONE · Jawebni", "معرض الأعمال"] },
        { id: "typescript", symbol: "Ts", code: "03", name: "TypeScript", category: "web", categoryLabel: "تطوير الويب", level: "كود موثوق", description: "تطوير منظم وقابل للصيانة ضمن فرق العمل.", appliedIn: ["ICONE · Jawebni", "معرض الأعمال"] },
        { id: "htmlcss", symbol: "Hc", code: "04", name: "HTML5 / CSS3", category: "web", categoryLabel: "تطوير الويب", level: "تصميم متجاوب", description: "هيكلة دلالية وتنسيق متجاوب بدقة.", appliedIn: ["Otopex Solutions", "ICONE · Jawebni"] },
        { id: "laravel", symbol: "Lv", code: "05", name: "Laravel", category: "web", categoryLabel: "تطوير الويب", level: "خلفية PHP", description: "إنجاز مشاريع ويب ديناميكية متكاملة.", appliedIn: ["Otopex Solutions"] },
        { id: "wordpress", symbol: "Wp", code: "06", name: "WordPress", category: "web", categoryLabel: "تطوير الويب", level: "نظام إدارة محتوى", description: "تطوير وتخصيص مواقع WordPress.", appliedIn: ["Otopex Solutions"] },
        { id: "db", symbol: "Db", code: "07", name: "MySQL / PostgreSQL", category: "web", categoryLabel: "تطوير الويب", level: "قواعد البيانات", description: "تصميم وإدارة قواعد البيانات العلائقية.", appliedIn: ["Otopex Solutions", "ICONE · Jawebni"] },
        { id: "wcag", symbol: "Ac", code: "08", name: "WCAG 2.1 AA", category: "web", categoryLabel: "سهولة الوصول", level: "معايير ويب", description: "مراعاة التباين والتنقل بلوحة المفاتيح والقراءة ثنائية اللغة.", appliedIn: ["ICONE · Jawebni", "معرض الأعمال"] },
        { id: "seo", symbol: "Se", code: "09", name: "SEO ثنائي اللغة", category: "marketing", categoryLabel: "التسويق الرقمي", level: "عربي / فرنسي", description: "تحسين المحتوى لمحركات البحث باللغتين.", appliedIn: ["ICONE · Jawebni", "GrowCoach"] },
        { id: "copy", symbol: "Cw", code: "10", name: "كتابة المحتوى", category: "marketing", categoryLabel: "التسويق الرقمي", level: "متعدد اللغات", description: "صياغة محتوى عرض المنتجات والتحويل للمستشار البشري.", appliedIn: ["ICONE · Jawebni"] },
        { id: "launch", symbol: "Ls", code: "11", name: "استراتيجية الإطلاق", category: "marketing", categoryLabel: "التسويق الرقمي", level: "خطة 6 أشهر", description: "خطة تواصل حول التجربة المجانية لمدة 14 يوماً.", appliedIn: ["ICONE · Jawebni"] },
        { id: "b2b", symbol: "B2", code: "12", name: "استقطاب B2B", category: "marketing", categoryLabel: "التسويق الرقمي", level: "شبكات التواصل", description: "بناء الوعي واستقطاب المؤسسات الصغرى والمتوسطة.", appliedIn: ["ICONE · Jawebni", "Tunisie Télécom"] },
        { id: "analytics", symbol: "Ve", code: "13", name: "التفاعل والرصد", category: "marketing", categoryLabel: "التسويق الرقمي", level: "تحليل", description: "تحليل مؤشرات التفاعل والرصد التنافسي.", appliedIn: ["Tunisie Télécom", "GrowCoach"] },
        { id: "figma", symbol: "Fg", code: "14", name: "Figma", category: "design", categoryLabel: "التصميم والفيديو", level: "تصميم واجهات", description: "إعداد النماذج الأولية وتنسيق الهوية قبل التطوير.", appliedIn: ["ICONE · Jawebni"] },
        { id: "adobe-design", symbol: "Ai", code: "15", name: "Ps / Ai / Id", category: "design", categoryLabel: "التصميم والفيديو", level: "هويات بصرية", description: "Photoshop و Illustrator و InDesign لتصميم الشعارات والمطبوعات.", appliedIn: ["Société d’infographie (+10 مشاريع)"] },
        { id: "video", symbol: "Pr", code: "16", name: "Premiere Pro", category: "design", categoryLabel: "التصميم والفيديو", level: "مونتاج", description: "مونتاج فيديوهات 16:9 و 9:16 وتعديل الألوان والعناوين.", appliedIn: ["Éditator (+15% مشاهدات)", "ICONE · Jawebni"] },
        { id: "motion", symbol: "Ae", code: "17", name: "After Effects", category: "design", categoryLabel: "التصميم والفيديو", level: "موشن ومؤثرات", description: "موشن جرافيك وعناوين متحركة ومؤثرات بصرية.", appliedIn: ["Éditator", "ICONE · Jawebni"] },
        { id: "rtl", symbol: "Rl", code: "18", name: "تصميم RTL / LTR", category: "design", categoryLabel: "التصميم والفيديو", level: "ثنائي اللغة", description: "تناسق بصري وطباعة احترافية للعربية والفرنسية.", appliedIn: ["ICONE · Jawebni", "معرض الأعمال"] },
        { id: "agile", symbol: "Ag", code: "19", name: "Agile / Scrum", category: "tools", categoryLabel: "طرق العمل", level: "عمل جماعي", description: "تعاون منظم ضمن فرق تطوير وتسويق.", appliedIn: ["ICONE · فريق من 3"] },
        { id: "ai-tools", symbol: "Ia", code: "20", name: "Claude & OpenCode", category: "tools", categoryLabel: "أدوات الذكاء الاصطناعي", level: "تطوير وكتابة", description: "استخدام أدوات الذكاء الاصطناعي في التطوير وكتابة محتوى المساعدين الذكيين.", appliedIn: ["ICONE · Jawebni"] },
      ],
    },
    audience: {
      eyebrow: "لماذا العمل معي",
      titleStart: "لديك الرؤية.",
      titleAccent: "وأنا أربط الكود بالهوية.",
      cards: [
        {
          id: "pme",
          tone: "peach",
          title: "للشركات الناشئة والصغرى.",
          subtitle: "من التطوير التقني حتى الإطلاق.",
          description: "أساعدك في بناء منصتك الرقمية وتصميم هويتها البصرية وفيديوهات الترويج وتهيئتها لمحركات البحث باللغتين.",
          pills: ["Next.js / Laravel", "WordPress", "هوية بصرية", "SEO عربي/فرنسي"],
          cta: "لنناقش مشروعك",
          href: "#contact",
        },
        {
          id: "teams",
          tone: "lavender",
          title: "للوكالات وفرق العمل.",
          subtitle: "حلقة وصل بين البرمجة والتصميم والتسويق.",
          description: "تعاون سلس مع المطورين والمصممين ومسؤولي التسويق مع احترام WCAG 2.1 AA والعمل بأسلوب Agile / Scrum.",
          pills: ["WCAG 2.1 AA", "تصميم RTL / LTR", "Premiere / After Effects", "Agile / Scrum"],
          cta: "ناقش فرصة عمل",
          href: "#contact",
        },
      ],
    },
    creative: {
      eyebrow: "ما وراء البرمجة",
      titleStart: "روح إبداعية.",
      titleAccent: "في الكود كما في الصورة.",
      paragraphs: [
        "لا أفصل بين التقنية والإبداع البصري: بناء واجهة واضحة بـ Next.js أو Laravel، ثم تصميم هويتها البصرية وفيديوهاتها الترويجية وتهيئتها لمحركات البحث باللغتين، كلها أجزاء من نفس العمل المتكامل.",
        "بفضل شغفي بالمتابعة التقنية والرياضة والسفر والموسيقى، أستمد إلهامي باستمرار لتحويل كل فكرة إلى منتج رقمي عملي وقريب من الناس.",
      ],
      signature: "رنيم.",
      imageAlt: "رسم توضيحي لرنيم التومي تعمل على تطوير الويب والتسويق الرقمي",
    },
    journey: {
      eyebrow: "المسار والتكوين",
      titleStart: "خبرة عملية",
      titleAccent: "متنوعة.",
      intro: "بين تطوير الويب والتصميم والمونتاج والتسويق الرقمي، تعلمت رؤية المنتج بشكل شمولي تقني وبصري وإنساني.",
      experiencesTitle: "الخبرات المهنية",
      educationTitle: "التكوين والشهادات",
      languagesTitle: "اللغات",
      interestsTitle: "الاهتمامات",
      signature: "رنيم.",
      experiences: [
        { period: "سبتمبر – 12 ديسمبر 2026", role: "متربصة تطوير ويب وتسويق", company: "ICONE، تونس", summary: "منصة Jawebni SaaS (Next.js، TypeScript، PostgreSQL) والهوية البصرية وخطة الإطلاق." },
        { period: "أبريل – يونيو 2026", role: "متربصة تطوير ويب", company: "Otopex Solutions", summary: "تطوير WordPress وقواعد MySQL ومشاريع HTML5/CSS3/Laravel." },
        { period: "أكتوبر – ديسمبر 2025", role: "محررة فيديو", company: "Éditator", summary: "مونتاج شبكات التواصل (+15% مشاهدات) وتعديل الألوان والمؤثرات." },
        { period: "يناير – مارس 2025", role: "مصممة جرافيك", company: "Société d’infographie", summary: "هويات بصرية وشعارات ومواد تسويقية (+10 مشاريع)." },
        { period: "يناير – فبراير 2022", role: "متربصة تسويق", company: "Tunisie Télécom", summary: "دعم الحملات الرقمية وتحليل التفاعل والرصد التنافسي." },
      ],
      education: [
        { period: "2024 – 2026", title: "شهادة تقني سامٍ في الوسائط المتعددة والتسويق الرقمي", school: "CSFT، تونس", note: "ملاحظة امتياز" },
        { period: "مارس 2026", title: "شهادة في التسويق الرقمي", school: "GrowCoach" },
        { period: "مكتبية", title: "شهادات Microsoft", school: "Word و Excel و PowerPoint" },
        { period: "سابقاً", title: "مسار الإجازة في الإعلامية", school: "ISET القصرين", note: "مسار غير مكتمل" },
        { period: "2021", title: "بكالوريا اقتصاد وتصرف", school: "تونس" },
      ],
      languages: [
        { name: "العربية", level: "اللغة الأم" },
        { name: "الفرنسية", level: "مهنية عملية" },
        { name: "الإنجليزية", level: "متوسطة" },
      ],
      interests: ["المتابعة التقنية", "الرياضة", "السفر", "الموسيقى"],
    },
    systems: {
      eyebrow: "نظرة معمّقة",
      titleStart: "في قلب",
      titleAccent: "جاوبني.",
      subtitle: "منصة SaaS مع مساعد ذكاء اصطناعي أُنجزت ضمن فريق من ثلاثة أشخاص في ICONE تونس.",
      cards: [
        {
          index: "01",
          title: "الويب ومساعد الذكاء الاصطناعي",
          metric: "عربي · فرنسي · دارجة · أرابيزي",
          description: "المساهمة في تطوير الويب (Next.js، TypeScript، PostgreSQL) ومحتوى التحويل للمستشار البشري.",
          tags: ["دردشة ويب", "واتساب", "WCAG 2.1 AA"],
          tone: 1,
        },
        {
          index: "02",
          title: "الهوية البصرية والفيديو الترويجي",
          metric: "16:9 و 9:16 + QR",
          description: "المشاركة في الشعار والألوان والطباعة ثنائية اللغة مع فيديوهات ترويجية ورمز QR.",
          tags: ["شعار وألوان", "RTL / LTR", "موشن"],
          tone: 2,
        },
        {
          index: "03",
          title: "خطة الإطلاق (6 أشهر)",
          metric: "تجربة مجانية 14 يوماً",
          description: "SEO ثنائي اللغة، استقطاب B2B، والتواصل حول التجربة المجانية.",
          tags: ["SEO ثنائي اللغة", "استقطاب B2B", "الإطلاق"],
          tone: 3,
        },
      ],
      summaryLead: "منتج متكامل، ",
      summaryAccent: "من الكود إلى الإطلاق.",
      liveLabel: "فتح jawebni.iconecef.tn",
      codeLabel: "عرض الكود على GitHub",
      liveUrl: "https://jawebni.iconecef.tn/",
      codeUrl: "https://github.com/hamtun24/jawebni",
    },
    contact: {
      eyebrow: "لنتواصل",
      titleStart: "لا حاجة",
      titleAccent: "للتعقيد.",
      badgeText: "تواصل معي · SAY HELLO · ",
      primaryCta: "راسلني عبر البريد",
      secondaryCta: "تحميل السيرة الذاتية",
      cards: [
        { label: "البريد الإلكتروني", value: "ranimtoumi.digital@gmail.com", href: "mailto:ranimtoumi.digital@gmail.com" },
        { label: "الهاتف", value: "+216 21 816 699", href: "tel:+21621816699" },
        { label: "LinkedIn", value: "linkedin.com/in/ranim-toumi", href: "https://linkedin.com/in/ranim-toumi", external: true },
        { label: "GitHub (Jawebni)", value: "github.com/hamtun24/jawebni", href: "https://github.com/hamtun24/jawebni", external: true },
      ],
      form: {
        toggleOpen: "أرسل رسالة سريعة",
        toggleClose: "إخفاء النموذج",
        nameLabel: "الاسم الكامل",
        namePlaceholder: "اسمك",
        emailLabel: "البريد الإلكتروني",
        emailPlaceholder: "you@example.com",
        subjectLabel: "الموضوع",
        subjects: ["فرصة عمل / تربص", "مشروع تطوير ويب", "تسويق رقمي ومحتوى", "تصميم ومونتاج فيديو"],
        messageLabel: "الرسالة",
        messagePlaceholder: "حدثني عن فريقك أو مشروعك...",
        submitLabel: "فتح مسودة البريد",
        submitDirectLabel: "إرسال الرسالة",
        submittingLabel: "جارٍ الإرسال...",
        successMessage: "سيُفتح تطبيق البريد مع رسالتك جاهزة. يمكنك أيضاً نسخ بريدي الإلكتروني.",
        directSuccessMessage: "شكراً لك! تم إرسال رسالتك بنجاح وسأرد عليك قريباً.",
        errorMessage: "تعذر إرسال الرسالة. يمكنك المحاولة مجدداً أو مراسلتي مباشرة على ranimtoumi.digital@gmail.com.",
        copyEmail: "نسخ البريد",
        copiedEmail: "تم النسخ",
      },
    },
    footer: {
      copyright: "© 2026 رنيم التومي",
      centerNote: "صُمّم بـ Next.js و TypeScript مع مراعاة WCAG 2.1 AA",
      downloadPortfolio: "معرض الأعمال PDF",
      downloadCv: "تحميل السيرة الذاتية",
      backToTop: "العودة للأعلى",
    },
  },
};
