"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Rocket, Users, Zap, Award, Layers, ShieldCheck, Cpu } from "lucide-react";
import AnimatedSection from "./AnimatedSection";

const stats = [
  { icon: <Users size={18} />, value: 500, suffix: "K+", label: "Users Impacted Across Platforms" },
  { icon: <Rocket size={18} />, value: 15, suffix: "+", label: "Production Apps & Web Portals" },
  { icon: <Award size={18} />, value: 3.96, suffix: " /5.0", label: "CGPA · Babcock University" },
  { icon: <Zap size={18} />, value: 35, suffix: "%", label: "Faster Velocity with AI & Cursor" },
];

const pillars = [
  {
    index: "01",
    icon: <Layers size={20} />,
    title: "Full-Stack Web Architecture",
    description:
      "Building production-ready web apps with Next.js 15, React 19, TypeScript, Node.js, and optimized database queries in PostgreSQL & MongoDB.",
    accent: "var(--gta-cream)",
  },
  {
    index: "02",
    icon: <ShieldCheck size={20} />,
    title: "Fintech & API Integrations",
    description:
      "Architecting high-volume payment pipelines, Telegram bots with passwordless web login, instant virtual accounts, and secure automated billing.",
    accent: "var(--gta-pink)",
  },
  {
    index: "03",
    icon: <Cpu size={20} />,
    title: "AI-Augmented Solutions",
    description:
      "Integrating LLMs (Claude AI, OpenAI) into applications for personalized tutoring, intelligent copy generation, and accelerated developer workflows.",
    accent: "var(--gta-peach)",
  },
];

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const isDecimal = target % 1 !== 0;
    const duration = 1800;
    const steps = duration / 16;
    const increment = target / steps;

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(isDecimal ? parseFloat(start.toFixed(2)) : Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref} className="font-display text-4xl sm:text-5xl text-[var(--gta-cream)] leading-none">
      {count.toLocaleString()}
      <span className="text-[var(--gta-pink)]">{suffix}</span>
    </span>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const pillarsY = useTransform(scrollYProgress, [0, 1], [24, -24]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative py-28 sm:py-32 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* Chapter Header */}
        <AnimatedSection>
          <div className="mb-14 pb-8 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="gta-eyebrow block mb-3">
                CHAPTER I · THE DOSSIER
              </span>
              <h2 className="gta-section-title">
                ENGINEERING WITH{" "}
                <span className="gta-sunset-text">PURPOSE &amp; SCALE</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
              Transforming complex real-world requirements into intuitive, high-velocity digital solutions.
            </p>
          </div>
        </AnimatedSection>

        {/* Asymmetric 12-Column Editorial Spread */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Narrative & 2x2 Stats Grid (7 cols) */}
          <div className="lg:col-span-7 space-y-8">
            <AnimatedSection delay={0.1} variant="mask">
              <div className="gta-card p-7 sm:p-10">
                <p className="text-xl sm:text-2xl font-semibold text-[var(--gta-pink)] leading-snug mb-6">
                  &ldquo;Clean architecture, zero-compromise reliability, and products built to scale to hundreds of thousands of real users.&rdquo;
                </p>

                <div className="space-y-5 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
                  <p>
                    I&apos;m a results-driven{" "}
                    <span className="text-[var(--gta-cream)] font-semibold">
                      Full-Stack Software Engineer
                    </span>{" "}
                    and{" "}
                    <span className="text-[var(--gta-pink)] font-semibold">
                      CPN-registered professional
                    </span>{" "}
                    based in Lagos, Nigeria. Graduated with a B.Sc. in Computer Software Engineering from{" "}
                    <span className="text-[var(--gta-cream)] font-semibold">
                      Babcock University
                    </span>{" "}
                    with a{" "}
                    <span className="gta-sunset-text font-semibold">
                      3.96 CGPA
                    </span>{" "}
                    (Dean&apos;s List).
                  </p>
                  <p>
                    My expertise spans building resilient frontend experiences in{" "}
                    <span className="text-[var(--gta-cream)] font-medium">
                      React, Next.js, and TypeScript
                    </span>
                    , combined with robust backend APIs on{" "}
                    <span className="text-[var(--gta-cream)] font-medium">
                      Node.js, Express, and PHP
                    </span>
                    . Having developed platforms serving over{" "}
                    <span className="text-[var(--gta-pink)] font-semibold">
                      500,000+ active users
                    </span>
                    , I focus on system reliability, clean code architecture, and AI-accelerated delivery.
                  </p>
                </div>
              </div>
            </AnimatedSection>

            {/* 2x2 Editorial Stats Grid */}
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {stats.map((stat, i) => (
                <AnimatedSection key={stat.label} delay={0.12 + i * 0.06}>
                  <div className="gta-card p-6 h-full flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] tracking-[0.22em] uppercase text-[var(--text-muted)]">
                        Metric 0{i + 1}
                      </span>
                      <span className="text-[var(--gta-pink)]">{stat.icon}</span>
                    </div>
                    <div>
                      <div className="mb-2">
                        <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                      </div>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-snug">
                        {stat.label}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>

          {/* Right Column: Parallax Pillars Stack (5 cols) */}
          <motion.div style={{ y: pillarsY }} className="lg:col-span-5 space-y-5">
            {pillars.map((pillar, i) => (
              <AnimatedSection key={pillar.title} delay={0.15 + i * 0.08}>
                <div className="gta-card p-6 sm:p-7">
                  <div className="flex items-center justify-between mb-4">
                    <span
                      className="font-mono text-xs tracking-[0.22em]"
                      style={{ color: pillar.accent }}
                    >
                      PILLAR {pillar.index}
                    </span>
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.04] border border-[var(--border-subtle)]"
                      style={{ color: pillar.accent }}
                    >
                      {pillar.icon}
                    </div>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl text-[var(--gta-cream)] mb-2.5 tracking-wide">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
