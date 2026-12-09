# 05. Idea Discovery and Validation

- **Prerequisites:** 01–04
- **Required prior knowledge:** Describe a current workflow and distinguish an assertion from an observation
- **Difficulty and estimated duration:** Beginner · 65 minutes, including practice
- **Practical deliverable:** A one-page project brief with a decision, evidence and unresolved assumptions
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 05.01 Select a testable problem statement and turn it into an observation question.
- 05.02 Distinguish evidence of one workflow from evidence of demand and from a product claim.
- 05.03 Evaluate a scoped proposal with a budget, technical dependency and an unresolved assumption.
- 05.04 Connect a scope decision to a success measure and an unresolved assumption.

## Workbench

Problem card → evidence ledger → feasibility balance → decision tray. Print evidence types and scope on each card.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md). On desktop use the stated station order from left to right. At narrow widths stack in the same order and put the readout after the active station. Active paper tickets travel to the next named station on each event. A blocked ticket stops at the causing station and a receipt travels to the output tray. The stage draws from state. Its record remains legible as a keyboard-operable text sequence with motion disabled.

### 05.01 — Problem and audience

**Stage caption.** “Describe who struggles and what happens in their current workflow.”

**Objective.** Select a testable problem statement and turn it into an observation question.

**Inspection drawer.** A problem statement describes a person, situation and obstacle. “Build an AI planner” describes a solution. “Students using paper lists miss deadlines when dates change” names something to investigate. Check whether the obstacle occurs before choosing software.

**Controls and state.** Select statement Build an AI planner, Miss deadlines after dates change, or Everyone forgets. Press Inspect. Only the second fixture supplies user=students using paper lists, situation=dates change, pain=miss deadlines.

**Reset state.** Build an AI planner; no review.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Build an AI planner | Inspect statement → Missing audience and observed obstacle |
| Miss deadlines after dates change | Identify audience → Identify situation → Identify obstacle → Can investigate |
| Everyone forgets | Overbroad audience → Missing specific situation |

**Defect and repair.** A draft starts from a feature. Ask for a recent instance and how the user handled it. A concrete counterexample can invalidate the premise.

**AI drawer.**

> Turn this idea into two neutral questions about the last time the problem happened. Keep every assumed user fact marked as an assumption.

Provide your proposed audience and process. Expect questions, not interview findings. Remove any question that presupposes a particular app.

**Independent practice.** Write a problem statement and a question about a recent occurrence of that problem.

**Completion evidence.** Identify the stage's viable statement and submit one question that can yield a disconfirming answer. Record the local submission as **External practice · self-attested**.

**References.** [GOV.UK User Research](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) · [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf)

### 05.02 — Alternatives and evidence

**Stage caption.** “Attach evidence to the claim it can actually support.”

**Objective.** Distinguish evidence of one workflow from evidence of demand and from a product claim.

**Inspection drawer.** A source answers only a question within its scope. Three synthetic interviews illustrate how to interpret a small qualitative sample. They are classroom fixtures. Product documentation can establish documented features and does not establish whether the intended audience wants them.

**Controls and state.** Select claim Uses a manual list, Everyone needs sync, or Calendar supports reminders. Attach notes card (three sample interview notes mention paper), product manual card (reminders documented), or generated opinion card (everyone will want sync). Assess reports Supported in fixture for the manual-list/notes and reminders/manual pairs. Everyone needs sync is Unsupported population claim for notes and Unsupported for opinion. All other pairings display Source out of scope.

**Reset state.** Claim Uses a manual list; notes card; no verdict.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Manual list, notes | Compare sample → Supported for three synthetic participants |
| Everyone needs sync, notes | Compare scope → Unsupported population claim |
| Calendar supports reminders, manual | Compare documented feature → Supported in fixture |
| Everyone needs sync, opinion | Generated assertion only → Unsupported |

**Defect and repair.** Three quotes get retold as a market estimate. Retain the participant scope and note unobserved users. Use evidence unrelated to personal identity when possible.

