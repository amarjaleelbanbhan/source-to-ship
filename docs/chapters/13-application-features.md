# 13. Building Application Features

- **Prerequisites:** 07–08, 12
- **Required prior knowledge:** Trace form events, data invariants and a checked vertical slice
- **Difficulty and estimated duration:** Intermediate · 115 minutes, including practice
- **Practical deliverable:** Planner with complete CRUD, readable state transitions and local persistence
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 13.01 Verify that rendered rows come from accepted state instead of fixture success labels.
- 13.02 Preserve identity and unrelated records through update and delete.
- 13.03 Handle reload, corrupt data and rejected writes without silently replacing existing records.

## Workbench

Task entry and selected row → rule and write station → task ledger and storage drawer.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md) to modeled behavior. The station names describe domain states and event order. The [lesson redesign register](../implementation/lesson-redesign-register.md) records learner-facing compositions. Any interaction must be legible and keyboard-operable without motion.

### 13.01 — Create and read real state

**Stage caption.** “A row appears after the add rule accepts its title.”

**Objective.** Verify that rendered rows come from accepted state instead of fixture success labels.

**Inspection drawer.** Form submission triggers a handler. Keep draft input separate from accepted tasks. Render labels as text. Keep empty and populated views derived from the list length.

**Controls and state.** Title is text. Add trims and validates PLAN-01, then appends {id:next,title,completed:false}, increases next and clears title on success. Toggle source Live or Constant preview; preview reads a separate fixed example row while stored rows still update. Readout shows stored and displayed rows.

**Reset state.** Rows []; next 1; title Read notes; Live.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Live, Add | Valid title → Store #1 pending → Display Read notes |
| Blank | Invalid title → Stored 0, displayed 0 |
| Constant preview, Add different title | Valid title → Store #1 pending → Preview still displays Example task |
| Live, Add same title twice after refilling | Valid title → Store #1 pending → Display Read notes; then Valid title → Store #2 pending → Display 2 rows |

**Defect and repair.** A polished UI reads a constant array while its handler writes elsewhere. Create a distinctive title and compare storage with the visible list. Use the accepted task array for rendering.

**AI drawer.**

> Trace how this title moves from draft to stored record to rendered name. Identify where a constant list might disconnect the path.

Provide handler and render function. Verify with a distinctive synthetic title. Draft your first trace yourself.

**Independent practice.** Add an accessible form and show empty and populated states on the same screen.

**Completion evidence.** Demonstrate a valid create and unchanged empty list after invalid submission. Submit the actual page evidence. Record the local submission as **External practice · self-attested**.

**References.** [MDN form validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation) · [MDN DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model) · [MDN textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent)

### 13.02 — Edit, complete and delete

**Stage caption.** “Change a task by its ID, even after the view order changes.”

**Objective.** Preserve identity and unrelated records through update and delete.

**Inspection drawer.** CRUD means create, read, update and delete. A UI list index is a location in the current view. It can change when sorting or filtering. Find the task by stable ID and make the selected change only.

**Controls and state.** Ledger #3 Read false and #8 Write false. Choose target ID 3, 8 or 9, order Forward/Reverse, and Edit (title text), Mark done or Delete. Validate target then edit title if needed. Delete only selected ID. Already complete yields unchanged. Display actual ordered rows and count.

**Reset state.** Forward; target 8; Mark done; title Write draft.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Reverse, Mark done #8 | Find #8 by ID → #8 completed → #3 unchanged |
| Edit #8, Write draft | Find #8 → Title valid → #8 title updated |
| Edit #8, spaces | Invalid title → Existing title retained |
| Delete #3 | Remove #3 → Rows: 1 |
| Delete #9 | Task not found → Rows unchanged |

**Defect and repair.** An index-based handler flips the wrong record after reversing. Use the clicked row's stable ID and verify both selected and untouched records.

**AI drawer.**

> Review this update handler under reversed order. Provide a selection case and name the record that must remain unchanged.

Include IDs and sorted display. Confirm using a second record. Implement the fix from your observation.

**Independent practice.** Implement edit, complete and delete. Demonstrate each, including a canceled or rejected edit with unchanged state.

**Completion evidence.** Select the reversed fixture and verify the correct ID, then submit an actual CRUD record. Record the local submission as **External practice · self-attested**.

**References.** [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

### 13.03 — Persistence, schema and failure

**Stage caption.** “Report saved only after storage succeeds.”

**Objective.** Handle reload, corrupt data and rejected writes without silently replacing existing records.

**Inspection drawer.** Store a versioned JSON envelope per origin. Parse and validate before using it. Storage can be blocked or full. An optional server must validate inputs at its own boundary and report success after the database write, following 04.04. Only the local core is exercised here.

**Controls and state.** Choose storage mode Healthy, Corrupt or Write blocked and action Load or Save candidate Read. Working tasks start [] and storage fixture healthy has #1 Setup. Load validates stored version and records, corrupt sets Recovery required and leaves raw text intact. Save from Healthy checks the stored envelope first and writes candidate #2 Read using the stored existing row if ID 2 is absent, then updates working tasks. Repeat with #2 already present displays Candidate already stored and preserves both rows. Changing the fault selector controls only whether the next operation reads corrupt data or fails writes; it never modifies stored rows. Other modes block Save. Reset does not touch browser storage because all workbench data is in memory.

**Reset state.** Healthy, working []; raw stored envelope has Setup; status Ready.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Healthy, Load | Version 1 and records valid → Working: Setup |
| Healthy, Save | Encoded Setup + Read → Storage written → Working: Setup, Read |
| Corrupt, Load then Save | Malformed data → Recovery required → Original retained; then Save blocked |
| Write blocked, Save | Storage write failed → Draft retained → Stored and working unchanged |

**Defect and repair.** A catch block loads [] on parse error and immediately saves it over the corrupt data. Preserve raw data, offer explicit recovery, and show unsaved status when a write is denied.

**AI drawer.**

> Inspect this adapter for parse, validation and write failures. List what stays unchanged in each case and propose a test fixture.

Share adapter text with synthetic data. Validate schema and run local reload/failure checks yourself.

**Independent practice.** The workbench uses two fixed IDs. Your planner also needs to remember which ID to assign next. Use the [planner's saved-data example](https://github.com/amarjaleelbanbhan/source-to-ship/blob/eabb4337ac4e908fab5b68542a308938b8476b20/docs/reference-project.md#domain-and-local-storage). Store the version, next task ID and task list together at `student-task-planner:v1`. Add, read, edit and delete a synthetic task. Reload and compare the list with the stored value. Then try damaged data in a separate copy and record what the planner preserves and how it offers recovery.

**Completion evidence.** Run healthy and corrupt fixtures. Submit reload results and evidence that failure did not overwrite prior data. Record the local submission as **External practice · self-attested**.

**References.** [MDN localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) · [MDN form validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation) · [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)
