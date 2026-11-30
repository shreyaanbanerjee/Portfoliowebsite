---
name: portfolio-qa
description: Audits the built portfolio for static-export build errors, broken links, dark/light contrast, SVG diagram legibility, and desktop/mobile layout bugs using the browser tool. Use after building or editing UI components, or before deployment.
---

# Portfolio Verification Checklist

Run every step in order before declaring the build ready:

1. **Static Build Check**
   - Run `npm run build` and confirm TypeScript, ESLint, and Next.js static export (`out/`) complete with zero errors or warnings.

2. **Browser Inspection (Desktop & Mobile)**
   - Launch the local server and open the site with the browser tool.
   - Inspect **1440×900 (desktop)** and **390×844 (mobile)** in **both dark mode and light mode**.
   - Confirm zero browser console errors, hydration mismatches, or horizontal scrollbars (`scrollWidth <= innerWidth`).

3. **Interactive Flow Test**
   - Click every project track tab (`All`, `Backend & Systems`, `Applied AI`, `Quant & Data`) and verify the card count updates properly.
   - Open every project's **Architecture & Deep Dive** modal and confirm the SVG diagram has no overlapping labels, unreadable contrast, or clipped boxes on mobile.
   - Open the **Resume Dropdown** and verify all three links point to `/resumes/Shreyaan_Banerjee_SDE.pdf`, `/resumes/Shreyaan_Banerjee_AI.pdf`, and `/resumes/Shreyaan_Banerjee_Quant.pdf`.
   - Click the **Copy Email** button and confirm visible feedback appears.

4. **Fix & Report**
   - Fix any visual or functional defects found, re-verify in the browser, and end with a short table listing: build status, checks passed, and every remaining `[REPLACE_...]` placeholder in `src/data/portfolio.ts`.