"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { Briefcase, MapPin } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolioData";
import { ACCENT_THEME } from "@/components/ui/AccentStyles";
import { SectionHeader } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const traceLineRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !traceLineRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        traceLineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          transformOrigin: "top center",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 65%",
            end: "bottom 75%",
            scrub: 0.8,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="04 // Industrial Exposure"
          title="Industrial"
          highlight="Experience & Training"
          subtitle="Real-world exposure across E-Mobility engineering, VLSI digital circuit simulation, automotive chassis assembly, electrical control panels, and precision manufacturing."
        />

        <div className="relative pl-6 sm:pl-10">
          {/* Background vertical rail */}
          <div
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-0.5 bg-slate-800"
          />
          {/* GSAP animated glowing PCB trace rail */}
          <div
            ref={traceLineRef}
            aria-hidden="true"
            className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-0.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-500 shadow-[0_0_12px_rgba(34,211,238,0.65)]"
          />

          <div className="space-y-7">
            {EXPERIENCES.map((exp, idx) => {
              const theme = ACCENT_THEME[exp.accent];
              return (
                <motion.article
                  key={exp.id}
                  initial={prefersReducedMotion ? undefined : { opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="relative"
                >
                  {/* Solder pad node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[22px] sm:-left-[31px] top-6 flex h-4 w-4 items-center justify-center rounded-full border-2 border-obsidian ${theme.dot} shadow-[0_0_14px_rgba(34,211,238,0.75)]`}
                  />

                  <div
                    className={`glass-panel glass-panel-hover rounded-3xl border ${theme.border} ${theme.hoverBorder} ${theme.glow} p-6 sm:p-7`}
                  >
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-4">
                      <div>
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[11px] uppercase tracking-wider mb-2.5 ${theme.badge}`}
                        >
                          <Briefcase className="h-3 w-3" />
                          {exp.type}
                        </span>
                        <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                          {exp.role}
                        </h3>
                        <p className={`text-sm font-semibold mt-0.5 ${theme.text}`}>
                          {exp.organization}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
                        <span className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-slate-900/70 px-3 py-1.5">
                          <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <p className="text-sm text-slate-300/95 leading-relaxed mb-4">
                      {exp.summary}
                    </p>

                    <ul className="space-y-2 mb-5">
                      {exp.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                          <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${theme.dot}`} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-slate-700/70 bg-slate-900/75 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
