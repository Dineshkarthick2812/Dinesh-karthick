"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Globe, Layers, Zap } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import { SectionHeader } from "@/components/ui/MotionPrimitives";

export default function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="py-16 sm:py-24 scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Profile Synopsis"
          title="About"
          highlight="Dinesh Karthick D"
          subtitle={PROFILE.aboutHeadline}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Executive Bio */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 prime-panel rounded-2xl p-6 sm:p-8 space-y-4"
          >
            {PROFILE.aboutParagraphs.map((paragraph, idx) => (
              <p key={idx} className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {paragraph}
              </p>
            ))}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {[
                {
                  icon: Cpu,
                  title: "Embedded & VLSI",
                  desc: "MCU interfacing, UART/SPI/I2C & VHDL circuit simulation",
                },
                {
                  icon: Zap,
                  title: "E-Mobility Systems",
                  desc: "EV powertrains, BMS concepts & industrial control panels",
                },
                {
                  icon: Layers,
                  title: "Robotics & IoT",
                  desc: "Wireless actuation, sensor fusion & cloud monitoring",
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-white/10 bg-[#0F171E] p-4"
                  >
                    <Icon className="h-5 w-5 text-[#00A8E1] mb-2" />
                    <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                    <p className="mt-1 text-xs text-[#99B0BE] leading-relaxed">{item.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="border-t border-white/10 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-[#00A8E1] mb-2">
                  Core Engineering Mindset
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PROFILE.softSkills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/10 bg-[#0F171E] px-2.5 py-1 text-xs text-slate-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-[#00A8E1] mb-2">
                  <Globe className="h-3.5 w-3.5" />
                  Languages
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PROFILE.languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="rounded-md border border-white/10 bg-[#0F171E] px-2.5 py-1 text-xs text-slate-200"
                    >
                      {lang.name} <span className="text-[#8197A4]">({lang.level})</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Clean E-Mobility & Robotics Architecture Panel */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5 prime-panel rounded-2xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-[#00A8E1]">
                E-Mobility &amp; Embedded Architecture
              </span>
              <span className="rounded bg-[#00A8E1]/15 px-2 py-0.5 font-mono text-[10px] font-semibold text-[#66D1F5]">
                VERIFIED TRACK
              </span>
            </div>

            <svg
              viewBox="0 0 420 250"
              className="w-full h-auto rounded-xl bg-[#0F171E] border border-white/10"
              role="img"
              aria-label="Electric Vehicle and Embedded Control Diagram"
            >
              <path
                d="M55 150 L85 110 L175 100 L255 108 L315 135 L335 155 L55 155 Z"
                fill="#1B2530"
                stroke="#00A8E1"
                strokeWidth="1.8"
              />
              <circle cx="115" cy="160" r="23" fill="#0F171E" stroke="#1A98FF" strokeWidth="2.2" />
              <circle cx="115" cy="160" r="9" fill="none" stroke="#CBD5E1" strokeWidth="1.8" />
              <circle cx="280" cy="160" r="23" fill="#0F171E" stroke="#1A98FF" strokeWidth="2.2" />
              <circle cx="280" cy="160" r="9" fill="none" stroke="#CBD5E1" strokeWidth="1.8" />

              <rect
                x="138"
                y="122"
                width="82"
                height="22"
                rx="4"
                fill="#232F3E"
                stroke="#00A8E1"
                strokeWidth="1.4"
              />
              <text x="179" y="137" textAnchor="middle" fill="#F2F4F8" fontSize="9" fontFamily="monospace">
                BMS // EV PACK
              </text>

              <path
                d="M220 133 L280 133 L280 160"
                fill="none"
                stroke="#00A8E1"
                strokeWidth="2"
                strokeDasharray="6 4"
              >
                {!prefersReducedMotion && (
                  <animate
                    attributeName="stroke-dashoffset"
                    from="20"
                    to="0"
                    dur="1.4s"
                    repeatCount="indefinite"
                  />
                )}
              </path>

              <path d="M200 100 L200 58 L275 42" fill="none" stroke="#94A3B8" strokeWidth="1.8" />
              <circle cx="200" cy="58" r="4.5" fill="#00A8E1" />
              <circle cx="275" cy="42" r="5.5" fill="#1A98FF" />

              <rect x="20" y="18" width="144" height="42" rx="6" fill="#1B2530" stroke="rgba(255,255,255,0.12)" />
              <text x="30" y="35" fill="#8197A4" fontSize="8" fontFamily="monospace">
                NODE: EPMCE HOSUR
              </text>
              <text x="30" y="50" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                EMBEDDED + EV LAB
              </text>

              <rect x="248" y="196" width="152" height="40" rx="6" fill="#1B2530" stroke="rgba(255,255,255,0.12)" />
              <text x="258" y="213" fill="#8197A4" fontSize="8" fontFamily="monospace">
                CONTROL PROTOCOLS
              </text>
              <text x="258" y="227" fill="#00A8E1" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                PWM • UART • SPI • I2C
              </text>
            </svg>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-lg bg-[#0F171E] border border-white/10 p-3">
                <span className="block font-mono text-[10px] text-[#8197A4]">INSTITUTION</span>
                <span className="block font-semibold text-white mt-0.5">
                  Er. Perumal Manimekalai College of Engineering
                </span>
              </div>
              <div className="rounded-lg bg-[#0F171E] border border-white/10 p-3">
                <span className="block font-mono text-[10px] text-[#8197A4]">GRADUATION</span>
                <span className="block font-semibold text-[#00A8E1] mt-0.5">
                  B.E. ECE — Class of 2027
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
