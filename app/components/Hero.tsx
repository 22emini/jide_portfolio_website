"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { Mail, Phone, Download, ArrowDown, ArrowUpRight } from "lucide-react";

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

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const monogramScale = useTransform(heroScroll, [0, 1], [1, 1.35]);
  const monogramOpacity = useTransform(heroScroll, [0, 0.75], [0.06, 0]);
  const heroContentY = useTransform(heroScroll, [0, 1], [0, -60]);
  const heroContentOpacity = useTransform(heroScroll, [0, 0.85], [1, 0]);

  const { scrollYProgress: statementScroll } = useScroll({
    target: statementRef,
    offset: ["start end", "center center"],
  });
  const statementScale = useTransform(statementScroll, [0, 1], [0.94, 1]);
  const statementOpacity = useTransform(statementScroll, [0, 0.65], [0.3, 1]);

  return (
    <>
      <section
        id="hero"
        ref={heroRef}
        className="relative min-h-[100svh] flex items-center justify-center px-6 pt-28 pb-20 overflow-hidden"
      >
        {/* Layered Rockstar Twilight Dusk Backdrop */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(180deg, #111117 0%, #1d152c 38%, #2d1832 68%, #111117 100%)",
          }}
        />

        {/* Subtle Architectural VI / EA Monogram Watermark (scales on scroll like rockstargames.com/VI) */}
        <motion.div
          style={{ scale: monogramScale, opacity: monogramOpacity }}
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden"
        >
          <span className="font-display text-[32vw] leading-none tracking-tight text-[var(--gta-cream)]">
            VI
          </span>
        </motion.div>

        {/* Bottom Twilight Horizon Blend */}
        <div
          className="absolute inset-x-0 bottom-0 h-32 pointer-events-none"
          style={{
            background:
              "linear-gradient(to bottom, transparent 0%, #111117 100%)",
          }}
        />

        {/* 12-Column Asymmetric Editorial Spread */}
        <motion.div
          style={{ y: heroContentY, opacity: heroContentOpacity }}
          className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center"
        >
          {/* Left Column (7 cols) */}
          <div className="lg:col-span-7 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full mb-7 bg-white/[0.04] border border-[var(--border-subtle)]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span className="gta-eyebrow text-[10px]! sm:text-[11px]!">
                Available for Full-Time &amp; Freelance · Lagos, Nigeria
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="gta-hero-title mb-5"
            >
              <span className="block text-[var(--gta-cream)]">EMINIOLUWA</span>
              <span className="block gta-sunset-text">AKINRINADE</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="text-lg sm:text-xl md:text-2xl font-semibold tracking-tight text-[var(--gta-pink)] mb-4"
            >
              Full-Stack Software Engineer · Fintech &amp; AI Architect
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.26, ease: [0.16, 1, 0.3, 1] }}
              className="text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 mb-8 leading-relaxed text-[var(--text-secondary)]"
            >
              Engineering resilient, scalable web architectures, high-performance fintech
              platforms, and AI-augmented applications from Lagos to global production
              environments.
            </motion.p>

            {/* Rockstar Pill Action Row */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3.5 mb-9"
            >
              <a href="#projects" className="gta-btn-primary">
                Explore Featured Work
                <ArrowUpRight size={15} />
              </a>
              <a
                href="/Eminioluwa_Akinrinade_Resume.pdf"
                download="Eminioluwa_Akinrinade_Resume.pdf"
                className="gta-btn-secondary"
              >
                <Download size={14} />
                Resume PDF
              </a>
              <a
                href="/Eminioluwa_Akinrinade_CV.pdf"
                download="Eminioluwa_Akinrinade_CV.pdf"
                className="gta-btn-secondary"
              >
                <Download size={14} />
                CV PDF
              </a>
            </motion.div>

            {/* Social Icons & Compact Metrics Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.7, delay: 0.44 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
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
                  label: "Phone: +234 811 158 1159",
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

              <div className="hidden sm:block h-5 w-px bg-[var(--border-subtle)] mx-2" />

              <div className="hidden sm:flex items-center gap-4 text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                <span className="text-[var(--gta-cream)]">500K+ Users Impacted</span>
                <span className="text-[var(--text-muted)]">·</span>
                <span>15+ Production Apps</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Editorial Key-Art Portrait Card (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative aspect-[4/5] max-w-[400px] w-full mx-auto overflow-hidden rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-2xl">
              <Image
                src="/images/portrait.jpeg"
                alt="Eminioluwa Akinrinade"
                fill
                sizes="(max-width: 1024px) 90vw, 400px"
                className="object-cover object-top"
                priority
              />

              {/* Subtle Dusk Scrim */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(to top, rgba(17, 17, 23, 0.95) 0%, rgba(17, 17, 23, 0.35) 38%, transparent 72%)",
                }}
              />

              {/* Top Editorial Tag */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3 py-1 rounded-full bg-[#111117]/80 backdrop-blur-md border border-[var(--border-subtle)] font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--gta-cream)]">
                  CPN Registered
                </span>
                <span className="px-3 py-1 rounded-full bg-[#111117]/80 backdrop-blur-md border border-[var(--border-subtle)] font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--gta-pink)]">
                  3.96 CGPA
                </span>
              </div>

              {/* Integrated Bottom Editorial Caption */}
              <div className="absolute inset-x-0 bottom-0 p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.26em] text-[var(--gta-pink)] mb-1">
                  EMINI.CODE · PRODUCTION READY
                </p>
                <p className="font-display text-3xl text-[var(--gta-cream)] tracking-wide">
                  FULL-STACK · MOBILE · AI
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Minimal Scroll Prompt */}
        <motion.a
          href="#statement"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          aria-label="Scroll to statement"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1.5 text-[var(--text-muted)] hover:text-[var(--gta-cream)] transition-colors"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.3em]">
            Scroll
          </span>
          <ArrowDown size={14} className="text-[var(--gta-pink)]" />
        </motion.a>
      </section>

      {/* Signature GTA VI Monumental Sunset Statement Band */}
      <div
        id="statement"
        ref={statementRef}
        className="relative py-28 sm:py-36 px-6 bg-[#111117] border-y border-[var(--border-subtle)] overflow-hidden"
      >
        <motion.div
          style={{ scale: statementScale, opacity: statementOpacity }}
          className="max-w-5xl mx-auto text-center"
        >
          <span className="gta-eyebrow block mb-5">
            THE MISSION · LAGOS, NIGERIA
          </span>
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl tracking-tight leading-[0.88] gta-sunset-text mb-8">
            LAGOS TO GLOBAL PRODUCTION.
          </h2>
          <p className="text-lg sm:text-2xl text-[var(--gta-cream)]/90 font-medium leading-relaxed max-w-3xl mx-auto">
            Building high-scale fintech infrastructure serving{" "}
            <span className="text-[var(--gta-pink)]">500,000+ users</span>,
            real-time collaborative platforms, and AI-powered systems engineered for
            speed, reliability, and global impact.
          </p>
        </motion.div>
      </div>
    </>
  );
}
