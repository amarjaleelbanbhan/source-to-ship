---
name: systematic-debugging
description: Investigate a reproducible Source to Ship defect in simulation, learner progress, rendering, or build behavior before recommending a focused repair.
---

# Systematic Debugging

## Inputs

Capture the revision, observed and expected result, starting fixture, browser or runtime, and smallest known action sequence. Read the affected lesson and [debugging chapter](../../../docs/chapters/14-debugging.md). For hosted CI also use release-engineering.

## Workflow

1. Reproduce with a fresh state and preserve the first divergence in the event trace, data, network observation or build log. Narrow inputs and compare a matched control case. A missing status is different from a returned HTTP error. A changed design artifact does not imply a domain rule changed.
2. Follow the path backward from the wrong output through selector, reducer, event input and fixture. Check whether stale closure, replay, reset generations or hydrated progress explain the timing. Compare the first failing checkpoint against a passing trace before changing logic.
3. Form one falsifiable hypothesis and run the smallest diagnostic change or observation that separates it from alternatives. Repair the cause at the smallest owned boundary. Remove temporary probes once evidence is captured. Build a regression oracle with engineering-verification.
4. If reproduction is intermittent, pin clock and fixture for tests, then record the remaining real-browser conditions. If access or logs are missing, report the exact missing evidence and investigate available adjacent checkpoints. Avoid blanket retries or broad refactors.

## Output and verification

Return a minimal reproduction, the earliest confirmed mismatch, tested hypothesis, change or next discriminating probe, and actual regression result where available. Verify the original path and one related success or recovery path before marking the issue resolved.
