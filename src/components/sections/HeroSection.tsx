"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Download,
  Mail,
  MapPin,
  Play,
  Plus,
} from "lucide-react";
import { PROFILE, PROJECTS, type ProjectItem } from "@/data/portfolioData";
import MagneticButton from "@/components/ui/MagneticButton";

const MicrochipCanvas = dynamic(() => import("@/components/three/MicrochipCanvas"), {
  ssr: false,
  loading: () => (
    <div className="prime-panel rounded-2xl h-[280px] sm:h-[340px] flex items-center justify-center">
      <div className="flex flex-col items-center gap-2">
        <Cpu className="h-10 w-10 text-[#00A8E1]" />
        <span className="font-mono text-xs uppercase tracking-widest text-[#99B0BE]">
          Loading 3D Silicon Core...
        </span>
      </div>
    </div>
  ),
});

interface HeroSectionProps {
  savedProjectIds?: string[];
  onToggleSaveProject?: (id: string) => void;
  onOpenProjectModal?: (project: ProjectItem) => void;
}

export default function HeroSection({
  savedProjectIds = [],
  onToggleSaveProject,
  onOpenProjectModal,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [slideIndex, setSlideIndex] = useState(0);
  const [roleIndex, setRoleIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  // Smooth role cycle
  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion]);

  // Featured flagship projects auto-carousel
  useEffect(() => {
    if (prefersReducedMotion || paused) return;
    const id = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % PROJECTS.length);
    }, 6500);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, paused]);

  const featuredProject = PROJECTS[slideIndex];
  const isSaved = savedProjectIds.includes(featuredProject.id);

  return (
    <section
      id="hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden border-b border-white/10 bg-gradient-to-b from-[#131E29] via-[#0F171E] to-[#0F171E]"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Featured Content */}
          <div className="lg:col-span-7 space-y-5">
            {/* Prime Verified Badge Row */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 rounded-md bg-[#00A8E1] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                <CheckCircle2 className="h-3.5 w-3.5" />
                Verified Portfolio
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#99B0BE]">
                <MapPin className="h-3.5 w-3.5 text-[#00A8E1]" />
                {PROFILE.location}
              </span>
              <span className="text-xs font-mono text-[#8197A4]">• Class of 2027</span>
            </div>

            {/* Name & Role */}
            <div>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight text-white leading-[1.08]">
                {PROFILE.name}
              </h1>

              <div className="mt-2.5 h-7 flex items-center overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={roleIndex}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="text-base sm:text-lg font-semibold text-[#00A8E1]"
                  >
                    {PROFILE.roles[roleIndex]}
                  </motion.p>
                </AnimatePresence>
              </div>
            </div>

            {/* Tagline & Pitch */}
            <p className="text-lg sm:text-xl font-medium text-slate-100 max-w-2xl">
              {PROFILE.tagline}
            </p>
            <p className="text-sm sm:text-base text-[#99B0BE] max-w-2xl leading-relaxed">
              Final-year B.E. Electronics &amp; Communication Engineering undergraduate building
              reliable microcontroller prototypes, sensor-driven IoT telemetry, and industrial-grade
              embedded hardware.
            </p>

            {/* Featured Carousel Highlight Box */}
            <div className="prime-panel rounded-xl p-4 sm:p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-[#00A8E1]">
                  Featured Build {slideIndex + 1} of {PROJECTS.length} • {featuredProject.category}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous featured project"
                    onClick={() =>
                      setSlideIndex((prev) => (prev - 1 + PROJECTS.length) % PROJECTS.length)
                    }
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-[#0F171E] text-slate-200 hover:border-[#00A8E1]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next featured project"
                    onClick={() => setSlideIndex((prev) => (prev + 1) % PROJECTS.length)}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/15 bg-[#0F171E] text-slate-200 hover:border-[#00A8E1]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={featuredProject.id}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, x: -12 }}
                  transition={{ duration: 0.25 }}
                >
                  <h2 className="font-display text-base sm:text-lg font-bold text-white">
                    {featuredProject.title}
                  </h2>
                  <p className="mt-1 text-xs sm:text-sm text-[#99B0BE] line-clamp-2">
                    {featuredProject.shortDescription}
                  </p>
                </motion.div>
              </AnimatePresence>

              {/* Prime Hero Action Buttons */}
              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                {onOpenProjectModal ? (
                  <MagneticButton
                    variant="primary"
                    onClick={() => onOpenProjectModal(featuredProject)}
                  >
                    <Play className="h-4 w-4 fill-white" />
                    Watch Case Study
                  </MagneticButton>
                ) : (
                  <MagneticButton href="#projects" variant="primary">
                    <Play className="h-4 w-4 fill-white" />
                    Explore Projects
                  </MagneticButton>
                )}

                {onToggleSaveProject && (
                  <button
                    type="button"
                    onClick={() => onToggleSaveProject(featuredProject.id)}
                    aria-label={isSaved ? "Remove from saved list" : "Save project to watchlist"}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-3 text-sm font-semibold transition ${
                      isSaved
                        ? "border-[#00A8E1] bg-[#00A8E1]/15 text-white"
                        : "border-white/20 bg-[#0F171E] text-slate-200 hover:border-white/40"
                    }`}
                  >
                    {isSaved ? (
                      <>
                        <Check className="h-4 w-4 text-[#00A8E1]" />
                        Saved
                      </>
                    ) : (
                      <>
                        <Plus className="h-4 w-4" />
                        Watchlist
                      </>
                    )}
                  </button>
                )}

                <MagneticButton
                  href={PROFILE.resumePath}
                  download="Dinesh_Karthick_D_Resume.pdf"
                  variant="secondary"
                >
                  <Download className="h-4 w-4 text-[#00A8E1]" />
                  Download Resume
                </MagneticButton>

                <MagneticButton href="#contact" variant="ghost">
                  <Mail className="h-4 w-4" />
                  Contact
                </MagneticButton>
              </div>
            </div>

            {/* Slide Indicator Dots */}
            <div className="flex items-center gap-2">
              {PROJECTS.map((proj, idx) => (
                <button
                  key={proj.id}
                  type="button"
                  onClick={() => setSlideIndex(idx)}
                  aria-label={`View featured project ${idx + 1}: ${proj.title}`}
                  className={`h-1.5 rounded-full transition-all ${
                    slideIndex === idx ? "w-8 bg-[#00A8E1]" : "w-3 bg-white/25 hover:bg-white/45"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Right 3D Microchip Showcase */}
          <div className="lg:col-span-5">
            <div className="prime-panel rounded-2xl p-4 sm:p-5 shadow-prime-card">
              <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-2">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#99B0BE]">
                  Hardware Architecture // 3D Core
                </span>
                <span className="inline-flex items-center gap-1 rounded bg-[#00A8E1]/15 px-2 py-0.5 text-[10px] font-semibold text-[#66D1F5]">
                  <Bookmark className="h-3 w-3" />
                  Interactive
                </span>
              </div>

              <MicrochipCanvas />

              <div className="mt-3 grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-lg bg-[#0F171E] border border-white/10 px-3 py-2.5">
                  <span className="block text-[10px] font-mono uppercase text-[#8197A4]">
                    Primary Focus
                  </span>
                  <span className="block font-semibold text-white mt-0.5">
                    Embedded &amp; IoT
                  </span>
                </div>
                <div className="rounded-lg bg-[#0F171E] border border-white/10 px-3 py-2.5">
                  <span className="block text-[10px] font-mono uppercase text-[#8197A4]">
                    Industrial Track
                  </span>
                  <span className="block font-semibold text-white mt-0.5">
                    E-Mobility &amp; VLSI
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Prime Stats Strip */}
        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            { value: "B.E. ECE", label: "Expected Graduation 2027", sub: "EPMCE, Hosur" },
            { value: "05 Tracks", label: "Industrial & Lab Exposure", sub: "EV, VLSI, Auto, Power" },
            { value: "03 Builds", label: "Hardware & IoT Projects", sub: "Arduino, RFID, Sensors" },
            { value: "08+ Badges", label: "Certifications & Awards", sub: "AWS, Ideathon, KiCad" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="prime-panel rounded-xl px-4 py-3.5 flex flex-col justify-between"
            >
              <span className="font-display text-xl sm:text-2xl font-bold text-white">
                {stat.value}
              </span>
              <span className="text-xs font-medium text-[#00A8E1] mt-1">{stat.label}</span>
              <span className="text-[11px] text-[#8197A4] mt-0.5">{stat.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
