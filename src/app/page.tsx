"use client";

import React from "react";
import { ThemeProvider } from "../components/ThemeProvider";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { MetricsStrip } from "../components/MetricsStrip";
import { ExperienceSection } from "../components/ExperienceSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { SkillsSection } from "../components/SkillsSection";
import { EducationSection } from "../components/EducationSection";
import { WritingSection } from "../components/WritingSection";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--canvas-bg)] text-[var(--canvas-text)] selection:bg-accent/20 selection:text-accent">
        <Navbar />
        <main>
          <Hero />
          <MetricsStrip />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <EducationSection />
          <WritingSection />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}
