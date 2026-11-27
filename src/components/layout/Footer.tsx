"use client";

import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#0B1117]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="font-display text-base font-bold text-white">
              {PROFILE.name} <span className="text-[#00A8E1]">//</span> B.E. ECE
            </p>
            <p className="mt-1 text-xs text-[#99B0BE]">{PROFILE.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Send email"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1B2530] text-slate-300 transition hover:border-[#00A8E1]/60 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1B2530] text-slate-300 transition hover:border-[#00A8E1]/60 hover:text-white"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#1B2530] text-slate-300 transition hover:border-[#00A8E1]/60 hover:text-white"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="#hero"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#1B2530] px-3.5 py-2 text-xs font-medium text-white transition hover:border-[#00A8E1]/60"
            >
              Back to Top
              <ArrowUp className="h-3.5 w-3.5 text-[#00A8E1]" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-white/10 pt-6 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {PROFILE.name}. All rights reserved.</p>
          <p className="font-mono text-[11px] text-[#8197A4]">
            Hosur, Tamil Nadu • Electronics &amp; Communication Engineering
          </p>
        </div>
      </div>
    </footer>
  );
}
