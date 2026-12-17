export type Lang = "fr" | "en" | "ar";

export type ProjectCategory = "all" | "web" | "design" | "video";

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, "all">;
  title: string;
  organization: string;
  period: string;
  summary: string;
  image: string;
  imageAlt: string;
  highlight?: string;
  tools: string[];
  link?: string;
  linkLabel?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  bullets: string[];
}

export interface EducationItem {
  period: string;
  title: string;
  school: string;
  note?: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export interface PortfolioContent {
  dir: "ltr" | "rtl";
  skipToContent: string;
  nav: {
    home: string;
    featured: string;
    projects: string;
    skills: string;
    timeline: string;
    contact: string;
    downloadCv: string;
    cvHref: string;
  };
  hero: {
    availability: string;
    name: string;
    role: string;
    tagline: string;
    badges: string[];
    primaryCta: string;
    secondaryCta: string;
    stats: { value: string; label: string }[];
    profileCard: {
      focusLabel: string;
      pillars: string[];
      location: string;
      honors: string;
    };
  };
  featured: {
    eyebrow: string;
    title: string;
    subtitle: string;
    description: string;
    pillars: { title: string; points: string[] }[];
    liveLabel: string;
    codeLabel: string;
    liveUrl: string;
    codeUrl: string;
    languagesSupported: string[];
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    filters: { id: ProjectCategory; label: string }[];
    items: ProjectItem[];
  };
  skills: {
    eyebrow: string;
    title: string;
    subtitle: string;
    groups: SkillGroup[];
  };
  timeline: {
    eyebrow: string;
    title: string;
    experienceTitle: string;
    educationTitle: string;
    languagesTitle: string;
    experiences: ExperienceItem[];
    education: EducationItem[];
    languages: { name: string; level: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    locationLabel: string;
    locationValue: string;
    emailLabel: string;
    phoneLabel: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjects: string[];
      messageLabel: string;
      messagePlaceholder: string;
      submitLabel: string;
      successMessage: string;
    };
  };
  footer: {
    rights: string;
    accessibilityNote: string;
  };
}

export const PORTFOLIO_CONTENT: Record<Lang, PortfolioContent> = {
  fr: {
    dir: "ltr",
    skipToContent: "Aller au contenu principal",
    nav: {
      home: "Accueil",
      featured: "Projet phare",
      projects: "Projets",
      skills: "Compétences",
      timeline: "Parcours",
      contact: "Contact",
      downloadCv: "Télécharger CV",
      cvHref: "/cv/CV_Ranim_Toumi.pdf",
    },
    hero: {
      availability: "Disponible pour opportunités — Bizerte / Tunis / Remote",
      name: "Ranim Toumi",
      role: "Développeuse Web & Marketing Digital",
      tagline:
        "De la réalisation technique au lancement produit : je conçois des interfaces web accessibles (WCAG 2.1 AA) et des stratégies d’acquisition bilingues qui transforment les visiteurs en clients.",
      badges: [
        "BTS Multimédia & Marketing Digital (Mention Excellent)",
        "Next.js • TypeScript • Laravel • WordPress",
        "SEO Bilingue (FR/AR) & Design RTL/LTR",
      ],
      primaryCta: "Explorer le projet Jawebni",
      secondaryCta: "Me contacter",
      stats: [
        { value: "+10", label: "Identités visuelles & supports livrés" },
        { value: "+15 %", label: "Hausse des vues sur contenus vidéo" },
        { value: "FR / AR / EN", label: "Contenus & interfaces multilingues" },
      ],
      profileCard: {
        focusLabel: "Profil hybride 3-en-1",
        pillars: [
          "Développement Web (Next.js, Laravel, WordPress)",
          "Marketing Digital & SEO bilingue (FR / AR)",
          "Design RTL/LTR & Montage vidéo (Premiere, After Effects)",
        ],
        location: "Bizerte, Tunisie",
        honors: "BTS Mention Excellent (2026)",
      },
    },
    featured: {
      eyebrow: "Étude de cas phare",
      title: "JAWEBNI — Plateforme SaaS avec assistant IA",
      subtitle: "ICONE, Tunis • Septembre – Décembre 2026",
      description:
        "Plateforme de chat web et WhatsApp destinée aux PME tunisiennes, conçue au sein d’une équipe de trois personnes. Un projet complet mêlant développement full-stack, identité visuelle bilingue et stratégie de lancement B2B.",
      languagesSupported: ["Français", "Arabe", "Derja", "Arabizi"],
      pillars: [
        {
          title: "Développement & Accessibilité",
          points: [
            "Contribution web avec Next.js, TypeScript et PostgreSQL.",
            "Rédaction des contenus de transfert vers un conseiller humain et présentation produit.",
            "Attention particulière à l’accessibilité (WCAG 2.1 AA).",
          ],
        },
        {
          title: "Identité Visuelle & Vidéo",
          points: [
            "Participation au logo, à la palette et à la typographie bilingue RTL / LTR.",
            "Création de vidéos promotionnelles aux formats paysage (16:9) et vertical (9:16).",
            "Conception d’un QR code dédié vers l’essai gratuit.",
          ],
        },
        {
          title: "Stratégie & Lancement (6 mois)",
          points: [
            "Participation au plan de lancement sur six mois.",
            "SEO bilingue français / arabe et acquisition B2B.",
            "Communication structurée autour de l’essai gratuit de 14 jours.",
          ],
        },
      ],
      liveLabel: "Voir la plateforme",
      codeLabel: "Code source GitHub",
      liveUrl: "https://jawebni.iconecef.tn/",
      codeUrl: "https://github.com/hamtun24/jawebni",
    },
    projects: {
      eyebrow: "Réalisations",
      title: "Projets par pôle de compétences",
      subtitle:
        "Une sélection de réalisations issues de mes expériences en développement web, design graphique, montage vidéo et marketing digital.",
      filters: [
        { id: "all", label: "Tous" },
        { id: "web", label: "Développement Web" },
        { id: "design", label: "Design & Branding" },
        { id: "video", label: "Vidéo & Marketing" },
      ],
      items: [
        {
          id: "otopex-web",
          category: "web",
          title: "Sites WordPress & Applications Laravel",
          organization: "Otopex Solutions",
          period: "Avril – Juin 2026",
          summary:
            "Développement et personnalisation de sites WordPress, conception de bases de données MySQL et réalisation de projets web sur mesure avec HTML5, CSS3 et Laravel.",
          image: "/projects/otopex-web.svg",
          imageAlt: "Maquette interface développement web Laravel, WordPress et MySQL",
          tools: ["Laravel", "WordPress", "MySQL", "HTML5", "CSS3"],
        },
        {
          id: "infographie-branding",
          category: "design",
          title: "Identités Visuelles & Supports Marketing",
          organization: "Société d’infographie",
          period: "Janvier – Mars 2025",
          summary:
            "Création de logos, chartes graphiques et supports de communication imprimés et digitaux adaptés aux besoins des clients.",
          image: "/projects/infographie-branding.svg",
          imageAlt: "Aperçu d'identités visuelles, palettes et supports marketing",
          highlight: "+10 projets réalisés",
          tools: ["Illustrator", "Photoshop", "InDesign", "Branding"],
        },
        {
          id: "editator-video",
          category: "video",
          title: "Montage Vidéo Réseaux Sociaux & Motion",
          organization: "Éditator & Grammyprod",
          period: "Octobre – Décembre 2025",
          summary:
            "Montage dynamique, post-production, étalonnage, titrage et effets visuels pour optimiser la rétention sur les réseaux sociaux.",
          image: "/projects/editator-video.svg",
          imageAlt: "Aperçu montage vidéo réseaux sociaux avec hausse de 15 % des vues",
          highlight: "+15 % de vues",
          tools: ["Premiere Pro", "After Effects", "Étalonnage", "VFX"],
        },
        {
          id: "tunisie-telecom",
          category: "video",
          title: "Appui aux Campagnes Digitales",
          organization: "Tunisie Télécom",
          period: "Janvier – Février 2022",
          summary:
            "Accompagnement des campagnes digitales, suivi des indicateurs d’engagement sur les réseaux sociaux et veille concurrentielle.",
          image: "/projects/tunisie-telecom.svg",
          imageAlt: "Tableau de suivi des campagnes digitales et analyse d'engagement",
          tools: ["Social Media", "Analytics", "Veille concurrentielle"],
        },
      ],
    },
    skills: {
      eyebrow: "Boîte à outils",
      title: "Compétences techniques & créatives",
      subtitle:
        "Un profil transversal capable de faire le pont entre les équipes techniques, design et marketing.",
      groups: [
        {
          id: "dev",
          title: "Développement Web",
          items: [
            "Next.js",
            "TypeScript",
            "HTML5",
            "CSS3",
            "Laravel",
            "WordPress",
            "MySQL",
            "PostgreSQL",
            "Accessibilité WCAG 2.1 AA",
          ],
        },
        {
          id: "marketing",
          title: "Marketing Digital",
          items: [
            "SEO bilingue (FR / AR)",
            "Copywriting multilingue",
            "Stratégie de lancement",
            "Réseaux sociaux",
            "Acquisition B2B",
            "Analyse de l’engagement",
            "Veille concurrentielle",
          ],
        },
        {
          id: "design",
          title: "Design & Vidéo",
          items: [
            "Figma",
            "Photoshop",
            "Illustrator",
            "InDesign",
            "Premiere Pro",
            "After Effects",
            "Motion design",
            "Branding",
            "Design bilingue RTL / LTR",
          ],
        },
        {
          id: "methods",
          title: "Méthodes & Outils IA",
          items: [
            "Agile / Scrum",
            "Claude & OpenCode",
            "Rédaction pour assistants IA",
          ],
        },
      ],
    },
    timeline: {
      eyebrow: "Parcours",
      title: "Expériences & Formation",
      experienceTitle: "Expériences professionnelles",
      educationTitle: "Formation & Certifications",
      languagesTitle: "Langues",
      experiences: [
        {
          period: "Sept – Déc 2026",
          role: "Stagiaire Développement Web & Marketing",
          company: "ICONE, Tunis",
          bullets: [
            "Développement de la plateforme SaaS Jawebni (Next.js, TypeScript, PostgreSQL) en équipe de 3.",
            "Identité visuelle, contenus de lancement et stratégie marketing produit.",
          ],
        },
        {
          period: "Avr – Juin 2026",
          role: "Stagiaire Développement Web",
          company: "Otopex Solutions",
          bullets: [
            "Développement et personnalisation WordPress, bases MySQL, projets HTML5/CSS3/Laravel.",
          ],
        },
        {
          period: "Oct – Déc 2025",
          role: "Monteuse Vidéo & Post-production",
          company: "Éditator & Grammyprod",
          bullets: [
            "Montage réseaux sociaux (+15 % de vues), étalonnage, titrage et effets visuels.",
          ],
        },
        {
          period: "Jan – Mar 2025",
          role: "Designer Graphique",
          company: "Société d’infographie",
          bullets: [
            "Identités visuelles, logos et supports marketing (+10 projets réalisés).",
          ],
        },
        {
          period: "Jan – Fév 2022",
          role: "Stagiaire Marketing",
          company: "Tunisie Télécom",
          bullets: [
            "Appui aux campagnes digitales, analyse d’engagement et veille concurrentielle.",
          ],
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
    },
    contact: {
      eyebrow: "Contact",
      title: "Travaillons ensemble",
      subtitle:
        "Un poste, une mission freelance ou un projet produit ? Je suis prête à contribuer sur le code, le design et la croissance.",
      locationLabel: "Localisation",
      locationValue: "Bizerte, Tunisie",
      emailLabel: "Email",
      phoneLabel: "Téléphone",
      form: {
        nameLabel: "Nom complet",
        namePlaceholder: "Votre nom",
        emailLabel: "Adresse email",
        emailPlaceholder: "vous@exemple.com",
        subjectLabel: "Objet",
        subjects: [
          "Opportunité CDI / Stage",
          "Projet Développement Web",
          "Marketing Digital & Contenu",
          "Autre demande",
        ],
        messageLabel: "Message",
        messagePlaceholder: "Décrivez votre besoin ou votre projet...",
        submitLabel: "Préparer l’email",
        successMessage:
          "Votre messagerie s’ouvre avec le message pré-rempli. Vous pouvez aussi écrire directement à ranimtoumi.digital@gmail.com.",
      },
    },
    footer: {
      rights: "Ranim Toumi — Développeuse Web & Marketing Digital.",
      accessibilityNote: "Conçu avec Next.js, TypeScript et attention WCAG 2.1 AA.",
    },
  },
  en: {
    dir: "ltr",
    skipToContent: "Skip to main content",
    nav: {
      home: "Home",
      featured: "Featured",
      projects: "Projects",
      skills: "Skills",
      timeline: "Experience",
      contact: "Contact",
      downloadCv: "Download CV",
      cvHref: "/cv/CV_Ranim_Toumi_EN.pdf",
    },
    hero: {
      availability: "Open to opportunities — Bizerte / Tunis / Remote",
      name: "Ranim Toumi",
      role: "Web Developer & Digital Marketing",
      tagline:
        "From code to product launch: I build accessible web solutions (WCAG 2.1 AA) and bilingual growth strategies that turn visitors into customers.",
      badges: [
        "BTS in Multimedia & Digital Marketing (Excellent Honors)",
        "Next.js • TypeScript • Laravel • WordPress",
        "Bilingual SEO (FR/AR) & RTL/LTR Design",
      ],
      primaryCta: "Explore Jawebni Case Study",
      secondaryCta: "Contact Me",
      stats: [
        { value: "10+", label: "Visual identities & brand assets delivered" },
        { value: "+15%", label: "Increase in social media video views" },
        { value: "FR / AR / EN", label: "Multilingual content & interfaces" },
      ],
      profileCard: {
        focusLabel: "3-in-1 Hybrid Profile",
        pillars: [
          "Web Development (Next.js, Laravel, WordPress)",
          "Digital Marketing & Bilingual SEO (FR / AR)",
          "RTL/LTR Design & Video Editing (Premiere, After Effects)",
        ],
        location: "Bizerte, Tunisia",
        honors: "BTS Excellent Honors (2026)",
      },
    },
    featured: {
      eyebrow: "Featured Case Study",
      title: "JAWEBNI — SaaS Platform with AI Assistant",
      subtitle: "ICONE, Tunis • September – December 2026",
      description:
        "Web and WhatsApp chat platform built for Tunisian SMEs within a three-person team. A complete product journey spanning full-stack web development, bilingual visual identity, and B2B launch strategy.",
      languagesSupported: ["French", "Arabic", "Derja", "Arabizi"],
      pillars: [
        {
          title: "Web Development & Accessibility",
          points: [
            "Contributed to the SaaS platform with Next.js, TypeScript, and PostgreSQL.",
            "Authored human-handoff flows and product presentation content.",
            "Focused on bilingual RTL / LTR typography and WCAG 2.1 AA accessibility.",
          ],
        },
        {
          title: "Visual Identity & Promo Video",
          points: [
            "Co-designed the logo, color palette, and bilingual typography.",
            "Produced promotional videos in landscape (16:9) and vertical (9:16) formats.",
            "Created a dedicated QR code linking directly to the free trial.",
          ],
        },
        {
          title: "Launch Plan (6 Months)",
          points: [
            "Contributed to the six-month go-to-market launch roadmap.",
            "Executed bilingual French / Arabic SEO and B2B acquisition.",
            "Built conversion messaging around the 14-day free trial.",
          ],
        },
      ],
      liveLabel: "Visit Platform",
      codeLabel: "GitHub Source",
      liveUrl: "https://jawebni.iconecef.tn/",
      codeUrl: "https://github.com/hamtun24/jawebni",
    },
    projects: {
      eyebrow: "Selected Work",
      title: "Projects by Discipline",
      subtitle:
        "Hands-on experience across web development, brand identity, video post-production, and digital marketing.",
      filters: [
        { id: "all", label: "All" },
        { id: "web", label: "Web Dev" },
        { id: "design", label: "Design & Branding" },
        { id: "video", label: "Video & Marketing" },
      ],
      items: [
        {
          id: "otopex-web",
          category: "web",
          title: "WordPress Websites & Laravel Apps",
          organization: "Otopex Solutions",
          period: "April – June 2026",
          summary:
            "Developed and customized WordPress sites, designed MySQL databases, and built custom web applications using HTML5, CSS3, and Laravel.",
          image: "/projects/otopex-web.svg",
          imageAlt: "Laravel, WordPress, and MySQL web development preview",
          tools: ["Laravel", "WordPress", "MySQL", "HTML5", "CSS3"],
        },
        {
          id: "infographie-branding",
          category: "design",
          title: "Visual Identities & Marketing Collateral",
          organization: "Société d’infographie",
          period: "January – March 2025",
          summary:
            "Designed logos, brand guidelines, and print/digital marketing materials tailored to client positioning.",
          image: "/projects/infographie-branding.svg",
          imageAlt: "Brand identity, typography, and marketing collateral showcase",
          highlight: "10+ projects delivered",
          tools: ["Illustrator", "Photoshop", "InDesign", "Branding"],
        },
        {
          id: "editator-video",
          category: "video",
          title: "Social Media Video Editing & Post-Production",
          organization: "Éditator & Grammyprod",
          period: "October – December 2025",
          summary:
            "Edited social media video content with color grading, titling, and motion visual effects to drive audience retention.",
          image: "/projects/editator-video.svg",
          imageAlt: "Social media video editing timeline showing +15% views",
          highlight: "+15% views",
          tools: ["Premiere Pro", "After Effects", "Color Grading", "VFX"],
        },
        {
          id: "tunisie-telecom",
          category: "video",
          title: "Digital Campaign Support",
          organization: "Tunisie Télécom",
          period: "January – February 2022",
          summary:
            "Supported digital marketing campaigns, analyzed social engagement metrics, and conducted competitive monitoring.",
          image: "/projects/tunisie-telecom.svg",
          imageAlt: "Digital marketing campaign and engagement analytics preview",
          tools: ["Social Media", "Engagement Analysis", "Competitive Intel"],
        },
      ],
    },
    skills: {
      eyebrow: "Capabilities",
      title: "Technical & Creative Stack",
      subtitle:
        "A hybrid skillset bridging engineering, visual storytelling, and measurable digital growth.",
      groups: [
        {
          id: "dev",
          title: "Web Development",
          items: [
            "Next.js",
            "TypeScript",
            "HTML5",
            "CSS3",
            "Laravel",
            "WordPress",
            "MySQL",
            "PostgreSQL",
            "WCAG 2.1 AA Accessibility",
          ],
        },
        {
          id: "marketing",
          title: "Digital Marketing",
          items: [
            "Bilingual SEO (FR / AR)",
            "Multilingual Copywriting",
            "Launch Strategy",
            "Social Media",
            "B2B Acquisition",
            "Engagement Analysis",
            "Competitive Monitoring",
          ],
        },
        {
          id: "design",
          title: "Design & Video",
          items: [
            "Figma",
            "Photoshop",
            "Illustrator",
            "InDesign",
            "Premiere Pro",
            "After Effects",
            "Motion Design",
            "Branding",
            "Bilingual RTL / LTR Design",
          ],
        },
        {
          id: "methods",
          title: "Methods & AI Tools",
          items: [
            "Agile / Scrum",
            "Claude & OpenCode",
            "Content Writing for AI Assistants",
          ],
        },
      ],
    },
    timeline: {
      eyebrow: "Background",
      title: "Experience & Education",
      experienceTitle: "Professional Experience",
      educationTitle: "Education & Certificates",
      languagesTitle: "Languages",
      experiences: [
        {
          period: "Sep – Dec 2026",
          role: "Web Development & Marketing Intern",
          company: "ICONE, Tunis",
          bullets: [
            "Built the Jawebni SaaS platform (Next.js, TypeScript, PostgreSQL) in a 3-person team.",
            "Co-created visual identity, launch content, and product marketing strategy.",
          ],
        },
        {
          period: "Apr – Jun 2026",
          role: "Web Development Intern",
          company: "Otopex Solutions",
          bullets: [
            "WordPress customization, MySQL database design, and HTML5/CSS3/Laravel projects.",
          ],
        },
        {
          period: "Oct – Dec 2025",
          role: "Video Editor & Post-Production Intern",
          company: "Éditator & Grammyprod",
          bullets: [
            "Social video editing (+15% views), color grading, titling, and visual effects.",
          ],
        },
        {
          period: "Jan – Mar 2025",
          role: "Graphic Designer",
          company: "Société d’infographie",
          bullets: [
            "Created visual identities, logos, and marketing collateral (10+ projects delivered).",
          ],
        },
        {
          period: "Jan – Feb 2022",
          role: "Marketing Intern",
          company: "Tunisie Télécom",
          bullets: [
            "Supported digital campaigns, engagement analytics, and competitive monitoring.",
          ],
        },
      ],
      education: [
        {
          period: "2024 – 2026",
          title: "Higher Technician Diploma (BTS) in Multimedia & Digital Marketing",
          school: "CSFT, Tunisia",
          note: "Excellent Honors",
        },
        {
          period: "March 2026",
          title: "Digital Marketing Certificate",
          school: "GrowCoach",
        },
        {
          period: "Earlier",
          title: "Bachelor’s Program in Computer Science",
          school: "ISET Kasserine",
          note: "Not completed",
        },
        {
          period: "2021",
          title: "Baccalaureate in Economics",
          school: "Tunisia",
        },
      ],
      languages: [
        { name: "Arabic", level: "Native" },
        { name: "French", level: "Professional working proficiency" },
        { name: "English", level: "Intermediate" },
      ],
    },
    contact: {
      eyebrow: "Contact",
      title: "Let’s Work Together",
      subtitle:
        "Looking for a versatile developer & digital marketer to build web interfaces and grow your online presence? Let’s connect.",
      locationLabel: "Location",
      locationValue: "Bizerte, Tunisia",
      emailLabel: "Email",
      phoneLabel: "Phone",
      form: {
        nameLabel: "Full Name",
        namePlaceholder: "Your name",
        emailLabel: "Email Address",
        emailPlaceholder: "you@example.com",
        subjectLabel: "Subject",
        subjects: [
          "Full-time / Internship Role",
          "Web Development Project",
          "Digital Marketing & Content",
          "Other Inquiry",
        ],
        messageLabel: "Message",
        messagePlaceholder: "Tell me about your team or project...",
        submitLabel: "Open Email Draft",
        successMessage:
          "Your email app should open with your message pre-filled. You can also write directly to ranimtoumi.digital@gmail.com.",
      },
    },
    footer: {
      rights: "Ranim Toumi — Web Developer & Digital Marketing.",
      accessibilityNote: "Built with Next.js, TypeScript & WCAG 2.1 AA focus.",
    },
  },
  ar: {
    dir: "rtl",
    skipToContent: "الانتقال إلى المحتوى الرئيسي",
    nav: {
      home: "الرئيسية",
      featured: "المشروع الرئيسي",
      projects: "المشاريع",
      skills: "المهارات",
      timeline: "المسار",
      contact: "تواصل",
      downloadCv: "تحميل السيرة الذاتية",
      cvHref: "/cv/CV_Ranim_Toumi.pdf",
    },
    hero: {
      availability: "متاحة للفرص المهنية — بنزرت / تونس / عن بُعد",
      name: "رنيم التومي",
      role: "مطوّرة ويب وتسويق رقمي",
      tagline:
        "من كتابة الكود إلى إطلاق المنتج: أصمّم وأطوّر حلول ويب متاحة للجميع (WCAG 2.1 AA) مع استراتيجيات تسويق ثنائية اللغة.",
      badges: [
        "شهادة تقني سامٍ في الوسائط المتعددة والتسويق الرقمي (امتياز)",
        "Next.js • TypeScript • Laravel • WordPress",
        "تحسين محركات البحث (عربي/فرنسي) وتصميم RTL/LTR",
      ],
      primaryCta: "استكشف مشروع جاوبني",
      secondaryCta: "تواصل معي",
      stats: [
        { value: "+10", label: "هويات بصرية ومواد تسويقية منجزة" },
        { value: "+15%", label: "زيادة في مشاهدات الفيديو" },
        { value: "AR / FR / EN", label: "محتوى وواجهات متعددة اللغات" },
      ],
      profileCard: {
        focusLabel: "ملف متكامل 3 في 1",
        pillars: [
          "تطوير الويب (Next.js، Laravel، WordPress)",
          "التسويق الرقمي و SEO ثنائي اللغة (عربي / فرنسي)",
          "التصميم RTL/LTR ومونتاج الفيديو (Premiere، After Effects)",
        ],
        location: "بنزرت، تونس",
        honors: "شهادة تقني سامٍ بامتياز (2026)",
      },
    },
    featured: {
      eyebrow: "دراسة حالة رئيسية",
      title: "جاوبني (JAWEBNI) — منصة SaaS بمساعد ذكاء اصطناعي",
      subtitle: "ICONE، تونس • سبتمبر – ديسمبر 2026",
      description:
        "منصة محادثة للويب وواتساب موجّهة للمؤسسات الصغرى والمتوسطة التونسية، ضمن فريق من ثلاثة أشخاص. مشروع متكامل يجمع بين تطوير الويب والهوية البصرية ثنائية اللغة واستراتيجية الإطلاق.",
      languagesSupported: ["العربية", "الفرنسية", "الدارجة", "الأرابيزي"],
      pillars: [
        {
          title: "التطوير وإتاحة الوصول",
          points: [
            "المساهمة في التطوير عبر Next.js و TypeScript و PostgreSQL.",
            "إعداد محتوى التحويل إلى مستشار بشري وتقديم المنتج.",
            "الالتزام بمعايير إتاحة الوصول WCAG 2.1 AA.",
          ],
        },
        {
          title: "الهوية البصرية والفيديو",
          points: [
            "المشاركة في تصميم الشعار والألوان والخطوط ثنائية الاتجاه RTL / LTR.",
            "إنتاج فيديوهات ترويجية بالصيغة الأفقية (16:9) والعمودية (9:16).",
            "تصميم رمز QR للوصول المباشر للتجربة المجانية.",
          ],
        },
        {
          title: "خطة الإطلاق (6 أشهر)",
          points: [
            "المساهمة في خطة الإطلاق على مدى ستة أشهر.",
            "تحسين محركات البحث بالعربية والفرنسية واستقطاب عملاء B2B.",
            "التسويق للتجربة المجانية لمدة 14 يوماً.",
          ],
        },
      ],
      liveLabel: "زيارة المنصة",
      codeLabel: "الكود المصدري",
      liveUrl: "https://jawebni.iconecef.tn/",
      codeUrl: "https://github.com/hamtun24/jawebni",
    },
    projects: {
      eyebrow: "الأعمال",
      title: "مشاريع حسب التخصص",
      subtitle:
        "نماذج من تجاربي في تطوير الويب، التصميم الغرافيكي، مونتاج الفيديو والتسويق الرقمي.",
      filters: [
        { id: "all", label: "الكل" },
        { id: "web", label: "تطوير الويب" },
        { id: "design", label: "التصميم والهوية" },
        { id: "video", label: "الفيديو والتسويق" },
      ],
      items: [
        {
          id: "otopex-web",
          category: "web",
          title: "مواقع WordPress وتطبيقات Laravel",
          organization: "Otopex Solutions",
          period: "أبريل – يونيو 2026",
          summary:
            "تطوير وتخصيص مواقع WordPress، تصميم قواعد بيانات MySQL وبناء مشاريع ويب باستخدام HTML5 و CSS3 و Laravel.",
          image: "/projects/otopex-web.svg",
          imageAlt: "معاينة مشاريع تطوير الويب Laravel و WordPress و MySQL",
          tools: ["Laravel", "WordPress", "MySQL", "HTML5", "CSS3"],
        },
        {
          id: "infographie-branding",
          category: "design",
          title: "الهويات البصرية والمواد التسويقية",
          organization: "Société d’infographie",
          period: "جانفي – مارس 2025",
          summary:
            "تصميم الشعارات والهويات البصرية ومختلف دعائم الاتصال التسويقي.",
          image: "/projects/infographie-branding.svg",
          imageAlt: "معاينة الهويات البصرية والشعارات والمواد التسويقية",
          highlight: "+10 مشاريع منجزة",
          tools: ["Illustrator", "Photoshop", "InDesign", "Branding"],
        },
        {
          id: "editator-video",
          category: "video",
          title: "مونتاج فيديو لشبكات التواصل الاجتماعي",
          organization: "Éditator & Grammyprod",
          period: "أكتوبر – ديسمبر 2025",
          summary:
            "مونتاج الفيديوهات ومعالجة الألوان والعناوين والمؤثرات البصرية لزيادة التفاعل والمشاهدات.",
          image: "/projects/editator-video.svg",
          imageAlt: "معاينة مونتاج الفيديو وارتفاع المشاهدات بنسبة 15 بالمئة",
          highlight: "+15% مشاهدات",
          tools: ["Premiere Pro", "After Effects", "تعديل الألوان", "VFX"],
        },
        {
          id: "tunisie-telecom",
          category: "video",
          title: "دعم الحملات الرقمية",
          organization: "اتصالات تونس",
          period: "جانفي – فيفري 2022",
          summary:
            "مساندة الحملات الرقمية، تحليل مؤشرات التفاعل ورصد المنافسين.",
          image: "/projects/tunisie-telecom.svg",
          imageAlt: "لوحة متابعة الحملات الرقمية وتحليل التفاعل",
          tools: ["التسويق الرقمي", "تحليل التفاعل", "الرصد التنافسي"],
        },
      ],
    },
    skills: {
      eyebrow: "المهارات",
      title: "المهارات التقنية والإبداعية",
      subtitle:
        "ملف متكامل يربط بين البرمجة، التصميم البصري، وصناعة النمو الرقمي.",
      groups: [
        {
          id: "dev",
          title: "تطوير الويب",
          items: [
            "Next.js",
            "TypeScript",
            "HTML5",
            "CSS3",
            "Laravel",
            "WordPress",
            "MySQL",
            "PostgreSQL",
            "إتاحة الوصول WCAG 2.1 AA",
          ],
        },
        {
          id: "marketing",
          title: "التسويق الرقمي",
          items: [
            "SEO ثنائي اللغة (AR / FR)",
            "كتابة المحتوى متعدد اللغات",
            "استراتيجية الإطلاق",
            "إدارة شبكات التواصل",
            "استقطاب عملاء B2B",
            "تحليل التفاعل",
          ],
        },
        {
          id: "design",
          title: "التصميم والفيديو",
          items: [
            "Figma",
            "Photoshop",
            "Illustrator",
            "InDesign",
            "Premiere Pro",
            "After Effects",
            "موشن غرافيك",
            "تصميم ثنائي الاتجاه RTL / LTR",
          ],
        },
        {
          id: "methods",
          title: "الأساليب وأدوات الذكاء الاصطناعي",
          items: [
            "Agile / Scrum",
            "Claude و OpenCode",
            "صياغة محتوى المساعدات الذكية",
          ],
        },
      ],
    },
    timeline: {
      eyebrow: "المسيرة",
      title: "الخبرات والتكوين",
      experienceTitle: "الخبرات المهنية",
      educationTitle: "التكوين والشهادات",
      languagesTitle: "اللغات",
      experiences: [
        {
          period: "سبتمبر – ديسمبر 2026",
          role: "متربصة تطوير ويب وتسويق رقمي",
          company: "ICONE، تونس",
          bullets: [
            "المساهمة في تطوير منصة Jawebni ضمن فريق من 3 أفراد.",
            "المشاركة في الهوية البصرية ومحتوى الإطلاق والتسويق.",
          ],
        },
        {
          period: "أبريل – يونيو 2026",
          role: "متربصة تطوير ويب",
          company: "Otopex Solutions",
          bullets: [
            "تخصيص مواقع WordPress وقواعد بيانات MySQL ومشاريع Laravel.",
          ],
        },
        {
          period: "أكتوبر – ديسمبر 2025",
          role: "مونتير فيديو",
          company: "Éditator & Grammyprod",
          bullets: [
            "مونتاج فيديوهات التواصل الاجتماعي (+15% مشاهدات).",
          ],
        },
        {
          period: "جانفي – مارس 2025",
          role: "مصممة غرافيك",
          company: "Société d’infographie",
          bullets: [
            "تصميم هويات بصرية وشعارات (+10 مشاريع).",
          ],
        },
        {
          period: "جانفي – فيفري 2022",
          role: "متربصة تسويق",
          company: "اتصالات تونس",
          bullets: [
            "دعم الحملات الرقمية وتحليل التفاعل.",
          ],
        },
      ],
      education: [
        {
          period: "2024 – 2026",
          title: "تقني سامٍ في الوسائط المتعددة والتسويق الرقمي",
          school: "CSFT، تونس",
          note: "ملاحظة ممتاز",
        },
        {
          period: "مارس 2026",
          title: "شهادة في التسويق الرقمي",
          school: "GrowCoach",
        },
        {
          period: "سابقاً",
          title: "مسار إجازة في الإعلامية",
          school: "ISET القصرين",
          note: "مسار غير مكتمل",
        },
        {
          period: "2021",
          title: "بكالوريا اقتصاد وتصرف",
          school: "تونس",
        },
      ],
      languages: [
        { name: "العربية", level: "اللغة الأم" },
        { name: "الفرنسية", level: "مستوى عملي" },
        { name: "الإنجليزية", level: "مستوى متوسط" },
      ],
    },
    contact: {
      eyebrow: "التواصل",
      title: "لنعمل معاً",
      subtitle:
        "هل تبحثون عن كفاءة تجمع بين تطوير الويب والتسويق الرقمي؟ يسعدني التواصل معكم.",
      locationLabel: "الموقع",
      locationValue: "بنزرت، تونس",
      emailLabel: "البريد الإلكتروني",
      phoneLabel: "الهاتف",
      form: {
        nameLabel: "الاسم الكامل",
        namePlaceholder: "اسمك",
        emailLabel: "البريد الإلكتروني",
        emailPlaceholder: "name@example.com",
        subjectLabel: "الموضوع",
        subjects: [
          "فرصة عمل / تربص",
          "مشروع تطوير ويب",
          "تسويق رقمي وصناعة محتوى",
          "استفسار آخر",
        ],
        messageLabel: "الرسالة",
        messagePlaceholder: "اكتب تفاصيل المشروع أو العرض...",
        submitLabel: "فتح مسودة البريد",
        successMessage:
          "سيتم فتح تطبيق البريد الإلكتروني برسالتك الجاهزة. يمكنك أيضاً المراسلة مباشرة على ranimtoumi.digital@gmail.com.",
      },
    },
    footer: {
      rights: "رنيم التومي — مطوّرة ويب وتسويق رقمي.",
      accessibilityNote: "مصمم بـ Next.js و TypeScript وفق معايير WCAG 2.1 AA.",
    },
  },
};
