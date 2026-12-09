---
name: simulation-engineering
description: Specify or implement deterministic Source to Ship workbench transitions, failure and recovery cases, step history, animation cancellation, or state-derived evidence.
---

# Simulation Engineering

## Inputs

Use the exact lesson and scenario rows from the [curriculum index](../../../docs/curriculum.md), the [workbench runtime and acceptance contract](../../../docs/visual-implementation-contract.md), and the [primitive catalog](../../../docs/simulation-catalog.md). Read [04.04 Authentication and SQL](../../../docs/chapters/04-software-web.md#0404--authentication-and-sql) for the canonical ticket and ledger write model.

## Workflow

Use this skill for modeled state and verified technical scenarios. A purely explanatory drawing or worked example needs an accurate representation and an accessible reading order, with no reducer or evidence gate.
1. Define the typed configuration, input and action domains, initial/reset state, domain invariants, and event table. Include accepted, rejected, boundary, repeated and recoverable cases. Resolve ordered guards per lesson. Keep one pure transition function that emits domain results, evidence and trace events.
2. Snapshot controls and relevant data at dispatch. Permit one run in flight. Preserve protected state on failure. Derive logs, counters, status and completion from accepted domain events. Use ordered, numbered checkpoints. Walk historical snapshots separately from the frontier so stepping backward never repeats a write.
3. Treat animation as a time-based rendering of snapshots. Cancel timelines on reset, navigation and disposal and guard stale callbacks with a run generation. Provide manual stepping and reduced-motion parity. Rendering, frame cadence and animation completion cannot select results or cause commits.
4. Label each workbench `SIMULATION · no external execution`. Keep HTTP, database, agent, CI and deployment actions deterministic and local. Never route learner input to external operations. Persist only the documented progress evidence, separate from runtime and synthetic data.
5. Unit-test the transition table and invariants with Vitest. Exercise valid/invalid inputs, ordering, duplicates, reset mid-run, stale events, retry, historic replay and success at the frontier. Use the same model oracle for keyboard, normal motion and reduced motion in the browser.

## Output and verification

Return state and event contracts, a case matrix and verification results. For proposals, label cases as expected. When a spec or fixture conflicts with the behavior, surface the exact conflicting references before encoding a new rule. A dropped frame, canceled timeline or storage error must never fabricate evidence or produce a second effect.
