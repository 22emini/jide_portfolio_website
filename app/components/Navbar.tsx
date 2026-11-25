"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight, Download, Mail, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navItems = [
  { label: "About", href: "#about", chapter: "01", subtitle: "The Dossier" },
  { label: "Skills", href: "#skills", chapter: "02", subtitle: "Capabilities" },
  { label: "Experience", href: "#experience", chapter: "03", subtitle: "Track Record" },
  { label: "Projects", href: "#projects", chapter: "04", subtitle: "Postcards from Production" },
  { label: "Education", href: "#education", chapter: "05", subtitle: "Credentials" },
  { label: "Downloads", href: "#resume", chapter: "06", subtitle: "Resume & CV" },
  { label: "Contact", href: "#contact", chapter: "07", subtitle: "Direct Line" },
];

const GithubIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const LinkedinIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`);
          }
        });
      },
      { threshold: 0.25, rootMargin: "-80px 0px -40% 0px" }
    );

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  const handleClick = (href: string) => {
    setDrawerOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#111117]/88 backdrop-blur-xl border-b border-[var(--border-subtle)] py-3.5"
            : "bg-gradient-to-b from-[#0c0c12]/80 to-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Brand Lockup */}
          <a
            href="#"
            className="flex items-center gap-3 group shrink-0"
            onClick={(e) => {
              e.preventDefault();
              setDrawerOpen(false);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <div className="relative w-9 h-9 rounded-sm overflow-hidden p-1.5 flex items-center justify-center bg-[var(--bg-elevated)] border border-[var(--border-subtle)] group-hover:border-[var(--gta-pink)] transition-colors duration-300">
              <Image
                src="/images/logo-icon.png"
                alt="Emini.Code Logo"
                width={26}
                height={26}
                className="object-contain"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display text-2xl tracking-wider text-[var(--gta-cream)] group-hover:text-[var(--gta-pink)] transition-colors leading-none">
                EMINIOLUWA
              </span>
              <span className="font-mono text-[10px] tracking-[0.26em] uppercase text-[var(--text-muted)] mt-0.5">
                VI · LAGOS
              </span>
            </div>
          </a>

          {/* Desktop Editorial Nav */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleClick(item.href);
                  }}
                  className={`relative py-1 whitespace-nowrap text-xs font-semibold tracking-[0.16em] uppercase transition-colors duration-200 ${
                    isActive
                      ? "text-[var(--gta-cream)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--gta-pink)]"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute left-0 right-0 -bottom-1 h-[2px] bg-[var(--gta-cream)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Controls: Hire Me + Rockstar Menu Drawer Button */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                handleClick("#contact");
              }}
              className="hidden sm:inline-flex gta-btn-primary py-2.5 px-5 text-[11px] whitespace-nowrap shrink-0"
            >
              Hire Me
              <ArrowUpRight size={14} />
            </a>

            <button
              type="button"
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-label={drawerOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={drawerOpen}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 sm:py-2.5 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--gta-pink)] text-[var(--gta-cream)] text-xs font-semibold tracking-[0.16em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              {drawerOpen ? <X size={15} /> : <Menu size={15} />}
              <span>{drawerOpen ? "Close" : "Menu"}</span>
            </button>
          </div>
        </div>
      </motion.header>

      {/* Full-Screen GTA VI Split Navigation Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0c0c12]/97 backdrop-blur-2xl pt-24 pb-10 px-6 overflow-y-auto"
          >
            <div className="max-w-7xl mx-auto h-full grid md:grid-cols-12 gap-10 items-stretch">
              {/* Left Atmospheric Dossier Column */}
              <motion.div
                initial={{ opacity: 0, x: -24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                className="hidden md:flex md:col-span-5 flex-col justify-between p-8 rounded-sm border border-[var(--border-subtle)] bg-gradient-to-br from-[#1b152a] via-[#171722] to-[#261628]"
              >
                <div>
                  <span className="gta-eyebrow block mb-4">
                    PORTFOLIO EDITION · LAGOS
                  </span>
                  <h2 className="font-display text-5xl lg:text-6xl text-[var(--gta-cream)] leading-[0.9] mb-4">
                    EMINIOLUWA
                    <br />
                    <span className="gta-sunset-text">AKINRINADE</span>
                  </h2>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed max-w-sm">
                    Full-Stack Software Engineer &amp; Mobile Developer building high-scale fintech platforms, real-time collaborative systems, and AI-augmented products.
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-[var(--border-subtle)]">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--gta-cream)]">
                      Available for Full-Time &amp; Freelance
                    </span>
                  </div>
                </div>

                <div className="space-y-5 pt-8 border-t border-[var(--border-subtle)]">
                  <div className="flex flex-wrap gap-3">
                    <a
                      href="/Eminioluwa_Akinrinade_Resume.pdf"
                      download="Eminioluwa_Akinrinade_Resume.pdf"
                      className="gta-btn-primary py-2.5! px-5! text-[11px]!"
                    >
                      <Download size={13} />
                      Resume PDF
                    </a>
                    <a
                      href="/Eminioluwa_Akinrinade_CV.pdf"
                      download="Eminioluwa_Akinrinade_CV.pdf"
                      className="gta-btn-secondary py-2.5! px-5! text-[11px]!"
                    >
                      <Download size={13} />
                      CV PDF
                    </a>
                  </div>

                  <div className="flex items-center gap-3">
                    {[
                      {
                        icon: <GithubIcon size={17} />,
                        href: "https://github.com/22emini",
                        label: "GitHub",
                      },
                      {
                        icon: <LinkedinIcon size={17} />,
                        href: "https://linkedin.com/in/eminioluwa-akinrinade-a544a22b8/",
                        label: "LinkedIn",
                      },
                      {
                        icon: <Mail size={17} />,
                        href: "mailto:eminioluwaakinrinade716@gmail.com",
                        label: "Email",
                      },
                      {
                        icon: <Phone size={17} />,
                        href: "tel:+2348111581159",
                        label: "Phone",
                      },
                    ].map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={social.label}
                        className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--gta-cream)] hover:border-[var(--gta-pink)] transition-colors"
                      >
                        {social.icon}
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Right Numbered Chapters Column */}
              <div className="md:col-span-7 flex flex-col justify-center">
                <span className="gta-eyebrow mb-4">INDEX · SELECT CHAPTER</span>
                <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  {navItems.map((item, i) => (
                    <motion.a
                      key={item.href}
                      href={item.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.04 * i,
                        duration: 0.45,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleClick(item.href);
                      }}
                      className="group py-4 sm:py-5 flex items-center justify-between gap-4 transition-all duration-200 hover:pl-3"
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="font-mono text-xs tracking-[0.22em] text-[var(--gta-pink)]">
                          {item.chapter}
                        </span>
                        <span className="font-display text-4xl sm:text-5xl text-[var(--gta-cream)] group-hover:text-[var(--gta-pink)] transition-colors">
                          {item.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="hidden sm:inline font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)] group-hover:text-[var(--text-secondary)] transition-colors">
                          {item.subtitle}
                        </span>
                        <ArrowUpRight
                          size={18}
                          className="text-[var(--text-muted)] group-hover:text-[var(--gta-cream)] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        />
                      </div>
                    </motion.a>
                  ))}
                </div>

                {/* Mobile quick actions */}
                <div className="mt-6 flex flex-wrap gap-3 md:hidden">
                  <a
                    href="/Eminioluwa_Akinrinade_Resume.pdf"
                    download="Eminioluwa_Akinrinade_Resume.pdf"
                    className="gta-btn-primary py-2.5! px-5! text-[11px]! flex-1"
                  >
                    <Download size={13} />
                    Resume PDF
                  </a>
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      handleClick("#contact");
                    }}
                    className="gta-btn-secondary py-2.5! px-5! text-[11px]! flex-1"
                  >
                    Let&apos;s Connect
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
