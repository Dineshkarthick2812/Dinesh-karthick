"use client";

import React from "react";
import { MotionConfig } from "framer-motion";
import CircuitBackground from "@/components/background/CircuitBackground";
import CustomCursor from "@/components/ui/CustomCursor";
import { PageTransitionCurtain } from "@/components/ui/MotionPrimitives";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import CertificationsSection from "@/components/sections/CertificationsSection";
import EducationSection from "@/components/sections/EducationSection";
import ContactSection from "@/components/sections/ContactSection";

export default function PortfolioPage() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-slate-100">
        <PageTransitionCurtain />
        <CircuitBackground />
        <CustomCursor />
        <Navbar />

        <main id="main-content" className="relative z-10">
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <CertificationsSection />
          <EducationSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
