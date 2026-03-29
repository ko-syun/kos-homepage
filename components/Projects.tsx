"use client";

import AnimatedSection from "./AnimatedSection";
import ProjectCard from "./ProjectCard";
import { useLanguage } from "../lib/LanguageContext";

export default function Projects() {
  const { t } = useLanguage();
  const p = t.projects;

  const projects = [
    {
      title: "Atsusamu",
      titleJa: "あつさむ",
      description: p.items.atsusamu.description,
      tech: ["React Native", "Expo", "TypeScript", "Firebase"],
      category: p.items.atsusamu.category,
      status: "released" as const,
      statusLabel: p.statusLabels.released,
      link: "https://apps.apple.com/jp/app/%E3%81%82%E3%81%A4%E3%81%95%E3%82%80/id6758752165",
      imagePlaceholder: "☀️",
      imageSrc: "/images/projects/atsusamu.png",
      accentColor: "indigo" as const,
    },
    {
      title: "Thought Articulator",
      titleJa: undefined,
      description: p.items.thoughtArticulator.description,
      tech: ["Web App", "AI"],
      category: p.items.thoughtArticulator.category,
      status: "live" as const,
      statusLabel: p.statusLabels.live,
      link: "https://thoughtartic.xyz/",
      imagePlaceholder: "💭",
      imageSrc: "/images/projects/thoughtartic.jpg",
      accentColor: "cyan" as const,
    },
    {
      title: "Japan Seasons API",
      titleJa: undefined,
      description: p.items.japanSeasons.description,
      tech: ["Cloudflare Workers", "Hono", "D1", "MCP", "Stripe"],
      category: p.items.japanSeasons.category,
      status: "live" as const,
      statusLabel: p.statusLabels.live,
      link: "https://jpseasons.dokos.dev",
      imagePlaceholder: "🌸",
      accentColor: "indigo" as const,
    },
    {
      title: "Nemuke",
      titleJa: undefined,
      description: p.items.nemuke.description,
      tech: [],
      category: p.items.nemuke.category,
      status: "coming-soon" as const,
      statusLabel: p.statusLabels.comingSoon,
      link: undefined,
      imagePlaceholder: "🌙",
      accentColor: "violet" as const,
      isComingSoon: true,
    },
  ];

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(99,102,241,0.08), transparent)",
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Section header */}
        <AnimatedSection className="text-center mb-16">
          <span className="text-xs font-semibold tracking-widest uppercase text-indigo-400 mb-4 block">
            {p.label}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            {p.title1}{" "}
            <span className="gradient-text">{p.title2}</span>
          </h2>
          <p className="max-w-lg mx-auto text-zinc-400 text-lg">
            {p.description}
          </p>
        </AnimatedSection>

        {/* Project grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} {...project} index={i} />
          ))}
        </div>

        {/* Bottom note */}
        <AnimatedSection delay={0.3} className="text-center mt-12">
          <p className="text-zinc-600 text-sm">
            {p.githubBefore}{" "}
            <a
              href="#"
              className="text-zinc-400 hover:text-zinc-200 transition-colors link-hover"
            >
              GitHub ↗
            </a>
            {p.githubAfter && <> {p.githubAfter}</>}
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
