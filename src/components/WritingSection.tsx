"use client";

import React, { useState } from "react";
import { portfolioData, TechnicalArticle } from "../data/portfolio";
import { BookOpen, ExternalLink, X, ArrowRight } from "lucide-react";

export function WritingSection() {
  const { technicalArticles } = portfolioData;
  const [activeArticle, setActiveArticle] = useState<TechnicalArticle | null>(null);

  return (
    <section id="writing" className="py-14 md:py-20 border-b border-border-light dark:border-border-dark">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-accent mb-1.5">
              05 / Engineering Notes & Writing
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
              Technical Write-Ups & Architecture Notes
            </h2>
          </div>
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Systems & Concurrency Deep Dives
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {technicalArticles.map((article, idx) => (
            <div
              key={idx}
              className="p-5 rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-[#121216] shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-accent-muted text-accent">
                    {article.tag}
                  </span>
                  <div className="flex items-center space-x-1 text-slate-400">
                    <BookOpen className="w-3.5 h-3.5 text-accent" />
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white tracking-tight mb-2">
                  {article.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {article.description}
                </p>
              </div>

              <div className="pt-3 border-t border-border-light dark:border-border-dark">
                <button
                  onClick={() => setActiveArticle(article)}
                  className="w-full py-2 px-3 rounded-lg text-xs font-mono font-medium border border-border-light dark:border-border-dark bg-slate-50 dark:bg-card-dark text-slate-800 dark:text-slate-200 hover:border-accent hover:text-accent transition-colors flex items-center justify-between group"
                >
                  <span>Read Architecture Synopsis</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Synopsis Modal */}
      {activeArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          <div
            className="relative w-full max-w-2xl rounded-xl border border-border-light dark:border-border-dark bg-white dark:bg-[#101017] text-slate-900 dark:text-slate-100 shadow-2xl p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setActiveArticle(null)}
              className="absolute top-5 right-5 p-2 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-card-darkElevated transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="mb-4">
              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold bg-accent-muted text-accent">
                {activeArticle.tag}
              </span>
              <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white mt-2">
                {activeArticle.title}
              </h3>
            </div>

            <div className="p-4 rounded-lg bg-slate-50 dark:bg-[#161622] border border-border-light dark:border-border-dark text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {activeArticle.summaryModal}
            </div>

            <div className="pt-4 border-t border-border-light dark:border-border-dark flex items-center justify-between text-xs font-mono text-slate-500">
              <span>Full write-up will be published on LinkedIn / technical blog.</span>
              <button
                onClick={() => setActiveArticle(null)}
                className="px-3 py-1.5 rounded border border-border-light dark:border-border-dark text-slate-700 dark:text-slate-300 hover:text-accent"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
