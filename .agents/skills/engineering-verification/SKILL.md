---
name: engineering-verification
description: Design and run meaningful Source to Ship acceptance or regression tests with Vitest and Playwright, and collect evidence before calling an implementation complete.
---

# Engineering Verification

## Inputs

Use the task requirements, lesson IDs and oracles, affected revision, baseline results and commands defined in actual manifests or CI. Read [shared acceptance tests](../../../docs/visual-implementation-contract.md#shared-acceptance-tests-for-each-lesson) and the [testing chapter](../../../docs/chapters/16-testing.md). For visual changes, use field-manual-design's reference comparison.

## Workflow

1. Establish the baseline and distinguish pre-existing failures. Derive expected outcomes independently from the requirement. For a behavior fix, observe a targeted check fail for the intended reason before changing the implementation when practical. For new behavior, prove a selected negative or fault case fails when the guard is absent.
2. Use Vitest for reducer, schema and integration checks with isolated stores or deterministic time. Assert state deltas, protected state, event order, actual progress flags and repeated actions where applicable. Keep the production path exercised. Perform the smallest complete implementation and rerun the meaningful check.
3. Use Playwright with isolated browser contexts and accessible role/label locators. Drive actual controls and assert the visible outcome, focus, absence of prohibited mutations and persistence across reload when applicable. Use deterministic state or event readiness rather than arbitrary sleeps. Exercise keyboard, mobile, reduced-motion and storage failure cases according to the changed path.
4. Run applicable existing checks, inspect browser behavior, capture relevant screenshots and verify the final diff. Record actual commands, environment, outcomes and revision. Apply anti-ai-slop when reviewing whether evidence or assertions could pass despite a broken feature.

## Output and verification

Provide requirements-to-check evidence, the targeted failure and recovery when run, and any broader check results. Call out skips, unrelated failures or unavailable runners. An unexecuted case is a proposed check. Preserve existing assertions, required gates and quality thresholds. In this docs-only repository state, rehearse test design on scratch fixtures and keep actual Vitest and Playwright runs pending until their runnable surfaces exist.
