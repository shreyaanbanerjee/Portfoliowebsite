# Workspace Rules — Shreyaan Portfolio

## Truthfulness & Content Integrity
- Never invent metrics, job titles, dates, testimonials, or project features.
- Keep ALL personal data, URLs, metrics, experience, and projects inside `src/data/portfolio.ts`. Components must read from that file—no hardcoded copy inside JSX.
- Keep exact internship titles (`Software Development Engineer in Test (SDET) Intern`, `AWS Cloud Infrastructure Intern`) for background-check accuracy, and never include "SDET" or "Product Management" in the hero headline.
- Use `[REPLACE_...]` for any missing external link; never guess a GitHub or demo URL.

## Tech & Build Invariants
- Next.js App Router + TypeScript (strict mode) + Tailwind CSS.
- Must remain 100% static-export compatible (`output: 'export'` in `next.config.*`). No server-only runtime routes, no unoptimized remote image dependencies that break static export.
- Respect `prefers-reduced-motion` on all transitions.
- Every interactive control (resume dropdown, theme toggle, project track filter tabs, SVG architecture modal, copy-email button) must be keyboard-accessible with visible focus rings.

## Visual Bar
- High-craft engineering minimalism: crisp dark default + accessible light mode toggle, subtle 1px borders, strong typographic hierarchy, monospace for metrics/dates/stack tags.
- No skill percentage bars, no stock photos, no floating 3D blobs, no typewriter text effects.
- Inline SVG architecture diagrams must have explicit `viewBox`, readable labels on both dark and light themes (using CSS variables or `currentColor`), and zero clipped text.