"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Cable,
  Cloud,
  Code2,
  Cpu,
  Database,
  GitBranch,
  Layers,
  Radio,
  Server,
  Terminal,
  Wifi,
  Wrench,
} from "lucide-react";
import { SKILLS, type SkillItem } from "@/data/portfolioData";
import { ACCENT_THEME } from "@/components/ui/AccentStyles";
import { SectionHeader } from "@/components/ui/MotionPrimitives";

const CATEGORIES: Array<"All" | SkillItem["category"]> = [
  "All",
  "Embedded & Hardware",
  "Protocols & IoT",
  "Software & Tools",
  "Cloud & Simulation",
];

function SkillIcon({ iconKey, className }: { iconKey: SkillItem["iconKey"]; className: string }) {
  switch (iconKey) {
    case "python":
      return <Terminal className={className} />;
    case "arduino":
      return <Cpu className={className} />;
    case "esp32":
      return <Wifi className={className} />;
    case "embedded":
      return <Layers className={className} />;
    case "iot":
      return <Radio className={className} />;
    case "sensors":
      return <Activity className={className} />;
    case "protocols":
      return <Cable className={className} />;
    case "kicad":
      return <Wrench className={className} />;
    case "matlab":
      return <Database className={className} />;
    case "flask":
      return <Server className={className} />;
    case "aws":
      return <Cloud className={className} />;
    case "git":
      return <GitBranch className={className} />;
    case "vlsi":
      return <Code2 className={className} />;
  }
}

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<(typeof CATEGORIES)[number]>("All");
  const prefersReducedMotion = useReducedMotion();

  const filteredSkills =
    selectedCategory === "All"
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="relative z-10 py-20 sm:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="02 // Technical Stack"
          title="Engineering"
          highlight="Skills & Tools"
          subtitle="Hardware, communication buses, firmware workflows, and cloud foundations built through academic projects, workshops, and industrial training—presented honestly without inflated percentages."
        />

        {/* Category Filter Pills */}
        <div
          role="tablist"
          aria-label="Filter skills by engineering domain"
          className="flex flex-wrap gap-2.5 mb-10"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={active}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-mono uppercase tracking-wider transition-all duration-200 ${
                  active
                    ? "bg-gradient-to-r from-cyan-500/25 to-blue-500/25 text-cyan-200 border border-cyan-400/50 shadow-neon-cyan"
                    : "bg-slate-900/60 text-slate-400 border border-slate-700/70 hover:text-white hover:border-slate-500"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Interactive Skill Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filteredSkills.map((skill, idx) => {
            const theme = ACCENT_THEME[skill.accent];
            return (
              <motion.article
                key={skill.name}
                layout={!prefersReducedMotion}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: Math.min(idx * 0.04, 0.28) }}
                whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                className={`group glass-panel glass-panel-hover rounded-2xl p-5 border ${theme.border} ${theme.hoverBorder} ${theme.glow} flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-xl border ${theme.badge} transition-transform duration-300 group-hover:scale-110`}
                    >
                      <SkillIcon iconKey={skill.iconKey} className="h-5 w-5" />
                    </div>

                    {/* Animated signal pulse bars (no fake proficiency percentage!) */}
                    <div
                      aria-hidden="true"
                      className="flex items-end gap-1 h-5 pt-1"
                      title={skill.focus}
                    >
                      {[10, 16, 12, 18].map((heightPx, barIdx) => (
                        <motion.span
                          key={barIdx}
                          animate={
                            prefersReducedMotion
                              ? undefined
                              : {
                                  scaleY: [0.55, 1, 0.65],
                                  opacity: [0.45, 1, 0.55],
                                }
                          }
                          transition={{
                            duration: 1.5,
                            repeat: Infinity,
                            delay: barIdx * 0.18 + idx * 0.08,
                            ease: "easeInOut",
                          }}
                          style={{ height: `${heightPx}px`, transformOrigin: "bottom" }}
                          className={`w-1 rounded-full ${theme.dot}`}
                        />
                      ))}
                    </div>
                  </div>

                  <h3 className="font-display text-base font-bold text-white group-hover:text-cyan-200 transition-colors">
                    {skill.name}
                  </h3>
                  <p className={`mt-1 font-mono text-[11px] uppercase tracking-wider ${theme.text}`}>
                    {skill.focus}
                  </p>
                  <p className="mt-2.5 text-xs sm:text-sm text-slate-300/90 leading-relaxed">
                    {skill.detail}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <span className="text-[11px] font-mono text-slate-400">{skill.category}</span>
                  <span className={`h-1.5 w-1.5 rounded-full ${theme.dot}`} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
