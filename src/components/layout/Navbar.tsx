"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bookmark, Download, Menu, X } from "lucide-react";
import { PROFILE } from "@/data/portfolioData";

const NAV_LINKS = [
  { label: "Home", href: "#hero" },
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Journey", href: "#journey" },
  { label: "Credentials", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar({ savedCount = 0 }: { savedCount?: number }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("#hero");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((item) => document.querySelector(item.href)).filter(
      Boolean
    ) as Element[];

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[120] focus:rounded-lg focus:bg-[#00A8E1] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#0F171E]/95 backdrop-blur-md border-b border-white/10 shadow-lg"
            : "bg-gradient-to-b from-[#0F171E]/95 via-[#0F171E]/60 to-transparent"
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px]"
        >
          {/* Prime-style Clean Wordmark */}
          <a href="#hero" className="group flex flex-col leading-none">
            <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-white">
              dinesh<span className="text-[#00A8E1]">karthick</span>
            </span>
            {/* Signature subtle Prime-inspired arc */}
            <svg viewBox="0 0 110 10" className="w-24 h-2.5 mt-0.5" aria-hidden="true">
              <path
                d="M4 3 Q55 10 102 3"
                fill="none"
                stroke="#00A8E1"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <path d="M96 1 L104 3 L99 8" fill="none" stroke="#00A8E1" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </a>

          {/* Desktop Navigation Tabs */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`relative rounded-md px-3.5 py-2 text-sm font-medium transition-colors ${
                      isActive ? "text-white" : "text-[#99B0BE] hover:text-white"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="prime-nav-underline"
                        transition={{ type: "spring", stiffness: 360, damping: 32 }}
                        className="absolute bottom-0.5 left-3 right-3 h-0.5 rounded-full bg-[#00A8E1]"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Right Prime Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {savedCount > 0 && (
              <a
                href="#projects"
                title="Saved Projects Watchlist"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#1B2530] px-3 py-2 text-xs font-medium text-slate-200 hover:border-[#00A8E1]/60"
              >
                <Bookmark className="h-3.5 w-3.5 text-[#00A8E1] fill-[#00A8E1]" />
                <span>Saved ({savedCount})</span>
              </a>
            )}
            <a
              href={PROFILE.resumePath}
              download="Dinesh_Karthick_D_Resume.pdf"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-[#1B2530] px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-[#232F3E] hover:border-[#00A8E1]/50"
            >
              <Download className="h-3.5 w-3.5 text-[#00A8E1]" />
              Resume
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center rounded-lg bg-[#00A8E1] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#1A98FF]"
            >
              Hire Me
            </a>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#1B2530] text-white"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden overflow-hidden border-t border-white/10 bg-[#0F171E]"
            >
              <div className="mx-auto max-w-7xl px-4 py-4 space-y-1">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-lg px-4 py-2.5 text-sm font-medium ${
                      activeId === link.href
                        ? "bg-[#1B2530] text-white border-l-2 border-[#00A8E1]"
                        : "text-[#99B0BE] hover:bg-[#1B2530] hover:text-white"
                    }`}
                  >
                    {link.label}
                  </a>
                ))}
                <div className="pt-3 flex gap-2">
                  <a
                    href={PROFILE.resumePath}
                    download="Dinesh_Karthick_D_Resume.pdf"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-[#00A8E1] px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    <Download className="h-4 w-4" />
                    Resume PDF
                  </a>
                  <a
                    href="#contact"
                    onClick={() => setMobileOpen(false)}
                    className="flex-1 inline-flex items-center justify-center rounded-lg border border-white/15 bg-[#1B2530] px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    Hire Me
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
