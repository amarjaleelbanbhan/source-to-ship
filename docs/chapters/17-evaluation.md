# 17. Quality Assurance and Evaluation

- **Prerequisites:** 07, 15–16
- **Required prior knowledge:** Read automated results and state which requirement they support
- **Difficulty and estimated duration:** Intermediate · 90 minutes, including practice
- **Practical deliverable:** Release candidate evidence matrix, measured observations and decision
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 17.01 Classify a requirement as verified, failed or unexamined from its linked evidence.
- 17.02 Compare a lab sample against a stated budget without calling it field performance.
- 17.03 Apply a release rule to a known defect, an absent check and a minor issue.

## Workbench

Requirement ledger → measurement bench → release docket.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md) to modeled behavior. The station names describe domain states and event order. The [lesson redesign register](../implementation/lesson-redesign-register.md) records learner-facing compositions. Any interaction must be legible and keyboard-operable without motion.

### 17.01 — Trace requirements to evidence

**Stage caption.** “A green check covers only the condition it actually measured.”

**Objective.** Classify a requirement as verified, failed or unexamined from its linked evidence.

**Inspection drawer.** Verification asks whether behavior meets a stated requirement. Validation asks whether it meets a real need in context. Static checks can detect some code and type issues but leave usability and accessibility questions open.

**Controls and state.** Choose PLAN-01 title, PLAN-04 keyboard or problem-validation goal, and evidence Unit boundary pass, Keyboard failed or Lint clean. Compare by coverage, then status. Record none for unrelated evidence. Decision Release blocker only for linked required check failing or missing.

**Reset state.** PLAN-04; Lint clean; decision —.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| PLAN-04, Lint | Unexamined → Required evidence missing |
| PLAN-04, Keyboard failed | Failed → Release blocker |
| PLAN-01, Unit boundary pass | Verified for tested boundary |
| Problem goal, Unit boundary pass | Need unexamined → Observe use |

**Defect and repair.** A summary equates a typecheck with a successful keyboard flow. Attach actual keyboard evidence to that requirement.

**AI drawer.**

> Build a trace matrix from these requirements and outputs. Keep untested requirements visible and justify linked coverage.

Supply recorded results and release criteria. Verify each linked result yourself and decide severity independently.

**Independent practice.** Build a matrix with title, keyboard, persistence and usability. Record browser/version, method and limitations.

**Completion evidence.** Make the unexamined and failed cases visible and submit the matrix. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [WAI Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/)

### 17.02 — Performance and representative evaluation

**Teaching sequence.** Plot the three readings on one scale with a budget marker. Compare the identical median with the changing maximum. Show the browser and device, workload and timing procedure together. Withhold the budget verdict when those conditions are missing. Identify the readings as synthetic lab observations.

**Stage caption.** “Keep the measurement tied to its conditions and sample.”

**Objective.** Compare a lab sample against a stated budget without calling it field performance.

**Inspection drawer.** A lab benchmark uses chosen conditions. Field metrics represent real visits and are often summarized by percentiles. A course fixture below uses the maximum of three lab samples. It is not a Core Web Vitals result. For an optional AI feature, split examples used to design prompts from held-out evaluation examples and report rubric disagreements.

**Controls and state.** Select Fast dataset [80,100,120] ms or Slow [80,100,250] ms, budget 120 or 150 ms, and context Recorded/Missing. Evaluate checks context then compares max<=budget.

**Reset state.** Fast; budget 120; context Recorded as same browser and synthetic fixtures.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Fast at 120 | Samples 80/100/120 ms → Maximum 120 ms → Meets lab budget |
| Slow at 150 | Samples 80/100/250 ms → Maximum 250 ms → Budget exceeded |
| Missing context | Record device, workload and procedure → No budget verdict |

**Defect and repair.** Reporting only the smallest sample hides a slow path. Keep all samples and a named aggregation rule. A toy sample cannot establish the 75th percentile in production.

**AI drawer.**

> Propose a repeatable measurement plan tied to user action and device. Distinguish the reporting statistic from the sample count.

Give actual conditions and budget. Collect timings independently. Keep optional AI evaluation held-out cases out of prompt tuning.

**Independent practice.** Time adding a task with a documented synthetic workload and browser conditions. Optional AI extension compares a baseline and model using a separate fixed evaluation set and rubric.

**Completion evidence.** Explain the boundary and submit measurements with units and limitations. Record the local submission as **External practice · self-attested**.

**References.** [Web Vitals](https://web.dev/articles/vitals) · [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf)

### 17.03 — Release decision and limitations

**Stage caption.** “Declare a blocker before pressure makes it look optional.”

**Objective.** Apply a release rule to a known defect, an absent check and a minor issue.

**Inspection drawer.** Quality assurance includes planning, review and traceability. Release rules should state what blocks. For this docket, failed or missing required evidence blocks; a nonblocking issue can be recorded with an owner.

**Controls and state.** Select scenario Keyboard failure, Missing persistence check, Minor copy issue or Clean. Review checks required behavior and evidence. Minor issue can clear only after owner assigned. Print outcome and reason.

**Reset state.** Missing persistence; owner unassigned; decision —.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Missing persistence | Required evidence missing → Hold |
| Keyboard failure | Core journey blocked → Hold |
| Minor copy with owner | Required checks present → Issue assigned → Candidate accepted |
| Minor copy no owner | Assign issue owner → Hold |
| Clean | Required checks available → Candidate accepted |

**Defect and repair.** A report changes Failed to Deferred without fixing the defect. Preserve original finding and add new observed evidence before changing the decision.

**AI drawer.**

> Summarize this decision without inflating coverage. List each blocker, its owner and what evidence would clear it.

Provide the release rule and actual results. Audit each assertion and make the release decision yourself.

**Independent practice.** Produce a candidate quality report and identify the minimum new evidence for every hold.

**Completion evidence.** Demonstrate both a hold and an allowed outcome and deliver a justified decision tied to evidence. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)
