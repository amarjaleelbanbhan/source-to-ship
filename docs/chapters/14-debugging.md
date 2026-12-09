# 14. Debugging, Code Reading and Refactoring

- **Prerequisites:** 03, 10, 13
- **Required prior knowledge:** Trace an event to persisted state and inspect a diff
- **Difficulty and estimated duration:** Intermediate · 95 minutes, including practice
- **Practical deliverable:** Reproduction, root-cause note, minimal correction and a regression check
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 14.01 Identify a dependable reproduction and separate symptom from suspected cause.
- 14.02 Find the first trace point where expected and actual target IDs diverge.
- 14.03 Distinguish a behavior-preserving extraction from a changing rule.

## Workbench

Symptom desk → trace and breakpoint rail → repair and regression lanes.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md) to modeled behavior. The station names describe domain states and event order. The [lesson redesign register](../implementation/lesson-redesign-register.md) records learner-facing compositions. Any interaction must be legible and keyboard-operable without motion.

### 14.01 — Reproduce and isolate

**Stage caption.** “Describe the smallest sequence that reveals the symptom.”

**Objective.** Identify a dependable reproduction and separate symptom from suspected cause.

**Inspection drawer.** Debugging starts with observed and expected behavior on a known version. If two steps are removed and the issue still reproduces, they were unnecessary for that observation. A symptom does not identify who caused it.

**Controls and state.** Fixture C1 uses the view index for update. Choose order Forward/Reverse and Toggle visible first row. Workbench displays expected first visible ID and actual modified ID. View Forward [3,8], Reverse [8,3]; handler always modifies first underlying ID 3.

**Reset state.** Forward; both pending; no trace.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Reverse, Toggle first | Expected #8 → Handler receives index 0 → Changed #3 → Mismatch |
| Forward, Toggle first | Expected #3 → Handler receives index 0 → Changed #3 → Symptom absent |
| Repeated action starts replay from default pending fixture | Expected #8 → Handler receives index 0 → Changed #3 → Mismatch |

**Defect and repair.** A report says “sorting is broken.” The order is correct. Compare sorted IDs to the ID the handler writes and capture a two-step reproduction.

**AI drawer.**

> Using these observed outputs, state a minimal sequence and one alternate hypothesis. Mark the suspected cause unverified.

Supply version, exact inputs and observed IDs. Repeat from clean data before consulting AI. Verify hypothesis by trace yourself.

**Independent practice.** Create a local branch with the provided index-vs-ID defect on synthetic data. Record before/after, expected ID and actual ID.

**Completion evidence.** Reproduce both matching and mismatching orders and submit the smallest reproduction. Record the local submission as **External practice · self-attested**.

**References.** [Chrome DevTools debugging](https://developer.chrome.com/docs/devtools/javascript) · [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf)

### 14.02 — Read traces and test a hypothesis

**Stage caption.** “Pause before the write and inspect what the handler received.”

**Objective.** Find the first trace point where expected and actual target IDs diverge.

**Inspection drawer.** A breakpoint pauses execution so you can inspect variables and the call stack. A stack records active calls. A network trace can isolate whether a request occurred; this bug is local and requires inspecting the click handler. Avoid logs with sensitive values.

**Controls and state.** Select breakpoint Click, Resolve, Write or None and handler Index/Stable ID. Run reversed order only. Steps Click row #8, resolve selected candidate, write. Breakpoint pauses immediately before the named event with prior state exposed; Continue releases it once. Log target and stack frames render>toggle>update after Click until terminal.

**Reset state.** Resolve; Index; target —; both pending.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Resolve, Index | Click #8 → Paused before Resolve → Resolved #3 → Wrote #3 |
| Resolve, Stable ID | Click #8 → Paused before Resolve → Resolved #8 → Wrote #8 |
| Write, Index | Click #8 → Resolved #3 → Paused before Write, rows unchanged → Wrote #3 |

**Defect and repair.** Changing the sort to hide the mismatch leaves the handler defect. Compare clicked ID and resolved ID at the breakpoint. Repair the argument and lookup.

**AI drawer.**

> From this breakpoint transcription, name the earliest faulty value and a single check that would falsify your explanation.

Provide only synthetic IDs and relevant frames. Inspect the actual variables before using any generated explanation.

**Independent practice.** Set a breakpoint or insert a temporary diagnostic log in your copied handler. Inspect values immediately before state changes and remove temporary logging.

**Completion evidence.** Pause at Write and cite the preceding divergence. Submit observation and minimal fix. Record the local submission as **External practice · self-attested**.

**References.** [Chrome DevTools debugging](https://developer.chrome.com/docs/devtools/javascript) · [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

### 14.03 — Refactor under a regression check

**Teaching sequence.** Show before and after code for each patch and highlight the lines that change. Run the same two checks on both versions and show their expected results separately. Compare the repaired task lookup, the equivalent helper extraction and the helper that changes the blank-title rule.

**Stage caption.** “Improve the structure while preserving the agreed behavior.”

**Objective.** Distinguish a behavior-preserving extraction from a changing rule.

**Inspection drawer.** Refactoring changes structure without changing observable behavior. A regression check guards something that previously broke. Preserve the named task rule, untouched records and the blank-title rejection.

**Controls and state.** Select patch Mapped ID, Helper extraction, or Helper permits blank. Run reversed update and blank edit sequentially from synthetic fixtures. Report each oracle as matching or failing. Mapped ID is a behavior correction; Helper extraction assumes it and preserves results.

**Reset state.** Helper extraction selected; checks unrun.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Mapped ID | Reversed update: #8 matches → Blank rejected → Behavior fix verified in fixture |
| Helper extraction | Reversed update: #8 matches → Blank rejected → Behavior preserved in fixture |
| Helper permits blank | Reversed update: #8 matches → Blank unexpectedly saved → Changed behavior |

**Defect and repair.** A cleanup removes the empty-title guard as “redundant.” Run the blank case before and after. Keep the guard in the extracted helper.

**AI drawer.**

> Compare this refactor against the pre-refactor behavior table. Identify any changed output and propose no feature additions.

Provide both diffs and oracle. Run both versions on identical data. Do the ID diagnosis without AI.

**Independent practice.** Write and run a regression scenario at the fixed version; then extract a function without altering behavior.

**Completion evidence.** Detect the bad cleanup in stage and submit equivalent observations for both local versions. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [Vitest guide](https://vitest.dev/guide/)
