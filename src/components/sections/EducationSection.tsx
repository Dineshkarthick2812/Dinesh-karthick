"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/portfolioData";
import { ACCENT_THEME } from "@/components/ui/AccentStyles";
import { SectionHeader } from "@/components/ui/MotionPrimitives";

export default function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="relative z-10 py-20 sm:py-28 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="06 // Academic Foundation"
          title="Educational"
          highlight="Timeline"
          subtitle="Structured academic progression in Electronics and Communication Engineering, digital systems, and core physical sciences."
        />

        <div className="relative grid grid-cols-1 md:grid-cols-2 gap-7">
          {EDUCATION.map((edu, idx) => {
            const theme = ACCENT_THEME[edu.accent];
            return (
              <motion.article
                key={edu.id}
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: idx * 0.12 }}
                className={`glass-panel glass-panel-hover rounded-3xl border ${theme.border} ${theme.hoverBorder} ${theme.glow} p-6 sm:p-8 flex flex-col justify-between`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-wider ${theme.badge}`}
                    >
                      <GraduationCap className="h-3.5 w-3.5" />
                      {edu.status}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {edu.period}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-white leading-snug">
                    {edu.degree}
                  </h3>
                  <p className={`mt-1.5 text-sm font-semibold ${theme.text}`}>
                    {edu.institution}
                  </p>
                  <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-slate-400" />
                    {edu.location}
                  </p>

                  <ul className="mt-5 space-y-2 border-t border-slate-800/80 pt-4">
                    {edu.focus.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                        <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`} />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
