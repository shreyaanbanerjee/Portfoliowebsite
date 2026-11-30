"use client";

import React, { useState } from "react";
import { portfolioData } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import {
  Mail,
  Copy,
  Check,
  FileText,
  ArrowUp,
  Code2,
} from "lucide-react";

export function Footer() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="contact" className="py-14 md:py-18 bg-slate-50 dark:bg-[#070709] border-t border-border-light dark:border-border-dark">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Contact Banner */}
        <div className="p-6 sm:p-8 rounded-2xl border border-border-light dark:border-border-dark bg-white dark:bg-[#101015] shadow-sm mb-10">
          <div className="flex items-center space-x-2 text-xs font-mono text-emerald-500 mb-2">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>AVAILABLE FOR FULL-TIME / NEW GRAD 2027</span>
          </div>

          <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-white mb-2">
            Let&apos;s build fast, resilient software.
          </h3>

          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 max-w-2xl leading-relaxed mb-6">
            {personal.targetRoles}
          </p>

          <div className="flex flex-wrap items-center gap-3">
            {/* Direct Mailto */}
            <a
              href={personal.social.email}
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Send Email</span>
            </a>

            {/* Direct Resume CTA */}
            <a
              href={personal.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-semibold border border-border-light dark:border-border-dark bg-white dark:bg-card-dark text-slate-800 dark:text-slate-200 hover:border-accent hover:text-accent transition-colors shadow-sm"
            >
              <FileText className="w-3.5 h-3.5 text-accent" />
              <span>View Resume (PDF)</span>
            </a>

            {/* Copy Button */}
            <button
              onClick={copyEmail}
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-lg text-xs font-mono font-medium border border-border-light dark:border-border-dark bg-slate-100 dark:bg-card-dark text-slate-800 dark:text-slate-200 hover:border-accent hover:text-accent transition-colors"
              title="Copy email to clipboard"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-500 font-semibold">Copied shre6745@gmail.com</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy shre6745@gmail.com</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 border-t border-border-light dark:border-border-dark flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-500 dark:text-slate-400">
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={personal.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 hover:text-slate-900 dark:hover:text-white transition-colors"
            >
              <GithubIcon className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
            <a
              href={personal.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 hover:text-[#0077B5] transition-colors"
            >
              <LinkedinIcon className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <a
              href={personal.social.codeforces}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 hover:text-rose-500 transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>Codeforces</span>
            </a>
            <a
              href={personal.social.codechef}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-1 hover:text-amber-500 transition-colors"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>CodeChef</span>
            </a>
          </div>

          <div className="flex items-center space-x-4">
            <span>© 2026 Shreyaan Banerjee</span>
            <button
              onClick={scrollToTop}
              className="p-1.5 rounded-md hover:bg-slate-200 dark:hover:bg-card-dark transition-colors"
              title="Scroll to top"
            >
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
