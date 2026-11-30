import React from "react";
import { portfolioData } from "../data/portfolio";
import { GraduationCap, Calendar, Trophy, BookOpen } from "lucide-react";

export function EducationSection() {
  const { education, achievements } = portfolioData;

  return (
    <section id="education" className="py-14 md:py-20 border-b border-border-light dark:border-border-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <div className="text-xs font-mono uppercase tracking-wider text-accent mb-1.5">
            04 / Academic & Competitive Background
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Education, Honors & Milestones
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          {/* Education Card (5 Cols) */}
          <div className="lg:col-span-5 p-6 rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-[#121216] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center space-x-2 text-xs font-mono text-accent mb-3">
                <GraduationCap className="w-4 h-4" />
                <span>UNIVERSITY PROFILE</span>
              </div>

              <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-1">
                {education.institution}
              </h3>

              <div className="text-sm font-semibold text-slate-800 dark:text-slate-200 mb-1">
                {education.degree}
              </div>

              <div className="inline-block px-2.5 py-0.5 rounded text-xs font-mono bg-accent-muted text-accent font-medium mb-3">
                {education.honors}
              </div>

              <div className="flex items-center space-x-1.5 text-xs font-mono text-slate-500 dark:text-slate-400 mb-5">
                <Calendar className="w-3.5 h-3.5" />
                <span>{education.period}</span>
              </div>

              {/* Core Coursework */}
              <div className="mb-5 pt-3 border-t border-border-light dark:border-border-dark">
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-2 flex items-center space-x-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-accent" />
                  <span>CORE COURSEWORK:</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2 py-0.5 rounded text-[11px] font-mono bg-slate-100 dark:bg-card-darkElevated text-slate-700 dark:text-slate-300 border border-border-light dark:border-border-dark"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>

              {/* Academic Milestones */}
              <div className="mb-4 pt-3 border-t border-border-light dark:border-border-dark">
                <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400 mb-2">
                  ACADEMIC RECORD:
                </div>
                <div className="flex flex-wrap gap-2 text-xs font-mono text-slate-600 dark:text-slate-400">
                  {education.academicMilestones.map((m, idx) => (
                    <span key={idx} className="inline-flex items-center space-x-1">
                      <span className="text-accent">•</span>
                      <span>{m}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* CGPA Strip */}
            <div className="pt-4 border-t border-border-light dark:border-border-dark grid grid-cols-2 gap-3">
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-card-darkElevated">
                <div className="text-[10px] font-mono uppercase text-slate-400 mb-0.5">
                  Overall CGPA
                </div>
                <div className="text-lg font-mono font-bold text-slate-900 dark:text-white">
                  {education.cgpa}
                </div>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 dark:bg-card-darkElevated">
                <div className="text-[10px] font-mono uppercase text-slate-400 mb-0.5">
                  Honors AI CGPA
                </div>
                <div className="text-lg font-mono font-bold text-accent">
                  {education.honorsCgpa}
                </div>
              </div>
            </div>
          </div>

          {/* Achievements Card (7 Cols) */}
          <div className="lg:col-span-7 p-6 rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-[#121216] shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4 pb-2 border-b border-border-light dark:border-border-dark">
                <div className="flex items-center space-x-2 text-xs font-mono text-emerald-500">
                  <Trophy className="w-4 h-4" />
                  <span>COMPETITIVE & ACADEMIC ACHIEVEMENTS</span>
                </div>
                <span className="text-[11px] font-mono text-slate-400">Class of 2027</span>
              </div>

              <div className="space-y-3">
                {achievements.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-lg border border-border-light dark:border-border-dark bg-slate-50/50 dark:bg-[#16161F] hover:border-accent/40 transition-colors"
                  >
                    <div className="flex items-baseline justify-between mb-1">
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white tracking-tight flex items-center">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent mr-2" />
                        {item.title}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-400 pl-3.5 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
