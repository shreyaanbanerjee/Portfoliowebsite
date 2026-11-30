import React from "react";
import { portfolioData } from "../data/portfolio";
import { Code, Cpu, Database, Network } from "lucide-react";

export function SkillsSection() {
  const { skills } = portfolioData;

  const categoryIcons: Record<string, React.ReactNode> = {
    Languages: <Code className="w-4 h-4 text-accent" />,
    "Backend & Distributed": <Network className="w-4 h-4 text-emerald-500" />,
    "Data, Cloud & DevOps": <Database className="w-4 h-4 text-indigo-400" />,
    "Applied AI & Quant": <Cpu className="w-4 h-4 text-amber-500" />,
  };

  return (
    <section id="skills" className="py-14 md:py-20 border-b border-border-light dark:border-border-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-accent mb-1.5">
              03 / Technical Competencies
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Core Skills & Tooling
            </h2>
          </div>
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Systems, Cloud & Applied AI Stack
          </div>
        </div>

        {/* 4-Column Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {skills.map((group) => (
            <div
              key={group.category}
              className="p-5 rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-[#121216] shadow-sm hover:border-border-lightHover dark:hover:border-border-darkHover transition-all flex flex-col justify-start"
            >
              <div className="flex items-center space-x-2.5 mb-4 pb-3 border-b border-border-light dark:border-border-dark">
                <div className="p-1.5 rounded-md bg-slate-100 dark:bg-card-darkElevated">
                  {categoryIcons[group.category] || <Code className="w-4 h-4 text-accent" />}
                </div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white tracking-tight">
                  {group.category}
                </h3>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-1 rounded text-xs font-mono bg-slate-100/70 dark:bg-[#181822] text-slate-800 dark:text-slate-200 border border-border-light dark:border-border-dark hover:border-accent hover:text-accent transition-colors"
                  >
                    {skill}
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
