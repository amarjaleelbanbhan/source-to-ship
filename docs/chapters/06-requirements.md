# 06. Requirements, Scope and Delivery Plan

- **Prerequisites:** 05, 01
- **Required prior knowledge:** Write a problem brief and predict a boundary case
- **Difficulty and estimated duration:** Beginner · 80 minutes, including practice
- **Practical deliverable:** Prioritized backlog, acceptance cases, milestone plan and risk register
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 06.01 Classify a functional requirement, quality requirement and ambiguous goal.
- 06.02 Choose a scope that meets the learning fixture's budget and respects feature dependencies.
- 06.03 Link a positive, boundary and invalid case to the create-task requirement.

## Workbench

Requirements board → scope cutter → acceptance stamp. Display linked issue and case IDs.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md). On desktop use the stated station order from left to right. At narrow widths stack in the same order and put the readout after the active station. Active paper tickets travel to the next named station on each event. A blocked ticket stops at the causing station and a receipt travels to the output tray. The stage draws from state. Its record remains legible as a keyboard-operable text sequence with motion disabled.

### 06.01 — Observable requirements

**Stage caption.** “Write the behavior someone can actually observe.”

**Objective.** Classify a functional requirement, quality requirement and ambiguous goal.

**Inspection drawer.** A functional requirement describes behavior. A quality requirement states how well it must work under specified conditions. A user story describes a learner's goal. A testable acceptance criterion supplies a starting condition, action and outcome.

**Controls and state.** Classify one of three fixed cards as Function, Quality or Needs revision; Compare checks against keyed fixture. Card text appears in full.

**Reset state.** Add a titled task and show it in the list; Function selected; verdict —.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Add a titled task and show it in the list, Function | Observable action and outcome → Function |
| Add task using only keyboard at 320 CSS px, Quality | Interaction constraint identified → Quality |
| Make it intuitive, Function | Classification differs: Function → No observable criterion → Needs revision |

**Defect and repair.** A generated requirement says “user-friendly.” Replace it with “From the title input, Tab reaches Add task and Enter adds the title.” Observe focus and outcome.

**AI drawer.**

> Turn this user story into an observable scenario. Keep a separate requirement for keyboard operation at 320 CSS px.

Provide your problem statement. Reject new behavior outside its scope. Write expected outcomes independently.

**Independent practice.** Write one functional and one quality requirement with stable IDs.

**Completion evidence.** Correctly classify three cards and supply a starting condition, action and observation for each written requirement. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [WCAG 2.2](https://www.w3.org/TR/WCAG22/)

### 06.02 — Cut scope and sequence

**Stage caption.** “Keep the smallest release that solves the evidenced problem.”

**Objective.** Choose a scope that meets the learning fixture's budget and respects feature dependencies.

**Inspection drawer.** A minimum useful release gives the intended user a complete way to address the problem. Dependencies affect order. A risk register pairs a credible failure with an owner, trigger and response.

**Controls and state.** Select Create (2 points), Mark done (2), Persist (3) or Sync (6) as independent checkboxes. Budget 7. Create and Mark done required for usefulness. Persist requires Create; Sync requires Persist. Inspect in order dependency, required scope, budget; output first failure and total.

**Reset state.** Create, Mark done and Persist selected; review —.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Default | Dependencies satisfied → Required flow complete → Cost 7/7 → Sequence Create, Mark done, Persist |
| Add Sync | Dependencies satisfied → Required flow complete → Cost 13/7 → Over budget |
| Persist only | Missing prerequisite: Create |
| Create only | Dependencies satisfied → Missing required flow: Mark done |

**Defect and repair.** A draft drops keyboard support to reach a deadline. Quality acceptance travels with the selected feature. Drop a separate feature such as sync rather than weakening the core check.

**AI drawer.**

> Propose three ordered milestone options from these issue IDs. For each dropped item explain the effect on the user workflow and name a risk trigger.

Provide the dependency list and scope limit. Verify prerequisites by hand and keep release responsibility yourself.

**Independent practice.** Create an issue backlog and a risk register entry for storage failures, including owner and triggered response.

**Completion evidence.** Reach 7/7 and show one dependency error. Submit an ordered minimum release and labeled exclusions. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [GOV.UK User Research](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs)

### 06.03 — Acceptance before code

**Stage caption.** “An acceptance case tells you what must happen before you write the feature.”

**Objective.** Link a positive, boundary and invalid case to the create-task requirement.

**Inspection drawer.** Given describes starting conditions, When supplies an action, Then names the observed result. Independent cases each start with the fixture row count. A passing case may demonstrate rejection as well as creation.

**Controls and state.** Select fixture blank, 80 or 81 ASCII letters, and expected outcome Add one or Reject without mutation. Review compares to PLAN-01 title rules. Display count delta and either Matches or Revise expectation.

**Reset state.** Blank; Add one selected; prior count 2.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Blank, Add one | Trim result: 0 → Delta: 0 → Revise expectation |
| Blank, Reject | Trim result: 0 → Delta: 0 → Matches |
| 80, Add one | Length 80 → Delta: 1 → Matches |
| 81, Reject | Length 81 → Delta: 0 → Matches |

**Defect and repair.** The plan asserts “shows an error” but forgets to check the ledger. Include delta 0 for the rejected action.

**AI drawer.**

> Propose boundary fixtures for PLAN-01 with starting row count and expected delta. Avoid implementation changes.

Share the requirements and counting convention. Recalculate each expected delta. Build your own cases before asking AI.

**Independent practice.** Write three Given/When/Then cases for editing an existing task, including a blank replacement.

**Completion evidence.** Match all title boundaries and submit linked cases with both visible response and preserved state. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [MDN form validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation)
