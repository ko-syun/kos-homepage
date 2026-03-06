"use client";

import AnimatedSection from "./AnimatedSection";
import ProjectCard from "./ProjectCard";

// Screenshot path reference:
// /Users/gujun/clawd/weather-app/screenshots/appstore/01_home_top.png

const projects = [
  {
    title: "Atsusamu",
    titleJa: "あつさむ",
    description:
      "A weather app that suggests daily outfits based on feels-like temperature and your personal cold/heat sensitivity. Uses AI to learn your preferences over time.",
    tech: ["React Native", "Expo", "TypeScript", "Firebase"],
    category: "Weather / Lifestyle",
    status: "released" as const,
    statusLabel: "App Store",
    link: undefined,
    imagePlaceholder: "☀️",
    imageComment: "// Screenshot: /Users/gujun/clawd/weather-app/screenshots/appstore/01_home_top.png",
    accentColor: "indigo" as const,
  },
  {
    title: "Thought Articulator",
    titleJa: undefined,
    description:
      "An AI-powered journaling app that helps you articulate your thoughts clearly through conversational prompts. Think better. Write better.",
    tech: ["Web App", "AI"],
    category: "Productivity / AI",
    status: "live" as const,
    statusLabel: "Live",
    link: "https://thoughtartic.xyz/",
    imagePlaceholder: "💭",
    accentColor: "cyan" as const,
  },
  {
    title: "Nemuke",
    titleJa: undefined,
    description: "Something new is in the works. Stay tuned.",
    tech: [],
    category: "Coming Soon",
    status: "coming-soon" as const,
    statusLabel: "Coming Soon",
    link: undefined,
    imagePlaceholder: "🌙",
    accentColor: "violet" as const,
    isComingSoon: true,
  },
];

export default function Projects() {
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
            Projects
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            Things I&apos;ve{" "}
            <span className="gradient-text">built.</span>
          </h2>
          <p className="max-w-lg mx-auto text-zinc-400 text-lg">
            From weather apps to AI journaling tools — real products shipped to
            real users.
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
            More projects on{" "}
            <a
              href="#"
              className="text-zinc-400 hover:text-zinc-200 transition-colors link-hover"
            >
              GitHub ↗
            </a>
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}
