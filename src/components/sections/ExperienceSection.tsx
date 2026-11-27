"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, CheckCircle2, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolioData";
import { SectionHeader } from "@/components/ui/MotionPrimitives";

export default function ExperienceSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="journey" className="py-16 sm:py-24 scroll-mt-20 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Season 2 // Industrial Exposure & E-Mobility"
          title="Industrial"
          highlight="Experience & Training"
          subtitle="Structured career episodes across electric vehicle training, VLSI digital design, automotive manufacturing, electrical control panels, and precision moulding."
        />

        <div className="space-y-4">
          {EXPERIENCES.map((exp, idx) => (
            <motion.article
              key={exp.id}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              className="prime-panel prime-card-hover rounded-2xl p-5 sm:p-7"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-2">
                    <span className="rounded bg-[#00A8E1] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                      S2 • E{idx + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded border border-white/10 bg-[#0F171E] px-2.5 py-0.5 text-[11px] font-medium text-[#66D1F5]">
                      <CheckCircle2 className="h-3 w-3" />
                      {exp.type}
                    </span>
                  </div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    {exp.role}
                  </h3>
                  <p className="text-sm font-semibold text-[#00A8E1] mt-0.5 flex items-center gap-1.5">
                    <Briefcase className="h-3.5 w-3.5" />
                    {exp.organization}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 self-start rounded-lg border border-white/10 bg-[#0F171E] px-3 py-1.5 text-xs text-[#99B0BE]">
                  <MapPin className="h-3.5 w-3.5 text-[#00A8E1]" />
                  {exp.location}
                </span>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed mb-4">{exp.summary}</p>

              <ul className="space-y-1.5 mb-4">
                {exp.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#99B0BE]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00A8E1]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-1.5">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-white/10 bg-[#0F171E] px-2.5 py-1 font-mono text-[11px] text-slate-200"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
