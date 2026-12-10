# 03. Programming and Computational Thinking

- **Prerequisites:** 01–02
- **Required prior knowledge:** Read an event handler and predict a counter update
- **Difficulty and estimated duration:** Beginner · 110 minutes, including practice
- **Practical deliverable:** An independently modified counting function and a trace with normal and boundary cases
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 03.01 Predict number addition and string concatenation and identify the assignment target.
- 03.02 Trace a boolean condition and distinguish assignment from comparison.
- 03.03 Trace a loop over a list and explain why it terminates on empty input.
- 03.04 Distinguish function arguments, local variables, exported names and side effects.
- 03.05 Explain why rejection needs its own result and why the screen can render while waiting.
- 03.06 Select and verify a predicate that counts tasks still to do.

## Workbench

Code tape → variable memory → call stack → output tray. Highlight the exact next source line and show type next to each value.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md) to modeled behavior. The station names describe domain states and event order. The [lesson redesign register](../implementation/lesson-redesign-register.md) records learner-facing compositions. Any interaction must be legible and keyboard-operable without motion.

### 03.01 — Types and variables

**Teaching sequence.** Step through two visible JavaScript lines with the value and type displayed beside the code. Contrast a number and a string before running the controlled fixture.

**Stage caption.** “Read the type alongside the value.”

**Objective.** Predict number addition and string concatenation and identify the assignment target.

**Inspection drawer.** A value has a type. A variable names a slot whose value can change. For the supported examples, + adds two numbers and joins two strings. Form input values arrive as strings. Validate the input before choosing how to convert it.

**Controls and state.** Select type Number or String for each of the fixed symbols 2 and 3. Run evaluates x, evaluates y, then writes total=x+y. Mixed input also concatenates because a string operand is present.

**Reset state.** x=2 number, y=3 number; total Unassigned.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Both Number | x: number 2 → y: number 3 → Assign total: number 5 |
| Both String | x: string '2' → y: string '3' → Assign total: string '23' |
| x Number, y String | x: number 2 → y: string '3' → Assign total: string '23' |

**Defect and repair.** Reading two text fields and adding their values yields '23'. Convert after checking both fields hold valid numbers, then check value and type.

**AI drawer.**

> Trace x+y as both strings, then as numbers. State which operands change and why.

Supply literal values and language. Verify with a local browser console. Predict all three outcomes before using AI.

**Independent practice.** Open your local counter and select Console in the browser developer tools. The Console runs small JavaScript expressions and displays their results. Type `typeof (2 + 3)` and press Enter. Then try `typeof ("2" + 3)` and `"2" + 3`. Which result tells you the kind of value, and which shows the value itself?

**Completion evidence.** Match values and types on all three workbench cases and submit one local expression containing mixed types. Record the local submission as **External practice · self-attested**.

