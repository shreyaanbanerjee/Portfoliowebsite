"use client";

import React, { useState } from "react";
import { portfolioData } from "../data/portfolio";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import {
  ArrowDown,
  FileText,
  Mail,
  Copy,
  Code2,
  Check,
} from "lucide-react";

export function Hero() {
  const { personal } = portfolioData;
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-10 pb-12 md:pt-16 md:pb-16 border-b border-border-light dark:border-border-dark overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[550px] h-[250px] bg-accent/5 dark:bg-accent/[0.04] blur-[100px] pointer-events-none -z-10" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        {/* Status Pill */}
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-mono mb-5">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>{personal.status}</span>
        </div>

        {/* Name */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-slate-900 dark:text-white mb-2.5">
          {personal.name}
        </h1>

        {/* Headline */}
        <p className="text-lg sm:text-xl font-medium text-slate-800 dark:text-slate-200 mb-3.5 tracking-tight">
          {personal.headline}
        </p>

        {/* Bio */}
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 max-w-3xl leading-relaxed mb-7">
          {personal.bio}
        </p>

        {/* Action CTAs */}
        <div className="flex flex-wrap items-center gap-3 mb-6">
          {/* View Projects CTA */}
          <a
            href="#projects"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold bg-slate-900 dark:bg-white text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-slate-200 transition-colors shadow-sm"
          >
            <span>View Projects</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>

          {/* Single Resume CTA Button */}
          <a
            href={personal.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold border border-border-light dark:border-border-dark bg-white dark:bg-card-dark text-slate-900 dark:text-white hover:border-accent hover:text-accent transition-colors shadow-sm"
          >
            <FileText className="w-3.5 h-3.5 text-accent" />
            <span>Resume</span>
          </a>

          {/* Email CTA */}
          <a
            href={personal.social.email}
            className="inline-flex items-center space-x-2 px-4 py-2 rounded-lg text-xs font-semibold border border-border-light dark:border-border-dark bg-slate-100/60 dark:bg-card-dark/60 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:border-slate-400 dark:hover:border-slate-500 transition-colors"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Get in Touch</span>
          </a>

          {/* Copy Email Button with toast state */}
          <button
            onClick={copyEmail}
            className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg text-xs font-mono border border-dashed border-border-light dark:border-border-dark bg-transparent text-slate-600 dark:text-slate-400 hover:border-accent hover:text-accent transition-colors"
            title="Click to copy email address"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-emerald-500 font-semibold">Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-400" />
                <span>{personal.email}</span>
              </>
            )}
          </button>
        </div>

        {/* Compact inline social links */}
        <div className="flex flex-wrap items-center gap-4 pt-3.5 border-t border-border-light dark:border-border-dark text-xs font-mono text-slate-500 dark:text-slate-400">
          <span className="text-slate-400 dark:text-slate-500">Connect:</span>
          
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
      </div>
    </section>
  );
}
