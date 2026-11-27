"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cpu,
  ExternalLink,
  Github,
  Layers,
  Play,
  Plus,
  X,
} from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolioData";
import { SectionHeader } from "@/components/ui/MotionPrimitives";
import ProjectPreviewSvg from "@/components/sections/ProjectPreviewSvg";

const PROJECT_FILTERS = [
  "All",
  "IoT & Embedded Security",
  "Robotics & Motor Control",
  "Smart Sensors & IoT",
  "Saved Watchlist",
] as const;

interface ProjectsSectionProps {
  savedProjectIds: string[];
  onToggleSaveProject: (id: string) => void;
  activeModalProject: ProjectItem | null;
  onOpenProjectModal: (project: ProjectItem | null) => void;
}

export default function ProjectsSection({
  savedProjectIds,
  onToggleSaveProject,
  activeModalProject,
  onOpenProjectModal,
}: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [filter, setFilter] = useState<(typeof PROJECT_FILTERS)[number]>("All");
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!activeModalProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onOpenProjectModal(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeModalProject, onOpenProjectModal]);

  const filteredProjects =
    filter === "All"
      ? PROJECTS
      : filter === "Saved Watchlist"
      ? PROJECTS.filter((p) => savedProjectIds.includes(p.id))
      : PROJECTS.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-16 sm:py-24 scroll-mt-20 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Top Picks For Recruiters"
          title="Featured"
          highlight="Engineering Projects"
          subtitle="Hardware and IoT builds verified through prototyping and sensor integration. Open any project for the full case-study synopsis, hardware stack, and architecture flow."
        />

        {/* Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="flex flex-wrap gap-2 mb-8"
        >
          {PROJECT_FILTERS.map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setFilter(tab)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold transition-all ${
                  active
                    ? "bg-[#00A8E1] text-white"
                    : "bg-[#1B2530] text-[#99B0BE] border border-white/10 hover:text-white hover:border-white/25"
                }`}
              >
                {tab === "Saved Watchlist" && <Bookmark className="h-3.5 w-3.5" />}
                {tab}
                {tab === "Saved Watchlist" && ` (${savedProjectIds.length})`}
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="prime-panel rounded-2xl p-10 text-center">
            <p className="text-sm text-[#99B0BE]">
              No projects saved to your Watchlist yet. Click <span className="text-white font-semibold">+ Watchlist</span> on any project card to bookmark it for review.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
            {filteredProjects.map((project, idx) => {
              const isSaved = savedProjectIds.includes(project.id);
              const isExpanded = Boolean(expandedIds[project.id]);

              return (
                <motion.article
                  key={project.id}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                  className="prime-panel prime-card-hover rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    {/* Top Prime Meta */}
                    <div className="flex items-center justify-between gap-2 mb-3.5">
                      <span className="inline-flex items-center gap-1 rounded bg-[#00A8E1]/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#66D1F5]">
                        <CheckCircle2 className="h-3 w-3" />
                        Verified Build
                      </span>
                      <span className="font-mono text-[11px] text-[#8197A4]">{project.year}</span>
                    </div>

                    {/* Preview Schematic */}
                    <div className="mb-4 overflow-hidden rounded-lg">
                      <ProjectPreviewSvg type={project.previewType} />
                    </div>

                    <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#00A8E1] mb-1">
                      {project.category}
                    </span>
                    <h3 className="font-display text-lg font-bold text-white leading-snug">
                      {project.title}
                    </h3>
                    <p className="mt-1 text-xs font-medium text-[#99B0BE]">{project.subtitle}</p>
                    <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                      {project.shortDescription}
                    </p>

                    {/* Stack Pills */}
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-[#0F171E] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="mt-5 pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onOpenProjectModal(project)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-[#00A8E1] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#1A98FF]"
                      >
                        <Play className="h-3.5 w-3.5 fill-white" />
                        Case Study
                      </button>

                      <button
                        type="button"
                        onClick={() => onToggleSaveProject(project.id)}
                        aria-label={isSaved ? "Remove from watchlist" : "Add to watchlist"}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-2 text-xs font-medium transition ${
                          isSaved
                            ? "border-[#00A8E1] bg-[#00A8E1]/15 text-white"
                            : "border-white/15 bg-[#0F171E] text-slate-200 hover:border-white/35"
                        }`}
                      >
                        {isSaved ? <Check className="h-3.5 w-3.5 text-[#00A8E1]" /> : <Plus className="h-3.5 w-3.5" />}
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedIds((prev) => ({ ...prev, [project.id]: !prev[project.id] }))
                        }
                        aria-expanded={isExpanded}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#0F171E] px-2.5 py-2 text-xs font-medium text-slate-200 hover:border-[#00A8E1]/60"
                      >
                        {isExpanded ? "Less" : "Specs"}
                        {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub repository for ${project.title}`}
                        className="inline-flex items-center gap-1 rounded-lg border border-white/15 bg-[#0F171E] px-2.5 py-2 text-xs font-medium text-slate-200 hover:border-[#00A8E1]/60"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <ExternalLink className="h-3 w-3 opacity-70" />
                      </a>
                    </div>
                  </div>

                  {/* Inline Expandable Specs */}
                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25 }}
                        className="overflow-hidden"
                      >
                        <div className="mt-4 rounded-xl border border-white/10 bg-[#0F171E] p-4 space-y-3">
                          <div className="grid grid-cols-2 gap-2">
                            {project.hardwareSpecs.map((spec) => (
                              <div
                                key={spec.label}
                                className="rounded-lg bg-[#1B2530] px-2.5 py-2 border border-white/5"
                              >
                                <span className="block font-mono text-[10px] uppercase text-[#8197A4]">
                                  {spec.label}
                                </span>
                                <span className="block text-xs font-semibold text-white mt-0.5">
                                  {spec.value}
                                </span>
                              </div>
                            ))}
                          </div>
                          <ol className="space-y-1.5">
                            {project.architectureSteps.map((step, sIdx) => (
                              <li key={sIdx} className="flex items-start gap-2 text-xs text-slate-300">
                                <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#00A8E1]/20 font-mono text-[10px] text-[#66D1F5]">
                                  {sIdx + 1}
                                </span>
                                <span>{step}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>

      {/* Prime Title Case-Study Detail Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${activeModalProject.title} Case Study`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenProjectModal(null)}
            className="fixed inset-0 z-[110] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
          >
            <motion.div
              initial={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? undefined : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl rounded-2xl border border-white/15 bg-[#1B2530] p-5 sm:p-8 shadow-2xl my-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4 mb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="inline-flex items-center gap-1 rounded bg-[#00A8E1] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                      <CheckCircle2 className="h-3 w-3" />
                      Included Case Study
                    </span>
                    <span className="font-mono text-xs text-[#8197A4]">
                      {activeModalProject.code} • {activeModalProject.year}
                    </span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {activeModalProject.title}
                  </h3>
                  <p className="text-sm text-[#99B0BE] mt-1">{activeModalProject.subtitle}</p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenProjectModal(null)}
                  aria-label="Close case study modal"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-[#0F171E] text-slate-200 hover:border-[#00A8E1]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Poster / Schematic & Specs */}
                <div className="md:col-span-5 space-y-4">
                  <ProjectPreviewSvg type={activeModalProject.previewType} />
                  <div className="grid grid-cols-2 gap-2.5">
                    {activeModalProject.hardwareSpecs.map((spec) => (
                      <div
                        key={spec.label}
                        className="rounded-lg border border-white/10 bg-[#0F171E] p-3"
                      >
                        <span className="block font-mono text-[10px] uppercase text-[#8197A4]">
                          {spec.label}
                        </span>
                        <span className="block text-xs font-semibold text-white mt-0.5">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Synopsis, Cast & Crew (Tools), Outcomes */}
                <div className="md:col-span-7 space-y-5">
                  <div>
                    <h4 className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#00A8E1] mb-1.5">
                      <Cpu className="h-3.5 w-3.5" />
                      Engineering Synopsis
                    </h4>
                    <p className="text-sm text-slate-200 leading-relaxed">
                      {activeModalProject.fullDescription}
                    </p>
                  </div>

                  <div>
                    <h4 className="flex items-center gap-1.5 font-mono text-xs uppercase tracking-wider text-[#00A8E1] mb-2">
                      <Layers className="h-3.5 w-3.5" />
                      Signal &amp; Control Architecture
                    </h4>
                    <ol className="space-y-2">
                      {activeModalProject.architectureSteps.map((step, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00A8E1]/20 font-mono text-[11px] font-bold text-[#66D1F5]">
                            {i + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-wider text-[#00A8E1] mb-2">
                      Key Outcomes &amp; Stack
                    </h4>
                    <ul className="space-y-1.5 mb-3">
                      {activeModalProject.engineeringHighlights.map((hl, i) => (
                        <li key={i} className="flex items-start gap-2 text-xs sm:text-sm text-[#99B0BE]">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00A8E1]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5">
                      {activeModalProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/10 bg-[#0F171E] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-white/10">
                    <a
                      href={activeModalProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg bg-[#00A8E1] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#1A98FF]"
                    >
                      <Github className="h-4 w-4" />
                      View Repository on GitHub
                    </a>
                    <button
                      type="button"
                      onClick={() => onToggleSaveProject(activeModalProject.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#0F171E] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#00A8E1]"
                    >
                      {savedProjectIds.includes(activeModalProject.id) ? (
                        <>
                          <Check className="h-4 w-4 text-[#00A8E1]" />
                          Saved in Watchlist
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4" />
                          Add to Watchlist
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
