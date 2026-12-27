"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  CONTACT_INFO,
  PORTFOLIO_CONTENT,
  type Lang,
} from "@/data/portfolio";
import CreatorIdCard from "@/components/CreatorIdCard";
import ExpertiseSection from "@/components/ExpertiseSection";
import JawebniPreview from "@/components/JawebniPreview";

const PASTEL_TONE = ["", "pastel-tile-1", "pastel-tile-2", "pastel-tile-3"];
const PASTEL_ACCENT = ["", "pastel-symbol-1", "pastel-symbol-2", "pastel-symbol-3"];

export default function PortfolioApp() {
  const [lang, setLang] = useState<Lang>("fr");
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeNav, setActiveNav] = useState<string>("about");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);

  // Quick contact form state
  const [formOpen, setFormOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subjectIdx, setSubjectIdx] = useState(0);
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const formspreeId = process.env.NEXT_PUBLIC_FORMSPREE_ID;

  const t = PORTFOLIO_CONTENT[lang];
  const isRtl = t.dir === "rtl";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 48);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);

      const ids = ["contact", "systems", "skills", "work", "about"];
      let found = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.42) {
            found = id;
            break;
          }
        }
      }
      setActiveNav(y < 240 ? "" : found);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>(".reveal");
    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [lang]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_INFO.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(false);
    setSubmitted(false);
    const subject = t.contact.form.subjects[subjectIdx] ?? t.contact.form.subjects[0];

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
            subject,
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

    const body = `${name} (${email})\n\n${message}`;
    const mailto = `mailto:${CONTACT_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    window.location.href = mailto;
    setSubmitted(true);
  };

  const totalSlides = t.work.slides.length;
  const currentSlide = t.work.slides[activeSlide] ?? t.work.slides[0];
  const prevSlide = () => setActiveSlide((i) => (i - 1 + totalSlides) % totalSlides);
  const nextSlide = () => setActiveSlide((i) => (i + 1) % totalSlides);

  const navItems = [
    { id: "about", label: t.nav.about },
    { id: "work", label: t.nav.work },
    { id: "skills", label: t.nav.expertise },
    { id: "systems", label: t.nav.systems },
    { id: "contact", label: t.nav.contact },
  ];

  const ForwardArrow = isRtl ? ArrowLeft : ArrowRight;
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  return (
    <div className="relative z-10 min-h-screen">
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      {/* Fixed top scroll progress bar */}
      <div
        className="scroll-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Fixed Floating Glass Navbar */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 flex items-center ${
          scrolled
            ? "h-[74px] bg-[#f8eee8]/78 backdrop-blur-md border-b border-white/60 shadow-[0_6px_24px_rgba(116,100,130,0.06)]"
            : "h-[98px]"
        }`}
      >
        <div className="container-editorial flex items-center justify-between gap-4">
          {/* Left: Monogram + Name */}
          <a
            href="#top"
            onClick={() => setActiveNav("")}
            className="flex items-center gap-3 shrink-0 group focus-visible:rounded-lg"
            aria-label="Ranim Toumi — Accueil"
          >
            <img
              src="/images/ranim-logo.png"
              alt="Logo Ranim Toumi"
              className={`w-auto object-contain transition-all duration-300 group-hover:scale-105 ${
                scrolled ? "h-9" : "h-11"
              }`}
            />
            <span
              className={`text-[13px] font-medium tracking-[-0.01em] text-[#342b38] hidden sm:inline transition-opacity duration-300 ${
                scrolled ? "opacity-0 pointer-events-none" : "opacity-100"
              }`}
            >
              Ranim Toumi
            </span>
          </a>

          {/* Center: Floating frosted pill nav (desktop) */}
          <nav
            aria-label="Navigation principale"
            className="hidden lg:flex items-center gap-1 p-1.5 rounded-[16px] glass-panel"
          >
            {navItems.map((item) => {
              const isActive = activeNav === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => setActiveNav(item.id)}
                  className={`px-4 py-2 rounded-[11px] text-[13px] font-medium transition-all duration-250 ${
                    isActive
                      ? "text-white"
                      : "text-[#615365] hover:text-[#342b38]"
                  }`}
                  style={
                    isActive
                      ? {
                          background: "var(--accent-grad)",
                          boxShadow: "var(--accent-shadow)",
                          border: "1px solid rgba(255,255,255,0.5)",
                        }
                      : undefined
                  }
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Right: Language pill + Purple social icon squares */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="hidden sm:inline-flex items-center p-1 rounded-[12px] glass-panel-soft"
              role="group"
              aria-label="Changer de langue"
            >
              {(["fr", "en", "ar"] as Lang[]).map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    aria-pressed={active}
                    className={`px-2.5 py-1 rounded-[8px] text-[10.5px] font-semibold uppercase tracking-[0.06em] transition-all cursor-pointer ${
                      active ? "bg-white text-[#7061ac] shadow-xs" : "text-[#827184] hover:text-[#342b38]"
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>

            <a
              href={CONTACT_INFO.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="nav-social-btn hidden sm:inline-flex"
            >
              <Linkedin className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>
            <a
              href={CONTACT_INFO.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Jawebni"
              className="nav-social-btn hidden sm:inline-flex"
            >
              <Github className="w-[18px] h-[18px]" aria-hidden="true" />
            </a>

            {/* Mobile menu toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden btn-outline-glass !px-3.5 !py-2.5 !text-[13px]"
              aria-label={t.nav.menu}
              aria-expanded={mobileMenuOpen}
            >
              <Menu className="w-4 h-4" aria-hidden="true" />
              <span>{t.nav.menu}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen frosted menu */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-[120] lg:hidden flex flex-col justify-between p-6"
          style={{
            background: "linear-gradient(145deg, rgba(250,228,216,0.96), rgba(232,232,246,0.97))",
            backdropFilter: "blur(24px)",
          }}
        >
          <div className="flex items-center justify-between">
            <img
              src="/images/ranim-logo.png"
              alt="Logo Ranim Toumi"
              className="h-10 w-auto object-contain"
            />
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="btn-outline-glass !px-3.5 !py-2"
              aria-label={t.nav.close}
            >
              <X className="w-4 h-4" aria-hidden="true" />
              <span>{t.nav.close}</span>
            </button>
          </div>

          <nav className="flex flex-col gap-3 my-auto" aria-label="Menu mobile">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => {
                  setActiveNav(item.id);
                  setMobileMenuOpen(false);
                }}
                className="text-[36px] font-medium tracking-[-0.04em] text-[#342b38] hover:text-[#b86670] transition-colors"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <div className="flex items-center gap-2">
              {(["fr", "en", "ar"] as Lang[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-4 py-2 rounded-[10px] text-[12px] font-semibold uppercase ${
                    lang === code ? "text-white" : "glass-panel-soft text-[#615365]"
                  }`}
                  style={
                    lang === code ? { background: "var(--accent-grad)" } : undefined
                  }
                >
                  {code}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <a
                href={CONTACT_INFO.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="nav-social-btn"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={CONTACT_INFO.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="nav-social-btn"
                aria-label="GitHub"
              >
                <Github className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={t.cvHref}
                download
                className="btn-outline-glass flex-1"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t.footer.downloadCv}</span>
              </a>
            </div>
          </div>
        </div>
      )}

      <main id="main-content">
        {/* ======================== HERO ======================== */}
        <section
          id="top"
          className="relative min-h-[100svh] lg:min-h-[820px] pt-[108px] pb-0 flex flex-col justify-between overflow-hidden"
        >
          {/* Giant outlined background wordmark */}
          <div
            className="absolute inset-x-0 top-[44%] -translate-y-1/2 flex justify-center pointer-events-none select-none z-0 overflow-hidden"
            aria-hidden="true"
          >
            <span className="ghost-wordmark">{t.hero.ghostName}</span>
          </div>

          {/* Top micro-label row */}
          <div className="container-editorial relative z-10 flex items-center justify-between gap-4">
            <span className="tag-mono">{t.hero.welcome}</span>
            <a
              href="#contact"
              className="tag-mono inline-flex items-center gap-1.5 hover:opacity-75 transition-opacity"
            >
              <MapPin className="w-3 h-3" aria-hidden="true" />
              <span>{t.hero.location}</span>
              <ForwardArrow className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>

          {/* Center 3-column Hero Grid */}
          <div className="container-editorial relative z-10 flex-1 flex flex-col justify-end lg:justify-center pt-6 lg:pt-0">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(320px,460px)_0.85fr] gap-8 lg:gap-4 items-center lg:items-end">
              {/* Left Column */}
              <div className="order-2 lg:order-1 space-y-5 lg:pb-24">
                <p className="tag-mono">{t.hero.eyebrow}</p>
                <h1 className="display-h1">
                  {t.hero.headlineStart}{" "}
                  <span className="font-editorial-italic block sm:inline">
                    {t.hero.headlineAccent}
                  </span>
                </h1>
                <p className="text-[15px] text-[#615365] max-w-md leading-relaxed">
                  {t.hero.pitch}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <a href="#work" className="btn-primary-glass">
                    <span>{t.hero.primaryCta}</span>
                    <ForwardArrow className="w-4 h-4" aria-hidden="true" />
                  </a>
                  <a href={t.cvHref} download className="btn-outline-glass">
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>CV PDF</span>
                  </a>
                </div>
              </div>

              {/* Center Column: Bottom-anchored cutout portrait (no frame) */}
              <div className="order-1 lg:order-2 flex justify-center items-end self-end -mb-[1px]">
                <img
                  src="/images/ranim-hero-cutout.png?v=2"
                  alt="Ranim Toumi"
                  className="hero-cutout-img w-[290px] sm:w-[360px] lg:w-full lg:max-w-[455px] h-auto max-h-[64vh] lg:max-h-[760px] object-contain object-bottom select-none pointer-events-none drop-shadow-[0_14px_30px_rgba(52,43,56,0.08)]"
                />
              </div>

              {/* Right Column: Spinning asterisk + Italic rose tagline + stats */}
              <div className="order-3 flex flex-col lg:items-end lg:text-end space-y-5 lg:pb-24">
                <div
                  className="text-[40px] leading-none text-[#b86670] spin-slow select-none"
                  aria-hidden="true"
                >
                  ✳
                </div>
                <p
                  className="text-[28px] sm:text-[32px] leading-[1.08] text-[#b86670] max-w-[260px]"
                  style={{
                    fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-serif)",
                    fontStyle: isRtl ? "normal" : "italic",
                    fontWeight: isRtl ? 700 : 400,
                  }}
                >
                  {t.hero.rightTagline}
                </p>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-[14px] font-medium text-[#342b38] border-b border-[#342b38]/40 pb-1 hover:text-[#7061ac] hover:border-[#7061ac] transition-colors"
                >
                  <span>{t.hero.rightCta}</span>
                  <ForwardArrow className="w-4 h-4" aria-hidden="true" />
                </a>

                <div className="grid grid-cols-2 gap-6 pt-3 w-full max-w-[260px]">
                  {t.hero.stats.map((stat) => (
                    <div key={stat.label} className="text-start lg:text-end">
                      <p className="text-[32px] sm:text-[36px] font-medium tracking-[-0.045em] text-[#7061ac] leading-none">
                        {stat.value}
                      </p>
                      <p className="text-[10px] tracking-[0.06em] uppercase text-[#827184] leading-snug mt-1.5" style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}>
                        {stat.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Hero Bar */}
          <div className="container-editorial relative z-20 flex items-center justify-between gap-4 py-4 hairline-t bg-gradient-to-t from-white/35 to-transparent backdrop-blur-[4px]">
            <div className="text-[10px] tracking-[0.14em] uppercase text-[#615365]" style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}>
              <span className="font-semibold text-[#342b38]">{t.hero.bottomLeftTop}</span>
              <span className="mx-2 text-[#b86670]">/</span>
              <span>{t.hero.bottomLeftSub}</span>
            </div>
            <a
              href="#about"
              className="hidden sm:inline-flex items-center gap-1.5 tag-mono !text-[#615365] hover:!text-[#342b38] transition-colors"
            >
              <span>{t.hero.scrollLabel}</span>
              <ArrowDown className="w-3 h-3" aria-hidden="true" />
            </a>
            <span className="tag-mono !text-[#827184]">{t.hero.bottomRight}</span>
          </div>
        </section>

        {/* ======================== MARQUEE STRIP ======================== */}
        <section
          aria-label={t.marquee.eyebrow}
          className="relative z-10 py-6 border-y border-white/60 overflow-hidden"
          style={{
            background: "linear-gradient(140deg, rgba(255,255,255,0.48), rgba(255,255,255,0.22))",
            backdropFilter: "blur(14px)",
          }}
        >
          <p className="tag-mono text-center mb-4 px-4">{t.marquee.eyebrow}</p>
          <div className="overflow-hidden">
            <div className="marquee-track items-center gap-12">
              {[...t.marquee.items, ...t.marquee.items].map((brand, idx) => (
                <span
                  key={`${brand}-${idx}`}
                  className="inline-flex items-center gap-12 whitespace-nowrap text-[22px] sm:text-[26px] text-[#342b38]/75 tracking-[-0.02em]"
                  style={{
                    fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-serif)",
                    fontStyle: idx % 2 === 1 && !isRtl ? "italic" : "normal",
                  }}
                >
                  <span>{brand}</span>
                  <span className="text-[#b86670]/60 text-[14px]" aria-hidden="true">
                    ✦
                  </span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== ABOUT ======================== */}
        <section id="about" className="section-pad relative z-10">
          <div className="container-editorial">
            <div className="mb-12 reveal">
              <p className="tag-mono mb-3">{t.about.eyebrow}</p>
              <h2 className="display-h2">
                {t.about.titleStart}{" "}
                <span className="font-editorial-italic">{t.about.titleAccent}</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px_1fr] gap-10 lg:gap-12 items-center">
              {/* Left: Bio + PDF Button */}
              <div className="space-y-6 reveal">
                <p className="text-[16px] text-[#615365] leading-[1.72]">
                  {t.about.bio}
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  <a href={t.portfolioPdfHref} download className="btn-outline-glass">
                    <span>{t.about.portfolioButton}</span>
                    <Download className="w-4 h-4 text-[#b86670]" aria-hidden="true" />
                  </a>
                  <a href={t.cvHref} download className="btn-outline-glass">
                    <span>{t.about.cvButton}</span>
                    <Download className="w-4 h-4 text-[#7061ac]" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* Center: Flippable Hanging Creator ID Card */}
              <div className="reveal flex justify-center w-full">
                <CreatorIdCard card={t.about.idCard} isRtl={isRtl} />
              </div>

              {/* Right: Divider-separated facts */}
              <div className="reveal">
                <p className="tag-mono mb-4">{t.about.factsTitle}</p>
                <dl className="divide-y divide-[#927e9f]/18 border-y border-[#927e9f]/18">
                  {t.about.facts.map((fact) => (
                    <div
                      key={fact.label}
                      className="py-3.5 flex items-baseline justify-between gap-4"
                    >
                      <dt className="text-[12.5px] text-[#827184] shrink-0">
                        {fact.label}
                      </dt>
                      <dd className="text-[13.5px] font-medium text-[#342b38] text-end">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Centered italic violet quote */}
            <blockquote
              className="mt-16 max-w-2xl mx-auto text-center text-[24px] sm:text-[30px] leading-[1.28] text-[#7061ac] reveal"
              style={{
                fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-serif)",
                fontStyle: isRtl ? "normal" : "italic",
                fontWeight: isRtl ? 600 : 400,
              }}
            >
              {t.about.quote}
            </blockquote>
          </div>
        </section>

        {/* ======================== SELECTED WORK CAROUSEL ======================== */}
        <section id="work" className="section-pad relative z-10">
          <div className="container-editorial">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 reveal">
              <div>
                <p className="tag-mono mb-3">{t.work.eyebrow}</p>
                <h2 className="display-h2">
                  {t.work.titleStart}{" "}
                  <span className="font-editorial-italic">{t.work.titleAccent}</span>
                </h2>
              </div>
              <p className="text-[15px] text-[#615365] max-w-md leading-relaxed">
                {t.work.subtitle}
              </p>
            </div>

            {/* 36px Glass Carousel Stage */}
            <div className="glass-panel rounded-[36px] p-6 sm:p-8 lg:p-11 reveal">
              <div className="grid grid-cols-1 lg:grid-cols-[1.08fr_0.92fr] gap-8 lg:gap-10 items-center">
                {/* Left Slide Info */}
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="tag-mono">{currentSlide.tag}</span>
                    {currentSlide.metric && (
                      <span
                        className="px-3 py-1 rounded-full text-[11px] font-medium text-[#7061ac] border border-white/80"
                        style={{
                          background: "linear-gradient(140deg, rgba(243,237,255,0.9), rgba(221,211,240,0.75))",
                        }}
                      >
                        {currentSlide.metric}
                      </span>
                    )}
                  </div>

                  <div>
                    <h3 className="text-[28px] sm:text-[36px] font-medium tracking-[-0.04em] leading-[1.08] text-[#342b38]">
                      {currentSlide.title}
                    </h3>
                    <p className="text-[13.5px] text-[#827184] mt-2">
                      {currentSlide.organization} · {currentSlide.period}
                    </p>
                  </div>

                  <p className="text-[15px] text-[#615365] leading-relaxed">
                    {currentSlide.summary}
                  </p>

                  <ul className="space-y-2.5">
                    {currentSlide.bullets.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-[14px] text-[#342b38] leading-snug"
                      >
                        <span className="mt-1 w-4 h-4 rounded-full bg-[#e4dced] flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 text-[#7061ac]" aria-hidden="true" />
                        </span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 pt-1">
                    {currentSlide.tools.map((tool) => (
                      <span
                        key={tool}
                        className="px-3 py-1 rounded-full text-[11.5px] font-medium text-[#615365] bg-white/65 border border-white/80"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  {(currentSlide.liveUrl || currentSlide.codeUrl) && (
                    <div className="flex flex-wrap gap-3 pt-2">
                      {currentSlide.liveUrl && (
                        <a
                          href={currentSlide.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-primary-glass"
                        >
                          <span>{t.work.liveLabel}</span>
                          <ExternalLink className="w-4 h-4" aria-hidden="true" />
                        </a>
                      )}
                      {currentSlide.codeUrl && (
                        <a
                          href={currentSlide.codeUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-outline-glass"
                        >
                          <Github className="w-4 h-4" aria-hidden="true" />
                          <span>{t.work.codeLabel}</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Right Slide Visual Card */}
                <div
                  className={`${PASTEL_TONE[currentSlide.tone]} rounded-[26px] p-4 sm:p-5 min-h-[300px] sm:min-h-[360px] flex flex-col justify-between transition-all duration-300`}
                >
                  <div className="flex items-center justify-between mb-3 px-1">
                    <span className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${PASTEL_ACCENT[currentSlide.tone]}`} style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}>
                      {String(activeSlide + 1).padStart(2, "0")} / {String(totalSlides).padStart(2, "0")}
                    </span>
                    <span className="text-[11px] font-medium text-[#615365]">
                      {currentSlide.category}
                    </span>
                  </div>

                  {currentSlide.isFeatured ? (
                    <div className="flex-1">
                      <JawebniPreview />
                    </div>
                  ) : (
                    <div className="flex-1 rounded-[18px] overflow-hidden border border-white/80 bg-white/75 flex items-center justify-center p-2">
                      <img
                        src={currentSlide.image}
                        alt={currentSlide.imageAlt ?? currentSlide.title}
                        className="w-full h-full max-h-[290px] object-contain rounded-[12px]"
                      />
                    </div>
                  )}
                </div>
              </div>

              {/* Carousel Controls + Expanding Pagination Dots */}
              <div className="mt-8 pt-6 border-t border-[#927e9f]/16 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2" role="tablist" aria-label="Slides">
                  {t.work.slides.map((slide, idx) => {
                    const active = idx === activeSlide;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-label={slide.title}
                        onClick={() => setActiveSlide(idx)}
                        className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                          active ? "w-9" : "w-2.5 bg-[#927e9f]/35 hover:bg-[#7061ac]/60"
                        }`}
                        style={
                          active ? { background: "var(--accent-grad)" } : undefined
                        }
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={prevSlide}
                    aria-label={t.work.prevLabel}
                    className="btn-outline-glass !p-3 !rounded-[12px]"
                  >
                    <BackArrow className="w-4 h-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={nextSlide}
                    aria-label={t.work.nextLabel}
                    className="btn-primary-glass !p-3 !rounded-[12px]"
                  >
                    <ForwardArrow className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== EXPERTISE (PERIODIC TILES + INSPECTOR) ======================== */}
        <ExpertiseSection content={t.expertise} isRtl={isRtl} />

        {/* ======================== WHY WORK WITH ME (2 AUDIENCE CARDS) ======================== */}
        <section className="section-pad relative z-10">
          <div className="container-editorial">
            <div className="mb-10 reveal">
              <p className="tag-mono mb-3">{t.audience.eyebrow}</p>
              <h2 className="display-h2">
                {t.audience.titleStart}{" "}
                <span className="font-editorial-italic">{t.audience.titleAccent}</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {t.audience.cards.map((card) => (
                <article
                  key={card.id}
                  className={`${
                    card.tone === "peach" ? "pastel-tile-1" : "pastel-tile-2"
                  } lift-card reveal rounded-[24px] p-7 sm:p-9 flex flex-col justify-between gap-7`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`text-[11px] font-medium ${
                          card.tone === "peach" ? "text-[#a7685b]" : "text-[#6e5ca8]"
                        }`}
                      >
                        {card.subtitle}
                      </span>
                      <Sparkles
                        className={`w-5 h-5 ${
                          card.tone === "peach" ? "text-[#a7685b]" : "text-[#6e5ca8]"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-[28px] sm:text-[34px] font-medium tracking-[-0.04em] leading-[1.08] text-[#342b38]">
                      {card.title}
                    </h3>
                    <p className="text-[15px] text-[#615365] leading-relaxed">
                      {card.description}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-2">
                      {card.pills.map((pill) => (
                        <span
                          key={pill}
                          className="px-3 py-1.5 rounded-full text-[11.5px] font-medium bg-white/75 text-[#342b38] border border-white/85"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <a
                      href={card.href}
                      className="inline-flex items-center gap-2 text-[14px] font-medium text-[#342b38] hover:text-[#7061ac] transition-colors"
                    >
                      <span>{card.cta}</span>
                      <ForwardArrow className="w-4 h-4" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ======================== CREATIVE HEART (EASEL ILLUSTRATION) ======================== */}
        <section className="section-pad relative z-10 overflow-x-clip">
          <div className="container-editorial">
            <div className="grid grid-cols-1 lg:grid-cols-[1.18fr_0.92fr] gap-10 lg:gap-14 items-center">
              {/* Left: Isolated digital easel illustration */}
              <div className="relative flex justify-center reveal">
                {/* Soft pastel ambient glow behind figure */}
                <div
                  className="absolute inset-8 rounded-full opacity-55 blur-3xl pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(circle at 40% 45%, rgba(233,192,175,0.65), transparent 62%), radial-gradient(circle at 72% 55%, rgba(161,147,206,0.5), transparent 60%)",
                  }}
                  aria-hidden="true"
                />
                <div className="relative w-full max-w-[560px]">
                  <img
                    src="/images/ranim-creative-easel.png?v=2"
                    alt={t.creative.imageAlt}
                    className="relative z-10 w-full h-auto object-contain select-none"
                    style={{
                      filter: "drop-shadow(0 18px 28px rgba(74, 58, 86, 0.08))",
                    }}
                  />
                  {/* Soft elliptical natural floor shadow */}
                  <div
                    className="mx-auto -mt-5 h-6 w-[72%] rounded-full pointer-events-none"
                    style={{
                      background:
                        "radial-gradient(ellipse at center, rgba(74,58,86,0.16) 0%, rgba(74,58,86,0.05) 55%, transparent 78%)",
                    }}
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Right: Editorial story + signature */}
              <div className="space-y-6 reveal">
                <p className="tag-mono">{t.creative.eyebrow}</p>
                <h2 className="display-h2">
                  {t.creative.titleStart}{" "}
                  <span className="font-editorial-italic block sm:inline">
                    {t.creative.titleAccent}
                  </span>
                </h2>
                <div className="space-y-4 max-w-lg">
                  {t.creative.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-[15.5px] text-[#615365] leading-[1.75]"
                    >
                      {para}
                    </p>
                  ))}
                </div>
                <p
                  className="text-[54px] sm:text-[66px] leading-none text-[#b86670] pt-2 select-none"
                  style={{
                    fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-serif)",
                    fontStyle: isRtl ? "normal" : "italic",
                    fontWeight: isRtl ? 700 : 400,
                  }}
                >
                  {t.creative.signature}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== JOURNEY & EDUCATION (ASYMMETRIC) ======================== */}
        <section className="section-pad relative z-10">
          <div className="container-editorial">
            <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.25fr] gap-12 items-start">
              {/* Left editorial narrative + languages + interests + signature */}
              <div className="space-y-8 reveal lg:sticky lg:top-28">
                <div>
                  <p className="tag-mono mb-3">{t.journey.eyebrow}</p>
                  <h2 className="display-h2">
                    {t.journey.titleStart}{" "}
                    <span className="font-editorial-italic">{t.journey.titleAccent}</span>
                  </h2>
                </div>
                <p className="text-[15.5px] text-[#615365] leading-[1.72] max-w-md">
                  {t.journey.intro}
                </p>

                {/* Languages */}
                <div className="glass-panel-soft rounded-[20px] p-5 max-w-md">
                  <p className="tag-mono mb-3">{t.journey.languagesTitle}</p>
                  <div className="space-y-2.5">
                    {t.journey.languages.map((l) => (
                      <div key={l.name} className="flex items-center justify-between text-[13.5px]">
                        <span className="font-medium text-[#342b38]">{l.name}</span>
                        <span className="text-[#615365]">{l.level}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Interests */}
                <div>
                  <p className="tag-mono mb-3">{t.journey.interestsTitle}</p>
                  <div className="flex flex-wrap gap-2">
                    {t.journey.interests.map((interest) => (
                      <span
                        key={interest}
                        className="px-3.5 py-1.5 rounded-full text-[12px] text-[#615365] bg-white/65 border border-white/80"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Large editorial italic rose signature */}
                <p
                  className="text-[52px] sm:text-[64px] leading-none text-[#b86670] pt-2 select-none"
                  style={{
                    fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-serif)",
                    fontStyle: isRtl ? "normal" : "italic",
                    fontWeight: isRtl ? 700 : 400,
                  }}
                >
                  {t.journey.signature}
                </p>
              </div>

              {/* Right: Experience & Education Timeline */}
              <div className="space-y-8 reveal">
                <div className="glass-panel rounded-[26px] p-6 sm:p-8">
                  <p className="tag-mono mb-5">{t.journey.experiencesTitle}</p>
                  <div className="divide-y divide-[#927e9f]/16">
                    {t.journey.experiences.map((exp) => (
                      <div key={`${exp.company}-${exp.period}`} className="py-4 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-[17px] font-medium text-[#342b38]">
                            {exp.company}
                          </h3>
                          <span
                            className="text-[10.5px] text-[#7061ac]"
                            style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}
                          >
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-[13px] font-medium text-[#b86670] mt-0.5">
                          {exp.role}
                        </p>
                        <p className="text-[13.5px] text-[#615365] mt-1.5 leading-relaxed">
                          {exp.summary}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="glass-panel-soft rounded-[26px] p-6 sm:p-8">
                  <p className="tag-mono mb-5">{t.journey.educationTitle}</p>
                  <div className="divide-y divide-[#927e9f]/16">
                    {t.journey.education.map((edu) => (
                      <div key={edu.title} className="py-3.5 first:pt-0 last:pb-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h3 className="text-[15.5px] font-medium text-[#342b38]">
                            {edu.title}
                          </h3>
                          <span
                            className="text-[10.5px] text-[#827184]"
                            style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}
                          >
                            {edu.period}
                          </span>
                        </div>
                        <p className="text-[13px] text-[#615365] mt-0.5">
                          {edu.school}
                          {edu.note && (
                            <span className="text-[#7061ac] font-medium"> · {edu.note}</span>
                          )}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== SYSTEMS / JAWEBNI DEEP DIVE ======================== */}
        <section id="systems" className="section-pad relative z-10">
          <div className="container-editorial">
            <div className="max-w-2xl mb-12 reveal">
              <p className="tag-mono mb-3">{t.systems.eyebrow}</p>
              <h2 className="display-h2">
                {t.systems.titleStart}{" "}
                <span className="font-editorial-italic">{t.systems.titleAccent}</span>
              </h2>
              <p className="text-[15.5px] text-[#615365] mt-4 leading-relaxed">
                {t.systems.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 reveal">
              {t.systems.cards.map((card) => (
                <article
                  key={card.index}
                  className={`${PASTEL_TONE[card.tone]} lift-card rounded-[24px] p-7 flex flex-col justify-between gap-6`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span
                        className={`text-[11px] font-semibold tracking-[0.14em] ${PASTEL_ACCENT[card.tone]}`}
                        style={{ fontFamily: "var(--font-mono)" }}
                      >
                        {card.index}
                      </span>
                      <span className="text-[11px] font-medium text-[#615365] bg-white/70 px-3 py-1 rounded-full border border-white/80">
                        {card.metric}
                      </span>
                    </div>
                    <h3 className="text-[22px] font-medium tracking-[-0.03em] text-[#342b38] leading-tight">
                      {card.title}
                    </h3>
                    <p className="text-[14px] text-[#615365] mt-3 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {card.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-full text-[11px] font-medium text-[#342b38] bg-white/70 border border-white/80"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-12 text-center space-y-6 reveal">
              <p className="text-[26px] sm:text-[34px] font-medium tracking-[-0.035em] text-[#342b38]">
                {t.systems.summaryLead}
                <span className="font-editorial-italic">{t.systems.summaryAccent}</span>
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href={t.systems.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-primary-glass"
                >
                  <span>{t.systems.liveLabel}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </a>
                <a
                  href={t.systems.codeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-outline-glass"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>{t.systems.codeLabel}</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* ======================== CONTACT ======================== */}
        <section id="contact" className="section-pad relative z-10">
          <div className="container-editorial">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 mb-10 reveal">
              <div>
                <p className="tag-mono mb-4">{t.contact.eyebrow}</p>
                <h2 className="display-contact">
                  {t.contact.titleStart}{" "}
                  <span className="font-editorial-italic block">
                    {t.contact.titleAccent}
                  </span>
                </h2>
              </div>

              {/* Spinning circular SAY HELLO SVG badge */}
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                aria-label={t.contact.primaryCta}
                className="relative w-28 h-28 shrink-0 flex items-center justify-center group"
              >
                <svg
                  viewBox="0 0 120 120"
                  className="w-full h-full spin-very-slow text-[#7061ac]"
                  aria-hidden="true"
                >
                  <defs>
                    <path
                      id="sayHelloCircle"
                      d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                    />
                  </defs>
                  <text
                    fill="currentColor"
                    fontSize="10"
                    fontWeight="600"
                    letterSpacing="2.2"
                    style={{ fontFamily: isRtl ? "var(--font-arabic)" : "var(--font-mono)" }}
                  >
                    <textPath href="#sayHelloCircle">
                      {t.contact.badgeText}
                    </textPath>
                  </text>
                </svg>
                <ForwardArrow
                  className="w-6 h-6 text-[#7061ac] absolute transition-transform duration-300 group-hover:scale-115"
                  aria-hidden="true"
                />
              </a>
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center gap-3 mb-10 reveal">
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="btn-primary-glass !px-6 !py-3.5"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                <span>{t.contact.primaryCta}</span>
                <ForwardArrow className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href={t.cvHref}
                download
                className="btn-outline-glass !px-6 !py-3.5"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t.contact.secondaryCta}</span>
              </a>
              <button
                type="button"
                onClick={() => setFormOpen((v) => !v)}
                className="btn-outline-glass !px-5 !py-3.5"
              >
                <span>
                  {formOpen ? t.contact.form.toggleClose : t.contact.form.toggleOpen}
                </span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${formOpen ? "rotate-180" : ""}`}
                  aria-hidden="true"
                />
              </button>
            </div>

            {/* Collapsible quick message form */}
            {formOpen && (
              <form
                onSubmit={handleFormSubmit}
                className="glass-panel rounded-[22px] p-6 sm:p-8 mb-10 max-w-2xl space-y-4"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5">
                    <span className="text-[12px] font-medium text-[#615365]">
                      {t.contact.form.nameLabel}
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t.contact.form.namePlaceholder}
                      className="w-full rounded-[12px] border border-white/85 bg-white/75 px-3.5 py-2.5 text-[14px] text-[#342b38] placeholder:text-[#827184]/70"
                    />
                  </label>
                  <label className="block space-y-1.5">
                    <span className="text-[12px] font-medium text-[#615365]">
                      {t.contact.form.emailLabel}
                    </span>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.contact.form.emailPlaceholder}
                      className="w-full rounded-[12px] border border-white/85 bg-white/75 px-3.5 py-2.5 text-[14px] text-[#342b38] placeholder:text-[#827184]/70"
                    />
                  </label>
                </div>

                <label className="block space-y-1.5">
                  <span className="text-[12px] font-medium text-[#615365]">
                    {t.contact.form.subjectLabel}
                  </span>
                  <select
                    value={subjectIdx}
                    onChange={(e) => setSubjectIdx(Number(e.target.value))}
                    className="w-full rounded-[12px] border border-white/85 bg-white/75 px-3.5 py-2.5 text-[14px] text-[#342b38]"
                  >
                    {t.contact.form.subjects.map((subj, idx) => (
                      <option key={subj} value={idx}>
                        {subj}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1.5">
                  <span className="text-[12px] font-medium text-[#615365]">
                    {t.contact.form.messageLabel}
                  </span>
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t.contact.form.messagePlaceholder}
                    className="w-full rounded-[12px] border border-white/85 bg-white/75 px-3.5 py-2.5 text-[14px] text-[#342b38] placeholder:text-[#827184]/70"
                  />
                </label>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="btn-primary-glass disabled:opacity-65 disabled:cursor-not-allowed"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {submitting
                        ? t.contact.form.submittingLabel
                        : formspreeId
                          ? t.contact.form.submitDirectLabel
                          : t.contact.form.submitLabel}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="btn-outline-glass"
                  >
                    {copiedEmail ? (
                      <Check className="w-4 h-4 text-[#7061ac]" aria-hidden="true" />
                    ) : (
                      <Copy className="w-4 h-4" aria-hidden="true" />
                    )}
                    <span>
                      {copiedEmail
                        ? t.contact.form.copiedEmail
                        : t.contact.form.copyEmail}
                    </span>
                  </button>
                </div>

                {submitted && (
                  <p className="text-[13px] text-[#7061ac] pt-1" role="status">
                    {formspreeId
                      ? t.contact.form.directSuccessMessage
                      : t.contact.form.successMessage}
                  </p>
                )}

                {submitError && (
                  <p className="text-[13px] text-[#b86670] pt-1" role="alert">
                    {t.contact.form.errorMessage}
                  </p>
                )}
              </form>
            )}

            {/* 4-column frosted glass link cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 reveal">
              {t.contact.cards.map((card, idx) => {
                const Icon =
                  idx === 0 ? Mail : idx === 1 ? Phone : idx === 2 ? Linkedin : Github;
                return (
                  <a
                    key={card.label}
                    href={card.href}
                    target={card.external ? "_blank" : undefined}
                    rel={card.external ? "noreferrer" : undefined}
                    className="glass-panel-soft lift-card rounded-[14px] p-5 flex items-center justify-between gap-3 group"
                  >
                    <div className="min-w-0">
                      <p className="flex items-center gap-2 text-[15px] font-medium text-[#342b38]">
                        <Icon className="w-4 h-4 text-[#7061ac] shrink-0" aria-hidden="true" />
                        <span>{card.label}</span>
                      </p>
                      <p className="text-[12px] text-[#827184] truncate mt-1">
                        {card.value}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#827184] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#7061ac]"
                      aria-hidden="true"
                    />
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* ======================== FOOTER ======================== */}
      <footer className="relative z-10 hairline-t py-8 mt-8">
        <div className="container-editorial flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#827184]">
          <div className="flex items-center gap-3">
            <img
              src="/images/ranim-logo.png"
              alt="Logo Ranim Toumi"
              className="h-9 w-auto object-contain"
            />
            <span>{t.footer.copyright}</span>
          </div>

          <p className="text-center">{t.footer.centerNote}</p>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href={t.portfolioPdfHref}
              download
              className="inline-flex items-center gap-1.5 hover:text-[#342b38] transition-colors"
            >
              <span>{t.footer.downloadPortfolio}</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href={t.cvHref}
              download
              className="inline-flex items-center gap-1.5 hover:text-[#342b38] transition-colors"
            >
              <span>{t.footer.downloadCv}</span>
              <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 hover:text-[#342b38] transition-colors"
            >
              <span>{t.footer.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
