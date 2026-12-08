# 01. Your first working program

Status: implementation-ready syllabus draft; simulations/labs not executed. Review date: 2026-12-09.
Prerequisites: None; browser literacy. Guided project: Student Task Planner.

## Learning outcome
Given a supplied working starter, explain the handler and demonstrate normal and blocked cases.

## Visual stage
**Micro-caption:** A program transforms input into output using rules. Change the rule, not the displayed answer.

Counter bench: input card at left, rule block in center, output dial and task list right. Use semantic buttons and SVG arrows.

Initial model: count=0, step=1, limit=5, tasks=[]; reset restores all. Input values are integers 1–5.

Apply [shared implementation contract](../visual-implementation-contract.md). Each lesson is a mode of this bench; retain controls, live readout and raw evidence drawer. Reset returns to initial model. Use explicit SIMULATION label for modeled operations.

## Lesson sequence and behavior
### 01.01 — Input, rule, output
- Learner action: Predict then press Run.
- Transition and visual feedback: Add step to count if result <= limit; otherwise reject and preserve count.
- Acceptance fixture: step=2, count=0 -> 2; at 4 another +2 -> blocked; output unchanged.
- Inspect / teaching notes: Explain input, condition and state; do not equate program with AI.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 01.02 — Read a working program
- Learner action: Select a line and Step.
- Transition and visual feedback: Highlight read input, evaluate condition, update state, render; show before/after values.
- Acceptance fixture: At count=4 step=1 -> 5; highlight condition true.
- Inspect / teaching notes: Show HTML button, JS event handler and textContent; HTML structures, CSS styles, JS changes behavior.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 01.03 — Modify and verify
- Learner action: Choose step and limit; run normal/boundary cases.
- Transition and visual feedback: Change actual model rule, never directly overwrite output; keep prediction separate from result.
- Acceptance fixture: limit=3, step=2 -> 2 then blocked; reset -> 0.
- Inspect / teaching notes: A passing example alone is insufficient; verify boundary and invalid values.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 01.04 — Make a tiny task list
- Learner action: Add title, complete task, reset.
- Transition and visual feedback: Trim input; nonempty <=80 chars accepted; completion changes count; duplicate title allowed.
- Acceptance fixture: Blank rejected; add Read notes then complete -> 1/1.
- Inspect / teaching notes: Local exercise: save index.html, open in browser, edit rule and explain result.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

## Inspect actual rule & prompt
Copyable prompt:
> Help me understand this small program line by line. Predict the output before running it, explain the condition, and propose one small change and three checks. Do not replace the whole program.

## Independent exercise and completion
Deliverable: Build a tiny counter or task list and explain one modification independently. Evidence: Given a supplied working starter, explain the handler and demonstrate normal and blocked cases. Include actual outputs or screenshots for external work, not simulated proof. Common mistakes drawer contrasts each acceptance failure with the corrected behavior; no fabricated success.

## Sources
- https://developer.mozilla.org/en-US/curriculum/
- https://primmportal.com/
