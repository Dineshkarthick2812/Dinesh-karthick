"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Globe, Sparkles, Zap } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import { SectionHeader } from "@/components/ui/MotionPrimitives";

gsap.registerPlugin(ScrollTrigger);

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxCardRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current || !parallaxCardRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        parallaxCardRef.current,
        { y: 28 },
        {
          y: -24,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative z-10 py-20 sm:py-28 scroll-mt-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="01 // Engineer Profile"
          title="About"
          highlight="Dinesh Karthick"
          subtitle={PROFILE.aboutHeadline}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Narrative & Soft Skills */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-panel glass-panel-hover rounded-3xl p-6 sm:p-8 space-y-5"
          >
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-slate-300 leading-relaxed text-base">
                {paragraph}
              </p>
            ))}

            {/* Passion Domains */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
              {[
                {
                  icon: Cpu,
                  title: "Embedded & VLSI",
                  desc: "MCU interfacing, UART/SPI/I2C & VHDL digital design",
                  color: "text-cyan-300",
                },
                {
                  icon: Zap,
                  title: "E-Mobility Systems",
                  desc: "EV powertrains, BMS & industrial electrical controls",
                  color: "text-blue-300",
                },
                {
                  icon: Sparkles,
                  title: "Robotics & IoT",
                  desc: "Wireless actuation, sensor fusion & cloud monitoring",
                  color: "text-purple-300",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-4"
                  >
                    <Icon className={`h-5 w-5 ${item.color} mb-2`} />
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-xs text-slate-400 leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            {/* Soft Skills & Languages */}
            <div className="border-t border-slate-800 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300 mb-2.5">
                  Core Engineering Mindset
                </span>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-1 text-xs text-cyan-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-purple-300 mb-2.5">
                  <Globe className="h-3.5 w-3.5" />
                  Languages
                </span>
                <div className="flex flex-wrap gap-2">
                  {PROFILE.languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="rounded-lg border border-purple-400/25 bg-purple-500/10 px-2.5 py-1 text-xs text-purple-200"
                    >
                      {lang.name}{" "}
                      <span className="text-slate-400">({lang.level})</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Animated E-Mobility & Robotics Telemetry Graphic (Parallax) */}
          <div ref={parallaxCardRef} className="lg:col-span-5 space-y-5">
            <div className="glass-panel rounded-3xl p-6 border border-cyan-400/25 shadow-neon-cyan relative overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-cyan-300">
                  E-MOBILITY &amp; ROBOTICS SCHEMATIC
                </span>
                <span className="rounded-full bg-emerald-500/15 border border-emerald-400/30 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                  ACTIVE TELEMETRY
                </span>
              </div>

              {/* Custom Animated EV & Robotic SVG Diagram */}
              <svg
                viewBox="0 0 420 260"
                className="w-full h-auto"
                role="img"
                aria-label="Animated Electric Vehicle and Robotic Embedded Control Diagram"
              >
                <defs>
                  <linearGradient id="evFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="50%" stopColor="#3b82f6" />
                    <stop offset="100%" stopColor="#a855f7" />
                  </linearGradient>
                </defs>

                {/* Chassis / EV Silhouette */}
                <path
                  d="M55 150 L85 110 L175 100 L255 108 L315 135 L335 155 L55 155 Z"
                  fill="rgba(15, 23, 42, 0.85)"
                  stroke="url(#evFlow)"
                  strokeWidth="2"
                />
                {/* Wheels */}
                <circle cx="115" cy="160" r="24" fill="#090f24" stroke="#22d3ee" strokeWidth="2.5" />
                <circle cx="115" cy="160" r="9" fill="none" stroke="#60a5fa" strokeWidth="2" />
                <circle cx="280" cy="160" r="24" fill="#090f24" stroke="#a855f7" strokeWidth="2.5" />
                <circle cx="280" cy="160" r="9" fill="none" stroke="#c084fc" strokeWidth="2" />

                {/* Battery Pack & Inverter Nodes */}
                <rect
                  x="138"
                  y="122"
                  width="80"
                  height="22"
                  rx="4"
                  fill="rgba(34,211,238,0.14)"
                  stroke="#22d3ee"
                  strokeWidth="1.5"
                />
                <text x="178" y="137" textAnchor="middle" fill="#67e8f9" fontSize="9" fontFamily="monospace">
                  BMS // EV PACK
                </text>

                {/* Animated Energy Bus Path */}
                <path
                  d="M218 133 L280 133 L280 160"
                  fill="none"
                  stroke="#22d3ee"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                >
                  {!prefersReducedMotion && (
                    <animate
                      attributeName="stroke-dashoffset"
                      from="20"
                      to="0"
                      dur="1.2s"
                      repeatCount="indefinite"
                    />
                  )}
                </path>

                {/* Robotic Telemetry Arm / Sensor Node */}
                <path
                  d="M200 100 L200 58 L275 40"
                  fill="none"
                  stroke="#a855f7"
                  strokeWidth="2"
                />
                <circle cx="200" cy="58" r="5" fill="#22d3ee" />
                <circle cx="275" cy="40" r="6" fill="#a855f7" />
                {/* Signal waves */}
                <circle cx="275" cy="40" r="14" fill="none" stroke="#a855f7" strokeOpacity="0.45">
                  {!prefersReducedMotion && (
                    <animate
                      attributeName="r"
                      values="8;22;8"
                      dur="2.4s"
                      repeatCount="indefinite"
                    />
                  )}
                </circle>

                {/* Labels */}
                <rect x="20" y="20" width="142" height="44" rx="8" fill="rgba(12,20,43,0.9)" stroke="rgba(56,189,248,0.3)" />
                <text x="32" y="38" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                  NODE: EPMCE HOSUR
                </text>
                <text x="32" y="53" fill="#22d3ee" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  EMBEDDED + EV LAB
                </text>

                <rect x="250" y="202" width="150" height="42" rx="8" fill="rgba(12,20,43,0.9)" stroke="rgba(168,85,247,0.35)" />
                <text x="262" y="219" fill="#94a3b8" fontSize="8.5" fontFamily="monospace">
                  ACTUATION BUS
                </text>
                <text x="262" y="234" fill="#c084fc" fontSize="10" fontFamily="monospace" fontWeight="bold">
                  PWM • UART • SPI
                </text>
              </svg>

              <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
                <div className="rounded-xl bg-slate-900/75 border border-slate-700/60 p-3">
                  <span className="block font-mono text-[10px] text-slate-400">INSTITUTION</span>
                  <span className="block font-semibold text-white mt-0.5">
                    Er. Perumal Manimekalai College of Engineering
                  </span>
                </div>
                <div className="rounded-xl bg-slate-900/75 border border-slate-700/60 p-3">
                  <span className="block font-mono text-[10px] text-slate-400">GRADUATION</span>
                  <span className="block font-semibold text-cyan-300 mt-0.5">
                    B.E. ECE — Class of 2027
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
