---
name: anti-ai-slop
description: Review Source to Ship diffs, prototypes or lesson changes for evidenced correctness, design drift, fabricated outcomes, weak tests and avoidable complexity before completion.
---

# Anti-AI-Slop and Code Review

## Inputs

Use the requested scope, base and head revisions, changed files, lesson acceptance cases, and available test and browser evidence. Read the [editorial standards](../../../docs/editorial-standards.md), [visual contract](../../../docs/visual-implementation-contract.md) and [audit lesson](../../../docs/chapters/15-ai-slop.md).

## Workflow

1. Check requirements, baseline and actual diff. Trace the user action through its handler, state changes, renderer and completion rule. Change one input, take a documented failure path, retry and reset. Inspect evidence from actual commands and browser actions when the surface exists.
2. Reject disconnected controls, placeholder paths, invented APIs, unconditional success, fabricated execution results, and tests that pass when the requested behavior is removed or broken. Source each new API and check available versions. Look for swallowed failures and assertions tied only to a heading, toast or mock.
3. Read the lesson before touching a control. Reject unexplained vocabulary, generic fixtures with no practical stakes, controls without a stated effect, essential reasoning buried in drawers, and repeated framing that obscures the concept. Reject generic SaaS presentation, gradients outside the functional dot pattern, glass, neon, rounded card grids, unnecessary icons, decorative illustrations, animation without a learning job, and marketing filler. Link visual findings to the reference and name the observable difference.
4. Identify repeated teaching copy, duplicate components, unnecessary abstractions and unused dependencies when they create ambiguity, extra maintenance or measurable surface cost. Establish actual reuse or a missing need before proposing consolidation.
5. Prioritize correctness, data integrity, privacy and blocked learning paths. Report each finding with file/line or exact screen state, expected behavior, observation and impact. Suggest the smallest change and a regression oracle. Use the verification skill to distinguish failing, skipped and unrun checks.

## Output and verification

Return severity-ranked findings and gaps, or report which paths were checked and which remain unverified. Include the evidence that distinguishes a real failure from a suspicion. Verify repaired behavior and re-read the final diff before calling a finding resolved. Keep existing checks enabled. For review-only tasks, preserve the reviewed files.
