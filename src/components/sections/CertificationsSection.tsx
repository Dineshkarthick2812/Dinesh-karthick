"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  ShieldCheck,
  X,
} from "lucide-react";
import { CERTIFICATES, PROFILE, type CertificateItem } from "@/data/portfolioData";
import { ACCENT_THEME } from "@/components/ui/AccentStyles";
import { SectionHeader } from "@/components/ui/MotionPrimitives";

const CERT_CATEGORIES: Array<"All" | CertificateItem["category"]> = [
  "All",
  "Cloud & Innovation",
  "Competitions & Leadership",
  "Industrial Training",
  "Technical Workshops",
];

/**
 * Renders a crisp high-resolution digital certificate preview inside the card or fullscreen lightbox,
 * or displays an actual scanned certificate image when `cert.imageUrl` is supplied.
 */
function CertificateVisual({
  cert,
  large = false,
}: {
  cert: CertificateItem;
  large?: boolean;
}) {
  const theme = ACCENT_THEME[cert.accent];

  if (cert.imageUrl) {
    return (
      <img
        src={cert.imageUrl}
        alt={`${cert.title} certificate`}
        className={`w-full object-contain rounded-xl ${large ? "max-h-[68vh]" : "h-44"}`}
      />
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border ${theme.border} bg-gradient-to-br from-[#0a132c] via-[#070d20] to-[#0b1024] ${
        large ? "p-8 sm:p-12" : "p-5"
      }`}
    >
      {/* Subtle circuit corner lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full blur-2xl opacity-30"
        style={{ background: theme.hex }}
      />

      <div className="relative z-10 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className={`flex h-8 w-8 items-center justify-center rounded-lg border ${theme.badge}`}>
              <ShieldCheck className="h-4 w-4" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400">
              {cert.credentialId}
            </span>
          </div>
          <span className="rounded-full border border-slate-700 bg-slate-900/80 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
            {cert.year}
          </span>
        </div>

        <div className={large ? "my-8 space-y-3" : "my-4 space-y-1.5"}>
          <p className={`font-mono uppercase tracking-[0.22em] ${large ? "text-xs" : "text-[10px]"} ${theme.text}`}>
            Verified Credential // {cert.category}
          </p>
          <h4
            className={`font-display font-bold text-white leading-snug ${
              large ? "text-2xl sm:text-3xl" : "text-sm sm:text-base line-clamp-2"
            }`}
          >
            {cert.title}
          </h4>
          <p className={`text-slate-300 ${large ? "text-base" : "text-xs"}`}>
            Issued to <span className="font-semibold text-white">{PROFILE.name}</span> • {cert.issuer}
          </p>
          {large && (
            <p className="pt-2 text-sm text-slate-300/90 max-w-2xl leading-relaxed">
              {cert.summary}
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-800/90 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {cert.skillsValidated.slice(0, large ? 4 : 2).map((sk) => (
              <span
                key={sk}
                className="inline-flex items-center gap-1 rounded-md border border-slate-700/80 bg-slate-900/80 px-2 py-0.5 font-mono text-[10px] text-slate-200"
              >
                <CheckCircle2 className="h-3 w-3 text-cyan-400" />
                {sk}
              </span>
            ))}
          </div>
          <span className="font-mono text-[10px] text-cyan-300/80">B.E. ECE PORTFOLIO</span>
        </div>
      </div>
    </div>
  );
}

export default function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CERT_CATEGORIES)[number]>("All");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filtered =
    selectedCategory === "All"
      ? CERTIFICATES
      : CERTIFICATES.filter((c) => c.category === selectedCategory);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIndex(null);
      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % filtered.length));
      }
      if (e.key === "ArrowLeft") {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIndex, filtered.length]);

  const activeCert = activeIndex !== null ? filtered[activeIndex] ?? null : null;

  return (
    <section id="certifications" className="relative z-10 py-20 sm:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="05 // Credentials & Recognition"
          title="Certifications &"
          highlight="Achievements"
          subtitle="Interactive gallery of technical certifications, AWS Cloud badges, innovation awards, conference leadership, and hands-on workshops. Click any credential for fullscreen preview."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter certifications by category"
          className="flex flex-wrap gap-2.5 mb-10"
        >
          {CERT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all ${
                  active
                    ? "bg-gradient-to-r from-purple-500/25 to-cyan-500/25 text-cyan-200 border border-cyan-400/50 shadow-neon-cyan"
                    : "bg-slate-900/60 text-slate-400 border border-slate-700/70 hover:text-white hover:border-slate-500"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Certificate Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((cert, idx) => {
            const theme = ACCENT_THEME[cert.accent];
            return (
              <motion.div
                key={cert.id}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.05, 0.25) }}
                className={`group glass-panel glass-panel-hover rounded-3xl border ${theme.border} ${theme.hoverBorder} ${theme.glow} p-5 flex flex-col justify-between`}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Open fullscreen preview for ${cert.title}`}
                    className="relative w-full text-left cursor-pointer focus-visible:outline-none"
                  >
                    <CertificateVisual cert={cert} />
                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-lg border border-cyan-400/40 bg-obsidian/85 px-2.5 py-1 font-mono text-[10px] text-cyan-200 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                      <Maximize2 className="h-3 w-3" />
                      Fullscreen
                    </span>
                  </button>

                  <p className="mt-4 text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                    {cert.summary}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-300">
                    <Award className={`h-4 w-4 ${theme.text}`} />
                    {cert.issuer.split("•")[0].trim()}
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`font-mono text-[11px] uppercase tracking-wider ${theme.text} hover:underline`}
                  >
                    Inspect →
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {activeCert && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeCert.title} Fullscreen Preview`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-obsidian/90 backdrop-blur-xl p-4 sm:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? undefined : { scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-3xl border border-cyan-400/35 bg-panel/95 p-4 sm:p-6 shadow-neon-blue"
            >
              {/* Modal Controls */}
              <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-slate-800">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300">
                  Credential Preview ({activeIndex + 1} / {filtered.length})
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)
                    }
                    aria-label="Previous certificate"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/80 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                    aria-label="Next certificate"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700 bg-slate-900/80 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close fullscreen preview"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-red-400/30 bg-red-500/10 text-red-200 hover:bg-red-500/20"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <CertificateVisual cert={activeCert} large />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
