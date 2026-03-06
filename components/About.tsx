"use client";

import AnimatedSection from "./AnimatedSection";
import { useLanguage } from "../lib/LanguageContext";

const TECH_BADGES = [
  "AI Agents",
  "LLM / RAG",
  "TypeScript",
  "React Native",
  "Next.js",
  "Python",
  "Firebase",
  "Expo",
];

const CARD_COLORS = ["indigo", "cyan", "violet"] as const;
type CardColor = (typeof CARD_COLORS)[number];

const CARD_ICONS = ["◈", "◎", "◉"] as const;

export default function About() {
  const { t } = useLanguage();

  const highlights = [
    {
      label: t.about.highlights.focusLabel,
      value: t.about.highlights.focusValue,
      icon: CARD_ICONS[0],
      color: CARD_COLORS[0],
    },
    {
      label: t.about.highlights.locationLabel,
      value: t.about.highlights.locationValue,
      icon: CARD_ICONS[1],
      color: CARD_COLORS[1],
    },
    {
      label: t.about.highlights.statusLabel,
      value: t.about.highlights.statusValue,
      icon: CARD_ICONS[2],
      color: CARD_COLORS[2],
    },
  ];

  return (
    <section id="about" className="py-32 relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 dot-pattern opacity-50" />

      <div className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <AnimatedSection>
              <span className="text-xs font-semibold tracking-widest uppercase text-indigo-400 mb-4 block">
                {t.about.label}
              </span>
              <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
                {t.about.title1}{" "}
                <span className="gradient-text-accent">{t.about.title2}</span>
              </h2>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <p className="text-zinc-400 text-lg leading-relaxed mb-4">
                {t.about.p1}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <p className="text-zinc-400 text-lg leading-relaxed mb-6">
                {t.about.p2}
              </p>
            </AnimatedSection>

            <AnimatedSection delay={0.3}>
              <div className="flex flex-wrap gap-2">
                {TECH_BADGES.map((tech) => (
                  <span key={tech} className="tech-badge">
                    {tech}
                  </span>
                ))}
              </div>
            </AnimatedSection>
          </div>

          {/* Right: Highlight cards */}
          <div className="flex flex-col gap-4">
            {highlights.map((item, i) => (
              <AnimatedSection key={item.label} delay={0.1 + i * 0.1} direction="right">
                <div className="group relative flex items-center gap-5 p-5 rounded-2xl border border-zinc-800 bg-zinc-900/50 hover:border-zinc-700 hover:bg-zinc-900/80 transition-all duration-300 cursor-default">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 ${
                      item.color === "indigo"
                        ? "bg-indigo-500/15 text-indigo-400"
                        : item.color === "cyan"
                        ? "bg-cyan-500/15 text-cyan-400"
                        : "bg-violet-500/15 text-violet-400"
                    }`}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p className="text-xs text-zinc-500 uppercase tracking-wider font-medium mb-1">
                      {item.label}
                    </p>
                    <p className="text-xl font-semibold text-zinc-100">
                      {item.value}
                    </p>
                  </div>
                  {/* Hover glow line */}
                  <div
                    className={`absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-0 group-hover:h-1/2 rounded-full transition-all duration-300 ${
                      item.color === "indigo"
                        ? "bg-indigo-500"
                        : item.color === "cyan"
                        ? "bg-cyan-500"
                        : "bg-violet-500"
                    }`}
                  />
                </div>
              </AnimatedSection>
            ))}

            {/* KoS LLC card */}
            <AnimatedSection delay={0.4} direction="right">
              <div className="relative p-5 rounded-2xl border border-indigo-500/20 bg-gradient-to-br from-indigo-500/5 to-violet-500/5 overflow-hidden">
                <div
                  className="absolute inset-0 opacity-30"
                  style={{
                    background:
                      "radial-gradient(circle at top left, rgba(99,102,241,0.15), transparent 60%)",
                  }}
                />
                <p className="relative text-xs text-indigo-400 uppercase tracking-wider font-medium mb-1">
                  {t.about.companyLabel}
                </p>
                <p className="relative text-2xl font-bold text-white">
                  合同会社ＫｏＳ
                </p>
                <p className="relative text-sm text-zinc-400 mt-1">
                  {t.about.companySubtitle}
                </p>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </div>
    </section>
  );
}
