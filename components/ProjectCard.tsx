"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

interface ProjectCardProps {
  title: string;
  titleJa?: string;
  description: string;
  tech: string[];
  category: string;
  status: "released" | "live" | "coming-soon";
  statusLabel: string;
  link?: string;
  imagePlaceholder?: string;
  imageComment?: string;
  imageSrc?: string;
  accentColor?: "indigo" | "cyan" | "violet" | "pink";
  isComingSoon?: boolean;
  index: number;
}

const accentMap = {
  indigo: {
    badge: "bg-indigo-500/15 text-indigo-300 border-indigo-500/25",
    glow: "rgba(99,102,241,0.15)",
    border: "hover:border-indigo-500/40",
    dot: "bg-indigo-400",
    gradient: "from-indigo-500/10 to-violet-500/5",
    tech: "bg-indigo-500/10 text-indigo-300 border-indigo-500/20",
  },
  cyan: {
    badge: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25",
    glow: "rgba(34,211,238,0.12)",
    border: "hover:border-cyan-500/40",
    dot: "bg-cyan-400",
    gradient: "from-cyan-500/10 to-indigo-500/5",
    tech: "bg-cyan-500/10 text-cyan-300 border-cyan-500/20",
  },
  violet: {
    badge: "bg-violet-500/15 text-violet-300 border-violet-500/25",
    glow: "rgba(139,92,246,0.15)",
    border: "hover:border-violet-500/40",
    dot: "bg-violet-400",
    gradient: "from-violet-500/10 to-pink-500/5",
    tech: "bg-violet-500/10 text-violet-300 border-violet-500/20",
  },
  pink: {
    badge: "bg-pink-500/15 text-pink-300 border-pink-500/25",
    glow: "rgba(244,114,182,0.12)",
    border: "hover:border-pink-500/40",
    dot: "bg-pink-400",
    gradient: "from-pink-500/10 to-violet-500/5",
    tech: "bg-pink-500/10 text-pink-300 border-pink-500/20",
  },
};

export default function ProjectCard({
  title,
  titleJa,
  description,
  tech,
  category,
  status,
  statusLabel,
  link,
  imagePlaceholder,
  imageSrc,
  accentColor = "indigo",
  isComingSoon = false,
  index,
}: ProjectCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const accent = accentMap[accentColor];

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [8, -8]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{
        duration: 0.6,
        delay: index * 0.1,
        ease: "easeOut",
      }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`card-shine group relative rounded-2xl border border-zinc-800 bg-zinc-900/60 ${accent.border} transition-all duration-300 overflow-hidden ${
          isComingSoon ? "opacity-70" : ""
        }`}
      >
        {/* Glow on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${accent.glow}, transparent 70%)`,
          }}
        />

        {/* Image area */}
        <div
          className={`relative h-48 bg-gradient-to-br ${accent.gradient} border-b border-zinc-800 flex items-center justify-center overflow-hidden`}
          style={{ transform: "translateZ(20px)" }}
        >
          {imageSrc ? (
            <img
              src={imageSrc}
              alt={title}
              className="absolute inset-0 w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
            />
          ) : (
            <div className="text-center opacity-40">
              <div className="text-5xl mb-2">{imagePlaceholder}</div>
              <p className="text-xs text-zinc-500">{statusLabel}</p>
            </div>
          )}

          {/* Status badge */}
          <div className="absolute top-4 right-4">
            {status === "coming-soon" ? (
              <span
                className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border badge-pulse ${accent.badge}`}
              >
                <span className={`w-1.5 h-1.5 rounded-full ${accent.dot}`} />
                {statusLabel}
              </span>
            ) : status === "released" ? (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border bg-green-500/15 text-green-300 border-green-500/25">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                {statusLabel}
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border bg-blue-500/15 text-blue-300 border-blue-500/25">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400" />
                {statusLabel}
              </span>
            )}
          </div>

          {/* Category */}
          <div className="absolute top-4 left-4">
            <span className="text-xs text-zinc-500 font-medium">{category}</span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6" style={{ transform: "translateZ(10px)" }}>
          <div className="flex items-start justify-between gap-3 mb-3">
            <div>
              <h3 className="text-xl font-bold text-white group-hover:text-zinc-100 transition-colors">
                {title}
              </h3>
              {titleJa && (
                <p className="text-sm text-zinc-500 mt-0.5">{titleJa}</p>
              )}
            </div>
            {link && !isComingSoon && (
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className={`flex-shrink-0 w-8 h-8 rounded-lg border ${accent.badge} flex items-center justify-center text-sm hover:scale-110 transition-transform duration-200`}
                onClick={(e) => e.stopPropagation()}
              >
                ↗
              </a>
            )}
          </div>

          <p className="text-zinc-400 text-sm leading-relaxed mb-5">
            {description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-1.5">
            {tech.map((t) => (
              <span
                key={t}
                className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${accent.tech}`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Bottom hover line */}
        <div
          className={`absolute bottom-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r ${
            accentColor === "indigo"
              ? "from-indigo-500 via-violet-500 to-transparent"
              : accentColor === "cyan"
              ? "from-cyan-500 via-indigo-500 to-transparent"
              : accentColor === "violet"
              ? "from-violet-500 via-pink-500 to-transparent"
              : "from-pink-500 via-violet-500 to-transparent"
          }`}
        />
      </motion.div>
    </motion.div>
  );
}
