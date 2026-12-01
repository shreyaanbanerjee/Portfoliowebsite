"use client";

import React, { useState } from "react";
import { portfolioData } from "../data/portfolio";

export function Footer() {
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
    <footer className="py-10 border-t border-[var(--border)] text-xs text-[var(--subtle)]">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
          <span>{personal.city}</span>
          <span aria-hidden="true">·</span>
          <a href={personal.social.email} className={linkClass}>
            {personal.email}
          </a>
          <button
            type="button"
            onClick={copyEmail}
            className="font-mono hover:text-[var(--fg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] rounded-sm"
          >
            {copied ? "(copied)" : "(copy email)"}
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href={personal.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            GitHub
          </a>
          <a
            href={personal.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            LinkedIn
          </a>
          <a
            href={personal.social.codeforces}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Codeforces
          </a>
          <a
            href={personal.social.codechef}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            CodeChef
          </a>
        </div>
      </div>
    </footer>
  );
}
