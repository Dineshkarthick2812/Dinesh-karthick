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
import { SectionHeader } from "@/components/ui/MotionPrimitives";

const CERT_CATEGORIES: Array<"All" | CertificateItem["category"]> = [
  "All",
  "Cloud & Innovation",
  "Competitions & Leadership",
  "Industrial Training",
  "Technical Workshops",
];

function CertificateVisual({
  cert,
  large = false,
}: {
  cert: CertificateItem;
  large?: boolean;
}) {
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
      className={`relative overflow-hidden rounded-xl border border-white/10 bg-gradient-to-br from-[#16212C] to-[#0F171E] ${
        large ? "p-8 sm:p-10" : "p-5"
      }`}
    >
      <div className="relative z-10 flex flex-col justify-between h-full">
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#00A8E1]/15 border border-[#00A8E1]/35 text-[#00A8E1]">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wider text-[#8197A4]">
              {cert.credentialId}
            </span>
          </div>
          <span className="rounded bg-[#0F171E] border border-white/10 px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
            {cert.year}
          </span>
        </div>

        <div className={large ? "my-7 space-y-2.5" : "my-4 space-y-1.5"}>
          <p
            className={`font-semibold uppercase tracking-wider text-[#00A8E1] ${
              large ? "text-xs" : "text-[10px]"
            }`}
          >
            Verified Credential • {cert.category}
          </p>
          <h4
            className={`font-display font-bold text-white leading-snug ${
              large ? "text-2xl sm:text-3xl" : "text-sm sm:text-base line-clamp-2"
            }`}
          >
            {cert.title}
          </h4>
          <p className={`text-[#99B0BE] ${large ? "text-base" : "text-xs"}`}>
            Issued to <span className="font-semibold text-white">{PROFILE.name}</span> •{" "}
            {cert.issuer}
          </p>
          {large && (
            <p className="pt-2 text-sm text-slate-200 max-w-2xl leading-relaxed">{cert.summary}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
          <div className="flex flex-wrap gap-1.5">
            {cert.skillsValidated.slice(0, large ? 4 : 2).map((sk) => (
              <span
                key={sk}
                className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#0F171E] px-2 py-0.5 font-mono text-[10px] text-slate-200"
              >
                <CheckCircle2 className="h-3 w-3 text-[#00A8E1]" />
                {sk}
              </span>
            ))}
          </div>
          <span className="font-mono text-[10px] text-[#8197A4]">B.E. ECE PORTFOLIO</span>
        </div>
      </div>
    </div>
  );
}

export default function CertificationsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CERT_CATEGORIES)[number]>("All");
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
    <section
      id="certifications"
      className="py-16 sm:py-24 scroll-mt-20 border-t border-white/10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Verified Credentials & Recognition"
          title="Certifications &"
          highlight="Achievements"
          subtitle="AWS Cloud badges, Graduate Innovation Engineer recognition, Ideathon award, conference leadership, industrial certificates, and technical workshops. Click any credential to inspect."
        />

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Filter certifications"
          className="flex flex-wrap gap-2 mb-8"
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
                className={`rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#00A8E1] text-white"
                    : "bg-[#1B2530] text-[#99B0BE] border border-white/10 hover:text-white hover:border-white/25"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Certificate Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((cert, idx) => (
            <motion.div
              key={cert.id}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.38, delay: Math.min(idx * 0.04, 0.2) }}
              className="group prime-panel prime-card-hover rounded-2xl p-4 flex flex-col justify-between"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Open fullscreen preview for ${cert.title}`}
                  className="relative w-full text-left cursor-pointer"
                >
                  <CertificateVisual cert={cert} />
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-md bg-[#0F171E]/90 border border-white/15 px-2.5 py-1 text-[10px] font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <Maximize2 className="h-3 w-3 text-[#00A8E1]" />
                    Preview
                  </span>
                </button>

                <p className="mt-3.5 text-xs sm:text-sm text-[#99B0BE] leading-relaxed">
                  {cert.summary}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200">
                  <Award className="h-4 w-4 text-[#00A8E1]" />
                  {cert.issuer.split("•")[0].trim()}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  className="text-xs font-semibold text-[#00A8E1] hover:underline"
                >
                  Inspect →
                </button>
              </div>
            </motion.div>
          ))}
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
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-8"
          >
            <motion.div
              initial={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#1B2530] p-4 sm:p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-white/10">
                <span className="font-mono text-xs uppercase tracking-wider text-[#00A8E1]">
                  Credential {activeIndex + 1} of {filtered.length}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + filtered.length) % filtered.length)
                    }
                    aria-label="Previous certificate"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0F171E] text-white hover:border-[#00A8E1]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % filtered.length)}
                    aria-label="Next certificate"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0F171E] text-white hover:border-[#00A8E1]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex(null)}
                    aria-label="Close certificate preview"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-[#0F171E] text-white hover:border-red-400"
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
