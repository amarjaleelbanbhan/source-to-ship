# 22. Capstone: From Idea to Production

- **Prerequisites:** 01–21
- **Required prior knowledge:** Plan, build, audit, test, release and rehearse recovery on a small application
- **Difficulty and estimated duration:** Independent · 12–20 hours estimated, including practice
- **Practical deliverable:** Independent project, reproducible source, release evidence, walkthrough and maintenance plan
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 22.01 Defend a distinct project brief using evidence, scope, architecture and a known risk.
- 22.02 Link requirements, tests, review, release and recovery to one candidate commit.
- 22.03 Demonstrate independent reasoning and apply the completion rule to a graded dossier.

## Workbench

Project dossier → implementation and verification gates → independent challenge and review ledger.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md). On desktop use the stated station order from left to right. At narrow widths stack in the same order and put the readout after the active station. Active paper tickets travel to the next named station on each event. A blocked ticket stops at the causing station and a receipt travels to the output tray. The stage draws from state. Its record remains legible as a keyboard-operable text sequence with motion disabled.

### 22.01 — Define an independent project

**Stage caption.** “Choose a different problem and show why a small first release fits.”

**Objective.** Defend a distinct project brief using evidence, scope, architecture and a known risk.

**Inspection drawer.** Choose a different problem from the Student Task Planner. Suitable examples are a room equipment checklist for shared hardware, a vocabulary quiz with local review history or a pantry inventory with quantity validation. The app must have a real user workflow, an observable quality requirement and a way to verify saved state if storage is required.

**Controls and state.** Choose project Planner clone or Vocabulary quiz and attach Problem evidence, Acceptance rule, Architecture choice and Risk cards. Inspect rejects the clone first, lists missing cards in order, then opens review. Real projects are evaluated externally.

**Reset state.** Planner clone; no cards; no docket.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Planner clone, all cards | Guided project reused → Choose independent problem |
| Vocabulary quiz, missing Risk | Evidence linked → Requirements linked → Architecture linked → Risk missing |
| Vocabulary quiz, all cards | Project distinct → Four cards linked → Ready for brief review |

**Defect and repair.** Renaming the guided planner is insufficient when rules and evidence stay the same. Show a different goal, rule set and critical path.

**AI drawer.**

> Challenge my proposed capstone with one excluded feature and one acceptance case I can verify independently. Ask for evidence before assuming demand.

Share the problem brief and constraints. Validate actual need yourself and keep original reasoning.

**Independent practice.** Submit project brief, prioritized acceptance criteria, data flow, stack decision and risk map.

**Completion evidence.** Clear the fixture intake and provide evidence explaining what makes the project independent. Record the local submission as **External practice · self-attested**.

