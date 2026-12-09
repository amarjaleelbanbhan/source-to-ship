# FRONTEND_SPEC.md — AI Engineering Field Manual

## 1. Product Vision & Experience Philosophy
This platform is an **interactive digital field manual** that teaches students the complete AI-assisted software engineering lifecycle (Chapters `00` to `13`)—from raw idea to production deployment.

* **80% Visual Mechanics / 20% Micro-Captions:** Students learn by operating real, physical-feeling software diagrams (toggling gates, sending HTTP tickets, watching SQL rows lock in, pushing to CI) rather than reading walls of text.
* **Deep Dive on Demand:** Every chapter keeps the main stage uncluttered. Detailed rules, annotated prompts, and copyable templates live inside collapsible mechanical drawers (`Inspect Actual Rule & Prompt`).
* **Tool-Independent Principles:** Claude Code (`CLAUDE.md`) is used as a concrete example, while the underlying engineering mental models work with any AI coding tool.

---

## 2. Visual Design System (Finalized Theme: Interactive Field Manual)

Inspired by technical field manuals, Braun industrial design, and Bartosz Ciechanowski's interactive explainers.

### Color Tokens
| Token | Hex | Role |
| :--- | :--- | :--- |
| `--paper` | `#F5F4F0` | Primary page canvas (warm matte paper) |
| `--white` | `#FFFFFF` | Active machine frames, cards, input fields |
| `--stone` | `#EBE9E2` | Toolbars, table headers, recessed trays, drawers |
| `--ink` | `#18181B` | Primary text, `1.5px` structural borders, rails, arrows |
| `--muted` | `#64646B` | Secondary captions, metadata, inactive tabs |
| `--accent` | `#D9480F` | **Single signal color** (Burnt Orange): active tab, primary actions, slop flags, blocked gates |
| `--accent-tint` | `#FFF1EB` | Subtle highlight for newly inserted SQL rows and active switches |

### Typography
* **UI & Body:** `IBM Plex Sans` (`400`, `500`, `600`) — crisp, neutral, high legibility.
* **Code, Paths, Labels & Counters:** `IBM Plex Mono` (`400`, `500`, `600`) with `font-variant-numeric: tabular-nums`.
* **Reading Measure:** Maximum `72ch` for captions and drawer prose.

### Strict Anti-Slop Ban List
When building any frontend page or component, **never** use:
* Dark mode neon backgrounds (`#0A0C10`), glowing `box-shadow`s, or pulsing sci-fi status dots.
* Frosted glass (`backdrop-filter: blur`), gradients, or floating SaaS docks.
* Decorative stock illustrations or "energy beams / particle sparks."
* Hardcoded mock success states that ignore user toggles.

---

## 3. Page Layout & User Flow

### Desktop Shell
1. **Top Minimal Header:**
   * Kicker label (`FIELD MANUAL // AI-ASSISTED SOFTWARE ENGINEERING`).
   * Quick search trigger (`Ctrl + K`) to jump across chapters and concepts.
2. **Left Chapter Rail (`250px`, collapsible on mobile):**
   * Lists all 14 chapters (`00` through `13`) with monospace numbers and a small completion indicator (`3/4`) synced to `localStorage`.
3. **Main Interactive Stage (`max-width: 1040px`):**
   * **Header Block:** Chapter number, crisp title, and a **1–2 sentence micro-caption**.
   * **Machine Frame (`1.5px solid #18181B`):**
     * *Top Toolbar:* Tactile mechanical switches (`OFF/ON`) and action buttons.
     * *Interactive Canvas / SVG Stage:* Subtle `#D5D3CB` dot-grid background with physical-feeling moving objects (paper tickets, sliding gates, ledger rows, envelopes).
     * *Bottom Status Strip:* Live monospace counters and a toggle for **Show Raw HTTP & SQL / Logs**.
   * **Collapsible Drawers (Below the Stage):**
     * `Inspect Actual Rule & Prompt` (annotated, one-click copy).
     * `Common Mistakes (Slop vs. Verified)` (side-by-side comparison).
     * `Completion Checklist` (persistent checkboxes saved in `localStorage`).

---

## 4. Recommended Frontend Tech Stack

Keep the frontend fast, static-friendly, and easy to author:
* **Framework:** Next.js (App Router) + TypeScript (`strict: true`)
* **Styling:** Tailwind CSS (configured with the exact CSS variables above)
* **Content Authoring:** MDX (allows writing chapter text and embedding interactive `<GateDiagram />`, `<PromptDrawer />`, and `<Checklist />` components directly)
* **Interactive Diagrams:** HTML5 `<canvas>` (for 60fps mechanical motion) + inline `<svg>` (for crisp `1.5px` rails and arrows)
* **State & Progress:** React state + `localStorage` (zero backend required for v1)
* **Hosting:** Vercel or GitHub Pages

