"use client";

import React, { useState } from "react";
import { portfolioData, Project } from "../data/portfolio";
import { GithubIcon } from "./SocialIcons";
import {
  AegisDiagram,
  ArthSetuDiagram,
  MahaGuardDiagram,
  DreamCompanionDiagram,
} from "./ProjectDiagrams";
import {
  ExternalLink,
  Layers,
  X,
  ArrowRight,
} from "lucide-react";

type Track = "All (4)" | "Backend & Systems" | "Applied AI" | "Analytics & Systems";

export function ProjectsSection() {
  const { projects } = portfolioData;
  const [activeTrack, setActiveTrack] = useState<Track>("All (4)");
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null);

  const tracks: Track[] = [
    "All (4)",
    "Backend & Systems",
    "Applied AI",
    "Analytics & Systems",
  ];

  const filteredProjects = projects.filter((project) => {
    if (activeTrack === "All (4)") return true;
    return project.tracks.includes(activeTrack as "Backend & Systems" | "Applied AI" | "Analytics & Systems");
  });

  const renderDiagram = (svgType: string) => {
    switch (svgType) {
      case "aegis":
        return <AegisDiagram />;
      case "arthsetu":
        return <ArthSetuDiagram />;
      case "mahaguard":
        return <MahaGuardDiagram />;
      case "dreamcompanion":
        return <DreamCompanionDiagram />;
      default:
        return null;
    }
  };

  return (
    <section id="projects" className="py-14 md:py-20 border-b border-border-light dark:border-border-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-accent mb-1.5">
              02 / Production & Research Code
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Featured Systems
            </h2>
          </div>

          {/* Track Filter Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 p-1 rounded-lg border border-border-light dark:border-border-dark bg-slate-100/70 dark:bg-[#121216]">
            {tracks.map((track) => (
              <button
                key={track}
                onClick={() => setActiveTrack(track)}
                className={`px-3 py-1.5 rounded-md text-xs font-mono transition-all ${
                  activeTrack === track
                    ? "bg-white dark:bg-card-darkElevated text-slate-900 dark:text-white font-semibold shadow-sm border border-border-light dark:border-border-dark"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {track}
              </button>
            ))}
          </div>
        </div>

        {/* 2x2 Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="flex flex-col justify-between p-6 rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-[#121216] hover:border-border-lightHover dark:hover:border-border-darkHover transition-all shadow-sm group"
            >
              <div>
                {/* Header Track Badges & Readable Link Buttons */}
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tracks.map((t) => (
                      <span
                        key={t}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-accent-muted text-accent font-medium"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center space-x-2">
                    {project.links.github && (
                      <a
                        href={project.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 px-2.5 py-1 rounded text-xs font-mono font-medium border border-border-light dark:border-border-dark bg-slate-50 dark:bg-card-dark text-slate-700 dark:text-slate-300 hover:border-accent hover:text-accent transition-colors"
                        title="View Source on GitHub"
                      >
                        <GithubIcon className="w-3.5 h-3.5" />
                        <span>Code</span>
                      </a>
                    )}
                    {project.links.demo && (
                      <a
                        href={project.links.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-1 px-2.5 py-1 rounded text-xs font-mono font-medium border border-border-light dark:border-border-dark bg-accent-muted text-accent hover:bg-accent hover:text-white transition-colors"
                        title="View Live Demo"
                      >
                        <ExternalLink className="w-3.5 h-3.5" />
                        <span>Live</span>
                      </a>
                    )}
                  </div>
                </div>

                {/* Title & Subtitle */}
                <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white group-hover:text-accent transition-colors mb-1">
                  {project.title}
                  <span className="text-slate-400 dark:text-slate-500 font-normal text-sm ml-2">
                    — {project.subtitle}
                  </span>
                </h3>

                {/* Summary */}
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                  {project.summary}
                </p>

                {/* Engineering Highlights */}
                <ul className="space-y-2 mb-6">
                  {project.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed flex items-start"
                    >
                      <span className="text-accent mr-2 font-mono select-none">▸</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5 mb-5 pt-3 border-t border-border-light dark:border-border-dark">
                  {project.stack.map((s) => (
                    <span
                      key={s}
                      className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-card-darkElevated text-slate-700 dark:text-slate-300 border border-border-light dark:border-border-dark"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Architecture & Deep Dive CTA */}
                <button
                  onClick={() => setActiveModalProject(project)}
                  className="w-full py-2.5 px-3 rounded-lg text-xs font-mono font-medium border border-border-light dark:border-border-dark bg-slate-50 dark:bg-card-dark text-slate-800 dark:text-slate-200 hover:border-accent hover:text-accent hover:bg-accent/5 flex items-center justify-center space-x-2 transition-all group/btn"
                >
                  <Layers className="w-3.5 h-3.5 text-accent" />
                  <span>Architecture & Deep Dive</span>
                  <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deep Dive Architecture Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-[#0E0E14] text-slate-900 dark:text-slate-100 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Close Button */}
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-card-darkElevated transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="mb-6">
              <div className="flex items-center space-x-2 text-xs font-mono text-accent mb-1.5">
                <Layers className="w-4 h-4" />
                <span>SYSTEM ARCHITECTURE SPECIFICATION</span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                {activeModalProject.title} — {activeModalProject.subtitle}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                {activeModalProject.architecture.summary}
              </p>
            </div>

            {/* Visual Architecture Diagram Container */}
            <div className="mb-8 p-4 rounded-lg border border-slate-200 dark:border-slate-800 bg-slate-900 overflow-x-auto shadow-inner">
              <div className="min-w-[680px]">
                {renderDiagram(activeModalProject.architecture.svgType)}
              </div>
            </div>

            {/* Execution Pipeline Steps */}
            <div className="mb-6">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-4">
                Dataflow & Execution Pipeline
              </h4>
              <div className="space-y-3">
                {activeModalProject.architecture.steps.map((st) => (
                  <div
                    key={st.step}
                    className="p-3.5 rounded-lg border border-border-light dark:border-border-dark bg-slate-50 dark:bg-[#14141C] flex items-start space-x-3.5"
                  >
                    <span className="w-6 h-6 rounded-md bg-accent/15 text-accent font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {st.step}
                    </span>
                    <div>
                      <div className="text-xs font-mono font-semibold text-slate-900 dark:text-white">
                        {st.title}
                      </div>
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                        {st.detail}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer / Source */}
            <div className="pt-4 border-t border-border-light dark:border-border-dark flex items-center justify-between">
              <div className="flex flex-wrap gap-1.5">
                {activeModalProject.stack.map((s) => (
                  <span
                    key={s}
                    className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 dark:bg-card-dark text-slate-600 dark:text-slate-400"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex items-center space-x-3">
                {activeModalProject.links.github && (
                  <a
                    href={activeModalProject.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs font-mono text-slate-700 dark:text-slate-300 hover:text-accent"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>View Repository</span>
                  </a>
                )}
                {activeModalProject.links.demo && (
                  <a
                    href={activeModalProject.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1.5 text-xs font-mono text-accent hover:underline"
                  >
                    <ExternalLink className="w-4 h-4" />
                    <span>Live Service</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
