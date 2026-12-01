import React from "react";
import { portfolioData } from "../data/portfolio";

export function SkillsSection() {
  const { skills } = portfolioData;

  return (
    <section id="skills" className="py-10 sm:py-12 border-t border-[var(--border)]">
      <h2 className="text-base font-semibold tracking-tight text-[var(--fg)] mb-7">
        Skills
      </h2>

      <dl className="space-y-3.5 text-sm">
        {skills.map((group) => (
          <div
            key={group.category}
            className="grid grid-cols-1 sm:grid-cols-[150px_1fr] gap-1 sm:gap-4 items-baseline"
          >
            <dt className="text-[var(--subtle)] font-medium">
              {group.category}
            </dt>
            <dd className="text-[var(--muted)] leading-relaxed">
              {group.items}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
