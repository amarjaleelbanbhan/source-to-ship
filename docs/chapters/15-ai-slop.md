# 15. AI Slop and Generated Code Auditing

- **Prerequisites:** 10, 13–14
- **Required prior knowledge:** Trace a feature path and use a diff or debugger
- **Difficulty and estimated duration:** Intermediate · 85 minutes, including practice
- **Practical deliverable:** Defect register with reproduction, severity, evidence, fix and retest
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 15.01 Locate and demonstrate a disconnected UI or discarded storage error.
- 15.02 Detect a vacuous assertion and choose an independent oracle.
- 15.03 Classify a finding by user impact and distinguish runtime evidence from speculation.

## Workbench

Repository evidence shelf → autopsy station → verdict and retest tray.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md) to modeled behavior. The station names describe domain states and event order. The [lesson redesign register](../implementation/lesson-redesign-register.md) records learner-facing compositions. Any interaction must be legible and keyboard-operable without motion.

### 15.01 — Trace the real path

**Teaching sequence.** Introduce the anti-slop paradox as Book 01’s working term. Compare a prohibition on generic visual style with a brief that requires a beginner to find and repair a blocked first-task path, then carry the same check into an audit of the visible list and stored title.

**Stage caption.** “Check whether the control actually uses the result it claims to show.”

**Objective.** Locate and demonstrate a disconnected UI or discarded storage error.

**Inspection drawer.** Generated code can contain disconnected handlers, placeholder data, invented APIs and swallowed errors. Audit the specific user journey and stored data. Mock data can be appropriate in a declared test fixture.

**Controls and state.** Choose code card Live view, Constant rows, or Reports saved after error. Run Add unique title with Healthy/Blocked storage. Compare write outcome, visible row and receipt. Live follows 13; Constant displays Example regardless of successful storage; false receipt shows Saved even if blocked.

**Reset state.** Constant rows; Healthy; no records.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Constant, Healthy | Write accepted → Visible: Example → Defect: display disconnected |
| Live, Healthy | Write accepted → Visible: Unique draft → Receipt agrees |
| False receipt, Blocked | Write denied → Visible: empty → Defect: false success |
| Live, Blocked | Write denied → Visible: empty → Save failed |

**Defect and repair.** Reviewing names alone can miss a constant selector called liveTasks. Trace data from click to write to renderer and use a distinctive observable value.

**AI drawer.**

> Trace this feature against the acceptance rule. Name the display source and write result, then give a discriminating observation.

Include exact code references and fixture. Reproduce in a disposable copy. Avoid outsourcing defect severity.

**Independent practice.** Audit one feature and record location, steps, expectation, observation and impact for any finding.

**Completion evidence.** Distinguish disconnected display from false success and supply one retest record. Record the local submission as **External practice · self-attested**.

**References.** [GitHub pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews) · [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf)

### 15.02 — Tests that prove too little

**Stage caption.** “Make the known-bad version fail for the right reason.”

**Objective.** Detect a vacuous assertion and choose an independent oracle.

**Inspection drawer.** A test can pass despite broken behavior if it asserts nothing about the requirement or mocks the same boundary it is meant to verify. For create-task display, the oracle is the newly displayed distinct title, not merely an existing heading.

**Controls and state.** Select implementation Live or Constant from 15.01 and assertion Header exists or Distinct title displayed. Use fixture Unique draft. Run creates the fixture row and checks selected assertion. Record result and observed content.

**Reset state.** Constant; Header exists; no result.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Constant, Header exists | Heading found → Pass despite defect |
| Constant, Distinct title | Observed Example → Fail: Unique draft absent |
| Live, Distinct title | Observed Unique draft → Pass |

**Defect and repair.** Changing expected output to Example “fixes” a failing check by discarding PLAN-01. Keep the requirement intact and correct the renderer.

**AI drawer.**

> Review this test for assertions that could pass on a broken implementation. Propose a distinguishing fixture without relaxing the expected behavior.

Share the test and original oracle. Run against both known-good and known-bad copies. Record real output yourself.

**Independent practice.** Find or write a weak test, show how it passes when a behavior is absent, then strengthen it and run again.

**Completion evidence.** Demonstrate both pass despite defect and real failure. Submit failure and correction observations. Record the local submission as **External practice · self-attested**.

**References.** [Vitest guide](https://vitest.dev/guide/) · [Playwright best practices](https://playwright.dev/docs/best-practices)

### 15.03 — Evidence, provenance and priority

**Stage caption.** “Attach a concrete observation before assigning a priority.”

**Objective.** Classify a finding by user impact and distinguish runtime evidence from speculation.

**Inspection drawer.** A finding names the affected requirement, reproduction, scope and retest. A dependency requires source and license review. A style preference has lower priority than a keyboard blocker, data loss or privacy failure.

**Controls and state.** Select finding Cannot add via keyboard, Duplicate helper, or Unknown license. Evidence cards Keyboard walkthrough, Diff only, License missing. Compare prescribed pair. Matching cards yield Blocks core task, Maintenance review, or License review pending; mismatch yields Evidence does not establish claim.

**Reset state.** Keyboard finding; Diff only; status —.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Keyboard, Diff only | Evidence incomplete → Run keyboard walkthrough |
| Keyboard, Walkthrough | Add unreachable → Blocks core task |
| Duplicate, Diff only | Two helpers observed → Maintenance review |
| License, License missing | Terms unresolved → License review pending |

**Defect and repair.** Calling every duplicate a blocker hides usability problems. Link severity to a verified user consequence and retest the behavior independently.

**AI drawer.**

> Sort these findings by demonstrated impact. Retain uncertain claims as questions and attach each observed reproduction.

Provide sanitized evidence and release criteria. Confirm actual reproduction and license source. Decide release impact yourself.

**Independent practice.** Review one dependency license, one keyboard journey and one maintenance concern in your own project. Mark open items rather than guessing.

**Completion evidence.** Prioritize the fixture blocker and submit a defect register including retest status. Record the local submission as **External practice · self-attested**.

**References.** [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final) · [OSI Licenses](https://opensource.org/licenses) · [WAI Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/)
