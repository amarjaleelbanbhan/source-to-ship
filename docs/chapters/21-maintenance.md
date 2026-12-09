# 21. Maintenance and Ownership

- **Prerequisites:** 14, 17, 20
- **Required prior knowledge:** Read a versioned log and rehearse rollback
- **Difficulty and estimated duration:** Intermediate · 95 minutes, including practice
- **Practical deliverable:** Incident timeline, restoration evidence, maintenance runbook and ownership decision
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 21.01 Identify which observation justifies mitigation and which remains a hypothesis.
- 21.02 Choose a compatible recovery action and check a restored record count without overwriting the running copy.
- 21.03 Select an update or retirement decision using compatibility evidence and user impact.

## Workbench

Log tape → version and impact desk → recovery selector → follow-up issue tray.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md). On desktop use the stated station order from left to right. At narrow widths stack in the same order and put the readout after the active station. Active paper tickets travel to the next named station on each event. A blocked ticket stops at the causing station and a receipt travels to the output tray. The stage draws from state. Its record remains legible as a keyboard-operable text sequence with motion disabled.

### 21.01 — Investigate a release incident

**Stage caption.** “Match the report, deployed version and first failing action.”

**Objective.** Identify which observation justifies mitigation and which remains a hypothesis.

**Inspection drawer.** An incident timeline records observations and decisions with times. Define user impact separately from cause. Logs and a known deployment version can narrow the search. Redact sensitive titles and credentials.

**Controls and state.** Select evidence cards Report 10:03 add fails, Release 10:01 C2 live and Smoke 10:05 add fails on C2. Correlate in timestamp order. Only report plus current smoke confirms modeled impact. All three establish temporal correlation, not root cause.

**Reset state.** Report attached; other cards detached.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Report alone | Report received → Impact not yet confirmed |
| Report and Smoke | Report received → C2 add failure confirmed → Mitigation needed |
| All three | C2 deployed 10:01 → Report 10:03 → Smoke failure 10:05 → Release correlated; cause unknown |

**Defect and repair.** The draft timeline says the deployment caused the failure merely because times align. Reproduce on C2 and compare C1 before drawing causation conclusions.

**AI drawer.**

> Arrange these redacted events and label observations, hypotheses and decisions. Do not infer a root cause from timestamps alone.

Provide evidence and time zone. Check ordering and dates yourself. Handle live incident response decisions as owner.

**Independent practice.** Write a timeline for a deliberately broken preview using exact version and one verified impact.

**Completion evidence.** Demonstrate the difference between report and confirmed impact and submit a concise incident note. Record the local submission as **External practice · self-attested**.

**References.** [Google SRE incident response](https://sre.google/workbook/incident-response/) · [Chrome DevTools debugging](https://developer.chrome.com/docs/devtools/javascript)

### 21.02 — Restore and verify

**Stage caption.** “A backup counts when you can verify the restored data.”

**Objective.** Choose a compatible recovery action and check a restored record count without overwriting the running copy.

**Inspection drawer.** A backup is a recoverable copy. Restoring into a separate environment allows inspection before affecting existing data. Record backup timestamp and compare counts and representative records. Code rollback changes executable version and may leave data unchanged.

**Controls and state.** Choose action Restore isolated or Code rollback and fixture Healthy backup with 2 rows, Incomplete backup with 1 row or Schema mismatch. Restore writes fixture copy to isolated tray and compares to reference IDs 1 and 2, without changing source. Code rollback holds on schema mismatch; otherwise refers to 20.03.

**Reset state.** Healthy backup; Restore isolated; source rows 2; isolated tray empty.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Healthy backup | Restore to isolated tray → IDs [1,2] → Verified 2/2 → Source unchanged |
| Incomplete backup | Restore to isolated tray → ID [1] → Missing #2 → Recovery failed → Source unchanged |
| Schema mismatch, Code rollback | Compatibility unknown → Hold |
| Healthy, Code rollback | Select prior code artifact → Data restore remains untested |

**Defect and repair.** A report marks backup complete based on file size. Restore and compare IDs and known sample fields, then record timestamp and any lost changes.

**AI drawer.**

> Draft a restore check from this backup metadata. Distinguish backup freshness, completeness and actual verification.

Give only synthetic identifiers. Perform restore to a copy yourself. Do not submit private records.

**Independent practice.** Export synthetic planner data and rehearse restoration on a separate origin or test store. Compare pre- and post-restore identifiers and titles.

**Completion evidence.** Find the missing record in stage and submit a verified isolated restore. Record the local submission as **External practice · self-attested**.

**References.** [Google SRE incident response](https://sre.google/workbook/incident-response/) · [PostgreSQL backup](https://www.postgresql.org/docs/19/backup.html) · [Vercel rollback](https://vercel.com/docs/instant-rollback)

### 21.03 — Own, update or retire

**Stage caption.** “Give each maintenance action an owner, trigger and finish condition.”

**Objective.** Select an update or retirement decision using compatibility evidence and user impact.

**Inspection drawer.** Maintenance includes updating dependencies, documenting behavior, paying operating costs and responding to feedback. A secure update still needs regression checks. Retirement may require notice and a portable export. A runbook is a short set of actions tied to observations.

**Controls and state.** Select action Update or Retire. Controls Regression pass/failed, Export verified/unverified and Owner assigned/unassigned. Update needs owner and regression pass; Retire needs owner and export verified. Review reports first missing condition.

**Reset state.** Update; Regression failed; Export unverified; Owner assigned.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Update, failed | Regression failed → Hold dependency update |
| Update, pass | Owner assigned → Checks recorded → Update ready |
| Retire, export unverified | Verify export before retirement |
| Retire, export verified, owner assigned | Export confirmed → Owner assigned → Communicate retirement |
| Owner unassigned | Assign an owner → Decision held |

**Defect and repair.** A generated changelog claims a dependency bump has no impact without tests. Review the actual change and rerun behavior before stating compatibility.

**AI drawer.**

> Draft a runbook action tied to these failure signals. Include a library update check and an export path if retiring the feature.

Provide evidence and service ownership. Inspect current package release notes. Decide operational risk and timing yourself.

**Independent practice.** Write a runbook with contact or owner, first checks, rollback trigger, restore check and follow-up date.

**Completion evidence.** Hold an unverified change in stage, then submit a runnable maintenance plan with named evidence. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final) · [Google SRE incident response](https://sre.google/workbook/incident-response/)