**References.** [ECMAScript](https://tc39.es/ecma262/multipage/ecmascript-language-expressions.html) · [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

### 03.02 — Conditions

**Stage caption.** “Only one branch prints the task label.”

**Objective.** Trace a boolean condition and distinguish assignment from comparison.

**Inspection drawer.** The condition chooses the next instruction. To display Done only for a completed task, use if (done) where done is already a boolean. Assigning true during the check changes the stored value and also makes the condition truthy.

**Controls and state.** Input Done off/on and rule Read flag or Assign true. Step reads initial done, evaluates the selected expression, follows the branch and emits label. Model only these two rules.

**Reset state.** Done off; Read flag; label —.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Off, Read flag | done=false → False branch → Pending |
| On, Read flag | done=true → True branch → Done |
| Off, Assign true | done=false → Assigned true → True branch → Done |

**Defect and repair.** An AI patch uses if (done = true). With done=false it changes the value and prints Done. Restore if (done) and demonstrate both inputs.

**AI drawer.**

> Give me two boolean fixtures that distinguish if (done) from if (done = true). Include final value of done.

Paste the two expressions. Confirm both paths and mutated state by hand. Do the first trace independently.

**Independent practice.** Modify a copy of the task page to show Pending before completion and Done afterward.

**Completion evidence.** Demonstrate both stage branches and show the labels on your own page. Record the local submission as **External practice · self-attested**.

**References.** [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

### 03.03 — Loops and collections

**Stage caption.** “At each step, count only the rows you have visited.”

**Objective.** Trace a loop over a list and explain why it terminates on empty input.

**Inspection drawer.** An array stores ordered values indexed from zero. Before row i, count equals the done flags in rows with indexes smaller than i. Enter while i < tasks.length. After processing, increment i once.

**Controls and state.** Choose Mixed, Empty or All done. Each task in a nonempty list is an object with a completed flag. At a valid index, read tasks[i].completed and add 1 only if true. With the inclusive bound, tasks[i] can return undefined. Reading completed from that missing value throws.

**Reset state.** Mixed; i=0; count=0; rule Less than.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Mixed, Less than | Read #0: true, count=1 → Read #1: false, count=1 → Stop: i=2 → Result 1 |
| Empty, Less than | Stop: i=0 → Result 0 |
| Empty, Less or equal | tasks[0] is undefined → TypeError: cannot read completed from undefined → No result |
| All done, Less than | Read #0: true, count=1 → Read #1: true, count=2 → Stop: i=2 → Result 2 |

**Defect and repair.** Using <= enters once for the empty array and reads outside it. Run empty and mixed cases after correcting the bound.

**AI drawer.**

> Given the loop and two flags, provide a trace table with index and count after every iteration.

Include the exact loop bound. Check the empty case yourself and reject any generated trace that visits index 2 for two rows.

**Independent practice.** Run a function over three task lists, including one with three elements. Explain the value after visiting the second element.

**Completion evidence.** Finish the empty and mixed traces and submit the new trace with final count. Record the local submission as **External practice · self-attested**.

**References.** [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) · [Sentance, Waite & Kallia (2019)](https://primmportal.com/wp-content/uploads/2020/10/teaching-computer-programming-with-primm-a-sociocultural-perspective.pdf)

### 03.04 — Functions and modules

**Stage caption.** “Pass in a list. Watch where the return value goes.”

**Objective.** Distinguish function arguments, local variables, exported names and side effects.

**Inspection drawer.** The caller passes tasks to countDone. The function uses its own local count and returns a number. JavaScript passes the array reference as a value, so mutating the list would affect the caller. A module exports names for other modules to import.

**Controls and state.** Choose exported / missing export and Pure count / Pop first. Call with Mixed list from 03.03 or Empty. A missing named export blocks invocation. Pop first consumes the last array item before counting. Show caller length before and after.

**Reset state.** Mixed, Exported, Pure count. Call stack empty.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Exported, Pure count, Mixed | Resolve countDone → Push countDone(tasks) → Return 1 → Pop frame → Caller length: 2 |
| Exported, Pop first, Mixed | Resolve countDone → Push frame → Pop last task → Return 1 → Pop frame → Caller length: 1 |
| Missing export | Import blocked: countDone unavailable → Stack empty → Caller unchanged |
| Exported, Pure count, Empty | Resolve countDone → Push countDone(tasks) → Return 0 → Pop frame → Caller length: 0 |

**Defect and repair.** A function that removes the last item may still return the right count for this fixture. Check caller state before and after. Replace destructive traversal with the loop from 03.03.

**AI drawer.**

> Inspect this function for changes to its argument. Give a concrete observation that distinguishes a pure count from mutation.

Supply the function and list. Compare array length and record contents before and after. Skip AI when making the initial trace.

**Independent practice.** Extract your counting loop into a function, call it twice with the same array, then compare the returned values and array contents.

**Completion evidence.** Observe equal counts with differing caller lengths in stage and submit the local repeated-call results. Record the local submission as **External practice · self-attested**.

**References.** [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

### 03.05 — Async and errors

**Stage caption.** “Pending, succeeded and failed are separate states.”

**Objective.** Explain why rejection needs its own result and why the screen can render while waiting.

**Inspection drawer.** An asynchronous function can suspend at await while the caller continues. A fulfilled promise supplies a result. A rejection becomes a thrown error at await and can reach catch. This bench models a load without a network connection.

**Controls and state.** Select Fulfill or Reject and handler with or without catch. Press Load to set pending and clear old output. Next settles promise. Catch records Load failed on rejection; otherwise show Unhandled rejection in teaching trace. One active load.

**Reset state.** Fulfill; Handle rejection on; state idle; tasks —.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Fulfill | Pending → Promise fulfilled → Tasks: 2 |
| Reject with catch | Pending → Promise rejected → Load failed → No tasks loaded |
| Reject without catch | Pending → Promise rejected → Unhandled rejection → No tasks loaded |

**Defect and repair.** A UI sets Success immediately after Load, even with rejection. Move the success assignment after await and verify rejection never reaches it.

**AI drawer.**

> Point to the first line where this handler can know whether the load succeeded. Give one rejected path.

Supply the handler and desired states. Trace fulfillment independently and confirm the catch path with a deliberately rejected local promise.

**Independent practice.** From the Console on your local counter, try the example below. The call to `load` runs a short pretend load. `await` waits for the result. If the promise rejects, execution moves to `catch`. Predict the final message, run it and record what your browser prints.

```js
async function load() {
  try {
    console.log('Loading');
    const titles = await Promise.reject(new Error('Load failed'));
    console.log('Tasks: ' + titles.length);
  } catch (error) {
    console.log(error.message);
  }
}
load();
```

Replace `Promise.reject(new Error('Load failed'))` with `Promise.resolve(['Pack lunch', 'Bring notebook'])` and run the example again. Compare the two messages that follow Loading. Then change the list to one title and predict the result before you run it.

**Completion evidence.** Show one fulfilled and one error state with no stale count and provide the local outputs. Record the local submission as **External practice · self-attested**.

**References.** [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

### 03.06 — Independent modification

**Stage caption.** “Keep the loop. Change what it counts.”

**Objective.** Select and verify a predicate that counts tasks still to do.

**Inspection drawer.** Problems become easier when inputs, rule and output are separate. Reuse the traversal from 03.03. The predicate alone determines which rows count. Test a list that distinguishes opposing rules.

**Controls and state.** Select Count done or Count pending. Fixtures Empty=[], All done=[true,true], All pending=[false,false] and Mixed=[true,false]. Count by incrementing for flag matching predicate. Step visits each row then emits result.

**Reset state.** Count done; All done; result —.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Count done, All done | Visit #0: add → Visit #1: add → Result 2 |
| Count pending, All done | Visit #0: skip → Visit #1: skip → Result 0 |
| Count pending, All pending | Visit #0: add → Visit #1: add → Result 2 |
| Count pending, Empty | Stop: i=0 → Result 0 |
| Count pending, Mixed | Visit #0: skip → Visit #1: add → Result 1 |

**Defect and repair.** Only checking Mixed lets the opposite rule pass. All done and All pending separate the two. Verify that empty produces 0 for either rule.

**AI drawer.**

> Review my case table for distinguishing completed and pending. Point out any pair that can both pass with the wrong predicate.

Supply your expected cases after solving them. Confirm by running both versions. Write the independent predicate before asking AI.

**Independent practice.** Implement countPending(tasks) without AI, then test empty, mixed and all-done.

**Completion evidence.** Complete the distinguishing stage cases and explain the independent predicate plus expected and actual counts. Record the local submission as **External practice · self-attested**.

**References.** [Sentance, Waite & Kallia (2019)](https://primmportal.com/wp-content/uploads/2020/10/teaching-computer-programming-with-primm-a-sociocultural-perspective.pdf) · [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
