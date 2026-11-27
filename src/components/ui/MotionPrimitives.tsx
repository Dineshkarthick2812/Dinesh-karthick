"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  highlight: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  title,
  highlight,
  subtitle,
  align = "left",
}: SectionHeaderProps) {
  const prefersReducedMotion = useReducedMotion();
  const isCenter = align === "center";

  return (
    <motion.div
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-12 ${isCenter ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}`}
    >
      <div
        className={`inline-flex items-center gap-2 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-1 text-xs font-mono uppercase tracking-[0.2em] text-cyan-300 mb-4 ${
          isCenter ? "mx-auto" : ""
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
        {eyebrow}
      </div>
      <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight text-white leading-tight">
        {title} <span className="text-gradient-tech">{highlight}</span>
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg text-slate-300/90 leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}

/**
 * Subtle cinematic boot sweep on initial page mount (non-blocking, reduced-motion safe).
 */
export function PageTransitionCurtain() {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) return null;

  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed inset-0 z-[100] flex items-center justify-center bg-obsidian"
    >
      <motion.div
        initial={{ scale: 0.92, opacity: 0.9 }}
        animate={{ scale: 1.08, opacity: 0 }}
        transition={{ duration: 0.65, ease: "easeOut" }}
        className="flex flex-col items-center gap-3"
      >
        <div className="h-10 w-10 rounded-xl border border-cyan-400/50 bg-cyan-500/10 flex items-center justify-center shadow-neon-cyan">
          <span className="font-display text-sm font-bold text-cyan-300">DK</span>
        </div>
        <span className="font-mono text-[11px] uppercase tracking-[0.28em] text-cyan-300/80">
          Initializing Silicon Core
        </span>
      </motion.div>
    </motion.div>
  );
}
