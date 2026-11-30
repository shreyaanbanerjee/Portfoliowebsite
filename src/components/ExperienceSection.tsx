import React from "react";
import { portfolioData } from "../data/portfolio";
import { Calendar, MapPin } from "lucide-react";

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-12 md:py-18 border-b border-border-light dark:border-border-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-accent mb-1.5">
              01 / Engineering Roles
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Work Experience
            </h2>
          </div>
          <div className="hidden sm:flex items-center space-x-2 text-xs font-mono text-slate-500 dark:text-slate-400">
            <span className="w-2 h-2 rounded-full bg-accent" />
            <span>Distributed & Cloud Systems</span>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-border-light dark:border-border-dark space-y-10">
          {experience.map((item, index) => (
            <div key={index} className="relative group">
              {/* Timeline dot */}
              <div
                className={`absolute -left-[31px] sm:-left-[39px] top-1.5 w-3.5 h-3.5 rounded-full border-2 transition-colors ${
                  item.current
                    ? "bg-emerald-500 border-white dark:border-[#0A0A0C] ring-4 ring-emerald-500/20"
                    : "bg-slate-400 dark:bg-slate-600 border-white dark:border-[#0A0A0C]"
                }`}
              />

              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1.5">
                <div className="flex items-center space-x-2">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">
                    {item.company}
                  </h3>
                  {item.current && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                      Active
                    </span>
                  )}
                </div>

                <div className="flex items-center space-x-3 text-xs font-mono text-slate-500 dark:text-slate-400">
                  <span className="inline-flex items-center space-x-1">
                    <Calendar className="w-3 h-3 text-slate-400" />
                    <span>{item.period}</span>
                  </span>
                  <span className="inline-flex items-center space-x-1">
                    <MapPin className="w-3 h-3 text-slate-400" />
                    <span>{item.location}</span>
                  </span>
                </div>
              </div>

              {/* Role Title */}
              <p className="text-sm font-semibold text-accent mb-3">
                {item.role}
              </p>

              {/* Bullet Points */}
              <ul className="space-y-2 mb-4">
                {item.bullets.map((bullet, bIdx) => (
                  <li
                    key={bIdx}
                    className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed flex items-start"
                  >
                    <span className="text-accent mr-2.5 font-mono select-none">›</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Stack Pills */}
              <div className="flex flex-wrap gap-1.5 pt-1">
                {item.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-card-darkElevated text-slate-700 dark:text-slate-300 border border-border-light dark:border-border-dark"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
