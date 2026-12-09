# Source to Ship repository instructions

- Read [README](README.md), [approved outline](docs/course-outline.md), [visual contract](docs/visual-implementation-contract.md) and the chapter spec before changing course material or implementing a lesson. [Readiness](docs/implementation-readiness.md) records the current handoff.
- Keep chapter ordering, slugs and lesson IDs stable. Preserve both files in [the reference directory](docs/design/reference/) byte-for-byte. The original HTML supplies visual language and three teaching examples. The approved chapter specifications define behavior. Choose the composition around the concept.
- Start with a situation a beginner can understand, then show one cause and its consequence. Teach essential terms beside the example. Reserve drawers for reference material and extended inspection. Use the [editorial standards](docs/editorial-standards.md) and [source register](docs/research/sources.md). Set explicit failure, recovery and completion rules.
- Share reducers, trace behavior and progress logic. Choose the lesson's visible structure separately. Prefer actual interfaces, diagrams or code traces when those show the concept more directly than a mechanical metaphor. A green test establishes the behavior checked. Learner comprehension needs review of the teaching flow and evidence from a beginner pilot.
- When assigned implementation, preserve the App Router, strict TypeScript, React, Tailwind, MDX, semantic HTML and SVG, with Canvas only when justified. Use deterministic typed transitions and keep rendering separate from domain decisions. Preserve keyboard, viewport and reduced-motion behavior. Keep simulation data and versioned learner progress local. The course website remains frontend-only.
- Verify link targets, IDs, fixture outcomes and documentation diffs. After application code exists, run applicable real Vitest, Playwright, typecheck, lint and build tasks. Delivery uses GitHub Actions and Vercel. Report exact observed results and any gaps. Keep commits focused without AI co-author trailers.

## Project skills

Choose from the [project library](docs/skills/README.md) based on the current task. Use only the relevant skills and open linked references as needed. This routing supports the authorized work scope.

| Task | Skills to load |
| --- | --- |
| New interactive lesson | `interactive-learning`, `simulation-engineering`, and for authorized implementation `frontend-engineering` and `engineering-verification` |
| UI or visual regression | `field-manual-design`, `frontend-engineering` for implementation, and `engineering-verification` for browser evidence |
| Simulation or progress defect | `systematic-debugging`, `simulation-engineering`, `engineering-verification` |
| Content update | `technical-research`, `interactive-learning`, and `anti-ai-slop` for editorial verification |
| Code review or release preparation | `anti-ai-slop` and `engineering-verification`. Load `security-review` for boundary/dependency/workflow risk and `release-engineering` for PR, CI or deployment work. |

Before completion use the requirement, baseline, meaningful acceptance check, smallest complete change, actual verification, relevant browser evidence and final diff. Keep target checks and gates intact. The absence of an application runner is a missing result.