**AI drawer.**

> Sort these notes into observations, interpretations and unknowns. Point to the exact note behind each observation.

Share anonymized notes or label them synthetic. Audit every attributed detail. Collect any needed real evidence yourself.

**Independent practice.** Compare the current workaround with one existing alternative using its public documentation. State one thing you would need to observe firsthand.

**Completion evidence.** Match evidence scope in two cases and submit a comparison with each claim paired to a source. Record the local submission as **External practice · self-attested**.

**References.** [GOV.UK User Research](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) · [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf)

### 05.03 — Feasibility

**Stage caption.** “Check prerequisites before promising a feature.”

**Objective.** Evaluate a scoped proposal with a budget, technical dependency and an unresolved assumption.

**Inspection drawer.** Feasibility combines resource limits with practical constraints. Costs in this stage are invented planning units. A feature can fit the budget and still depend on an assumption about privacy, connectivity or licensing.

**Controls and state.** Feature Offline list (2), Sync (12), or Reuse calendar (3). Budget integer 0–15. Select Permission reviewed yes/no. Reuse requires review; offline list and sync do not use that fixture flag. Evaluate validates budget then calculates cost and checks the prerequisite.

**Reset state.** Offline list; budget 10; permission pending.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Offline list, 10 | Cost 2 → Remaining 8 → Feasible in fixture |
| Sync, 10 | Cost 12 → Short by 2 → Over budget |
| Reuse calendar, 3, pending | Cost 3 → Remaining 0 → Permission unknown |
| Reuse calendar, 3, reviewed | Cost 3 → Remaining 0 → Feasible in fixture |
| Budget 16 | Enter a whole budget from 0 to 15 |

**Defect and repair.** A generated estimate lists sync as free without defining data storage or ongoing support. Separate verified constraints from assumptions and record a way to resolve each unknown.

**AI drawer.**

> List the prerequisites for a local list and a synced list. Separate staffing and recurring services, then identify two unknown costs.

Provide needs and budget assumptions. Verify actual service or license terms yourself. Keep fixture unit costs out of real estimates.

**Independent practice.** Choose one feature and verify two of its prerequisites using current documentation.

**Completion evidence.** Show equal-budget feasibility and an unresolved-prerequisite case; submit two cited constraints. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [OSI Licenses](https://opensource.org/licenses)

### 05.04 — Decide and refine

**Stage caption.** “Choose a next step you can justify with evidence.”

**Objective.** Connect a scope decision to a success measure and an unresolved assumption.

**Inspection drawer.** Build, reuse, simplify and abandon can all be reasonable choices. Assess the quality of the rationale by its links to a problem, evidence, a measurable outcome and an open question. A small pilot can measure task-entry time without proving population-wide usefulness.

**Controls and state.** Select decision and four evidence fields, each either empty or fixed card Problem=dates change, Evidence=three sample notes, Metric=enter a task within 30 seconds, Unknown=do learners reopen the list. Inspect completeness in that order. All attached means Ready to discuss, with no automatic product endorsement.

**Reset state.** Simplify selected; Problem and Evidence attached.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Default | Problem attached → Limited evidence attached → Missing measurable outcome → Missing open question → Incomplete brief |
| All cards, simplify | Four fields present → Ready to discuss: simplify |
| All cards, abandon | Four fields present → Ready to discuss: abandon |

**Defect and repair.** Removing sync makes a budget fit but adds no user evidence. Record the budget result and the evidence gap in different fields.

**AI drawer.**

> Review my decision note. Give the strongest reason to choose a different next step and specify a cheap observable check.

Provide the brief and evidence provenance. Treat ideas as hypotheses. Keep the actual scope decision with the project owner.

**Independent practice.** Write a one-page brief with a measurable target and a plan to observe it. Mark preliminary evidence explicitly.

**Completion evidence.** Complete both receipt states and defend one omitted feature with a verified constraint or observation. Record the local submission as **External practice · self-attested**.

**References.** [GOV.UK User Research](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) · [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf)
