"use client";

import { useState, FormEvent } from "react";
import AnimatedSection from "./AnimatedSection";
import {
  Send,
  Mail,
  Phone,
  MapPin,
  Loader2,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Contact() {
  const [formState, setFormState] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormState("loading");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setFormState("success");
        setFormData({ name: "", email: "", message: "" });
        setTimeout(() => setFormState("idle"), 4000);
      } else {
        setFormState("error");
        setTimeout(() => setFormState("idle"), 4000);
      }
    } catch {
      setFormState("error");
      setTimeout(() => setFormState("idle"), 4000);
    }
  };

  return (
    <section
      id="contact"
      className="relative py-28 px-6 border-t border-[var(--border-subtle)]"
    >
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="mb-14 pb-8 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="gta-eyebrow block mb-3">
                CHAPTER VII · DIRECT LINE
              </span>
              <h2 className="gta-section-title">
                LET&apos;S <span className="gta-sunset-text">CONNECT</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
              Open to full-time engineering roles, freelance engagements, and high-impact technical collaborations.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Contact Info Rows (5 cols) */}
          <AnimatedSection delay={0.1} className="lg:col-span-5 flex">
            <div className="gta-card p-7 sm:p-8 w-full flex flex-col justify-between">
              <div>
                <h3 className="font-display text-3xl text-[var(--gta-cream)] tracking-wide mb-6">
                  Contact Information
                </h3>

                <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
                  <a
                    href="mailto:eminioluwaakinrinade716@gmail.com"
                    className="py-4 flex items-center gap-4 text-[var(--text-secondary)] hover:text-[var(--gta-cream)] transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--gta-pink)] group-hover:border-[var(--gta-pink)] transition-colors shrink-0">
                      <Mail size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        Email
                      </p>
                      <p className="text-sm font-medium break-all">
                        eminioluwaakinrinade716@gmail.com
                      </p>
                    </div>
                  </a>

                  <a
                    href="tel:+2348111581159"
                    className="py-4 flex items-center gap-4 text-[var(--text-secondary)] hover:text-[var(--gta-cream)] transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--gta-cream)] group-hover:border-[var(--gta-pink)] transition-colors shrink-0">
                      <Phone size={17} />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        Phone
                      </p>
                      <p className="text-sm font-medium">+234 811 158 1159</p>
                    </div>
                  </a>

                  <a
                    href="https://linkedin.com/in/eminioluwa-akinrinade-a544a22b8/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-4 flex items-center gap-4 text-[var(--text-secondary)] hover:text-[var(--gta-cream)] transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--gta-pink)] group-hover:border-[var(--gta-pink)] transition-colors shrink-0">
                      <LinkedinIcon size={17} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        LinkedIn
                      </p>
                      <p className="text-sm font-medium truncate">
                        linkedin.com/in/eminioluwa-akinrinade
                      </p>
                    </div>
                  </a>

                  <div className="py-4 flex items-center gap-4 text-[var(--text-secondary)]">
                    <div className="w-10 h-10 rounded-full flex items-center justify-center bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--gta-peach)] shrink-0">
                      <MapPin size={17} />
                    </div>
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-muted)]">
                        Location
                      </p>
                      <p className="text-sm font-medium">Ikeja, Lagos, Nigeria</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-sm bg-[var(--bg-void)] border border-[var(--border-subtle)]">
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] leading-relaxed">
                  <span className="text-[var(--gta-pink)] font-mono mr-1.5">&gt;</span>
                  I typically respond within 24 hours. Let&apos;s build something remarkable together.
                </p>
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Architectural Contact Form (7 cols) */}
          <AnimatedSection delay={0.18} className="lg:col-span-7 flex">
            <form
              onSubmit={handleSubmit}
              className="gta-card p-7 sm:p-8 w-full flex flex-col justify-between"
            >
              <div>
                <h3 className="font-display text-3xl text-[var(--gta-cream)] tracking-wide mb-6">
                  Send a Message
                </h3>

                <div className="space-y-5">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-2"
                      >
                        Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        className="form-input"
                        placeholder="Your name"
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-2"
                      >
                        Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        className="form-input"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--text-secondary)] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      required
                      rows={5}
                      className="form-input resize-none"
                      placeholder="Tell me about your project or role..."
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={formState === "loading"}
                className="gta-btn-primary w-full mt-6 disabled:opacity-60"
              >
                {formState === "loading" ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    Sending...
                  </>
                ) : formState === "success" ? (
                  <>
                    <CheckCircle2 size={16} />
                    Message Sent!
                  </>
                ) : formState === "error" ? (
                  <>
                    <AlertCircle size={16} />
                    Failed — Try Again
                  </>
                ) : (
                  <>
                    <Send size={15} />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}
