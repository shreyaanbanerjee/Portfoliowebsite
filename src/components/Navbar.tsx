"use client";

import React, { useState } from "react";
import { useTheme } from "./ThemeProvider";
import { portfolioData } from "../data/portfolio";
import {
  FileText,
  Moon,
  Sun,
  Menu,
  X,
} from "lucide-react";

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Skills", href: "#skills" },
    { name: "Education", href: "#education" },
    { name: "Writing", href: "#writing" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border-light dark:border-border-dark bg-white/85 dark:bg-[#0A0A0C]/90 backdrop-blur-md transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-15 flex items-center justify-between">
        {/* Brand */}
        <a
          href="#"
          className="group flex items-center space-x-2 text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
          <div className="w-6 h-6 rounded bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 flex items-center justify-center font-mono font-bold text-[11px] group-hover:scale-105 transition-transform">
            SB
          </div>
          <span className="font-mono text-xs text-slate-500 dark:text-slate-400 group-hover:text-slate-900 dark:group-hover:text-slate-200 transition-colors">
            ~/shreyaan
          </span>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 text-xs font-medium tracking-wide">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex items-center space-x-3">
          {/* Single Resume Button */}
          <a
            href={portfolioData.personal.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-md text-xs font-medium font-mono border border-border-light dark:border-border-dark bg-slate-100/80 dark:bg-card-dark text-slate-800 dark:text-slate-200 hover:border-accent hover:text-accent transition-all duration-150"
          >
            <FileText className="w-3.5 h-3.5 text-accent" />
            <span>Resume</span>
          </a>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="p-1.5 rounded-md border border-border-light dark:border-border-dark text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white bg-slate-100/50 dark:bg-card-dark transition-colors"
          >
            {theme === "dark" ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-slate-700" />
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Open navigation menu"
            className="md:hidden p-1.5 rounded-md border border-border-light dark:border-border-dark text-slate-600 dark:text-slate-400"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border-light dark:border-border-dark bg-white dark:bg-[#0A0A0C] px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#16161D] rounded-md transition-colors"
            >
              {link.name}
            </a>
          ))}
          <div className="pt-2 border-t border-border-light dark:border-border-dark">
            <a
              href={portfolioData.personal.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-1.5 px-3 py-2 text-xs font-mono font-medium text-accent hover:underline"
            >
              <FileText className="w-3.5 h-3.5 text-accent" />
              <span>Resume (PDF) ↗</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
