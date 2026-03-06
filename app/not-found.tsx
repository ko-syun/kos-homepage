"use client";

import { motion, type Variants } from "framer-motion";
import Link from "next/link";

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="orb-1 absolute top-1/3 left-1/4 w-80 h-80 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(99,102,241,0.25) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div
          className="orb-2 absolute bottom-1/3 right-1/4 w-64 h-64 rounded-full"
          style={{
            background: "radial-gradient(circle, rgba(244,114,182,0.2) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
        <div className="grid-pattern absolute inset-0 opacity-50" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-6"
      >
        {/* 404 number */}
        <motion.div variants={itemVariants} className="relative mb-6">
          <span className="text-[10rem] sm:text-[14rem] font-black leading-none tracking-tighter gradient-text select-none">
            404
          </span>
          <motion.div
            className="absolute inset-0 text-[10rem] sm:text-[14rem] font-black leading-none tracking-tighter text-indigo-500/10 select-none blur-sm"
            animate={{ opacity: [0.3, 0.6, 0.3] }}
            transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          >
            404
          </motion.div>
        </motion.div>

        {/* Message */}
        <motion.h1
          variants={itemVariants}
          className="text-2xl sm:text-3xl font-bold text-white mb-3"
        >
          You found the void.
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-zinc-400 text-lg mb-10 max-w-sm mx-auto"
        >
          This page doesn&apos;t exist. Maybe it ships in the next version.
        </motion.p>

        <motion.div variants={itemVariants}>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-violet-600 text-white font-semibold rounded-full hover:from-indigo-400 hover:to-violet-500 transition-all duration-300 shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 hover:scale-105 text-sm"
          >
            ← Back to Home
          </Link>
        </motion.div>

        {/* Easter egg */}
        <motion.p
          variants={itemVariants}
          className="mt-16 text-zinc-700 text-xs font-mono"
        >
          Error: PAGE_NOT_FOUND · dokos.dev
        </motion.p>
      </motion.div>
    </div>
  );
}