**References.** [Harvard CS50](https://cs50.harvard.edu/college/2026/fall/syllabus/) · [GOV.UK User Research](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) · [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf)

### 22.02 — Build and submit evidence

**Stage caption.** “Submit the working version with its repeatable verification record.”

**Objective.** Link requirements, tests, review, release and recovery to one candidate commit.

**Inspection drawer.** Evidence includes a baseline, focused commits, setup instructions, observed results and known gaps. Ship a hosted demonstration or locally reproducible release with an explicit limit on what it demonstrates. Link the release and checks to one commit.

**Controls and state.** Candidate C2. Cards Test C2 or Test C1, Audit open/clear, Release C2/absent, Runbook present/absent. Submit checks identity, audit, release, runbook in order and prints first blocker. Audit open is a fixture critical finding.

**Reset state.** Test C1; Audit open; Release absent; Runbook absent.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Default | Test identity mismatch → Hold |
| Test C2, Audit open | Test matched → Critical finding open → Hold |
| Test C2, Audit clear, Release absent | Test matched → Audit clear → Release evidence missing → Hold |
| All matched and Runbook absent | Recovery evidence missing → Hold |
| All matched and Runbook present | Evidence packet ready for human review |

**Defect and repair.** A demo video can omit a failed test or use a different build. Match commit, logs and release identifier, and keep any critical finding visible.

**AI drawer.**

> Review this release dossier for gaps tied to commit identity. Do not turn unobserved items into checked items.

Provide sanitized logs and commit hashes. Verify by reproducing from a fresh copy. Do the independent explanation without AI.

**Independent practice.** Build in slices, use Git, run automated and manual checks, audit risks, deploy or package and rehearse rollback. Submit commands, failed and corrected evidence, version and limitations.

**Completion evidence.** Clear all evidence gates, then submit real records from your project. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final) · [Playwright best practices](https://playwright.dev/docs/best-practices)

### 22.03 — Independent change and final assessment

**Stage caption.** “Explain a real code path and make one verified change on your own.”

**Objective.** Demonstrate independent reasoning and apply the completion rule to a graded dossier.

**Inspection drawer.** Select one critical path and trace its inputs, dependencies, state changes and output. A reviewer then requests an unpracticed small change or diagnosis. Predict a case, edit without AI assistance, run checks and explain the actual result. The stage uses a grading fixture and cannot certify external skill.

**Controls and state.** Select rubric card Full 100, Incomplete 74, Passing 75 or Critical issue 91. Assess checks safety/integrity veto before comparing total >=75. Show category points and decision. See scoring and evidence rules below.

**Reset state.** Incomplete 74; no evaluation.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Incomplete 74 | Categories recorded → Total 74/100 → Revision required |
| Passing 75 | Categories recorded → Total 75/100 → Score threshold met; verify independent exercise |
| Critical issue 91 | Critical blocker recorded → Completion held |
| Full 100 | Categories recorded → Total 100/100 → Score threshold met; verify independent exercise |

**Defect and repair.** A polished demo earns a high rubric score but cannot compensate for fabricated verification or an unresolved critical defect. Hold until evidence or repair has been independently checked.

**AI drawer.**

> After my independent exercise is complete, organize my own notes into a retrospective without adding results. Identify assertions that need evidence.

Provide only your completed notes and records. Use no assistant during timed prediction, diagnosis, edit or demonstration. Verify the retrospective against actual outputs.

**Independent practice.** Explain and modify a code path in your independent project. Provide a before/after check and one limit the change preserves.

**Completion evidence.** Classify the critical veto and threshold boundary. Submit the independent walkthrough and comparison as external evidence. Record the local submission as **External practice · self-attested**.

**References.** [Sentance, Waite & Kallia (2019)](https://primmportal.com/wp-content/uploads/2020/10/teaching-computer-programming-with-primm-a-sociocultural-perspective.pdf) · [Harvard CS50](https://cs50.harvard.edu/college/2026/fall/syllabus/) · [CS2023](https://csed.acm.org/knowledge-areas/)

## Rubric and review

Use whole-point category scores. Score only evidence available to the reviewer. This threshold of 75 is the sprint's assessment design. The approved outline supplies the weights and critical veto. Require the independent change and no unresolved critical issue even when the threshold is met.

| Category | Points | Full-credit evidence |
| --- | ---: | --- |
| Functionality and requirements | 25 | Independently chosen workflow works and acceptance checks match scoped requirements. Rejected inputs leave consistent state. |
| Understanding and independent reasoning | 25 | Explains the actual critical path and predicts, makes and verifies an unseen small change without AI assistance. |
| Testing and quality | 20 | Meaningful cases fail and pass for the intended reason, with accessible user flow and honest limits. |
| Security and privacy | 15 | Data flows and controls are justified, verified and reviewed with residual risks visible. |
| Reproducibility, release and maintenance | 15 | Fresh start reproduces the version, critical smoke works, prior release or restore is rehearsed, and maintenance has an owner. |

Fixtures in category order: Full (25,25,20,15,15), Incomplete (19,18,15,11,11), Passing (19,19,15,11,11), Critical issue (25,23,19,9,15). In the critical fixture a deployment exposes a still-active credential. An unresolved critical security issue or fabricated evidence blocks completion. For partial credit record the missing or contradicted evidence under its category. Persist a self-attested submission separately from any score assigned by a human reviewer. There is no server or automated certificate.
