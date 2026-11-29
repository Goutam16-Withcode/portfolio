# Goutam Sharma — ML & Generative AI Portfolio

> Architectural blueprint portfolio for **Goutam Sharma** (`Data Scientist | Machine Learning & Generative AI`), built with **Next.js 15 (App Router)**, **TypeScript**, local `Geist` / `Geist Mono` / `Caveat` typography, **Groq-powered grounded RAG**, and interactive ML/multi-agent labs.

---

## Highlights

- **Architectural Blueprint Design System**
  - Centered `780px` editorial spine framed by continuous dashed vertical rails and horizontal section intersection joints.
  - Dual theme (`Crisp Paper Light` with Sky `#bae6fd` + `Warm Obsidian Dark` with Gold `#fcd34d`) with a **Circular View-Transition** theme wipe and opt-in **Web Audio** keycap clicks.
  - **Figma Bounding-Box Inspector + Full-Page X-Ray Mode (`[ ] X-Ray`)**: Inspects navbar items by default and expands live `W × H` pixel boxes and `<Component />` tags across the entire page when toggled.
  - **Recruiter Role-Lens Switcher**: Dynamically prioritizes experience, projects, and highlights for `All Work`, `ML Systems`, `GenAI & Agents`, or `Research & Vision`.

- **`Goutam.ask()` — Grounded Groq AI + Semantic Cache (`/api/ask`)**
  - Architectural query workbench (floating `GS.ask()` dock + `⌘K` palette) grounded strictly in Goutam's resume, research, projects, and blog posts.
  - Powered server-side by **Groq (`openai/gpt-oss-120b` with fallback chain)**, a **semantic Jaccard cache** (`~1ms` repeat hits), multi-turn conversation history, 3-stage trace progress, and clickable deep-link citations.

- **Interactive ML & Multi-Agent Workbench (`/lab`)**
  - **Bugify 8-Agent Debugger**: Step through preset tracebacks or paste any custom Python traceback (`POST /api/bugify` with live Groq JSON diff synthesis + AST fallback) across the 8-node LangGraph DAG (`AST Analyzer` → `Qdrant 384d` → `Patcher` → `OWASP` → `Big-O` → `Test Gen` → `Docker Pytest` → `Retry Router`).
  - **Atlas GraphRAG & MCP Explorer**: Interactive node-link traversal comparing `14ms` Semantic Cache hits against multi-hop GraphRAG + MCP + Self-Correction traces.
  - **Hash & FlyRank AI Benchmarks**: Interactive `2,928`-hour rolling window MAE/RMSE charts (`-44.74% MAE`, `-51.34% RMSE`) and 5-stage CLI steppers (`49 tests`, `30,000 pages`, `0.740 P@50`).
  - **ChitraBodh (IIT Gandhinagar) Vision/OCR Viewer**: Side-by-side comparison of 5 OCR & vision-language models (`EasyOCR 60.32% char F1`, `Tesseract 50.72% word F1`, LCS & CLIP scores) with `PyMuPDF` + `BLIP-Large`.

- **Multi-Route Architecture**
  - `/` — Editorial homepage with Role-Lens Switcher, Experience timeline, Featured Projects (**Atlas**, **Bugify**, **ANVESH**, **ChitraBodh**), Labs, Activity Heatmap, Skills Matrix & Achievements
  - `/projects` & `/projects/[slug]` — Deep-dive case studies with architecture breakdowns, trade-offs, and failure modes
  - `/lab` — Full-screen interactive ML & Agent workbench
  - `/blogs` & `/blogs/[slug]` — Engineering write-ups on temporal/domain leakage, Docker patch sandboxing, and arXiv OCR benchmarking
  - `/guestbook` — Persistent visitor guestbook (`/api/guestbook`)
  - `/resume` — Print-ready single-sheet resume (`@media print`)
  - `/og` — Dynamic `1200×630` OpenGraph card endpoint (`next/og`)

---

## Featured Projects Linked

- **Atlas** — [Goutam16-Withcode/Atlas](https://github.com/Goutam16-Withcode/Atlas)
- **Bugify** — [Goutam16-Withcode/Bugify](https://github.com/Goutam16-Withcode/Bugify)
- **ANVESH (अन्वेष)** — [Goutam16-Withcode/Anvesh.github.io](https://github.com/Goutam16-Withcode/Anvesh.github.io)
- **ChitraBodh (IIT Gandhinagar)** — [Goutam16-Withcode/ChitraBodh](https://github.com/Goutam16-Withcode/ChitraBodh)

---

## Local Development

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables
cp .env.example .env.local
# Add your GROQ_API_KEY inside .env.local

# 3. Run the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Environment Variables

| Variable | Purpose | Default |
|---|---|---|
| `GROQ_API_KEY` | Server-side Groq API key for `/api/ask` and `/api/bugify` | — (falls back to Local RAG & AST analyzer) |
| `GROQ_MODEL` | Primary Groq chat model ID | `openai/gpt-oss-120b` |
| `CODEFORCES_HANDLE` | Live Codeforces telemetry handle in `/api/telemetry` | `Goutam_Sharma78` |
| `NEXT_PUBLIC_GITHUB_URL` | GitHub profile URL | `https://github.com/Goutam16-Withcode` |
| `NEXT_PUBLIC_LINKEDIN_URL` | LinkedIn profile URL | `https://www.linkedin.com/in/goutam-sharma-3179262a4/` |
| `NEXT_PUBLIC_KAGGLE_URL` | Kaggle profile URL | `https://www.kaggle.com/goutamsharma12` |
| `NEXT_PUBLIC_LEETCODE_URL` | LeetCode profile URL | `https://leetcode.com/u/goutam___/` |
| `NEXT_PUBLIC_CODEFORCES_URL` | Codeforces profile URL | `https://codeforces.com/profile/Goutam_Sharma78` |

---

## Deploy on Vercel

1. Import `Goutam16-Withcode/portfolio` at [vercel.com/new](https://vercel.com/new).
2. Add `GROQ_API_KEY`, `GROQ_MODEL=openai/gpt-oss-120b`, and `CODEFORCES_HANDLE=Goutam_Sharma78` under **Environment Variables**.
3. Click **Deploy** — all App Router pages, `/og`, and API routes deploy automatically.
