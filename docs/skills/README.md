# Source to Ship engineering skills

Ten custom, instruction-only skills are installed under `.agents/skills/` in this checkout. Together they cover all 24 requested capabilities. Third-party skills installed: zero. The library links to selected upstream guidance and does not require an additional plugin, global skill, runtime dependency or permission setting.

[AGENTS.md](../../AGENTS.md) routes tasks to the relevant entries. Open the repository or a nested folder in Codex. Invoke a skill by name, for example `$simulation-engineering`, or let Codex select it from its description. Skills can be loaded individually. The [current Codex skills guide](https://learn.chatgpt.com/docs/build-skills) documents repository-root and ancestor `.agents/skills` discovery. Older changelog examples use a legacy directory. This setup uses the current directory and was checked against the installed CLI.

## Inventory

| Custom skill and exact entrypoint | Trigger |
| --- | --- |
| [`.agents/skills/field-manual-design/SKILL.md`](../../.agents/skills/field-manual-design/SKILL.md) | Prototype fidelity, visual comparison, diagrams, responsive and accessible interaction |
| [`.agents/skills/anti-ai-slop/SKILL.md`](../../.agents/skills/anti-ai-slop/SKILL.md) | Evidence-based code, content or UI review |
| [`.agents/skills/interactive-learning/SKILL.md`](../../.agents/skills/interactive-learning/SKILL.md) | Lesson, exercise and completion design |
| [`.agents/skills/simulation-engineering/SKILL.md`](../../.agents/skills/simulation-engineering/SKILL.md) | Initial state, transitions, witness traces, reset and recovery |
| [`.agents/skills/frontend-engineering/SKILL.md`](../../.agents/skills/frontend-engineering/SKILL.md) | Approved stack, rendering boundaries, content, state and performance |
| [`.agents/skills/technical-research/SKILL.md`](../../.agents/skills/technical-research/SKILL.md) | Technical claims, citations, version-sensitive guidance or runnable examples |
| [`.agents/skills/engineering-verification/SKILL.md`](../../.agents/skills/engineering-verification/SKILL.md) | Acceptance, regression and completion evidence |
| [`.agents/skills/systematic-debugging/SKILL.md`](../../.agents/skills/systematic-debugging/SKILL.md) | Reproduction and root-cause diagnosis |
| [`.agents/skills/security-review/SKILL.md`](../../.agents/skills/security-review/SKILL.md) | Defensive boundaries, data, dependencies, workflows or release exposure |
| [`.agents/skills/release-engineering/SKILL.md`](../../.agents/skills/release-engineering/SKILL.md) | GitHub PRs, Actions check failures, quality gates and Vercel operations |

## Capability coverage

| # | Capability | Primary skill and applicable check |
| --- | --- | --- |
| 01 | field-manual-design | field-manual-design · named tokens and comparison to original HTML |
| 02 | anti-ai-slop | anti-ai-slop · evidence before accepting a claim or rejecting a defect |
| 03 | interactive-learning | interactive-learning · learner action, observable outcome and causal explanation |
| 04 | instructional-design | interactive-learning · prerequisites, transfer and independent evidence |
| 05 | simulation-engineering | simulation-engineering · typed ordered transitions and deterministic fixtures |
| 06 | svg-canvas-animation | field-manual-design · SVG preference and Canvas justification; simulation-engineering · elapsed-time rendering and cancellation |
| 07 | responsive-design | field-manual-design · logical station order and narrow reflow |
| 08 | accessibility | field-manual-design · semantic controls, focus, labels, contrast and motion |
| 09 | nextjs-architecture | frontend-engineering · App Router and minimal client boundaries |
| 10 | react-typescript | frontend-engineering · strict event types and runtime validation |
| 11 | tailwind-design-system | frontend-engineering · exact tokens bound to utilities |
| 12 | mdx-content-engineering | frontend-engineering · stable IDs and authored component registry |
| 13 | state-management | frontend-engineering · hydration and local progress; simulation-engineering · domain model |
| 14 | frontend-performance | frontend-engineering · before/after comparable measurement |
| 15 | technical-research | technical-research · claim-to-source and observed evidence |
| 16 | test-driven-development | engineering-verification · independent oracle and intended red/green evidence |
| 17 | playwright-browser-testing | engineering-verification · user-visible behavior in isolated contexts |
| 18 | visual-regression | field-manual-design · viewport, fixture, fonts and screenshot comparison |
| 19 | systematic-debugging | systematic-debugging · first divergence and falsifiable hypothesis |
| 20 | security-review | security-review · defensive controls and sanitized evidence |
| 21 | code-review | anti-ai-slop · scoped findings, diff and regression oracle |
| 22 | github-workflow | release-engineering · explicit base, head, candidate SHA and permissions |
| 23 | ci-cd-quality-gates | release-engineering · first failing required step and candidate-matched evidence |
| 24 | vercel-deployment | release-engineering · environment, artifact identity, smoke and rollback |

## Upstream review

Reviewed 2026-12-09. The listed candidates were available at these immutable revisions. Inspected candidate instructions, license files or metadata, and relevant executable helpers before selecting what to reuse. No reviewed third-party helper or installation script was executed. The existing OpenAI skill-creator validator and skill-installer catalog reader were used for local validation and lookup.

| Pinned upstream | Candidate, licensing and compatibility decision |
| --- | --- |
| [openai/plugins · 981b02c](https://github.com/openai/plugins/tree/981b02c0c44058b595f3b4180002c3ae3c806d40) | Inspected its Vercel React and bundled Superpowers TDD entrypoints. The TDD bundle carries Jesse Vincent's MIT notice. The inspected React mirror has no per-skill license declaration. The standalone Vercel edition declares MIT. A plugin introduces broader distribution and duplicate guidance. Use project verification and the two narrow Vercel rule references. |
| [openai/skills · 49f948f](https://github.com/openai/skills/tree/49f948faa9258a0c61caceaf225e179651397431) | `gh-fix-ci` and `playwright` have Apache-2.0 notices. The CI helper consumes authenticated logs and infers provider from a run-like URL path. Its instructions also add a plan approval handoff. The Playwright shell wrapper can download an unpinned CLI via npx. Project skills use authorized scoped reads and the project's own pinned runner when available. |
| [vercel-labs/agent-skills · 5a37a63](https://github.com/vercel-labs/agent-skills/tree/5a37a6329fbad3666c3207392a6a7c0110e92efb) | React Best Practices metadata identifies v1.0.0 and MIT. Reused as pinned references for [versioned localStorage](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/react-best-practices/rules/client-localstorage-schema.md) and [derived state](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/react-best-practices/rules/rerender-derived-state-no-effect.md). Server auth, data fetching and analytics advice does not set the course architecture. |
| [anthropics/skills · c82f95b](https://github.com/anthropics/skills/tree/c82f95bc9d46711013adb11f692bcd915f559ce0) | Frontend Design and Webapp Testing carry per-skill Apache-2.0 notices. Use of a fixed visual brief is compatible. The general design workflow can invite new palettes and heroes, which this project already settled. The test wrapper starts shell commands and its instructions favor Python Playwright and network-idle waits. Use checked-in project commands, state readiness and the original prototype. |
| [obra/superpowers · 22f0b46](https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7) | Reviewed the MIT TDD and systematic debugging workflows and supporting material. Retain the red/green and first-divergence principles through original project instructions. Blanket delete-and-restart guidance and a Bash probe that suppresses test exit status are unsuitable for preserving work and reporting evidence. |

The project requires a meaningful failure case, a focused diagnosis and honest verification. Review keeps existing work and permissions intact and treats the skills as guidance. Changes to the course contract require their own review.

## Usage examples

- “Use `$interactive-learning` and `$simulation-engineering` to plan 04.04. Leave application files alone.”
- “Use `$field-manual-design` to compare the ledger to the original HTML at 1440 px and check reflow at 320 px.”
- “Use `$systematic-debugging` and `$engineering-verification` to isolate the duplicate row after reset.”
- “Use `$release-engineering` to explain the first failed required check and identify the tested SHA.”

## Validation and limits

Codex CLI 0.154.0 returned all 10 enabled repo-scoped skills and zero project discovery errors through the local app-server `skills/list` request from both the repository root and `docs/chapters/`. A sibling directory outside the repo returned zero project skills. This verified discovery and scope. It did not exercise model-driven skill selection.

The bundled skill-creator validator checked the YAML of every entrypoint. The structural audit checked the 24 capability mappings, local link targets, entrypoint names and skill file allowlist. Review found no embedded credentials, permission configuration, executable helper, third-party payload or new runtime dependency. The original curriculum and design references were outside the branch's change set.

All five [dry-run evaluations](dry-runs.md) were completed. The browser comparison ran against the original HTML and a temporary CSS-only drift fixture. Future Vitest, Playwright, deployed app, keyboard and screen-reader checks still require an actual website. No app runner or production workflow was created.
