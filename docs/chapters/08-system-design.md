# 08. Technology Choices and System Design

- **Prerequisites:** 04, 06–07
- **Required prior knowledge:** Map a browser event through a request and specify quality criteria
- **Difficulty and estimated duration:** Beginner–intermediate · 90 minutes, including practice
- **Practical deliverable:** Architecture decision record, data model, optional API sketch and boundary diagram
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 08.01 Explain why same-device persistence and cross-device synchronization require different designs.
- 08.02 Validate uniqueness, title and boolean invariants before accepting a record.
- 08.03 Produce a stack decision with evidence for portability, licensing, costs and one trust boundary.

## Workbench

Architecture assembly board → data template → decision record press.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md). On desktop use the stated station order from left to right. At narrow widths stack in the same order and put the readout after the active station. Active paper tickets travel to the next named station on each event. A blocked ticket stops at the causing station and a receipt travels to the output tray. The stage draws from state. Its record remains legible as a keyboard-operable text sequence with motion disabled.

### 08.01 — Choose system boundaries

**Stage caption.** “Add a service only when a requirement crosses the browser boundary.”

**Objective.** Explain why same-device persistence and cross-device synchronization require different designs.

**Inspection drawer.** A static host can deliver HTML, CSS and JavaScript that behave dynamically in the browser. Shared state that survives devices needs a shared store or equivalent synchronization service. Mobile or desktop choices bring their own distribution and maintenance constraints.

**Controls and state.** Select requirement Same device or Cross device and stack Browser only or API + shared store. Review records supported, gap or extra dependency. Show links Browser→local storage or Browser→API→store.

**Reset state.** Same device; browser only; review —.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Browser only, Same device | Browser storage attached → Same-device need met |
| Browser only, Cross device | No shared store → Requirement gap |
| API + shared store, Cross device | Shared store attached → Requires identity and operating plan |
| API + shared store, Same device | Need met → Additional operations |

**Defect and repair.** A generated architecture proposes an account system for a personal counter. Walk each requirement and name the component fulfilling it. Document removal if nothing depends on accounts.

**AI drawer.**

> Compare browser-only and API options against this need. Report which data crosses a network in each and one new maintenance obligation.

Provide actual sharing and persistence requirements. Verify provider assumptions in current docs. Decide only after reviewing the data flow.

**Independent practice.** Draw the core planner and your independent app using boxes and arrows with storage labels.

**Completion evidence.** Explain the gap in a mismatched fixture and submit a diagram and explicit excluded service. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [CS2023](https://csed.acm.org/knowledge-areas/) · [MDN How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)

### 08.02 — Data model and invariants

**Stage caption.** “Write the rules that every stored task must satisfy.”

**Objective.** Validate uniqueness, title and boolean invariants before accepting a record.

**Inspection drawer.** An invariant must stay true across accepted operations. The planner requires a unique positive integer ID, a trimmed nonempty title of at most 80 code points and a boolean completed flag. A backend uses server validation and storage constraints as additional defenses.

**Controls and state.** Candidate selector Good {id:3,title:'Read',completed:false}, Duplicate ID 2, String flag 'false', Blank title. Apply checks ID uniqueness, title rule then type. A valid candidate appends once; duplicate on replay. Fixture ledger has IDs 1 and 2.

**Reset state.** Rows 1 and 2; Good selected.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Good | Unique ID → Title valid → Boolean valid → Row accepted: 3 |
| Duplicate ID | ID already exists → Rows unchanged |
| String flag | Expected boolean → Rows unchanged |
| Blank title | Invalid title → Rows unchanged |
| Good again after success | ID already exists → Rows: 3 |

**Defect and repair.** The string 'false' is truthy in JavaScript. Casting it to boolean can mark a task done. Reject records with the wrong type before computing summaries.

**AI drawer.**

> Read this record contract and propose invalid fixtures that each violate only one invariant. Include a repeat of a valid ID.

Provide existing IDs and types. Validate independently and reject coercion that violates the contract.

**Independent practice.** Write your own app's record shape and one invariant that remains true after updating a record.

**Completion evidence.** Reject a typed and duplicate failure, then show a transition that preserves your own invariant. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [PostgreSQL PREPARE](https://www.postgresql.org/docs/19/sql-prepare.html) · [MDN form validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation)

### 08.03 — Trade-offs and trust boundaries

**Stage caption.** “A decision record keeps the reason for a choice visible.”

**Objective.** Produce a stack decision with evidence for portability, licensing, costs and one trust boundary.

**Inspection drawer.** Architecture decisions involve both consequences and assumptions. A trust boundary separates components with different authority. A browser-provided title crosses the API boundary as untrusted data. A public repository still has license terms.

**Controls and state.** Choose Static + browser store or Managed API and fill decision cards Requirement, Trust boundary, Exit plan, Terms checked. Inspect emits missing fields in order. Fixed choices are Single device or Cross device, Browser/store or Browser/API, JSON export or No exit, Terms reviewed or Unknown; managed API requires Browser/API and JSON export for this exercise.

**Reset state.** Managed API; Cross device; Browser/API; No exit; Unknown.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Default | Requirement linked → Validation boundary marked → Portability unknown → Terms unknown |
| Managed API, JSON export, reviewed | Requirement linked → Validation boundary marked → Export documented → Ready for decision review |
| Managed API, Browser/store | Mark server trust boundary → Review blocked |
| Static, Single device, Browser/store, JSON export, reviewed | Requirement linked → Origin boundary marked → Export documented → Ready for decision review |

**Defect and repair.** A stack recommendation calls a hosted service “free forever” and omits export. Record the actual pricing tier evidence date and an exit path. Estimate work with assumptions visible.

**AI drawer.**

> Draft a decision record from these options and requirements. Leave cost and license claims open unless an official source supports them.

Provide constraints and source excerpts. Confirm license obligations and any plan limits from the originals. Make the final design choice yourself.

**Independent practice.** Record a choice, rejected option, consequences, export method and a condition for revisiting.

**Completion evidence.** Repair an incomplete stage decision and submit your record with a dated source. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final) · [OSI Licenses](https://opensource.org/licenses)
