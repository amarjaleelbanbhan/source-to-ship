# 03. Programming and computational thinking

Status: implementation-ready syllabus draft; simulations/labs not executed. Review date: 2026-12-09.
Prerequisites: 01–02. Guided project: Student Task Planner.

## Learning outcome
Explain loop invariant and verify empty, mixed and all-complete inputs.

## Visual stage
**Micro-caption:** Trace what code does before asking AI to change it.

Code tape left, variable memory slots center, output tray right, step/rewind controls.

Initial model: Preset AST only, no eval; pc=0; tasks=[{title:Read,done:true},{title:Write,done:false}]; reset clears trace.

Apply [shared implementation contract](../visual-implementation-contract.md). Each lesson is a mode of this bench; retain controls, live readout and raw evidence drawer. Reset returns to initial model. Use explicit SIMULATION label for modeled operations.

## Lesson sequence and behavior
### 03.01 — Types and variables
- Learner action: Step assignments.
- Transition and visual feedback: Display number/string/boolean values and assignment replacement.
- Acceptance fixture: 2 + 3 ->5; string '2' + '3' -> '23'.
- Inspect / teaching notes: Distinguish values, types, expressions and names.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 03.02 — Conditions
- Learner action: Toggle completed flag; predict branch.
- Transition and visual feedback: Evaluate selected if condition and highlight taken branch.
- Acceptance fixture: done=false -> Pending; true -> Done.
- Inspect / teaching notes: Boolean comparison vs assignment; guard invalid input.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 03.03 — Loops and collections
- Learner action: Step over task array.
- Transition and visual feedback: Increment index and count completed items; stop at length.
- Acceptance fixture: Two tasks with one completed ->1; empty ->0.
- Inspect / teaching notes: Array indexing starts at zero in JS; avoid off-by-one.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 03.04 — Functions and modules
- Learner action: Choose argument and call.
- Transition and visual feedback: Push frame with local variables; return value; pop frame.
- Acceptance fixture: countDone(tasks) ->1; original array unchanged.
- Inspect / teaching notes: Inputs, return values, scope, side effects; module exports.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 03.05 — Async and errors
- Learner action: Step request fixture; choose success/failure.
- Transition and visual feedback: Pending -> fulfilled/rejected; catch sets error message; no real network.
- Acceptance fixture: Reject -> error, no success flag.
- Inspect / teaching notes: Promises and await; exceptions vs validation.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 03.06 — Independent modification
- Learner action: Choose correct predicate and run cases.
- Transition and visual feedback: Trace selected predefined transformation; compare test table.
- Acceptance fixture: All complete -> count=2; empty=0.
- Inspect / teaching notes: Local exercise read and edit JS; explain each branch.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

## Inspect actual rule & prompt
Copyable prompt:
> Trace this function using a table of variables and explain each branch. Give normal, empty and boundary inputs; wait for my prediction before revealing results.

## Independent exercise and completion
Deliverable: Produce a traced function and independently change its behavior. Evidence: Explain loop invariant and verify empty, mixed and all-complete inputs. Include actual outputs or screenshots for external work, not simulated proof. Common mistakes drawer contrasts each acceptance failure with the corrected behavior; no fabricated success.

## Sources
- https://developer.mozilla.org/en-US/curriculum/core/
- https://primmportal.com/
