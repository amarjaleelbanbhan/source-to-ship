# 01. Your First Working Program

- **Prerequisites:** None
- **Required prior knowledge:** Open, save and copy a file on your computer
- **Difficulty and estimated duration:** Beginner · 65 minutes, including practice
- **Practical deliverable:** A browser task counter, a boundary-case record and a small independent change
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 01.01 Given a count, step and limit, predict both allowed and rejected updates.
- 01.02 Identify the handler, assignment and render event in a successful browser click.
- 01.03 Verify a changed rule at its exact boundary and one step beyond it.
- 01.04 Add a valid task, reject blank input and derive the completed count from task state.

## Workbench

Input slots → rule plate → count or task tray. Show before and after values beside the step currently being applied.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md) to modeled behavior. The station names describe domain states and event order. The [lesson redesign register](../implementation/lesson-redesign-register.md) records learner-facing compositions. Any interaction must be legible and keyboard-operable without motion.

### 01.01 — Input, rule, output

**Teaching sequence.** Start at a notebook shop. Let the learner change quantity and unit price and see the live total. Show the JavaScript beside a separate simulated console. Each input change clears the simulated console and line selection. The Run example button or the final instruction displays the current result in that console. The page models the displayed JavaScript without executing it. Use the task counter afterward for the original boundary fixtures.

**Stage caption.** “Predict the next count before you move the lever.”

**Objective.** Given a count, step and limit, predict both allowed and rejected updates.

**Inspection drawer.** An input is a value the program uses. The rule says when the value changes. Displaying a limit does not enforce it. Here the limit is 5, so a proposed total of 6 leaves the earlier total intact.

**Controls and state.** Step accepts one ASCII digit from 1 through 5 after trimming surrounding whitespace. Count starts at 0 and can only move upward. Add reads the step and calculates candidate=count+step, checks candidate<=5, then writes count only if true. Invalid step text displays Enter a whole number from 1 to 5 before calculating.

**Reset state.** Count 0, step 1, limit 5, status Ready.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Step 2, Add from 0 | Input: 2 → Proposed: 2 → Within limit → Count: 2 |
| Step 2, Add from 4 | Input: 2 → Proposed: 6 → Limit reached → Count: 4 |
| Step 0, Add | Enter a whole number from 1 to 5 → Count unchanged |

**Defect and repair.** A defective rule checks count<=5 before adding. From 4, adding 2 exposes the mismatch. Compare the proposed total before writing. A proposal of exactly 5 must pass.

**AI drawer.**

> Given current count 4, step 2 and maximum 5, list the old count, proposed count and final count. Wait for my prediction, then explain the rule.

Provide the three public fixture values. Compare the resulting trace by hand. Skip AI for the first prediction.

**Independent practice.** Use the starter below and try adding 1 five times, then try a sixth time.

**Completion evidence.** Predict and observe one accepted and one blocked workbench run, then show the local display at 5 after the sixth attempt. Record the local submission as **External practice · self-attested**.

