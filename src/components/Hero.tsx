"use client";

import React, { useState } from "react";
import { portfolioData } from "../data/portfolio";

export function Hero() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    try {
      navigator.clipboard?.writeText(personal.email)?.catch(() => {});
    } catch {
      // Ignore clipboard permission errors in restricted contexts
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const linkClass =
    "underline decoration-[var(--border)] underline-offset-4 hover:decoration-[var(--fg)] hover:text-[var(--fg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] rounded-sm";

  return (
    <section className="pt-12 pb-12 sm:pt-16 sm:pb-14">
      <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--fg)] mb-5">
        {personal.name}
      </h1>

      <div className="space-y-4 text-[15px] sm:text-base leading-relaxed text-[var(--muted)]">
        <p>{personal.intro}</p>
        <p>{personal.lookingFor}</p>
      </div>

      <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[var(--muted)]">
        <a
          href={personal.resumePath}
          target="_blank"
          rel="noopener noreferrer"
          className={`${linkClass} text-[var(--fg)] font-medium`}
        >
          Resume (PDF) ↗
        </a>
        <a
          href={personal.social.github}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          GitHub ↗
        </a>
        <a
          href={personal.social.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          LinkedIn ↗
        </a>
        <a
          href={personal.social.codeforces}
          target="_blank"
          rel="noopener noreferrer"
          className={linkClass}
        >
          Codeforces ↗
        </a>
        <span className="inline-flex items-center gap-2">
          <a href={personal.social.email} className={linkClass}>
            {personal.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="font-mono text-xs text-[var(--subtle)] hover:text-[var(--fg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] rounded-sm"
          >
            {copied ? "(copied)" : "(copy)"}
          </button>
        </span>
      </div>
    </section>
  );
}
