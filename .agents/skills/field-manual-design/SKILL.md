---
name: field-manual-design
description: Design or review Source to Ship lesson interfaces, responsive behavior, accessible controls, SVG or Canvas mechanics, and visual regression against the original HTML field manual.
---

# Field Manual Design

## Inputs

Read the [original HTML prototype](../../../docs/design/reference/backend_mechanics_interactive_field_manual.html), [visual contract](../../../docs/visual-implementation-contract.md), the relevant lesson and the [mechanism catalog](../../../docs/simulation-catalog.md). For review, identify candidate revision, route, viewport and reproducible lesson state. Read the [comparison protocol](references/visual-evidence.md) when preparing screenshots.

## Workflow

1. Name the learner's problem and the relationship that must be visible. Choose a simple worked example, graph, split trace, illustrated explanation, or mechanical model to fit it. Use the lesson and visual contract for behavior when prototype logic differs.
2. Use Paper `#F5F4F0`, White `#FFFFFF`, Stone `#EBE9E2`, Ink `#18181B`, Muted `#64646B`, Accent `#D9480F`, Accent tint `#FFF1EB` and Dot grid `#D5D3CB`. Use IBM Plex Sans and IBM Plex Mono with tabular counters, square 1.5px structural borders, switches, rails, gates, tickets, ledgers and inspection drawers. Keep accent text contrast within the visual contract. Reserve dots and framing for a meaningful work area. Use natural page flow elsewhere.
3. Lay out controls, stage and readout in semantic HTML. Draw structures and motion with SVG where practical. For a proposed Canvas surface, record the measured feature or complexity that needs it, preserve semantic controls and a DOM readout, and recheck density and scaling. A library needs a demonstrated benefit. Motion must show a transition and can disappear without losing the lesson.
4. Match keyboard and reading order to station order. Provide named alternatives to drag, visible focus, labeled outcomes with no color dependence and a concise status announcement after meaningful events. Test disclosures, Escape and focus restoration where relevant. On narrow layouts stack lanes and allow scoped scrolling only where the technical content requires it.
5. Compare candidate and prior lesson at equivalent widths. Compare the original HTML only where a shared primitive communicates the same relationship. Use the contract's viewport, reflow, keyboard and motion cases. Use the visual protocol to approve intentional differences.

## Output and verification

Return a component mapping and a screenshot comparison with viewport, browser, font state and candidate revision. Record state, keyboard and reduced-motion observations separately. A baseline snapshot change requires review against the original and a documented reason. Classify missing fonts, unstable screenshots or unavailable routes as missing evidence. Compare source properties or a static fixture when needed and label the limits. Seek explicit authorization for a change to the visual identity.
