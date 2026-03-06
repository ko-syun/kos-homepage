"use client";

import { motion, type Variants } from "framer-motion";
import MagneticButton from "./MagneticButton";
import { useLanguage } from "../lib/LanguageContext";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.2,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" },
  },
};

export default function Hero() {
  const { t } = useLanguage();

  const scrollToProjects = () => {
    document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToContact = () => {
    document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="orb-1 absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-20"
          style={{
            background: "radial-gradient(circle, rgba(99,102,241,0.6) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="orb-2 absolute bottom-1/3 right-1/4 w-80 h-80 rounded-full opacity-15"
          style={{
            background: "radial-gradient(circle, rgba(34,211,238,0.6) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="orb-3 absolute top-1/2 right-1/3 w-64 h-64 rounded-full opacity-10"
          style={{
            background: "radial-gradient(circle, rgba(244,114,182,0.6) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        {/* Grid overlay */}
        <div className="grid-pattern absolute inset-0" />
      </div>

      {/* Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 max-w-5xl mx-auto px-6 text-center"
      >
        {/* Badge */}
        <motion.div variants={itemVariants} className="flex justify-center mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 badge-pulse" />
            {t.hero.badge}
          </span>
        </motion.div>

        {/* Name */}
        <motion.div variants={itemVariants} className="mb-4">
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-none">
            <span className="gradient-text">Jun Gu</span>
          </h1>
          <p className="mt-2 text-lg text-zinc-500 font-medium tracking-widest">
            {t.companyName}
          </p>
        </motion.div>

        {/* Tagline */}
        <motion.div variants={itemVariants} className="mb-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-zinc-100 leading-tight">
            {t.hero.tagline1}{" "}
            <span className="gradient-text-accent">{t.hero.tagline2}</span>
          </h2>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={itemVariants}
          className="max-w-xl mx-auto text-zinc-400 text-lg leading-relaxed mb-10"
        >
          {t.hero.description}
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <MagneticButton
            onClick={scrollToProjects}
            className="group px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold rounded-full hover:from-indigo-400 hover:to-violet-500 transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105 text-sm"
          >
            {t.hero.viewProjects}
          </MagneticButton>
          <MagneticButton
            onClick={scrollToContact}
            className="px-8 py-3.5 border border-zinc-700 text-zinc-300 font-semibold rounded-full hover:border-zinc-500 hover:text-white hover:bg-zinc-800/60 transition-all duration-300 text-sm"
          >
            {t.hero.getInTouch}
          </MagneticButton>
        </motion.div>

        {/* Social links */}
        <motion.div
          variants={itemVariants}
          className="mt-12 flex items-center justify-center gap-6"
        >
          <a
            href="https://x.com/kossssss888"
            target="_blank"
            rel="noopener noreferrer"
            className="text-zinc-500 hover:text-zinc-200 transition-colors duration-200 text-sm font-medium link-hover"
          >
            X / Twitter
          </a>
          <span className="w-1 h-1 rounded-full bg-zinc-700" />
          <a
            href="mailto:jun.gu@dokos.dev"
            className="text-zinc-500 hover:text-zinc-200 transition-colors duration-200 text-sm font-medium link-hover"
          >
            jun.gu@dokos.dev
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-zinc-600"
      >
        <span className="text-xs tracking-widest uppercase">{t.hero.scroll}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-zinc-600 to-transparent"
        />
      </motion.div>
    </section>
  );
}
