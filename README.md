# Shreyaan Banerjee — Portfolio Website

A fast, static-exportable software engineering portfolio website designed for job applications across **Backend & Distributed Systems**, **Applied AI / Full-Stack**, and **Quant / Systems** roles.

## Tech Stack
- **Framework**: Next.js 14 (App Router) + TypeScript (Strict Mode)
- **Styling**: Tailwind CSS with custom engineering dark/light theme tokens and hairline borders
- **Icons**: Lucide React + clean brand SVGs
- **Typography**: Inter (Body/UI) + JetBrains Mono (Metrics, dates, tags)
- **Architecture**: `output: 'export'` static site generation (`out/` directory ready for Cloudflare Pages, Vercel, or GitHub Pages)

---

## Getting Started

### Local Development
```bash
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Static Export
```bash
npm run build
```
This generates the zero-runtime static export inside `out/`.

---

## Customizing Your Content

All data, copy, metrics, and links are strictly centralized in a single typed configuration file:
- **`src/data/portfolio.ts`**

### Resume PDFs
Drop your 3 role-tailored PDFs into `public/resumes/`:
1. `public/resumes/Shreyaan_Banerjee_SDE.pdf` — Backend / Distributed SDE
2. `public/resumes/Shreyaan_Banerjee_AI.pdf` — Applied AI / Full-Stack
3. `public/resumes/Shreyaan_Banerjee_Quant.pdf` — Quant / Systems

---

## Placeholders Checklist Before Deployment

Update the following keys in `src/data/portfolio.ts`:

| Key / Location | Placeholder | Description |
| :--- | :--- | :--- |
| `personal.social.github` | `[REPLACE_GITHUB_URL]` | Personal GitHub profile link |
| `personal.social.linkedin` | `[REPLACE_LINKEDIN_URL]` | LinkedIn profile link |
| `personal.social.codeforces` | `[REPLACE_CF_URL]` | Codeforces profile link |
| `personal.social.leetcode` | `[REPLACE_LC_URL]` | LeetCode profile link |
| `projects[0].links.github` | `[REPLACE_AEGIS_GITHUB]` | Aegis GitHub repository |
| `projects[1].links.github` | `[REPLACE_ARTHSETU_GITHUB]` | ArthSetu GitHub repository |
| `projects[1].links.demo` | `[REPLACE_ARTHSETU_DEMO]` | ArthSetu Live demo / video |
| `projects[2].links.github` | `[REPLACE_MAHAGUARD_GITHUB]` | MahaGuard GitHub repository |
| `projects[2].links.demo` | `[REPLACE_MAHAGUARD_DEMO]` | MahaGuard Live demo / video |
| `projects[3].links.github` | `[REPLACE_DREAMCOMPANION_GITHUB]` | DreamCompanion GitHub repository |
| `projects[3].links.demo` | `[REPLACE_DREAMCOMPANION_DEMO]` | DreamCompanion Live demo |
