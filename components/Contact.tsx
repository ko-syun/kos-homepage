"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import MagneticButton from "./MagneticButton";
import { useLanguage } from "../lib/LanguageContext";

const twitterIcon = (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.259 5.63 5.905-5.63zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const emailIcon = (
  <svg
    viewBox="0 0 24 24"
    className="w-5 h-5 fill-none stroke-current stroke-2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
);

const githubIcon = (
  <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export default function Contact() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const socials = [
    {
      label: t.contact.socialLabels.twitter,
      handle: "@kossssss888",
      href: "https://x.com/kossssss888",
      icon: twitterIcon,
      color: "hover:text-zinc-100 hover:border-zinc-600",
    },
    {
      label: t.contact.socialLabels.email,
      handle: "jun.gu@dokos.dev",
      href: "mailto:jun.gu@dokos.dev",
      icon: emailIcon,
      color: "hover:text-indigo-300 hover:border-indigo-500/50",
    },
    {
      label: t.contact.socialLabels.github,
      handle: "github.com/ko-syun",
      href: "https://github.com/ko-syun",
      icon: githubIcon,
      color: "hover:text-zinc-100 hover:border-zinc-600",
    },
  ];

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("jun.gu@dokos.dev");
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback: do nothing
    }
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Gradient glow top */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 pointer-events-none"
        style={{
          background: "linear-gradient(to bottom, transparent, rgba(99,102,241,0.5), transparent)",
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <AnimatedSection>
          <span className="text-xs font-semibold tracking-widest uppercase text-indigo-400 mb-4 block">
            {t.contact.label}
          </span>
          <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-4">
            {t.contact.title1}{" "}
            <span className="gradient-text">{t.contact.title2}</span>
          </h2>
          <p className="text-zinc-400 text-lg leading-relaxed mb-12 max-w-lg mx-auto">
            {t.contact.description}
          </p>
        </AnimatedSection>

        {/* Social links */}
        <AnimatedSection delay={0.1}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("mailto") ? undefined : "_blank"}
                rel="noopener noreferrer"
                className={`group flex items-center gap-3 px-5 py-3.5 rounded-xl border border-zinc-800 bg-zinc-900/60 text-zinc-400 transition-all duration-300 ${social.color} hover:bg-zinc-800/60 hover:-translate-y-0.5 hover:shadow-lg min-w-[180px] justify-center`}
              >
                {social.icon}
                <div className="text-left">
                  <p className="text-xs text-zinc-500 leading-none mb-0.5">
                    {social.label}
                  </p>
                  <p className="text-sm font-medium leading-none">
                    {social.handle}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </AnimatedSection>

        {/* Email CTA */}
        <AnimatedSection delay={0.2}>
          <div className="relative inline-flex flex-col items-center">
            <MagneticButton
              onClick={copyEmail}
              className="group flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold rounded-full hover:from-indigo-400 hover:to-violet-500 transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 text-sm"
            >
              <motion.span
                key={copied ? "copied" : "copy"}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
              >
                {copied ? t.contact.copied : t.contact.copyEmail}
              </motion.span>
            </MagneticButton>
            <p className="mt-3 text-xs text-zinc-600">jun.gu@dokos.dev</p>
          </div>
        </AnimatedSection>

        {/* Divider */}
        <AnimatedSection delay={0.3}>
          <div className="mt-20 pt-12 border-t border-zinc-800/60">
            <p className="text-zinc-600 text-sm">
              {t.contact.basedIn} ·{" "}
              <span className="text-zinc-500">{t.contact.available}</span>
            </p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
