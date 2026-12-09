# 07. UX, Interface Design and Accessibility

- **Prerequisites:** 06, 04
- **Required prior knowledge:** Read acceptance cases and identify basic page controls
- **Difficulty and estimated duration:** Beginner · 95 minutes, including practice
- **Practical deliverable:** Annotated wireframes, a task walkthrough and keyboard/accessibility evidence
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 07.01 Find the first missing transition in a task-entry journey.
- 07.02 Verify the name, focus order, activation and layout of task entry at a narrow width.
- 07.03 Recover from a save failure without erasing the draft or reporting a false success.

## Workbench

Interface repair bench → focus rail → status cards. Provide a text inspector even when preview elements are deliberately depicted as defective.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md) to modeled behavior. The station names describe domain states and event order. The [lesson redesign register](../implementation/lesson-redesign-register.md) records learner-facing compositions. Any interaction must be legible and keyboard-operable without motion.

### 07.01 — User journey and wireframe

**Teaching sequence.** Compare two empty task screens. Let the learner use the keyboard to find an Add action, open the form and save a task. The first screen has no starting action in the new-user path. Returning from the planner menu exposes the action on both screens. Reveal the explanation after the learner has inspected the screens.

**Stage caption.** “Follow someone from arriving on the page to finishing the task.”

**Objective.** Find the first missing transition in a task-entry journey.

**Inspection drawer.** A journey describes what a person is trying to achieve. A wireframe places controls and feedback before implementation. Empty, saving, success and error screens each have a next action.

**Controls and state.** Select Complete wireframe or Blank empty state and fixture New user or Returning user. Walk through arriving, locating input and submitting valid title. Empty state omission blocks new user; returning user can see the rendered add control in both.

**Reset state.** Complete wireframe; New user; 0 tasks.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Complete, New | Empty list → Add task visible → Submit title → Task appears |
| Blank, New | Empty list → No add control → Journey blocked |
| Blank, Returning | Existing list → Add task visible → Submit title → Task appears |

**Defect and repair.** A mockup depicts a populated list alone. Walk it from zero rows, and place the Add task control in the empty layout.

**AI drawer.**

> Walk through this wireframe as a first-time learner with no data. Cite the visible control at each step and stop at the first missing transition.

Supply both empty and populated frames. Treat the result as a review hypothesis. Observe a real walkthrough yourself.

**Independent practice.** Sketch empty, populated and retry states on paper. Ask a peer or perform and label a scripted walkthrough.

**Completion evidence.** Repair the stage's blocked path and provide a recorded next action for each frame. Record the local submission as **External practice · self-attested**.

**References.** [GOV.UK User Research](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) · [MDN Curriculum](https://developer.mozilla.org/en-US/curriculum/)

### 07.02 — Keyboard, labels and reflow

**Stage caption.** “Repair the interface using only keyboard operations.”

**Objective.** Verify the name, focus order, activation and layout of task entry at a narrow width.

**Inspection drawer.** Native labeled inputs and buttons expose stable semantics. Focus marks the active control and follows meaningful order. For WCAG 2.2 AA normal text generally needs 4.5:1, large text 3:1. Test reflow at 320 CSS px and interaction with visible, unobscured focus. Automated checks cover only part of this work.

**Controls and state.** Select Bad fixture or Repaired and model width 320/768. Inspect focus order and activate Add with Enter from button. Bad fixture depicts a click-only element, placeholder-only input and fixed 640px panel; repaired uses labeled Task title, real Add task button, Ink on White and wrapping. Actual lesson controls stay accessible.

**Reset state.** Bad fixture; 320; focus before form.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Bad at 320 | Focus: field without a visible associated label → Add missing from focus order → Overflow → Cannot complete |
| Repaired at 320 | Focus: Task title → Focus: Add task → Enter submits → Layout fits |
| Repaired at 768 | Same focus order → Enter submits → Layout fits |

**Defect and repair.** A clickable div passes a mouse demo. Replace it with a native button, associate label and field, then inspect keyboard and accessible name without the mouse.

**AI drawer.**

> Inspect this markup for name, role, focus order and reflow concerns. Pair each concern with a check I can perform.

Give the actual markup and width. Verify with keyboard and accessibility tree, and independently review effects of any suggested ARIA.

**Independent practice.** Operate your counter using Tab, Shift+Tab and Enter. Inspect accessible name and record contrast values for your tokens.

**Completion evidence.** Show the missing and repaired focus paths and provide local keyboard/reflow evidence. Record the local submission as **External practice · self-attested**.

**References.** [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [WAI Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/)

### 07.03 — Saving, errors and feedback

**Stage caption.** “Show whether the task is saving, saved or still needs attention.”

**Objective.** Recover from a save failure without erasing the draft or reporting a false success.

**Inspection drawer.** Status messages communicate state without a forced focus jump. Keep the draft when saving fails and distinguish retryable failure from invalid input. Associate an invalid field with a useful error.

**Controls and state.** Title is text; storage outcome Save works/Save fails. Activate Add checks 04 title rule then shows Saving before committing task or preserving draft. Busy ignores second Add. On error restore Add and keep title. A valid repeat after success requires entering a new title.

**Reset state.** Title Read notes; Save works; no tasks; status Ready.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Default | Title accepted → Saving → Task added → Title cleared |
| Save fails | Title accepted → Saving → Could not save. Try again. → Draft retained |
| Retry after Save works | Title accepted → Saving → Task added → Title cleared |
| Blank | Enter a task title → Focus: Task title → Nothing saved |

**Defect and repair.** An AI draft clears the form when saving starts. Switch failure on and observe lost input. Clear only after success and verify the status can be read without color.

**AI drawer.**

> Trace these states and propose concise status text that says what the user can do next. Preserve the draft if a write fails.

Include the failure policy. Verify the actual live region and error association; author the primary user task independently.

**Independent practice.** Implement or prototype error feedback next to a labeled field. Walk through blank and recoverable storage error.

**Completion evidence.** Demonstrate failure and one successful retry with a single record. Submit an annotated focus and status walkthrough. Record the local submission as **External practice · self-attested**.

**References.** [WCAG 2.2](https://www.w3.org/TR/WCAG22/) · [MDN form validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation)
