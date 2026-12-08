# Source to Ship repository instructions

- Read [README](README.md), [approved outline](docs/course-outline.md), [visual contract](docs/visual-implementation-contract.md) and the chapter spec before changing course material or implementing a lesson. [Readiness](docs/implementation-readiness.md) records the current handoff.
- Keep chapter ordering, slugs and lesson IDs stable. Preserve both files in [the reference directory](docs/design/reference/) byte-for-byte. The HTML defines visual language; the approved chapter specifications define behavior.
- Author concise stages and inspectable technical drawers. Use the [editorial standards](docs/editorial-standards.md) and [source register](docs/research/sources.md). Set explicit failure, recovery and completion rules.
- When assigned implementation, use deterministic typed transitions and semantic controls; keep render and domain decisions separate. Preserve keyboard, viewport and reduced-motion behavior. Maintain frontend-only course progress and keep simulation data local.
- Verify link targets, IDs, fixture outcomes and documentation diffs. After application code exists, run applicable real Vitest, Playwright, typecheck, lint and build tasks. Report exact observed results and any gaps. Keep commits focused without AI co-author trailers.
