"use client";

import React from "react";
import { ArrowUp, Cpu, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-cyan-400/15 bg-obsidian/90 backdrop-blur-lg">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-500/10 text-cyan-300">
              <Cpu className="h-5 w-5" />
            </div>
            <div>
              <p className="font-display text-sm font-bold tracking-wider text-white">
                {PROFILE.name}
              </p>
              <p className="text-xs text-slate-400">
                {PROFILE.tagline}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/60 text-slate-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/60 text-slate-300 transition hover:border-blue-400/50 hover:text-blue-300"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-900/60 text-slate-300 transition hover:border-purple-400/50 hover:text-purple-300"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="#hero"
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 rounded-xl border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-2 text-xs font-mono uppercase tracking-wider text-cyan-200 transition hover:bg-cyan-500/20"
            >
              Top
              <ArrowUp className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-slate-800/80 pt-6 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} {PROFILE.name}. Crafted with Next.js, Three.js, GSAP & Framer Motion.
          </p>
          <p className="font-mono text-[11px] text-slate-500">
            HOSUR, TAMIL NADU // B.E. ECE 2023–2027
          </p>
        </div>
      </div>
    </footer>
  );
}
