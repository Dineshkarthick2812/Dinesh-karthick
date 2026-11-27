"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ChevronDown,
  ChevronUp,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Sparkles,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolioData";
import { ACCENT_THEME } from "@/components/ui/AccentStyles";
import { SectionHeader } from "@/components/ui/MotionPrimitives";
import ProjectPreviewSvg from "@/components/sections/ProjectPreviewSvg";

function ProjectCard({
  project,
  index,
  isExpanded,
  onToggleExpand,
}: {
  project: ProjectItem;
  index: number;
  isExpanded: boolean;
  onToggleExpand: () => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const theme = ACCENT_THEME[project.accent];

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: -y * 8,
      rotateY: x * 8,
    });
  };

  const resetTilt = () => setTilt({ rotateX: 0, rotateY: 0 });

  return (
    <motion.article
      initial={prefersReducedMotion ? undefined : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={resetTilt}
      style={
        prefersReducedMotion
          ? undefined
          : {
              transformPerspective: 1100,
              rotateX: tilt.rotateX,
              rotateY: tilt.rotateY,
            }
      }
      className={`glass-panel glass-panel-hover rounded-3xl border ${theme.border} ${theme.hoverBorder} ${theme.glow} p-6 flex flex-col justify-between transition-transform duration-200`}
    >
      <div>
        {/* Card Header Meta */}
        <div className="flex items-center justify-between gap-2 mb-4">
          <span className={`font-mono text-[11px] uppercase tracking-widest ${theme.text}`}>
            {project.code}
          </span>
          <span className="rounded-full border border-slate-700 bg-slate-900/80 px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
            {project.year}
          </span>
        </div>

        {/* Animated Hardware Preview */}
        <div className="mb-5 overflow-hidden rounded-xl">
          <ProjectPreviewSvg type={project.previewType} />
        </div>

        {/* Title & Subtitle */}
        <span className={`inline-block rounded-lg border px-2.5 py-0.5 text-[11px] font-mono mb-2.5 ${theme.badge}`}>
          {project.category}
        </span>
        <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
          {project.title}
        </h3>
        <p className="mt-1.5 text-xs font-medium text-cyan-200/80">{project.subtitle}</p>
        <p className="mt-3 text-sm text-slate-300/90 leading-relaxed">
          {project.shortDescription}
        </p>

        {/* Tech Stack Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-slate-700/80 bg-slate-900/75 px-2.5 py-1 font-mono text-[11px] text-slate-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onToggleExpand}
          aria-expanded={isExpanded}
          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-semibold transition-all ${theme.badge} hover:brightness-125`}
        >
          <Layers className="h-3.5 w-3.5" />
          {isExpanded ? "Hide Architecture" : "Project Details"}
          {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-cyan-400/50 hover:text-cyan-200"
        >
          <Github className="h-3.5 w-3.5" />
          GitHub
          <ExternalLink className="h-3 w-3 opacity-70" />
        </a>
      </div>

      {/* Expandable Project Details Panel */}
      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.32, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="mt-5 rounded-2xl border border-cyan-400/20 bg-slate-950/75 p-4 sm:p-5 space-y-4">
              <div>
                <h4 className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-cyan-300 mb-1.5">
                  <Cpu className="h-3.5 w-3.5" />
                  System Overview
                </h4>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  {project.fullDescription}
                </p>
              </div>

              {/* Hardware Specs */}
              <div className="grid grid-cols-2 gap-2.5">
                {project.hardwareSpecs.map((spec) => (
                  <div
                    key={spec.label}
                    className="rounded-xl border border-slate-800 bg-slate-900/70 px-3 py-2"
                  >
                    <span className="block font-mono text-[10px] uppercase text-slate-400">
                      {spec.label}
                    </span>
                    <span className="block text-xs font-semibold text-white mt-0.5">
                      {spec.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Signal Flow */}
              <div>
                <h4 className="font-mono text-[11px] uppercase tracking-wider text-purple-300 mb-2">
                  Signal &amp; Control Pipeline
                </h4>
                <ol className="space-y-1.5">
                  {project.architectureSteps.map((step, stepIdx) => (
                    <li key={stepIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-cyan-500/20 font-mono text-[10px] text-cyan-300">
                        {stepIdx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Engineering Highlights */}
              <div>
                <h4 className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-blue-300 mb-1.5">
                  <Sparkles className="h-3.5 w-3.5" />
                  Engineering Highlights
                </h4>
                <ul className="space-y-1.5">
                  {project.engineeringHighlights.map((hl, hlIdx) => (
                    <li key={hlIdx} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}

export default function ProjectsSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    "rfid-smart-lock": false,
  });

  const toggleProject = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="projects" className="relative z-10 py-20 sm:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="03 // Hardware & IoT Builds"
          title="Featured"
          highlight="Engineering Projects"
          subtitle="Hands-on embedded prototypes bridging microcontrollers, wireless communication, multi-sensor instrumentation, and IoT telemetry. Expand any project to inspect its system architecture."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-start">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              isExpanded={Boolean(expandedIds[project.id])}
              onToggleExpand={() => toggleProject(project.id)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
