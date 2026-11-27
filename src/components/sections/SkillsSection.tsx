"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  Cable,
  CheckCircle2,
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
    <section id="skills" className="py-16 sm:py-24 scroll-mt-20 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Skills Library"
          title="Technical"
          highlight="Capabilities"
          subtitle="Hardware, communication buses, firmware workflows, and cloud fundamentals applied across real prototypes and industrial training—presented cleanly without fabricated proficiency percentages."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter skills by category"
          className="flex flex-wrap gap-2 mb-8"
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

        {/* Clean Prime Tile Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredSkills.map((skill, idx) => (
            <motion.article
              key={skill.name}
              layout={!prefersReducedMotion}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.35, delay: Math.min(idx * 0.03, 0.2) }}
              className="group prime-panel prime-card-hover rounded-xl p-5 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#0F171E] border border-white/10 text-[#00A8E1]">
                    <SkillIcon iconKey={skill.iconKey} className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center gap-1 rounded bg-[#00A8E1]/15 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#66D1F5]">
                    <CheckCircle2 className="h-3 w-3" />
                    Included
                  </span>
                </div>

                <h3 className="font-display text-base font-bold text-white group-hover:text-[#00A8E1] transition-colors">
                  {skill.name}
                </h3>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-[#8197A4]">
                  {skill.focus}
                </p>
                <p className="mt-2 text-xs sm:text-sm text-[#99B0BE] leading-relaxed">
                  {skill.detail}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-[11px] text-[#8197A4]">
                <span>{skill.category}</span>
                <span className="h-1.5 w-8 rounded-full bg-[#00A8E1]/50" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
