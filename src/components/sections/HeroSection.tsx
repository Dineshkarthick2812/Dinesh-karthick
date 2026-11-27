"use client";

import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, BatteryCharging, Cpu, Download, Mail, MapPin, Radio } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";
import MagneticButton from "@/components/ui/MagneticButton";

const MicrochipCanvas = dynamic(() => import("@/components/three/MicrochipCanvas"), {
  ssr: false,
  loading: () => (
    <div className="glass-panel rounded-3xl h-[340px] sm:h-[420px] lg:h-[460px] flex items-center justify-center border border-cyan-400/20">
      <div className="flex flex-col items-center gap-3">
        <Cpu className="h-12 w-12 text-cyan-300 animate-pulse" />
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-cyan-300/80">
          Loading 3D Silicon Core...
        </span>
      </div>
    </div>
  ),
});

export default function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedText, setTypedText] = useState(PROFILE.roles[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setTypedText(PROFILE.roles[0]);
      return;
    }

    const currentRole = PROFILE.roles[roleIndex];
    const speed = isDeleting ? 28 : 52;

    const timeout = window.setTimeout(() => {
      if (!isDeleting) {
        const next = currentRole.slice(0, typedText.length + 1);
        setTypedText(next);
        if (next === currentRole) {
          window.setTimeout(() => setIsDeleting(true), 1450);
        }
      } else {
        const next = currentRole.slice(0, typedText.length - 1);
        setTypedText(next);
        if (next === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % PROFILE.roles.length);
        }
      }
    }, speed);

    return () => window.clearTimeout(timeout);
  }, [typedText, isDeleting, roleIndex, prefersReducedMotion]);

  return (
    <section
      id="hero"
      className="relative z-10 min-h-screen flex items-center pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Hero Narrative */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Pill */}
            <div className="inline-flex flex-wrap items-center gap-3 rounded-full border border-cyan-400/25 bg-slate-900/70 px-4 py-1.5 backdrop-blur-md">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                OPEN TO EMBEDDED & HARDWARE ROLES
              </span>
              <span className="hidden sm:inline text-slate-600">|</span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-300">
                <MapPin className="h-3.5 w-3.5 text-cyan-400" />
                {PROFILE.location}
              </span>
            </div>

            {/* Name */}
            <div>
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.28em] text-cyan-300/90 mb-2">
                Hello, I am
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.08]">
                {PROFILE.name}
              </h1>
            </div>

            {/* Animated Role Typer */}
            <div className="min-h-[2.75rem] flex items-center">
              <div className="inline-flex items-center gap-2.5 rounded-xl border border-blue-400/25 bg-blue-500/10 px-4 py-2 backdrop-blur-sm">
                <Radio className="h-4 w-4 text-cyan-300 shrink-0" />
                <span className="font-mono text-sm sm:text-base font-medium text-cyan-200">
                  {typedText}
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-4 w-0.5 bg-cyan-300 align-middle animate-pulse"
                  />
                </span>
              </div>
            </div>

            {/* Tagline */}
            <p className="text-xl sm:text-2xl font-medium leading-snug text-gradient-tech max-w-2xl">
              {PROFILE.tagline}
            </p>

            <p className="text-sm sm:text-base text-slate-300/90 max-w-2xl leading-relaxed">
              Final-year B.E. Electronics &amp; Communication Engineering undergraduate combining
              microcontroller hardware prototyping, sensor telemetry, industrial manufacturing
              exposure, and E-Mobility learning to engineer reliable connected systems.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticButton
                href={PROFILE.resumePath}
                download="Dinesh_Karthick_D_Resume.pdf"
                variant="primary"
                ariaLabel="Download Dinesh Karthick D Resume PDF"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </MagneticButton>

              <MagneticButton href="#projects" variant="secondary">
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </MagneticButton>

              <MagneticButton href="#contact" variant="ghost">
                <Mail className="h-4 w-4 text-purple-300" />
                Contact Me
              </MagneticButton>
            </div>

            {/* Telemetry Key Metrics Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
              {[
                { label: "Degree", value: "B.E. ECE", sub: "2023 – 2027" },
                { label: "Hardware Builds", value: "03+", sub: "IoT & Robotics" },
                { label: "Industry Tracks", value: "05", sub: "EV, VLSI, Auto" },
                { label: "Core Stack", value: "MCU / IoT", sub: "ESP32 • Arduino" },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-panel rounded-2xl px-3.5 py-3 border border-cyan-400/15"
                >
                  <span className="block font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    {stat.label}
                  </span>
                  <span className="block font-display text-lg font-bold text-white mt-0.5">
                    {stat.value}
                  </span>
                  <span className="block text-[11px] text-cyan-300/80">{stat.sub}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right 3D Microchip + Telemetry HUD */}
          <motion.div
            initial={prefersReducedMotion ? undefined : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative glass-panel rounded-3xl p-4 sm:p-6 border border-cyan-400/25 shadow-neon-blue">
              {/* Top HUD Bar */}
              <div className="flex items-center justify-between border-b border-cyan-400/15 pb-3 mb-2">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-cyan-200">
                    SILICON CORE // 3D INTERACTIVE
                  </span>
                </div>
                <span className="font-mono text-[10px] text-purple-300 border border-purple-400/30 bg-purple-500/10 px-2 py-0.5 rounded-md">
                  MOVE POINTER
                </span>
              </div>

              <MicrochipCanvas />

              {/* Animated EV & Robotic Status Pills */}
              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <div className="flex items-center gap-2.5 rounded-xl border border-cyan-400/20 bg-slate-900/70 px-3 py-2">
                  <BatteryCharging className="h-4 w-4 text-cyan-300 shrink-0" />
                  <div className="leading-tight">
                    <span className="block text-[10px] font-mono uppercase text-slate-400">
                      E-Mobility
                    </span>
                    <span className="block text-xs font-medium text-white">Bajaj BEST @ PESU</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-xl border border-purple-400/20 bg-slate-900/70 px-3 py-2">
                  <Cpu className="h-4 w-4 text-purple-300 shrink-0" />
                  <div className="leading-tight">
                    <span className="block text-[10px] font-mono uppercase text-slate-400">
                      Embedded &amp; IoT
                    </span>
                    <span className="block text-xs font-medium text-white">Arduino • ESP32</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