---

## 5. Frontend Folder Structure

```text
ai-engineering-manual/
├── CLAUDE.md                     # Guardrails for AI coding agents
├── README.md                     # Project overview & local setup
├── .gitignore                    # Excludes node_modules, .env, .next
├── package.json
├── src/
│   ├── app/
│   │   ├── layout.tsx            # Paper canvas, IBM Plex fonts, sidebar shell
│   │   ├── page.tsx              # Landing / Chapter 00 entry
│   │   └── chapters/[slug]/
│   │       └── page.tsx          # Dynamic chapter renderer
│   ├── components/
│   │   ├── layout/
│   │   │   ├── ChapterSidebar.tsx
│   │   │   └── SearchModal.tsx
│   │   ├── ui/
│   │   │   ├── MachineFrame.tsx  # Shared 1.5px bordered stage + toolbar + footer
│   │   │   ├── MechSwitch.tsx    # Physical sliding OFF/ON toggle
│   │   │   ├── RuleDrawer.tsx    # Collapsible prompt/rule box with Copy button
│   │   │   └── Checklist.tsx     # Persistent localStorage chapter tasks
│   │   └── diagrams/
│   │       ├── ClaudeGateDiagram.tsx     # Ch 06: Mechanical slop filter
│   │       ├── BrowserApiSqlDiagram.tsx  # Ch 03/07: Ticket -> Auth Stamp -> SQL Ledger
│   │       ├── LocalhostDeployDiagram.tsx# Ch 12: Private boundary -> Public server
│   │       └── CiPipelineDiagram.tsx     # Ch 11: 4-gate automated CI strip
│   ├── content/
│   │   └── chapters/             # 00-understanding-ai.mdx ... 13-maintenance.mdx
│   └── lib/
│       ├── chapters.ts           # Chapter metadata & ordering (00–13)
│       └── progress.ts           # localStorage read/write helpers
└── tests/
    ├── progress.test.ts          # Unit tests for checklist persistence
    └── diagrams.test.tsx         # Component render & toggle state tests
```

---

## 6. Interactive Mechanical Diagram Map (Chapters 00–13)

| Chapter | Interactive Mechanical Visual |
| :--- | :--- |
| **00. Understanding AI** | Context Window meter showing how long prompts push old instructions out of memory. |
| **01. Idea to Clear Vision** | Scope Cutter board: physically detach bloated features to drop timeline from 6 months to 1 weekend. |
| **02. Requirements & Planning** | User Flow rail: connect inputs, edge cases, and acceptance criteria into a locked v1 spec. |
| **03. Stack & Architecture** | `Browser → API → SQL` paper ticket rail showing how each layer communicates. |
| **04. Dev Environment** | Dependency & `.env` slot board showing how runtime, packages, and env vars boot `localhost`. |
| **05. Git & GitHub** | Commit timeline track with a physical **Rollback Switch** (`git revert`) that undoes broken AI edits. |
| **06. Preparing for AI Agents** | **`CLAUDE.md` Inspection Gate**: sliding mechanical teeth that kick slop cards into the Rejected Tray. |
| **07. AI Implementation** | Task-by-task conveyor comparing 1 giant prompt (jam) vs. 4 small verified steps (smooth). |
| **08. AI Slop Detection** | Project Autopsy magnifier: click suspicious lines (`mockData`, `leaked_key`) to flag and replace them. |
| **09. Testing & Evaluation** | Testing Pyramid sorter: Unit, Integration, and E2E checks catching a broken price calculation. |
| **10. Security** | Auth Stamp & `.gitignore` blocker preventing `401` bypasses and `.env` leaks. |
| **11. CI/CD & Quality Gates** | 4-stage mechanical gate (`Lint → Unit → Security → Build`) that physically blocks bad merges. |
| **12. Deployment** | **`localhost → Deploy`**: private laptop boundary vs. public server with external device envelopes. |
| **13. Maintenance** | Live error log tape + safe dependency update check without breaking existing tests. |

---

## 7. Implementation Order (Vertical Slice MVP)
1. **Shell & Design Tokens:** Set up `layout.tsx`, `IBM Plex` fonts, CSS variables, and `ChapterSidebar`.
2. **Core UI Primitives:** Build `MachineFrame`, `MechSwitch`, `RuleDrawer`, and `Checklist`.
3. **First 3 Live Diagrams:** Port the 3 verified mechanical diagrams (`Ch 06 Gate`, `Ch 03/07 Ledger`, `Ch 12 Deploy`) into React components.
4. **Tests & CI:** Add unit tests for checklist persistence and component toggles, plus a `.github/workflows/ci.yml` file.
5. **Expand Chapters:** Author remaining MDX chapters and diagrams incrementally.