**References.** [Harvard CS50](https://cs50.harvard.edu/college/2026/fall/syllabus/) · [Sentance, Waite & Kallia (2019)](https://primmportal.com/wp-content/uploads/2020/10/teaching-computer-programming-with-primm-a-sociocultural-perspective.pdf)

### 01.02 — Read a working program

**Stage caption.** “Follow one button press from the event to the screen.”

**Objective.** Identify the handler, assignment and render event in a successful browser click.

**Inspection drawer.** The browser owns the page and receives a click event. A registered handler is code the browser calls for that event. Assignment stores a new value. The output changes when the program writes the new value to the page.

**Controls and state.** Select Handler connected or Handler disconnected, then Press Add. Step from event dispatch to handler lookup to proposed value to assignment to render. Disconnected exits at lookup. At count 5 apply the limit from 01.01.

**Reset state.** Count 4; connected; Rendered count: 4.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Connected, Press Add | Click → Handler called → Proposed: 5 → Count assigned: 5 → Rendered count: 5 |
| Disconnected, Press Add | Click → No handler registered → Rendered count: 4 |
| Connected at 5, Press Add | Click → Handler called → Limit reached → Rendered count: 5 |

**Defect and repair.** A button with an ID has a label and can receive focus. It still needs the registered listener. Remove the registration in a copy and use the unchanged output after a press as evidence.

**AI drawer.**

> Here is the starter listener. Point to the line that registers the handler and the line that changes the page. Quote only those lines.

Paste the starter script. Check both quotes against the file. Use the browser yourself to resolve disagreement.

**Independent practice.** Make a copy of `counter.html`. Find the line that contains `.addEventListener('click', () => {` and the matching `});` just above `</script>`. Put `/*` on its own line before the first line and `*/` on its own line after the last one. The browser skips the JavaScript between these comment marks. Save, reload, and press Add one task. Record the count. Remove both marks, reload, and press Add one task again.

**Completion evidence.** Match the three trace events to their roles and show that the restored button changes the count. Record the local submission as **External practice · self-attested**.

**References.** [MDN DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model) · [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

### 01.03 — Modify and verify

**Stage caption.** “Change the limit. Try the last move that should fit.”

**Objective.** Verify a changed rule at its exact boundary and one step beyond it.

**Inspection drawer.** A boundary case sits where a result changes. For a limit of 3, a proposed total of 3 is allowed. A proposed total of 4 is blocked. Selecting ordinary values alone could miss an incorrect less-than sign.

**Controls and state.** Controls Limit and Step accept integers 1–5. Allow changing Limit only while count=0; clear by Reset first. Add uses the proposed-total rule in 01.01.

**Reset state.** Count 0, limit 3, step 2.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Add twice with step 2 | Proposed: 2 → Count: 2; next run Proposed: 4 → Limit reached → Count: 2 |
| At 2 set step 1, Add | Proposed: 3 → Count: 3 |
| At 2 set limit 5 | Reset before editing the limit → Limit: 3 |

**Defect and repair.** With candidate<limit the exact boundary is blocked. Use candidate<=limit and repeat using both 3 and 4 as proposals.

**AI drawer.**

> For a change from limit 5 to 3, give input sequences for the exact boundary and one over it. Keep expected results separate from observations.

Provide the comparison rule and initial count. Verify the arithmetic. Record observed results yourself.

**Independent practice.** Change the starter to increment by 2 and accept a maximum of 4. Run it from a fresh reload.

**Completion evidence.** Observe both boundary cases in stage and show outputs 2, 4, 4 in your copy. Record the local submission as **External practice · self-attested**.

**References.** [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) · [Sentance, Waite & Kallia (2019)](https://primmportal.com/wp-content/uploads/2020/10/teaching-computer-programming-with-primm-a-sociocultural-perspective.pdf)

### 01.04 — Make a tiny task list

**Stage caption.** “Count tasks by observing what the list contains.”

**Objective.** Add a valid task, reject blank input and derive the completed count from task state.

**Inspection drawer.** A list keeps each title and whether it is complete. The count is a summary of those records. Trim removes surrounding whitespace. A title made of spaces has no useful visible name.

**Controls and state.** Open with a list that lets the learner add a task by title and mark that row done. In the technical exercise, choose the named task from the list of titles. Add task trims the title and accepts 1–80 Unicode code points. The model assigns an integer ID on append. Mark done resolves the selected ID and sets completed to true. Derive Done: completed/total. Missing or unknown selections show Task not found. A completed selection shows Already complete.

**Reset state.** Empty task tray; next ID 1; Done: 0/0; title Read notes.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Read notes, Add task, Mark done #1 | Title accepted → Added #1 → Done: 0/1; then Completed #1 → Done: 1/1 |
| Three spaces, Add task | Enter a title with 1–80 characters → Done: 0/0 |
| Repeat Mark done #1 | Already complete → Done: 1/1 |

**Defect and repair.** Adding directly from raw input creates a blank row for three spaces. Trim before checking and verify the row count stays zero. Incrementing a second counter on every click also drifts on repeat actions.

**AI drawer.**

> Given my task record shape and title rule, sketch a one-task implementation with an explicit completed boolean. Include a blank and repeated-completion check.

Provide the task shape and browser-only scope. Trace it with no network and verify both unchanged outcomes. Write your own first draft.

**Independent practice.** Open the [Task counter starter in lesson 01.01](/chapters/01-first-working-program/01.01/#independent-practice). In your copy, add a labeled title field and a Mark done button. Use page text to display the title. Start with one task and mark it done twice to verify the displayed count stays at one.

**Completion evidence.** In the stage demonstrate blank rejection and stable repeated completion. Show local records and Done: 1/1. Record the local submission as **External practice · self-attested**.

**References.** [MDN form validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation) · [MDN DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)

## Local starter for 01.01–01.03

Save as `counter.html` in a new folder and open it in your browser. It has no dependencies. Refresh to restart the count. The specification defines expected behavior. Record your actual observations separately.

```html
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Task counter</title>
<h1>Task counter</h1>
<button id="add" type="button">Add one task</button>
<p id="result" role="status">Count: 0</p>
<script>
  let count = 0;
  const step = 1;
  const limit = 5;
  const result = document.querySelector('#result');

  document.querySelector('#add').addEventListener('click', () => {
    const proposed = count + step;
    if (proposed > limit) {
      result.textContent = 'Limit reached. Count: ' + count;
      return;
    }
    count = proposed;
    result.textContent = 'Count: ' + count;
  });
</script>
</html>
```
