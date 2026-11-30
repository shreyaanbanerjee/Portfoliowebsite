import React from "react";
import { portfolioData } from "../data/portfolio";
import { Zap, Code2, Trophy, TrendingUp } from "lucide-react";

export function MetricsStrip() {
  const { metrics } = portfolioData;

  const renderIcon = (type: string) => {
    switch (type) {
      case "zap":
        return <Zap className="w-3.5 h-3.5 text-accent" />;
      case "code2":
        return <Code2 className="w-3.5 h-3.5 text-accent" />;
      case "trophy":
        return <Trophy className="w-3.5 h-3.5 text-accent" />;
      case "trendingUp":
        return <TrendingUp className="w-3.5 h-3.5 text-accent" />;
      default:
        return <Zap className="w-3.5 h-3.5 text-accent" />;
    }
  };

  return (
    <section className="py-7 border-b border-border-light dark:border-border-dark bg-slate-50/40 dark:bg-[#0E0E12]/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, idx) => (
            <div
              key={idx}
              className="relative p-4 rounded-lg border border-border-light dark:border-border-dark bg-white dark:bg-[#121216] shadow-sm hover:border-border-lightHover dark:hover:border-border-darkHover transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 truncate">
                    {metric.label}
                  </span>
                  <div className="p-1 rounded bg-slate-100 dark:bg-card-darkElevated">
                    {renderIcon(metric.icon)}
                  </div>
                </div>

                <div className="text-2xl font-mono font-bold tracking-tight text-slate-900 dark:text-white mb-1">
                  {metric.value}
                </div>
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-400 font-mono leading-relaxed mt-1">
                {metric.subtext}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
