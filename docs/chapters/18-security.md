# 18. Security, Privacy and Responsible Engineering

- **Prerequisites:** 04, 08, 11, 13, 16
- **Required prior knowledge:** Trace a trust boundary and choose a test that exercises a rule
- **Difficulty and estimated duration:** Intermediate · 105 minutes, including practice
- **Practical deliverable:** Asset and data-flow review, verified defensive controls and residual-risk register
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 18.01 Verify the denial and unchanged state for a known unauthorized fixture identity.
- 18.02 Match validation, text output and SQL parameter binding to the distinct problem each solves.
- 18.03 Verify least-privilege and data-handling decisions using an explicit release decision.

## Workbench

Asset dock → identity and permission gates → data-handling bench and release decision.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md). On desktop use the stated station order from left to right. At narrow widths stack in the same order and put the readout after the active station. Active paper tickets travel to the next named station on each event. A blocked ticket stops at the causing station and a receipt travels to the output tray. The stage draws from state. Its record remains legible as a keyboard-operable text sequence with motion disabled.

### 18.01 — Assets, identity and authorization

**Stage caption.** “Identify the record owner before permitting the action.”

**Objective.** Verify the denial and unchanged state for a known unauthorized fixture identity.

**Inspection drawer.** A threat model identifies assets, actors, trust boundaries and failures. Authentication resolves identity. Authorization decides an action on a particular resource. The client can request an action but server-side policy owns the decision. Session mechanisms should use supported libraries and platform protections.

**Controls and state.** Select identity None, Member A or Member B, and action Update fixture record owned by A. Send passes identity gate, then permission gate; only Member A writes fixed title Reviewed. Model denies other member with 403 by policy; some systems use 404 to avoid disclosing existence.

**Reset state.** Member A; record title Read; request idle.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| A | Identity A → Owner matches → Saved: Reviewed |
| B | Identity B → Owner does not match → 403 Forbidden → Title unchanged |
| None | No identity → 401 Unauthorized → Title unchanged |

**Defect and repair.** Checking that a session exists is insufficient for owner-only writes. Review whether the authorization rule compares resolved identity with stored ownership and verify the denial receipt.

**AI drawer.**

> Review this access-control decision table for missing owner and unauthenticated cases. List expected denials and protected state.

Share the synthetic matrix without credentials or secrets. Compare to the server-side rule. Keep verification limited to expected defensive controls.

**Independent practice.** Draw an asset and boundary map for your project. If it is local-only, describe who can read the same-origin data and why access control is outside core scope.

**Completion evidence.** Demonstrate each identity outcome and submit one justified control per meaningful boundary. Record the local submission as **External practice · self-attested**.

**References.** [OWASP ASVS](https://owasp.org/projects/asvs/) · [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final) · [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html)

### 18.02 — Safe data handling

**Stage caption.** “Keep a title as data at every boundary.”

**Objective.** Match validation, text output and SQL parameter binding to the distinct problem each solves.

**Inspection drawer.** Validation asks whether the input fits the rule. Text output displays characters literally. Parameter binding gives the database statement and data separately. Storage is a data responsibility. Keep only necessary records; design a clear deletion path.

**Controls and state.** Select title Read Sam's notes or Spaces. Choose handling Validate and bind, or Build statement from text (model rejects this configuration during inspection). Inspect validates title then shows plain text preview and constant SQL template where applicable. No queries, credentials or targeted payloads are run.

**Reset state.** Read Sam's notes; Validate and bind; no receipt.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Default | Title accepted → Preview: Read Sam's notes → SQL parameter $1 attached |
| Spaces | Invalid title → No record prepared |
| Build statement from text | Unsafe design: SQL/data boundary missing → Operation blocked |

**Defect and repair.** Removing ordinary punctuation from a title changes valid user data while failing to establish a safe boundary. Preserve punctuation and select text output and parameter binding.

**AI drawer.**

> Classify these steps as title validation, text rendering or parameter binding. Identify where the design depends on a correct API.

Provide small synthetic source excerpts. Check documented APIs and ordinary titles yourself.

**Independent practice.** Review title display and persistence code, including deletion. Document what is retained. For optional backend, inspect use of the documented parameter API.

**Completion evidence.** Reject the unsafe design card and show punctuation preserved in the valid receipt. Record the local submission as **External practice · self-attested**.

**References.** [MDN textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent) · [PostgreSQL PREPARE](https://www.postgresql.org/docs/19/sql-prepare.html) · [OWASP ASVS](https://owasp.org/projects/asvs/)

### 18.03 — Secrets, dependencies and residual risk

**Stage caption.** “A release cannot carry an unresolved secret exposure.”

**Objective.** Verify least-privilege and data-handling decisions using an explicit release decision.

**Inspection drawer.** Secrets enable access and belong outside browser bundles and public logs. Ignore rules prevent some accidental commits but cannot revoke a leaked secret. Dependency review checks origin, versions, advisories and compatibility. Rate limits matter when a shared service must control abuse, and they do not replace permission checks.

**Controls and state.** Select fixture Tracked synthetic marker, Broad deploy token, Dependency unreviewed, or Controls reviewed. Apply corresponding recovery card Rotate and coordinate cleanup, Scope token to deploy, Review lock and source, or None. Only a matching recovery opens review. Mark residual issue and reviewer separately.

**Reset state.** Tracked marker; None; no credentials used.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Tracked marker, None | Exposure possible → Release hold |
| Tracked marker, Rotate and coordinate cleanup | Synthetic rotation recorded → Cleanup and scope reviewed → Ready for review |
| Broad token, Scope token to deploy | Scope narrowed → Ready for review |
| Dependency unreviewed, None | Dependency evidence missing → Hold |
| Controls reviewed | Residual risks visible → Ready for review |

**Defect and repair.** A generated checklist marks secret exposure resolved after deleting a file. Verify real revocation separately when applicable and inspect whether build artifacts or logs contained data.

**AI drawer.**

> Review this redacted data inventory and dependency diff. List the minimum permission, remaining unknowns and containment actions for a confirmed exposure.

Provide names and scopes only. Verify policies and records independently; never paste secrets.

**Independent practice.** Check the planner’s tracked files, client-visible configuration, lockfile if present, and privacy note. Record only sanitized findings and residual risks.

**Completion evidence.** Hold an unresolved fixture and clear it with matching evidence. Submit the review and sources. Record the local submission as **External practice · self-attested**.

**References.** [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final) · [OWASP ASVS](https://owasp.org/projects/asvs/) · [GitHub Actions secure use](https://docs.github.com/en/actions/reference/security/secure-use)
