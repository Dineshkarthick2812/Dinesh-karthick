"use client";

import React, { useState } from "react";
import { MotionConfig } from "framer-motion";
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
import type { ProjectItem } from "@/data/portfolioData";

export default function PortfolioPage() {
  const [savedProjectIds, setSavedProjectIds] = useState<string[]>([]);
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const toggleSaveProject = (id: string) => {
    setSavedProjectIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0F171E] text-[#F2F4F8]">
        <Navbar savedCount={savedProjectIds.length} />

        <main id="main-content">
          <HeroSection
            savedProjectIds={savedProjectIds}
            onToggleSaveProject={toggleSaveProject}
            onOpenProjectModal={setActiveModalProject}
          />
          <AboutSection />
          <ProjectsSection
            savedProjectIds={savedProjectIds}
            onToggleSaveProject={toggleSaveProject}
            activeModalProject={activeModalProject}
            onOpenProjectModal={setActiveModalProject}
          />
          <SkillsSection />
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
