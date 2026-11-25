"use client";

import AnimatedSection from "./AnimatedSection";
import { Briefcase, MapPin, Calendar } from "lucide-react";

const bullets = [
  {
    index: "01",
    label: "Frontend & Velocity",
    text: "Built 15+ production-ready apps using React.js, Next.js 14, TypeScript — achieving 40% faster load times",
  },
  {
    index: "02",
    label: "API Architecture",
    text: "Designed RESTful APIs & microservices on Node.js supporting 50+ concurrent users with 99.5% uptime",
  },
  {
    index: "03",
    label: "AI Workflows",
    text: "Used Claude AI + Cursor IDE to accelerate development velocity by 35%",
  },
  {
    index: "04",
    label: "Database Tuning",
    text: "Optimized MySQL & MongoDB queries — 45% faster execution times",
  },
  {
    index: "05",
    label: "Mentorship",
    text: "Mentored 3 junior developers, improving team productivity by 25%",
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative py-28 px-6 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="mb-14 pb-8 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="gta-eyebrow block mb-3">
                CHAPTER III · TRACK RECORD
              </span>
              <h2 className="gta-section-title">
                WORK <span className="gta-sunset-text">EXPERIENCE</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
              Delivering production web platforms, resilient APIs, and measurable engineering performance gains.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Role Dossier Card (5 cols) */}
          <AnimatedSection delay={0.1} className="lg:col-span-5">
            <div className="gta-card p-7 sm:p-8 bg-gradient-to-br from-[#1b1528] via-[var(--bg-elevated)] to-[#171722]">
              <div className="flex items-center justify-between mb-6">
                <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-[var(--border-subtle)] font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--gta-pink)]">
                  Role 01
                </span>
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--gta-cream)]">
                  <Briefcase size={18} />
                </div>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl text-[var(--gta-cream)] tracking-wide mb-2">
                Software Engineer Intern
              </h3>
              <p className="text-base font-semibold text-[var(--gta-pink)] mb-6">
                BillyRonks Global Ltd
              </p>

              <div className="space-y-3 pt-5 border-t border-[var(--border-subtle)] text-xs font-mono uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                <div className="flex items-center gap-2.5">
                  <Calendar size={14} className="text-[var(--gta-pink)]" />
                  <span>July 2024 – November 2025</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin size={14} className="text-[var(--gta-pink)]" />
                  <span>Lagos · Hybrid</span>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right Impact Rows (7 cols) */}
          <AnimatedSection delay={0.18} className="lg:col-span-7">
            <div className="gta-card divide-y divide-[var(--border-subtle)]">
              {bullets.map((item) => (
                <div
                  key={item.index}
                  className="p-6 sm:px-8 flex flex-col sm:flex-row sm:items-baseline gap-3 sm:gap-6 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-center gap-3 shrink-0 sm:w-44">
                    <span className="font-mono text-xs tracking-[0.2em] text-[var(--gta-pink)]">
                      {item.index}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--text-muted)]">
                      {item.label}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
