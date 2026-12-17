"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Check,
  Code2,
  Copy,
  Download,
  ExternalLink,
  Film,
  Globe,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Megaphone,
  Menu,
  Palette,
  Phone,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  PORTFOLIO_CONTENT,
  type Lang,
  type ProjectCategory,
} from "@/data/portfolio";
import JawebniPreview from "@/components/JawebniPreview";

const SKILL_ICONS: Record<string, React.ReactNode> = {
  dev: <Code2 className="h-5 w-5 text-teal-700" aria-hidden="true" />,
  marketing: <Megaphone className="h-5 w-5 text-teal-700" aria-hidden="true" />,
  design: <Palette className="h-5 w-5 text-teal-700" aria-hidden="true" />,
  methods: <Sparkles className="h-5 w-5 text-teal-700" aria-hidden="true" />,
};

const CATEGORY_ICONS: Record<Exclude<ProjectCategory, "all">, React.ReactNode> = {
  web: <Code2 className="h-4 w-4 text-teal-700" aria-hidden="true" />,
  design: <Layers className="h-4 w-4 text-teal-700" aria-hidden="true" />,
  video: <Film className="h-4 w-4 text-teal-700" aria-hidden="true" />,
};

export default function PortfolioApp() {
  const [lang, setLang] = useState<Lang>("fr");
  const [activeFilter, setActiveFilter] = useState<ProjectCategory>("all");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subjectIdx, setSubjectIdx] = useState(0);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("ranimtoumi.digital@gmail.com");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2500);
    } catch {
      // Clipboard API unavailable
    }
  };

  const t = PORTFOLIO_CONTENT[lang];
  const isRtl = t.dir === "rtl";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  const filteredProjects =
    activeFilter === "all"
      ? t.projects.items
      : t.projects.items.filter((item) => item.category === activeFilter);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(false);
    const subjectText = t.contact.form.subjects[subjectIdx] ?? t.contact.form.subjects[0];

    if (formspreeId) {
      setSubmitting(true);
      try {
        const res = await fetch(`https://formspree.io/f/${formspreeId}`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            subject: subjectText,
            message,
          }),
        });
        if (!res.ok) throw new Error("Form submission failed");
        setSubmitted(true);
        setName("");
        setEmail("");
        setMessage("");
      } catch {
        setSubmitError(true);
      } finally {
        setSubmitting(false);
      }
      return;
    }

    const body = `${name ? `${t.contact.form.nameLabel}: ${name}\n` : ""}${
      email ? `${t.contact.form.emailLabel}: ${email}\n\n` : ""
    }${message}`;
    const mailto = `mailto:ranimtoumi.digital@gmail.com?subject=${encodeURIComponent(
      `[Portfolio] ${subjectText}`
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSubmitted(true);
  };

  const navLinks = [
    { href: "#accueil", label: t.nav.home },
    { href: "#projet-phare", label: t.nav.featured },
    { href: "#projets", label: t.nav.projects },
    { href: "#competences", label: t.nav.skills },
    { href: "#parcours", label: t.nav.timeline },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <div
      dir={t.dir}
      lang={lang}
      className={isRtl ? "font-[var(--font-arabic),sans-serif]" : ""}
    >
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <a
            href="#accueil"
            className="flex shrink-0 items-center gap-2 whitespace-nowrap text-lg font-bold tracking-tight text-slate-900"
          >
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-teal-700 text-sm font-bold text-white">
              RT
            </span>
            <span>{t.hero.name}</span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Navigation principale" className="hidden items-center gap-5 lg:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-sm font-medium text-slate-700 transition-colors hover:text-teal-700"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Language Switcher + CV CTA */}
          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5"
            >
              {(["fr", "en", "ar"] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase transition-colors ${
                    lang === code
                      ? "bg-slate-900 text-white"
                      : "text-slate-700 hover:text-slate-950"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <a
              href={t.nav.cvHref}
              download
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-teal-700 px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-teal-800"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{t.nav.downloadCv}</span>
            </a>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <button
            type="button"
            className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 lg:hidden"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile / Tablet Menu */}
        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-3" aria-label="Navigation mobile">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-800 hover:bg-slate-100"
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
              <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5">
                {(["fr", "en", "ar"] as Lang[]).map((code) => (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={lang === code}
                    className={`rounded-md px-2.5 py-1 text-xs font-semibold uppercase ${
                      lang === code ? "bg-slate-900 text-white" : "text-slate-700"
                    }`}
                  >
                    {code}
                  </button>
                ))}
              </div>
              <a
                href={t.nav.cvHref}
                download
                className="inline-flex items-center gap-1.5 rounded-lg bg-teal-700 px-3.5 py-2 text-sm font-semibold text-white"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{t.nav.downloadCv}</span>
              </a>
            </div>
          </div>
        )}
      </header>

      <main id="main-content">
        {/* 1. HERO */}
        <section
          id="accueil"
          className="border-b border-slate-200 bg-gradient-to-b from-white to-slate-50 py-14 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="inline-flex items-center gap-2 rounded-full border border-teal-200 bg-teal-50 px-3.5 py-1.5 text-xs font-semibold text-teal-800">
                  <span className="h-2 w-2 rounded-full bg-teal-600" aria-hidden="true" />
                  <span>{t.hero.availability}</span>
                </div>

                <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-6xl">
                  {t.hero.name}
                  <span className="mt-2 block text-2xl font-bold text-teal-700 sm:text-3xl lg:text-4xl">
                    {t.hero.role}
                  </span>
                </h1>

                <p className="mt-6 max-w-2xl text-lg text-slate-700 sm:text-xl">
                  {t.hero.tagline}
                </p>

                {/* Credibility badges */}
                <ul className="mt-6 flex flex-wrap gap-2.5">
                  {t.hero.badges.map((badge) => (
                    <li
                      key={badge}
                      className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-2xs sm:text-sm"
                    >
                      {badge}
                    </li>
                  ))}
                </ul>

                {/* CTAs */}
                <div className="mt-8 flex flex-wrap gap-4">
                  <a
                    href="#projet-phare"
                    className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-100"
                  >
                    <span>{t.hero.secondaryCta}</span>
                  </a>
                </div>
              </div>

              {/* Hybrid Profile Card */}
              <aside className="lg:col-span-5">
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-md">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-700 to-slate-900 text-xl font-extrabold text-white shadow-xs">
                      RT
                    </div>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                        {t.hero.profileCard.focusLabel}
                      </p>
                      <p className="mt-0.5 text-lg font-extrabold text-slate-950">
                        {t.hero.name}
                      </p>
                      <p className="text-xs font-medium text-slate-600">
                        {t.hero.profileCard.location} • {t.hero.profileCard.honors}
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {t.hero.profileCard.pillars.map((pillar) => (
                      <li
                        key={pillar}
                        className="flex items-start gap-2.5 rounded-xl bg-slate-50 px-3.5 py-2.5 text-xs font-semibold text-slate-800 sm:text-sm"
                      >
                        <span
                          className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-teal-600"
                          aria-hidden="true"
                        />
                        <span>{pillar}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4">
                    <a
                      href="https://www.linkedin.com/in/ranim-toumi"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      <Linkedin className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                    <a
                      href="https://github.com/hamtun24"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      <Code2 className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                    <a
                      href="mailto:ranimtoumi.digital@gmail.com"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-800 hover:bg-slate-100"
                    >
                      <Mail className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                      <span>Email</span>
                    </a>
                  </div>
                </div>
              </aside>
            </div>

            {/* Key stats */}
            <div className="mt-12 grid gap-4 sm:grid-cols-3">
              {t.hero.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
                >
                  <p className="text-2xl font-extrabold text-teal-700 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2. FEATURED CASE STUDY: JAWEBNI */}
        <section id="projet-phare" className="py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="overflow-hidden rounded-3xl bg-slate-950 p-6 text-slate-100 shadow-xl sm:p-10 lg:p-12">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-2 rounded-full bg-teal-500/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-teal-300">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {t.featured.eyebrow}
                </span>
                <span className="text-sm font-medium text-slate-300">
                  {t.featured.subtitle}
                </span>
              </div>

              <div className="mt-5 grid items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <h2 className="text-2xl font-bold tracking-tight text-white sm:text-4xl">
                    {t.featured.title}
                  </h2>

                  <p className="mt-4 text-base leading-relaxed text-slate-300 sm:text-lg">
                    {t.featured.description}
                  </p>

                  {/* Supported Languages */}
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <Globe className="h-4 w-4 text-teal-300" aria-hidden="true" />
                    {t.featured.languagesSupported.map((l) => (
                      <span
                        key={l}
                        className="rounded-md border border-slate-700 bg-slate-900 px-2.5 py-1 text-xs font-medium text-slate-200"
                      >
                        {l}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <JawebniPreview />
                </div>
              </div>

              {/* 3 Pillars */}
              <div className="mt-8 grid gap-5 lg:grid-cols-3">
                {t.featured.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5"
                  >
                    <h3 className="text-base font-bold text-teal-300">
                      {pillar.title}
                    </h3>
                    <ul className="mt-3 space-y-2 text-sm text-slate-300">
                      {pillar.points.map((pt) => (
                        <li key={pt} className="flex gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-teal-400" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Links */}
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={t.featured.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-teal-500 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-teal-400"
                >
                  <span>{t.featured.liveLabel}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={t.featured.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  <Code2 className="h-4 w-4" aria-hidden="true" />
                  <span>{t.featured.codeLabel}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* 3. PROJECTS BY DISCIPLINE */}
        <section id="projets" className="border-t border-slate-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  {t.projects.eyebrow}
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                  {t.projects.title}
                </h2>
                <p className="mt-2 max-w-2xl text-slate-600">
                  {t.projects.subtitle}
                </p>
              </div>

              {/* Filter Tabs */}
              <div
                role="group"
                aria-label={t.projects.title}
                className="flex flex-wrap gap-2"
              >
                {t.projects.filters.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={activeFilter === filter.id}
                    onClick={() => setActiveFilter(filter.id)}
                    className={`rounded-lg px-3.5 py-2 text-sm font-semibold transition-colors ${
                      activeFilter === filter.id
                        ? "bg-slate-900 text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-shadow hover:shadow-md"
                >
                  <div>
                    <div className="mb-5 overflow-hidden rounded-xl border border-slate-200 bg-white">
                      <img
                        src={project.image}
                        alt={project.imageAlt}
                        className="aspect-[16/8.5] w-full object-cover"
                        loading="lazy"
                      />
                    </div>

                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-1.5 rounded-md bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-800">
                        {CATEGORY_ICONS[project.category]}
                        <span>{project.organization}</span>
                      </span>
                      <span className="text-xs font-medium text-slate-600">
                        {project.period}
                      </span>
                    </div>

                    <h3 className="mt-4 text-xl font-bold text-slate-950">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-700">
                      {project.summary}
                    </p>

                    {project.highlight && (
                      <p className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-900">
                        <Award className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{project.highlight}</span>
                      </p>
                    )}
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2 border-t border-slate-200 pt-4">
                    {project.tools.map((tool) => (
                      <li
                        key={tool}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-xs text-slate-800"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 4. SKILLS */}
        <section id="competences" className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
              {t.skills.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
              {t.skills.title}
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600">{t.skills.subtitle}</p>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {t.skills.groups.map((group) => (
                <div
                  key={group.id}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-2xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50">
                      {SKILL_ICONS[group.id]}
                    </div>
                    <h3 className="text-lg font-bold text-slate-950">
                      {group.title}
                    </h3>
                  </div>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-800"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 5. EXPERIENCE & EDUCATION TIMELINE */}
        <section id="parcours" className="border-t border-slate-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
              {t.timeline.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
              {t.timeline.title}
            </h2>

            <div className="mt-10 grid gap-10 lg:grid-cols-12">
              {/* Experiences */}
              <div className="lg:col-span-7">
                <h3 className="flex items-center gap-2 text-lg font-bold text-slate-950">
                  <Briefcase className="h-5 w-5 text-teal-700" aria-hidden="true" />
                  <span>{t.timeline.experienceTitle}</span>
                </h3>

                <ol className="mt-6 space-y-6 border-s-2 border-slate-200 ps-5">
                  {t.timeline.experiences.map((exp) => (
                    <li key={`${exp.company}-${exp.period}`} className="relative">
                      <span
                        className="absolute -start-[27px] top-1.5 h-3 w-3 rounded-full border-2 border-white bg-teal-700"
                        aria-hidden="true"
                      />
                      <p className="text-xs font-semibold uppercase tracking-wide text-teal-700">
                        {exp.period}
                      </p>
                      <h4 className="mt-1 text-base font-bold text-slate-950">
                        {exp.role}{" "}
                        <span className="font-medium text-slate-600">
                          — {exp.company}
                        </span>
                      </h4>
                      <ul className="mt-2 space-y-1 text-sm text-slate-700">
                        {exp.bullets.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Education & Languages */}
              <div className="space-y-8 lg:col-span-5">
                <div>
                  <h3 className="flex items-center gap-2 text-lg font-bold text-slate-950">
                    <GraduationCap className="h-5 w-5 text-teal-700" aria-hidden="true" />
                    <span>{t.timeline.educationTitle}</span>
                  </h3>
                  <div className="mt-5 space-y-4">
                    {t.timeline.education.map((edu) => (
                      <div
                        key={edu.title}
                        className="rounded-xl border border-slate-200 bg-slate-50 p-4"
                      >
                        <p className="text-xs font-semibold text-teal-700">
                          {edu.period}
                        </p>
                        <h4 className="mt-1 text-sm font-bold text-slate-950">
                          {edu.title}
                        </h4>
                        <p className="mt-0.5 text-xs text-slate-600">
                          {edu.school}
                          {edu.note ? ` • ${edu.note}` : ""}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="flex items-center gap-2 text-lg font-bold text-slate-950">
                    <Globe className="h-5 w-5 text-teal-700" aria-hidden="true" />
                    <span>{t.timeline.languagesTitle}</span>
                  </h3>
                  <ul className="mt-4 space-y-2">
                    {t.timeline.languages.map((item) => (
                      <li
                        key={item.name}
                        className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm"
                      >
                        <span className="font-bold text-slate-900">{item.name}</span>
                        <span className="text-slate-700">{item.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. CONTACT */}
        <section id="contact" className="border-t border-slate-200 bg-slate-50 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="text-xs font-bold uppercase tracking-wider text-teal-700">
                  {t.contact.eyebrow}
                </p>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
                  {t.contact.title}
                </h2>
                <p className="mt-3 text-slate-700">{t.contact.subtitle}</p>

                <dl className="mt-8 space-y-4">
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <MapPin className="h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">
                        {t.contact.locationLabel}
                      </dt>
                      <dd className="text-sm font-bold text-slate-900">
                        {t.contact.locationValue}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <div className="flex items-center gap-3">
                      <Mail className="h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                      <div>
                        <dt className="text-xs font-semibold text-slate-500">
                          {t.contact.emailLabel}
                        </dt>
                        <dd className="text-sm font-bold text-slate-900">
                          <a
                            href="mailto:ranimtoumi.digital@gmail.com"
                            className="hover:text-teal-700 hover:underline"
                          >
                            ranimtoumi.digital@gmail.com
                          </a>
                        </dd>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label={
                        lang === "ar"
                          ? "نسخ البريد الإلكتروني"
                          : lang === "en"
                            ? "Copy email address"
                            : "Copier l'adresse email"
                      }
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-100"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-teal-700" aria-hidden="true" />
                          <span>{lang === "ar" ? "تم النسخ" : lang === "en" ? "Copied" : "Copié"}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === "ar" ? "نسخ" : lang === "en" ? "Copy" : "Copier"}</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white p-4">
                    <Phone className="h-5 w-5 shrink-0 text-teal-700" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold text-slate-500">
                        {t.contact.phoneLabel}
                      </dt>
                      <dd className="text-sm font-bold text-slate-900" dir="ltr">
                        <a
                          href="tel:+21621816699"
                          className="hover:text-teal-700 hover:underline"
                        >
                          +216 21 816 699
                        </a>
                      </dd>
                    </div>
                  </div>
                </dl>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="https://www.linkedin.com/in/ranim-toumi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                  >
                    <Linkedin className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="https://github.com/hamtun24"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-900 hover:bg-slate-100"
                  >
                    <Code2 className="h-4 w-4 text-teal-700" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>

              {/* Contact Form */}
              <div className="lg:col-span-7">
                <form
                  onSubmit={handleSubmit}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
                >
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-slate-900"
                      >
                        {t.contact.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={t.contact.form.namePlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-slate-900"
                      >
                        {t.contact.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.contact.form.emailPlaceholder}
                        className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      {t.contact.form.subjectLabel}
                    </label>
                    <select
                      id="contact-subject"
                      value={subjectIdx}
                      onChange={(e) => setSubjectIdx(Number(e.target.value))}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900"
                    >
                      {t.contact.form.subjects.map((subj, idx) => (
                        <option key={subj} value={idx}>
                          {subj}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-slate-900"
                    >
                      {t.contact.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={t.contact.form.messagePlaceholder}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal-700 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-teal-800 disabled:opacity-60 sm:w-auto"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {submitting
                        ? lang === "ar"
                          ? "جارٍ الإرسال..."
                          : lang === "en"
                            ? "Sending..."
                            : "Envoi..."
                        : t.contact.form.submitLabel}
                    </span>
                  </button>

                  {submitted && (
                    <p
                      role="status"
                      aria-live="polite"
                      className="mt-4 rounded-xl border border-teal-200 bg-teal-50 px-4 py-3 text-sm text-teal-900"
                    >
                      {formspreeId
                        ? lang === "ar"
                          ? "تم إرسال رسالتك بنجاح! سأرد عليك في أقرب وقت."
                          : lang === "en"
                            ? "Message sent! I will get back to you shortly."
                            : "Message envoyé avec succès ! Je vous répondrai rapidement."
                        : t.contact.form.successMessage}
                    </p>
                  )}

                  {submitError && (
                    <p
                      role="alert"
                      className="mt-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-900"
                    >
                      {lang === "ar"
                        ? "تعذر الإرسال. يرجى المراسلة مباشرة على ranimtoumi.digital@gmail.com."
                        : lang === "en"
                          ? "Could not send message. Please email ranimtoumi.digital@gmail.com directly."
                          : "L'envoi a échoué. Écrivez directement à ranimtoumi.digital@gmail.com."}
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-center text-sm text-slate-600 sm:flex-row sm:px-6 sm:text-start">
          <p>{t.footer.rights}</p>
          <p className="text-xs text-slate-500">{t.footer.accessibilityNote}</p>
        </div>
      </footer>
    </div>
  );
}
