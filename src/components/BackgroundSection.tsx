import React from "react";
import { portfolioData } from "../data/portfolio";

export function BackgroundSection() {
  const { background } = portfolioData;
  const { education, achievements } = background;

  return (
    <section id="background" className="py-10 sm:py-12 border-t border-[var(--border)]">
      <h2 className="text-base font-semibold tracking-tight text-[var(--fg)] mb-7">
        Background
      </h2>

      <div className="mb-7">
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
          <h3 className="text-[15px] font-medium text-[var(--fg)]">
            {education.institution}
          </h3>
          <span className="font-mono text-xs text-[var(--subtle)]">
            {education.period}
          </span>
        </div>
        <p className="text-sm text-[var(--muted)] mb-2">{education.detail}</p>
        <p className="font-mono text-xs text-[var(--subtle)] leading-relaxed">
          Coursework: {education.coursework}
        </p>
      </div>

      <ul className="space-y-2 text-sm leading-relaxed text-[var(--muted)]">
        {achievements.map((item, idx) => (
          <li key={idx} className="flex items-start gap-2.5">
            <span className="text-[var(--subtle)] select-none shrink-0" aria-hidden="true">
              -
            </span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
