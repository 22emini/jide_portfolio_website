"use client";

import AnimatedSection from "./AnimatedSection";
import {
  Code2,
  Server,
  Database,
  Smartphone,
  Cloud,
  BrainCircuit,
  Wrench,
  Bug,
} from "lucide-react";

const skillGroups = [
  {
    index: "01",
    title: "Frontend Engineering",
    icon: <Code2 size={18} />,
    skills: ["React.js", "Next.js 15", "TypeScript", "Tailwind CSS", "Framer Motion", "Material-UI", "HTML5/CSS3"],
  },
  {
    index: "02",
    title: "Backend & APIs",
    icon: <Server size={18} />,
    skills: ["C# / ASP.NET Core", "Node.js", "Express.js", "RESTful APIs", "GraphQL", "PHP", "Laravel", "FastAPI"],
  },
  {
    index: "03",
    title: "Databases & Storage",
    icon: <Database size={18} />,
    skills: ["PostgreSQL", "MongoDB", "MySQL", "Oracle DB", "Redis", "Prisma ORM"],
  },
  {
    index: "04",
    title: "Mobile Development",
    icon: <Smartphone size={18} />,
    skills: ["React Native", "Expo", "iOS/Android", "Native Device APIs", "Mobile UI/UX"],
  },
  {
    index: "05",
    title: "DevOps & Cloud",
    icon: <Cloud size={18} />,
    skills: ["Vercel", "Docker", "CI/CD Pipelines", "Git / GitHub", "Linux System Admin"],
  },
  {
    index: "06",
    title: "AI & Modern Tooling",
    icon: <BrainCircuit size={18} />,
    skills: ["Google Gemini API", "Claude 3.7 API", "OpenAI APIs", "Socket.IO", "Cursor IDE", "GitHub Copilot", "Prompt Engineering"],
  },
  {
    index: "07",
    title: "QA & Software Testing",
    icon: <Bug size={18} />,
    skills: ["Unit & Integration Testing", "xUnit / Moq", "Jest", "Postman API Testing", "Test Case Design", "Bug Reporting", "Regression Testing", "Software Quality Assurance"],
  },
  {
    index: "08",
    title: "Workflow & Security",
    icon: <Wrench size={18} />,
    skills: ["Agile/Scrum", "Jira", "API Security", "PCI-DSS Compliance (basics)"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="relative py-28 px-6 border-t border-[var(--border-subtle)]">
      <div className="max-w-7xl mx-auto">
        <AnimatedSection>
          <div className="mb-14 pb-8 border-b border-[var(--border-subtle)] flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <span className="gta-eyebrow block mb-3">
                CHAPTER II · CAPABILITIES
              </span>
              <h2 className="gta-section-title">
                TECHNICAL <span className="gta-sunset-text">ARSENAL</span>
              </h2>
            </div>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] max-w-md leading-relaxed">
              A robust repertoire of languages, modern frameworks, and AI workflows leveraged to craft resilient software.
            </p>
          </div>
        </AnimatedSection>

        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-5">
          {skillGroups.map((group, i) => (
            <AnimatedSection key={group.title} delay={i * 0.05}>
              <div className="gta-card p-6 h-full flex flex-col justify-between group">
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-mono text-xs tracking-[0.2em] text-[var(--gta-pink)]">
                      {group.index}
                    </span>
                    <div className="w-9 h-9 rounded-full flex items-center justify-center bg-white/[0.04] border border-[var(--border-subtle)] text-[var(--gta-cream)] group-hover:border-[var(--gta-pink)] group-hover:text-[var(--gta-pink)] transition-colors">
                      {group.icon}
                    </div>
                  </div>

                  <h3 className="font-display text-2xl text-[var(--gta-cream)] tracking-wide mb-4">
                    {group.title}
                  </h3>

                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 rounded-sm text-xs font-medium bg-white/[0.03] border border-[var(--border-subtle)] text-[var(--text-secondary)] group-hover:border-white/15 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}
