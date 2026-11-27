"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";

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
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`mb-10 ${isCenter ? "text-center mx-auto max-w-3xl" : "max-w-3xl"}`}
    >
      <div
        className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#00A8E1] mb-2.5 ${
          isCenter ? "mx-auto" : ""
        }`}
      >
        <CheckCircle2 className="h-3.5 w-3.5" />
        {eyebrow}
      </div>
      <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-white leading-tight">
        {title} <span className="text-[#00A8E1]">{highlight}</span>
      </h2>
      {subtitle && (
        <p className="mt-3 text-sm sm:text-base text-[#99B0BE] leading-relaxed">{subtitle}</p>
      )}
    </motion.div>
  );
}

export function PageTransitionCurtain() {
  return null;
}
