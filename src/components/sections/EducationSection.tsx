"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { EDUCATION } from "@/data/portfolioData";
import { SectionHeader } from "@/components/ui/MotionPrimitives";

export default function EducationSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="education" className="py-16 sm:py-24 scroll-mt-20 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Season 1 // Academic Foundation"
          title="Educational"
          highlight="Timeline"
          subtitle="Academic progression in Electronics and Communication Engineering, digital systems, and foundational engineering sciences."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION.map((edu, idx) => (
            <motion.article
              key={edu.id}
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="prime-panel prime-card-hover rounded-2xl p-6 sm:p-7 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#00A8E1] px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                      S1 • E{idx + 1}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-[#66D1F5]">
                      <GraduationCap className="h-3.5 w-3.5" />
                      {edu.status}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#99B0BE]">
                    <Calendar className="h-3.5 w-3.5 text-[#00A8E1]" />
                    {edu.period}
                  </span>
                </div>

                <h3 className="font-display text-xl font-bold text-white leading-snug">
                  {edu.degree}
                </h3>
                <p className="mt-1.5 text-sm font-semibold text-[#00A8E1]">{edu.institution}</p>
                <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-[#8197A4]">
                  <MapPin className="h-3.5 w-3.5" />
                  {edu.location}
                </p>

                <ul className="mt-5 space-y-2 border-t border-white/10 pt-4">
                  {edu.focus.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#99B0BE]">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#00A8E1]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
