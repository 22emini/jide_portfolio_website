"use client";

import { useState } from "react";
import AnimatedSection from "./AnimatedSection";
import {
  Download,
  ExternalLink,
  FileText,
  Copy,
  Sparkles,
  Check,
  BookOpen,
  Briefcase,
  Layers,
  GraduationCap,
} from "lucide-react";

export default function Resume() {
  const [copiedType, setCopiedType] = useState<string | null>(null);

  const handleCopyLink = async (type: "resume" | "cv", filename: string) => {
    const fileUrl = `${window.location.origin}/${filename}`;
    try {
      await navigator.clipboard.writeText(fileUrl);
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2500);
    } catch {
      setCopiedType(type);
      setTimeout(() => setCopiedType(null), 2500);
    }
  };

  const documents = [
    {
      id: "resume" as const,
      eyebrow: "1-PAGE ATS · PDF",
      title: "Professional Resume",
      filename: "Eminioluwa_Akinrinade_Resume.pdf",
      size: "~520 KB",
      format: "PDF (ATS-Optimized)",
      description:
        "Tailored for recruiters and engineering hiring managers. High-density summary of key production builds, tech stack proficiencies, and quantitative impact.",
      highlights: [
        {
          icon: <Briefcase size={15} className="text-[var(--gta-cream)]" />,
          text: "15+ Production Apps & 500K+ Impacted Users",
        },
        {
          icon: <Layers size={15} className="text-[var(--gta-pink)]" />,
          text: "Next.js 15, React 19, TypeScript, Node.js & Databases",
        },
        {
          icon: <Sparkles size={15} className="text-[var(--gta-peach)]" />,
          text: "Fintech pipelines & AI-augmented developer velocity",
        },
        {
          icon: <GraduationCap size={15} className="text-[var(--gta-cream)]" />,
          text: "B.Sc. Graduate (3.96 CGPA · Dean's List)",
        },
      ],
      primaryButtonText: "Download Resume",
      primaryBtnClass: "gta-btn-primary",
    },
    {
      id: "cv" as const,
      eyebrow: "COMPREHENSIVE · PDF",
      title: "Curriculum Vitae (CV)",
      filename: "Eminioluwa_Akinrinade_CV.pdf",
      size: "~500 KB",
      format: "Complete Academic & Technical CV",
      description:
        "In-depth documentation of academic research, full project specifications, professional certifications, leadership, and professional council memberships.",
      highlights: [
        {
          icon: <GraduationCap size={15} className="text-[var(--gta-pink)]" />,
          text: "B.Sc. Software Engineering · Babcock University",
        },
        {
          icon: <BookOpen size={15} className="text-[var(--gta-cream)]" />,
          text: "CPN-Registered Professional & BUCC Member",
        },
        {
          icon: <Layers size={15} className="text-[var(--gta-peach)]" />,
          text: "End-to-end architectural systems & API designs",
        },
        {
          icon: <Sparkles size={15} className="text-[var(--gta-pink)]" />,
          text: "Complete certifications, awards & technical milestones",
        },
      ],
      primaryButtonText: "Download CV",
      primaryBtnClass: "gta-btn-pink",
    },
  ];

  return (
    <section
      id="resume"
      className="relative py-28 px-6 border-t border-[var(--border-subtle)] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="mb-14 pb-8 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="gta-eyebrow block mb-3">
                CHAPTER VI · OFFICIAL DOWNLOADS
              </span>
              <h2 className="gta-section-title">
                RESUME &amp;{" "}
                <span className="gta-sunset-text">CURRICULUM VITAE</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
              Choose the format that fits your review process — the ATS-optimized 1-page Resume or the full Curriculum Vitae.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {documents.map((doc, index) => (
            <AnimatedSection key={doc.id} delay={0.1 + index * 0.1} className="flex">
              <div className="gta-card p-7 sm:p-9 w-full flex flex-col justify-between">
                <div>
                  {/* Press-Kit Metadata Header */}
                  <div className="flex items-center justify-between gap-3 pb-5 border-b border-[var(--border-subtle)] mb-6">
                    <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--gta-pink)]">
                      {doc.eyebrow}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-muted)] truncate max-w-[180px] sm:max-w-[240px]">
                      {doc.filename}
                    </span>
                  </div>

                  {/* Title Block */}
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--gta-cream)] shrink-0">
                      <FileText size={20} />
                    </div>
                    <div>
                      <h3 className="font-display text-3xl text-[var(--gta-cream)] tracking-wide">
                        {doc.title}
                      </h3>
                      <p className="font-mono text-xs text-[var(--text-muted)]">
                        {doc.size} · {doc.format}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm text-[var(--text-secondary)] leading-relaxed mb-6">
                    {doc.description}
                  </p>

                  {/* Highlights List */}
                  <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] mb-8">
                    {doc.highlights.map((item, i) => (
                      <div
                        key={i}
                        className="py-3 flex items-center gap-3 text-xs sm:text-sm text-[var(--text-secondary)]"
                      >
                        <div className="shrink-0">{item.icon}</div>
                        <span>{item.text}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Rockstar Pill Actions */}
                <div className="space-y-3">
                  <a
                    href={`/${doc.filename}`}
                    download={doc.filename}
                    className={`${doc.primaryBtnClass} w-full`}
                  >
                    <Download size={15} />
                    {doc.primaryButtonText} (PDF)
                  </a>

                  <div className="grid grid-cols-2 gap-3">
                    <a
                      href={`/${doc.filename}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gta-btn-secondary py-2.5! px-4! text-xs!"
                    >
                      <ExternalLink size={13} />
                      Preview PDF
                    </a>

                    <button
                      onClick={() => handleCopyLink(doc.id, doc.filename)}
                      type="button"
                      className="gta-btn-secondary py-2.5! px-4! text-xs!"
                    >
                      {copiedType === doc.id ? (
                        <>
                          <Check size={13} className="text-emerald-400" />
                          <span className="text-emerald-400">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy size={13} />
                          <span>Copy Link</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Bottom Editorial Note */}
        <AnimatedSection delay={0.25}>
          <div className="mt-10 p-5 rounded-sm bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
              <span className="text-xs sm:text-sm text-[var(--text-secondary)]">
                Both documents are continuously updated with active production deployments and verified credentials.
              </span>
            </div>
            <a
              href="#contact"
              className="font-mono text-xs uppercase tracking-[0.16em] text-[var(--gta-pink)] hover:text-[var(--gta-cream)] whitespace-nowrap transition-colors"
            >
              Request Custom Deck &rarr;
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
