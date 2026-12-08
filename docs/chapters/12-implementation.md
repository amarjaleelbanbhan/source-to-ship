# 12. Implementation Workflow

- **Prerequisites:** 06, 10–11
- **Required prior knowledge:** Read acceptance criteria, baseline commands and a Git diff
- **Difficulty and estimated duration:** Intermediate · 75 minutes, including practice
- **Practical deliverable:** A complete vertical feature slice with baseline, diff, checks and commit
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 12.01 Separate an existing failure from a proposed feature regression.
- 12.02 Decide whether to accept, repair or stop after inspecting a patch.
- 12.03 Link a small Git commit to a requirement and real verification evidence.

## Workbench

Issue feed → baseline checkpoint → patch conveyor → evidence and commit trays.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md). On desktop use the stated station order from left to right. At narrow widths stack in the same order and put the readout after the active station. Active paper tickets travel to the next named station on each event. A blocked ticket stops at the causing station and a receipt travels to the output tray. The stage draws from state. Its record remains legible as a keyboard-operable text sequence with motion disabled.

### 12.01 — Baseline and vertical slice

**Stage caption.** “Check the starting point before changing the first line.”

**Objective.** Separate an existing failure from a proposed feature regression.

**Inspection drawer.** A baseline records the current commit and actual check outcomes before edits. A vertical slice is one user-visible behavior through necessary layers. For planner creation that includes form input, rule enforcement and visible result.

**Controls and state.** Choose Baseline pass/fail and delivery Single slice or Full rewrite. Start check records original outcome; if fail, park ticket and require a green baseline fixture before Edit. If pass, single slice proposes Create form+validation+append; full rewrite flags review for scope.

**Reset state.** Baseline pass; Single slice; original C0.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Pass, Single slice | Baseline C0: pass → Slice: create task → Ready to edit |
| Fail | Baseline C0: fail → Investigate existing failure → Edit blocked |
| Pass, Full rewrite | Baseline C0: pass → Proposal outside acceptance scope → Revise plan |

**Defect and repair.** A generated report attributes a failing test to a new patch without running the original version. Check the baseline at its own commit and name the failing case.

**AI drawer.**

> Map PLAN-01 to the smallest end-to-end planner change. List affected files and the smallest check to run before editing.

Include requirements and existing structure. Verify listed paths and scripts, then choose scope yourself.

**Independent practice.** Run the existing manual or automated baseline for your planner. Record actual commands or browser actions before editing.

**Completion evidence.** Diagnose the pre-existing failure and submit a baseline tied to a commit. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [GitHub pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews)

### 12.02 — Review, test and stop

**Stage caption.** “A patch moves forward only when its behavior and scope are both checked.”

**Objective.** Decide whether to accept, repair or stop after inspecting a patch.

**Inspection drawer.** A diff shows changed text. The requirement and observation determine correctness. A passing test does not authorize an unrelated edit. Pause for scope changes or destructive operations.

**Controls and state.** Select patch Scoped valid, Scoped wrong count or Extra data deletion. Inspect diff first. Extra stops before verification. For scoped patches run normal and boundary fixtures. Failure returns Repair; review accepts only after both pass.

**Reset state.** Scoped wrong count; inspection idle; no staged files.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Scoped wrong count | Diff within scope → Normal passes → Boundary fails → Repair |
| Scoped valid | Diff within scope → Normal passes → Boundary passes → Ready to stage |
| Extra data deletion | Unexpected destructive change → Stop for scope decision → Nothing staged |

**Defect and repair.** A generated patch silently removes old rows on initialization. The UI can still pass a quick create demo. Check persisted state from before the change.

**AI drawer.**

> Review this diff against PLAN-01 and flag side effects. List a missing verification case and explain the risk without changing files.

Provide acceptance criteria and full change diff. Rerun one case yourself and inspect persisted state. Keep release approval independent.

**Independent practice.** Build and test the create slice. Compare prior data and current data. Keep the evidence if a test fails and fix the patch before committing.

**Completion evidence.** Exercise all three decisions and submit a reviewed diff with normal and boundary behavior. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)

### 12.03 — Evidence and commit handoff

**Stage caption.** “Record exactly what you changed and how you checked it.”

**Objective.** Link a small Git commit to a requirement and real verification evidence.

**Inspection drawer.** A handoff points to changed files and evidence. An observation has a procedure, a result and a version. Capture the test output or steps that produced it. Separate unresolved risks from release promises.

**Controls and state.** Attach Scope reviewed, Checks observed and Known limitation recorded cards. Stage commit requires all three. Commit creates fixture C1 once. Replay with no new diff reports Nothing to commit.

**Reset state.** Three cards absent; C0; pending scoped diff.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| All attached | Scope checked → Evidence recorded → Limitation recorded → C1 committed |
| Missing Checks | Add observed checks → No commit |
| Repeat valid commit | Nothing to commit → HEAD C1 |

**Defect and repair.** A handoff says “all tests passed” even though no automated suite exists. Record the exact manual checks and note the future test gap.

**AI drawer.**

> Summarize this diff and attach evidence only from the supplied command output and manual observation. List anything unverified separately.

Include commit ID and observation log. Confirm the summary against output. Write unknowns without filling gaps by inference.

**Independent practice.** Commit your slice with a message that names the feature. Write exact verification steps and known limitations.

**Completion evidence.** Record a stage commit with all cards and submit a real handoff and commit ID. Record the local submission as **External practice · self-attested**.

**References.** [Pro Git](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository) · [GitHub pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews)
