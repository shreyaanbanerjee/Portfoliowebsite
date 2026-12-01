"use client";

import React, { useEffect, useState } from "react";
import { portfolioData, Project } from "../data/portfolio";
import {
  AegisDiagram,
  ArthSetuDiagram,
  MahaGuardDiagram,
  DreamCompanionDiagram,
} from "./ProjectDiagrams";
import { X } from "lucide-react";

export function ProjectsSection() {
  const { projects } = portfolioData;
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveProject(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeProject]);

  const renderDiagram = (svgType: Project["architecture"]["svgType"]) => {
    switch (svgType) {
      case "aegis":
        return <AegisDiagram />;
      case "arthsetu":
        return <ArthSetuDiagram />;
      case "mahaguard":
        return <MahaGuardDiagram />;
      case "dreamcompanion":
        return <DreamCompanionDiagram />;
    }
  };

  const linkClass =
    "underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--fg)] hover:text-[var(--fg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] rounded-sm";

  return (
    <section id="projects" className="py-10 sm:py-12 border-t border-[var(--border)]">
      <h2 className="text-base font-semibold tracking-tight text-[var(--fg)] mb-8">
        Projects
      </h2>

      <div className="space-y-9">
        {projects.map((project) => (
          <article key={project.id}>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1.5 mb-2">
              <h3 className="text-[15px] font-medium text-[var(--fg)]">
                {project.title}
                <span className="font-normal text-[var(--muted)]">
                  {" "}
                  ({project.subtitle})
                </span>
              </h3>

              <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--muted)] shrink-0">
                <a
                  href={project.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Code ↗
                </a>
                {project.links.demo && (
                  <a
                    href={project.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Live ↗
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="text-[var(--muted)] hover:text-[var(--fg)] underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--fg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] rounded-sm"
                >
                  Architecture notes →
                </button>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[var(--muted)] mb-2.5">
              {project.description}
            </p>

            <p className="font-mono text-xs text-[var(--subtle)]">
              {project.stack.join(" · ")}
            </p>
          </article>
        ))}
      </div>

      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/50 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="architecture-modal-title"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg border border-[var(--border)] bg-[var(--bg)] text-[var(--fg)] shadow-xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <h3
                  id="architecture-modal-title"
                  className="text-lg font-semibold tracking-tight text-[var(--fg)]"
                >
                  {activeProject.title} ({activeProject.subtitle})
                </h3>
                <p className="text-sm text-[var(--muted)] mt-1.5 leading-relaxed">
                  {activeProject.architecture.summary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close architecture notes"
                className="p-1.5 rounded border border-[var(--border)] text-[var(--muted)] hover:text-[var(--fg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mb-6 p-3 rounded border border-[var(--border)] bg-[var(--surface)] overflow-x-auto">
              <div className="min-w-[640px]">
                {renderDiagram(activeProject.architecture.svgType)}
              </div>
            </div>

            <ol className="space-y-3 mb-6">
              {activeProject.architecture.steps.map((st) => (
                <li
                  key={st.step}
                  className="text-sm leading-relaxed text-[var(--muted)] flex items-start gap-3"
                >
                  <span className="font-mono text-xs text-[var(--subtle)] pt-0.5 shrink-0">
                    {st.step}.
                  </span>
                  <div>
                    <span className="font-medium text-[var(--fg)]">
                      {st.title}:{" "}
                    </span>
                    <span>{st.detail}</span>
                  </div>
                </li>
              ))}
            </ol>

            <div className="pt-4 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--muted)]">
              <span className="font-mono text-[var(--subtle)]">
                {activeProject.stack.join(" · ")}
              </span>
              <div className="flex items-center gap-4">
                <a
                  href={activeProject.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Code ↗
                </a>
                {activeProject.links.demo && (
                  <a
                    href={activeProject.links.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Live ↗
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
