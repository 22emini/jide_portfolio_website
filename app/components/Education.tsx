"use client";

import AnimatedSection from "./AnimatedSection";
import { GraduationCap, Award, BookOpen, ExternalLink } from "lucide-react";

const certifications: {
  title: string;
  detail?: string;
  link?: string;
  status: string;
  tone: "cream" | "pink" | "peach";
}[] = [
  {
    title: "GMCPN — Computer Professionals Registration Council of Nigeria (CPN)",
    detail: "Credential ID: GM/003695/2026",
    status: "Jul 2026",
    tone: "cream",
  },
  {
    title: "Introduction to JavaScript — SoloLearn",
    detail: "Credential ID: CC-4FMTNPCT",
    link: "https://www.sololearn.com/certificates/CC-4FMTNPCT",
    status: "Aug 2026",
    tone: "pink",
  },
  {
    title: "Prompt Engineering — SoloLearn",
    detail: "Credential ID: CC-E62FC9XX",
    link: "https://www.sololearn.com/certificates/CC-E62FC9XX",
    status: "Aug 2026",
    tone: "pink",
  },
  {
    title: "Certificate of Completion — New Horizons (A+ Hardware & Operating Client Systems)",
    detail: "Credential ID: 0135931",
    status: "Jul 2026",
    tone: "cream",
  },
  {
    title: "Machine Learning for Beginners — SoloLearn",
    status: "Nov 2025",
    tone: "pink",
  },
  {
    title: "GitHub Verified Developer — 38+ contributions",
    status: "Active",
    tone: "cream",
  },
  {
    title: "AWS Cloud Practitioner",
    status: "In Progress",
    tone: "peach",
  },
  {
    title: "700+ LinkedIn Connections in Tech",
    status: "Growing",
    tone: "pink",
  },
];

const toneStyles = {
  cream: "text-[var(--gta-cream)] border-[rgba(255,249,203,0.28)] bg-[rgba(255,249,203,0.06)]",
  pink: "text-[var(--gta-pink)] border-[rgba(255,176,196,0.3)] bg-[rgba(255,176,196,0.08)]",
  peach: "text-[var(--gta-peach)] border-[rgba(255,158,125,0.3)] bg-[rgba(255,158,125,0.08)]",
};

export default function Education() {
  return (
    <section
      id="education"
      className="relative py-28 px-6 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="mb-14 pb-8 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="gta-eyebrow block mb-3">
                CHAPTER V · CREDENTIALS
              </span>
              <h2 className="gta-section-title">
                EDUCATION &amp; <span className="gta-sunset-text">RECOGNITION</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
              Formal academic grounding in software engineering paired with industry registrations and verified certifications.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Featured Babcock University Academic Dossier (5 cols) */}
          <AnimatedSection delay={0.1} className="lg:col-span-5">
            <div className="gta-card p-7 sm:p-9 bg-gradient-to-br from-[#1d162c] via-[var(--bg-elevated)] to-[#171722]">
              <div className="flex items-center justify-between mb-6">
                <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--gta-pink)]">
                  Academic Dossier
                </span>
                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--gta-cream)]">
                  <GraduationCap size={20} />
                </div>
              </div>

              <h3 className="font-display text-3xl sm:text-4xl text-[var(--gta-cream)] tracking-wide mb-2">
                B.Sc. Computer Software Engineering
              </h3>
              <p className="text-base font-medium text-[var(--gta-pink)] mb-1">
                Babcock University, Ilishan-Remo, Nigeria
              </p>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[var(--text-muted)] mb-8">
                Graduated · Class of 2026
              </p>

              {/* Featured CGPA Monument Block */}
              <div className="p-5 rounded-sm bg-[var(--bg-void)] border border-[var(--border-subtle)] mb-6">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--text-muted)] block mb-1">
                  Cumulative Grade Point Average
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="font-display text-5xl sm:text-6xl gta-sunset-text leading-none">
                    3.96
                  </span>
                  <span className="font-mono text-sm text-[var(--text-secondary)]">
                    / 5.0
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--gta-cream)]">
                  <Award size={13} className="text-[var(--gta-pink)]" />
                  Second Class Upper
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--gta-cream)]">
                  Dean&apos;s List
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--gta-cream)]">
                  <BookOpen size={13} className="text-[var(--gta-pink)]" />
                  BUCC Member
                </span>
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Hairline-Divided Certifications Ledger (7 cols) */}
          <AnimatedSection delay={0.18} className="lg:col-span-7">
            <div className="gta-card divide-y divide-[var(--border-subtle)]">
              <div className="px-6 sm:px-8 py-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Award size={18} className="text-[var(--gta-pink)]" />
                  <h3 className="font-display text-2xl text-[var(--gta-cream)] tracking-wide">
                    Certifications &amp; Recognition
                  </h3>
                </div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                  {certifications.length} Entries
                </span>
              </div>

              {certifications.map((cert, i) => (
                <div
                  key={cert.title}
                  className="px-6 sm:px-8 py-4.5 flex items-start justify-between gap-4 hover:bg-white/[0.02] transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <span className="font-mono text-xs text-[var(--text-muted)] pt-0.5 shrink-0">
                      0{i + 1}
                    </span>
                    <div>
                      <p className="text-sm sm:text-base text-[var(--text-primary)] leading-snug">
                        {cert.title}
                      </p>
                      {cert.detail && (
                        <p className="text-xs font-mono text-[var(--text-muted)] mt-1">
                          {cert.detail}
                          {cert.link && (
                            <>
                              {" · "}
                              <a
                                href={cert.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 text-[var(--gta-pink)] hover:text-[var(--gta-cream)] transition-colors"
                              >
                                Verify
                                <ExternalLink size={10} />
                              </a>
                            </>
                          )}
                        </p>
                      )}
                    </div>
                  </div>

                  <span
                    className={`text-[11px] font-mono uppercase tracking-[0.12em] px-3 py-1 rounded-full border whitespace-nowrap shrink-0 ${toneStyles[cert.tone]}`}
                  >
                    {cert.status}
                  </span>
                </div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
