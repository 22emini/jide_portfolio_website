"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import AnimatedSection from "./AnimatedSection";
import {
  ExternalLink,
  ShoppingCart,
  BrainCircuit,
  GraduationCap,
  Smartphone,
  Zap,
  CloudSun,
  Ticket,
  Sparkles,
  Layers,
  Kanban,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const GithubIcon = ({ size = 14 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

type Category = "all" | "fintech" | "ai" | "systems";

interface Project {
  title: string;
  category: "fintech" | "ai" | "systems";
  badge?: string;
  icon: React.ReactNode;
  tech: string[];
  description: string;
  gradient: string;
  accentColor: string;
  image?: string;
  live?: string;
  appLink?: string;
  github?: string;
}

const projects: Project[] = [
  {
    title: "V24U - Instant Fintech & Bill Payment Platform",
    category: "fintech",
    badge: "500K+ Users",
    icon: <Zap size={22} />,
    tech: ["React", "Next.js", "Node.js", "Telegram API", "Virtual Accounts", "Fintech API"],
    description:
      "All-in-one fintech platform serving 500,000+ users for instant utility bill payments, airtime VTU, printable airtime PIN vouchers, TV sub & exam pins. Features automated Telegram Bot transactions, passwordless OTL web login, virtual account wallet funding, and downloadable PDF e-receipts.",
    gradient: "from-[#2c1933] via-[#1b152a] to-[#171722]",
    accentColor: "#ffb0c4",
    image: "/images/v24u.png",
    live: "https://v24u.com/",
    appLink: "https://app.v24u.com/",
    github: "https://github.com/22emini/v24u-web",
  },
  {
    title: "AI-Powered Real-Time Collaborative Whiteboard",
    category: "ai",
    badge: "Gemini AI & Realtime",
    icon: <Layers size={22} />,
    tech: ["Next.js", "React", "Node.js", "Express", "Socket.IO", "Prisma", "PostgreSQL", "Google Gemini AI", "Jitsi Meet"],
    description:
      "Full-stack, real-time collaborative whiteboard featuring an infinite canvas, live multi-user cursors, sticky notes, diagram shapes, Jitsi video conferencing, and natural-language AI generation powered by Google Gemini (flowcharts, brainstorming, and data-to-charts).",
    gradient: "from-[#1d1936] via-[#191529] to-[#171722]",
    accentColor: "#fff9cb",
    image: "/images/whiteboard.png",
    live: "https://ai-powered-whiteboard-application.vercel.app/",
    github: "https://github.com/22emini/AI-Powered-Whiteboard-Application",
  },
  {
    title: "Ticket Tracker - Enterprise Issue Management",
    category: "systems",
    badge: "C# / ASP.NET Core",
    icon: <Kanban size={22} />,
    tech: ["C#", "ASP.NET Core", "EF Core", "PostgreSQL", "Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "JWT"],
    description:
      "Modern full-stack issue tracking and ticketing system engineered with an ASP.NET Core REST API, EF Core with Neon serverless PostgreSQL, and a Next.js 16 frontend. Features interactive Kanban & Grid views, JWT role-based security, live metric counters, and search & priority filtering.",
    gradient: "from-[#291a38] via-[#1c162b] to-[#14141f]",
    accentColor: "#ffb0c4",
    github: "https://github.com/22emini/Ticket-Tracker",
  },
  {
    title: "AI-Powered E-Learning Platform",
    category: "ai",
    badge: "Claude AI",
    icon: <BrainCircuit size={22} />,
    tech: ["React", "Next.js", "Node.js", "MongoDB", "Claude AI"],
    description:
      "Comprehensive online learning platform with 100+ interactive courses, AI-powered tutoring via Claude API, adaptive learning paths, and certificate generation. Serves 1,000+ monthly active users with 99.9% uptime on Vercel.",
    gradient: "from-[#201938] via-[#171626] to-[#171722]",
    accentColor: "#fff9cb",
    image: "/images/quorify.png",
    live: "https://ai-powered-online-learning-platform.vercel.app/",
    github: "https://github.com/22emini",
  },
  {
    title: "Afriquehub E-Commerce Platform",
    category: "fintech",
    badge: "E-Commerce",
    icon: <ShoppingCart size={22} />,
    tech: ["React", "Next.js", "Node.js", "MongoDB", "Stripe"],
    description:
      "Full-featured e-commerce website with product catalog, shopping cart, checkout integration via Stripe, user authentication, and admin dashboard. Supports internationalization and SEO optimization.",
    gradient: "from-[#2f182e] via-[#1f1629] to-[#171722]",
    accentColor: "#ffb0c4",
    image: "/images/afriquehub.png",
    live: "https://afriquehub.app/",
    github: "https://github.com/22emini/afraicahup",
  },
  {
    title: "Real-Time Weather Forecast Web App",
    category: "fintech",
    badge: "Vite + API",
    icon: <CloudSun size={22} />,
    tech: ["React", "Vite", "Tailwind CSS", "Weather API"],
    description:
      "Interactive weather forecasting web application featuring real-time location-based weather tracking, temperature trends, atmospheric analytics, and responsive glassmorphism UI.",
    gradient: "from-[#1a1c36] via-[#171726] to-[#14141f]",
    accentColor: "#fff9cb",
    image: "/images/weather.png",
    live: "https://weather-app-psmk.vercel.app/",
    github: "https://github.com/22emini/Weather_APP",
  },
  {
    title: "AI Content & Copy Generator",
    category: "ai",
    badge: "GenAI SaaS",
    icon: <Sparkles size={22} />,
    tech: ["React", "Next.js", "Claude / OpenAI API", "Tailwind CSS"],
    description:
      "SaaS tool for generating high-converting marketing copy, blog posts, and social media content with customizable tone of voice and instant prompt templates.",
    gradient: "from-[#311831] via-[#1d1527] to-[#171722]",
    accentColor: "#ffb0c4",
    image: "/images/ai-content.png",
    github: "https://github.com/22emini/ai-content-generator-v1.o",
  },
  {
    title: "Ticket Booking & Management System",
    category: "systems",
    badge: "Full-Stack",
    icon: <Ticket size={22} />,
    tech: ["React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS"],
    description:
      "Streamlined web platform for event ticket booking and customer support ticketing. Features QR code verification, automated seat allocation, and real-time status tracking.",
    gradient: "from-[#2f1d28] via-[#1c1623] to-[#171722]",
    accentColor: "#ff9e7d",
    image: "/images/ticketing.png",
    live: "https://ticketing-app-nu-ten.vercel.app/",
    github: "https://github.com/22emini/ticketing-app",
  },
  {
    title: "Student Attendance Monitoring & Analytics System",
    category: "systems",
    badge: "5+ Institutions",
    icon: <GraduationCap size={22} />,
    tech: ["PHP", "MySQL", "JavaScript", "Data Visualization"],
    description:
      "Student management system adopted by 5+ educational institutions. Real-time grade tracking, attendance monitoring, parent communication portal. 60% faster report generation after MySQL optimization.",
    gradient: "from-[#1a1f36] via-[#171726] to-[#14141f]",
    accentColor: "#fff9cb",
    image: "/images/sams.png",
    live: "https://sams-mu.vercel.app/",
    github: "https://github.com/22emini",
  },
  {
    title: "React Native Mobile Applications",
    category: "systems",
    badge: "5K+ Downloads",
    icon: <Smartphone size={22} />,
    tech: ["React Native", "iOS/Android", "Native Modules"],
    description:
      "3+ cross-platform mobile apps published on Google Play and App Store. 4.5+ star ratings, 5,000+ downloads. Features camera, geolocation, push notifications, and offline functionality.",
    gradient: "from-[#241b35] via-[#191628] to-[#14141f]",
    accentColor: "#ff9e7d",
    github: "https://github.com/22emini",
  },
];

const filterTabs: { label: string; key: Category }[] = [
  { label: "All Projects", key: "all" },
  { label: "Fintech & Web Apps", key: "fintech" },
  { label: "AI & SaaS", key: "ai" },
  { label: "Systems & Mobile", key: "systems" },
];

const categoryLabels: Record<Project["category"], string> = {
  fintech: "Fintech & Web",
  ai: "AI & SaaS",
  systems: "Systems & Mobile",
};

export default function Projects() {
  const [activeTab, setActiveTab] = useState<Category>("all");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredProjects =
    activeTab === "all"
      ? projects
      : projects.filter((p) => p.category === activeTab);

  const activeProject =
    selectedIndex !== null ? filteredProjects[selectedIndex] ?? null : null;
  const projectCount = filteredProjects.length;

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % projectCount
    );
  };

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + projectCount) % projectCount
    );
  };

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % projectCount
        );
      }
      if (e.key === "ArrowLeft") {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev - 1 + projectCount) % projectCount
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, projectCount]);

  useEffect(() => {
    document.body.style.overflow = selectedIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  const handleTabChange = (key: Category) => {
    setSelectedIndex(null);
    setActiveTab(key);
  };

  return (
    <section
      id="projects"
      className="relative py-28 px-6 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="mb-12 pb-8 border-b border-[var(--border-subtle)] flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <span className="gta-eyebrow block mb-3">
                CHAPTER IV · FEATURED WORK
              </span>
              <h2 className="gta-section-title">
                POSTCARDS FROM{" "}
                <span className="gta-sunset-text">PRODUCTION</span>
              </h2>
            </div>

            {/* Rockstar Pill Filter Bar */}
            <div className="flex flex-wrap items-center gap-2">
              {filterTabs.map((tab) => {
                const isActive = activeTab === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => handleTabChange(tab.key)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-[0.14em] transition-all duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[var(--gta-cream)] text-[#111117]"
                        : "bg-white/[0.04] text-[var(--text-secondary)] border border-[var(--border-subtle)] hover:border-[var(--gta-pink)] hover:text-[var(--gta-cream)]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </AnimatedSection>

        {/* Asymmetric Postcard Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, i) => {
              const isFlagship = activeTab === "all" && i < 2;
              const colSpanClass = isFlagship
                ? "lg:col-span-6"
                : filteredProjects.length === 2
                  ? "lg:col-span-6"
                  : "lg:col-span-4";
              const mediaHeightClass = isFlagship ? "h-64 sm:h-72" : "h-52";

              return (
                <motion.div
                  layout
                  key={project.title}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, delay: i * 0.04, ease: [0.16, 1, 0.3, 1] }}
                  className={`${colSpanClass} h-full`}
                >
                  <article className="gta-card h-full flex flex-col overflow-hidden group">
                    {/* Media / Postcard Frame (clickable for Lightbox) */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedIndex(i)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedIndex(i);
                        }
                      }}
                      aria-label={`Inspect ${project.title}`}
                      className={`${mediaHeightClass} relative overflow-hidden bg-[var(--bg-void)] cursor-pointer border-b border-[var(--border-subtle)]`}
                    >
                      {project.image ? (
                        <>
                          <Image
                            src={project.image}
                            alt={project.title}
                            fill
                            sizes={
                              isFlagship
                                ? "(max-width: 1024px) 100vw, 50vw"
                                : "(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            }
                            className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                          />
                          <div
                            className="absolute inset-0 pointer-events-none"
                            style={{
                              background:
                                "linear-gradient(to top, rgba(17, 17, 23, 0.92) 0%, rgba(17, 17, 23, 0.25) 55%, transparent 100%)",
                            }}
                          />
                        </>
                      ) : (
                        <div
                          className={`w-full h-full bg-gradient-to-br ${project.gradient} relative flex items-center justify-center p-6`}
                        >
                          <div
                            className="font-display text-7xl sm:text-8xl tracking-tight opacity-10 select-none pointer-events-none"
                            style={{ color: project.accentColor }}
                          >
                            {categoryLabels[project.category]}
                          </div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <div
                              className="w-16 h-16 rounded-full flex items-center justify-center bg-[#111117]/70 border border-[var(--border-subtle)] transition-transform duration-500 group-hover:scale-110"
                              style={{ color: project.accentColor }}
                            >
                              {project.icon}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Postcard Top Bar */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full bg-[#111117]/80 backdrop-blur-md border border-[var(--border-subtle)] font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--gta-cream)]">
                          {String(i + 1).padStart(2, "0")} · {categoryLabels[project.category]}
                        </span>
                        <div className="flex items-center gap-2">
                          {project.badge && (
                            <span className="px-2.5 py-1 rounded-full bg-[#111117]/80 backdrop-blur-md border border-[var(--border-subtle)] font-mono text-[10px] uppercase tracking-[0.14em] text-[var(--gta-pink)]">
                              {project.badge}
                            </span>
                          )}
                          <span className="w-8 h-8 rounded-full bg-[#111117]/80 backdrop-blur-md border border-[var(--border-subtle)] flex items-center justify-center text-[var(--gta-cream)] opacity-85 group-hover:opacity-100 group-hover:border-[var(--gta-pink)] transition-all">
                            <Maximize2 size={13} />
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Card Content */}
                    <div className="p-6 flex flex-col flex-1">
                      <h3 className="font-display text-2xl text-[var(--gta-cream)] tracking-wide mb-2.5 group-hover:text-[var(--gta-pink)] transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed mb-5 flex-1">
                        {project.description}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {project.tech.map((t) => (
                          <span
                            key={t}
                            className="text-[11px] font-mono px-2.5 py-0.5 rounded-sm bg-white/[0.03] text-[var(--text-secondary)] border border-[var(--border-subtle)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      {/* Direct Pill Action Links + Inspect */}
                      <div className="flex flex-wrap items-center gap-2 pt-4 border-t border-[var(--border-subtle)]">
                        {project.live && (
                          <a
                            href={project.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gta-btn-primary py-2! px-4! text-[11px]!"
                          >
                            <ExternalLink size={12} />
                            {project.appLink ? "Website" : "Live Demo"}
                          </a>
                        )}
                        {project.appLink && (
                          <a
                            href={project.appLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gta-btn-pink py-2! px-4! text-[11px]!"
                          >
                            <ExternalLink size={12} />
                            Web App
                          </a>
                        )}
                        {project.github && (
                          <a
                            href={project.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="gta-btn-secondary py-2! px-4! text-[11px]!"
                          >
                            <GithubIcon size={12} />
                            GitHub
                          </a>
                        )}
                        <button
                          type="button"
                          onClick={() => setSelectedIndex(i)}
                          className="ml-auto font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--gta-pink)] hover:text-[var(--gta-cream)] transition-colors cursor-pointer px-2 py-1"
                        >
                          Inspect
                        </button>
                      </div>
                    </div>
                  </article>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* GTA VI Style Full-Screen Postcard Lightbox Modal */}
      <AnimatePresence>
        {activeProject && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-[100] bg-[#0c0c12]/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8 overflow-y-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-sm overflow-hidden shadow-2xl my-auto"
            >
              {/* Top Modal Bar */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-void)]">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs tracking-[0.22em] text-[var(--gta-pink)]">
                    {String(selectedIndex + 1).padStart(2, "0")} /{" "}
                    {String(filteredProjects.length).padStart(2, "0")}
                  </span>
                  <span className="text-[var(--text-muted)]">·</span>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--text-secondary)]">
                    {categoryLabels[activeProject.category]}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="w-9 h-9 rounded-full flex items-center justify-center bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--gta-cream)] hover:border-[var(--gta-pink)] transition-colors cursor-pointer"
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="w-9 h-9 rounded-full flex items-center justify-center bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--gta-cream)] hover:border-[var(--gta-pink)] transition-colors cursor-pointer"
                  >
                    <ChevronRight size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedIndex(null)}
                    aria-label="Close project modal"
                    className="w-9 h-9 rounded-full flex items-center justify-center bg-white/[0.06] border border-[var(--border-subtle)] text-[var(--gta-cream)] hover:border-[var(--gta-pink)] transition-colors cursor-pointer ml-2"
                  >
                    <X size={16} />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Media Preview */}
                <div className="lg:col-span-7 relative min-h-[260px] sm:min-h-[380px] bg-[var(--bg-void)] border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)]">
                  {activeProject.image ? (
                    <Image
                      src={activeProject.image}
                      alt={activeProject.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 60vw"
                      className="object-cover object-top"
                    />
                  ) : (
                    <div
                      className={`w-full h-full min-h-[320px] bg-gradient-to-br ${activeProject.gradient} flex flex-col items-center justify-center p-8 text-center`}
                    >
                      <div
                        className="w-20 h-20 rounded-full flex items-center justify-center bg-[#111117]/80 border border-[var(--border-subtle)] mb-4"
                        style={{ color: activeProject.accentColor }}
                      >
                        {activeProject.icon}
                      </div>
                      <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--text-secondary)]">
                        {activeProject.badge || categoryLabels[activeProject.category]}
                      </p>
                    </div>
                  )}
                </div>

                {/* Details Column */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div>
                    {activeProject.badge && (
                      <span className="inline-block px-3 py-1 rounded-full bg-white/[0.04] border border-[var(--border-subtle)] font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--gta-pink)] mb-4">
                        {activeProject.badge}
                      </span>
                    )}
                    <h3 className="font-display text-3xl sm:text-4xl text-[var(--gta-cream)] tracking-wide mb-4">
                      {activeProject.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed mb-6">
                      {activeProject.description}
                    </p>

                    <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)] block mb-2.5">
                      Technology Stack
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {activeProject.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-mono px-2.5 py-1 rounded-sm bg-white/[0.04] text-[var(--gta-cream)] border border-[var(--border-subtle)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-5 border-t border-[var(--border-subtle)]">
                    {activeProject.live && (
                      <a
                        href={activeProject.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gta-btn-primary py-2.5! px-5! text-xs!"
                      >
                        <ExternalLink size={13} />
                        {activeProject.appLink ? "Website" : "Live Demo"}
                      </a>
                    )}
                    {activeProject.appLink && (
                      <a
                        href={activeProject.appLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gta-btn-pink py-2.5! px-5! text-xs!"
                      >
                        <ExternalLink size={13} />
                        Web App
                      </a>
                    )}
                    {activeProject.github && (
                      <a
                        href={activeProject.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="gta-btn-secondary py-2.5! px-5! text-xs!"
                      >
                        <GithubIcon size={13} />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
