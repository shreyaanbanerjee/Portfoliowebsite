# Shreyaan Banerjee — Software Engineering Portfolio

A fast, static-exportable single-page portfolio built for **Backend Systems, Distributed Systems & Applied AI** software engineering roles.

**Live Site (AWS Amplify Hosting):** [https://main.dlt363ihk8ujd.amplifyapp.com](https://main.dlt363ihk8ujd.amplifyapp.com)

---

## Tech Stack
- **Framework:** Next.js 14 (App Router, `output: 'export'`, `trailingSlash: true`, `images.unoptimized: true`)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS with accessible dark (`#0A0A0C`) / light theme toggle and 1px hairline borders
- **Typography:** `Inter` (UI/body) + `JetBrains Mono` (metrics, dates, stack tags) via `next/font/google`
- **Icons & Diagrams:** Lucide React + custom inline SVG system architecture diagrams with dark/light legibility
- **Hosting:** AWS Amplify Hosting (`ap-south-1`, serving static assets from `out/`)

---

## Features & Sections
- **Hero & Sticky Navbar:** Direct anchor navigation, dark/light theme toggle, one-click email copy (`shre6745@gmail.com`), social links, and a single `Resume` button (`/resumes/ShreyaanBanerjeeDec.pdf`).
- **Proof-of-Work Metrics Strip:** Key impact highlights across Tarana Wireless, competitive programming, hackathons, and academics.
- **Experience Timeline:** Tarana Wireless (SDET Intern) and Noventiq India (AWS Cloud Infrastructure Intern).
- **Featured Systems:** Filterable 2x2 grid (`All (4)`, `Backend & Systems`, `Applied AI`, `Analytics & Systems`) featuring **Aegis**, **ArthSetu**, **MahaGuard AI**, and **DreamCompanion**, each with an interactive **Architecture & Deep Dive** modal and inline SVG diagram.
- **Core Skills, Education & Writing:** Categorized technical stack, IIIT Pune academic profile + coursework + achievements, and architecture write-up synopsis modals.

---

## Getting Started

Requires **Node.js 20** (pinned in `.nvmrc`).

### Local Development
```bash
nvm use 20
npm ci
npm run dev
```
Open [http://localhost:3000](http://localhost:3000).

### Production Static Export
```bash
npm run build
```
Generates the zero-runtime static bundle inside `out/` (including `out/index.html`, `out/404.html`, `_next/static/`, and `out/resumes/ShreyaanBanerjeeDec.pdf`).

---

## Updating Content & Resume

All personal data, experience bullets, project links, metrics, and skills are centralized in:
- [`src/data/portfolio.ts`](src/data/portfolio.ts)

To update your resume PDF, replace:
- `public/resumes/ShreyaanBanerjeeDec.pdf` (or update `personal.resumePath` in `src/data/portfolio.ts`).

---

## AWS Amplify Deployment

This repository includes [`amplify.yml`](amplify.yml) and [`.nvmrc`](.nvmrc) configured for static export hosting from `out/`.

### Option A: Auto-Deploy via GitHub
Connect `shreyaanbanerjee/Portfoliowebsite` (`main` branch) in the AWS Amplify Console (`ap-south-1` → `shreyaan-portfolio`). Amplify will automatically detect `amplify.yml` and build from `out/`.

### Option B: Direct CLI Deploy (`out/` bundle)
```bash
npm run build
(cd out && zip -r -q ../portfolio-out.zip . -x "*.DS_Store")

DEP_JSON=$(aws amplify create-deployment --region ap-south-1 --app-id dlt363ihk8ujd --branch-name main)
JOB_ID=$(echo "$DEP_JSON" | python3 -c "import sys, json; print(json.load(sys.stdin)['jobId'])")
UPLOAD_URL=$(echo "$DEP_JSON" | python3 -c "import sys, json; print(json.load(sys.stdin)['zipUploadUrl'])")

curl -s -S -X PUT -T portfolio-out.zip "$UPLOAD_URL"
aws amplify start-deployment --region ap-south-1 --app-id dlt363ihk8ujd --branch-name main --job-id "$JOB_ID"
rm -f portfolio-out.zip
```
