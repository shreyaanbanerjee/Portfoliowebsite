"use client";

import React from "react";
import { useTheme } from "./ThemeProvider";
import { portfolioData } from "../data/portfolio";
import { Moon, Sun } from "lucide-react";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { personal } = portfolioData;

  const linkClass =
    "hover:text-[var(--fg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] rounded-sm";

  return (
    <header className="border-b border-[var(--border)] bg-[var(--bg)]">
      <div className="max-w-3xl mx-auto px-5 sm:px-6 py-3.5 sm:py-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <a
          href="#"
          className="order-1 text-sm font-medium tracking-tight text-[var(--fg)] hover:opacity-75 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] rounded-sm"
        >
          {personal.name}
        </a>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
          className="order-2 sm:order-3 p-1.5 -mr-1.5 text-[var(--muted)] hover:text-[var(--fg)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fg)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)] rounded-sm"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4" aria-hidden="true" />
          ) : (
            <Moon className="w-4 h-4" aria-hidden="true" />
          )}
        </button>

        <nav
          aria-label="Primary"
          className="order-3 sm:order-2 w-full sm:w-auto sm:ml-auto flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-[var(--muted)]"
        >
          <a href="#projects" className={linkClass}>
            Projects
          </a>
          <a href="#experience" className={linkClass}>
            Experience
          </a>
          <a
            href={personal.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            Resume
          </a>
          <a href={personal.social.email} className={linkClass}>
            Email
          </a>
        </nav>
      </div>
    </header>
  );
}
