---
name: frontend-engineering
description: Implement or review Source to Ship App Router routes, strict React TypeScript components, Tailwind tokens, MDX, browser progress state, and measured frontend performance.
---

# Frontend Engineering

## Inputs

Use the [approved architecture](../../../docs/visual-implementation-contract.md#shell-and-architecture), [curriculum routes and lesson index](../../../docs/curriculum.md), [editorial standards](../../../docs/editorial-standards.md) and affected interfaces, manifest and lockfile if present. Check the task authorizes implementation before changing application files.

## Workflow

1. Preserve the App Router, strict TypeScript, React, Tailwind, MDX, semantic HTML, SVG and justified Canvas. Keep route, navigation and static instructional content outside client boundaries where possible. Put interactive workbenches and progress reads behind the smallest practical client boundary. Use stable lesson IDs and an explicit registry of authored MDX and approved embeds. Limit executable content to repository-reviewed sources.
2. Reuse semantic controls, tokens and domain logic. Choose the presentation independently. Use frames where a physical boundary matters. Bind Tailwind utilities to the exact named CSS tokens and preserve IBM Plex role assignments. Keep lesson model, React orchestration and renderer separate. Derive values from state and avoid mirroring props or counters in effects. Use typed event unions and validate unknown input at boundaries.
3. Keep one local browser progress record according to the visual contract. Render deterministically before storage hydration, validate version and flags, and surface fallback if unavailable. Preserve unknown versions until explicit reset and keep runtime snapshots out of persisted progress. Avoid executing arbitrary learner text.
4. Measure before optimizing. Compare an identical route, fixture, browser and device profile. Look for unnecessary client JS, oversized assets, idle animation work and repeated storage or layout reads. Profile before adding memoization or a lazy boundary. Where useful, consult the upstream [localStorage schema rule](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/react-best-practices/rules/client-localstorage-schema.md) and [derived-state rule](https://github.com/vercel-labs/agent-skills/blob/5a37a6329fbad3666c3207392a6a7c0110e92efb/skills/react-best-practices/rules/rerender-derived-state-no-effect.md). The course contract governs.
5. Keep the site frontend-only. Requirements for an optional learner backend do not add app API routes, accounts, database, paid AI, payment or tracking to the course website.

## Output and verification

Return the minimal route, content, state and component changes supporting the lesson and actual check output. Verify slugs, strict type checking, build, content rendering, hydration and progress boundaries with existing commands. Test regressions in existing routes and record before/after measurements for performance work. If the app baseline is missing, produce a scoped design or report the check blocked. Do not scaffold or add dependencies to obtain a test result.
