"use client";

import React from "react";
import { ThemeProvider } from "../components/ThemeProvider";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { ExperienceSection } from "../components/ExperienceSection";
import { ProjectsSection } from "../components/ProjectsSection";
import { SkillsSection } from "../components/SkillsSection";
import { BackgroundSection } from "../components/BackgroundSection";
import { Footer } from "../components/Footer";

export default function Home() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-[var(--bg)] text-[var(--fg)]">
        <Navbar />
        <main className="max-w-3xl mx-auto px-5 sm:px-6">
          <Hero />
          <ExperienceSection />
          <ProjectsSection />
          <SkillsSection />
          <BackgroundSection />
          <Footer />
        </main>
      </div>
    </ThemeProvider>
  );
}
