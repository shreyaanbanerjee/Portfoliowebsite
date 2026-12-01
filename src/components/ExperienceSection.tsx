import React from "react";
import { portfolioData } from "../data/portfolio";

export function ExperienceSection() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="py-10 sm:py-12 border-t border-[var(--border)]">
      <h2 className="text-base font-semibold tracking-tight text-[var(--fg)] mb-8">
        Experience
      </h2>

      <div className="space-y-10">
        {experience.map((item) => (
          <article key={`${item.company}-${item.period}`}>
            <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
              <h3 className="text-[15px] font-medium text-[var(--fg)]">
                {item.company}
              </h3>
              <span className="font-mono text-xs text-[var(--subtle)]">
                {item.period} · {item.location}
              </span>
            </div>

            <p className="text-sm text-[var(--muted)] mb-3.5">{item.role}</p>

            <ul className="space-y-2 mb-3.5 text-sm leading-relaxed text-[var(--muted)]">
              {item.bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="text-[var(--subtle)] select-none shrink-0" aria-hidden="true">
                    -
                  </span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <p className="font-mono text-xs text-[var(--subtle)]">
              {item.stack.join(" · ")}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
