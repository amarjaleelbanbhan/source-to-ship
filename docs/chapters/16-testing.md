# 16. Software Testing

- **Prerequisites:** 06, 13–15
- **Required prior knowledge:** Specify an oracle and reproduce an observed failure
- **Difficulty and estimated duration:** Intermediate · 105 minutes, including practice
- **Practical deliverable:** Automated rule checks, a user-facing check and manual verification record
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 16.01 Select inputs that kill a known off-by-one defect in title validation.
- 16.02 Determine which test level can detect validation, storage and keyboard wiring defects.
- 16.03 Distinguish failures caused by leaked test state from failures caused by a defective implementation.

## Workbench

Specimen tray → unit, integration and browser benches → red/green report.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md) to modeled behavior. The station names describe domain states and event order. The [lesson redesign register](../implementation/lesson-redesign-register.md) records learner-facing compositions. Any interaction must be legible and keyboard-operable without motion.

### 16.01 — Oracles and boundaries

**Teaching sequence.** Compare a plain title, an empty title and a title made of spaces. Show separately what the requirement says, what the program does and what the test reports. Highlight the disagreement when the program accepts spaces and the test fails. Trim the spaces, keep the requirement fixed and check why the test now passes.

**Stage caption.** “Write the expected result before reading the implementation result.”

**Objective.** Select inputs that kill a known off-by-one defect in title validation.

**Inspection drawer.** An oracle supplies the expected answer independently of the code under test. Boundary cases at 0, 1, 80 and 81 distinguish this inclusive rule. Use ASCII fixtures here to isolate the length check, then exercise Unicode deliberately.

**Controls and state.** Select length 0,1,80,81 or Spaces and rule Inclusive or Less than 80. Run generates repeated a characters or three spaces. Apply trim then compare result to PLAN-01 oracle. Print expected and actual.

**Reset state.** 80; Less than 80; cases unrun.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| 80, Less than | Expected accept → Actual reject → FAIL |
| 80, Inclusive | Expected accept → Actual accept → PASS |
| 0 or Spaces, Inclusive | Expected reject → Actual reject → PASS |
| 1, Inclusive | Expected accept → Actual accept → PASS |
| 81, Inclusive | Expected reject → Actual reject → PASS |

**Defect and repair.** A test copies the same <80 expression as production. Both agree while violating the specified boundary. Use literal expected values.

**AI drawer.**

> Review my case list for the smallest distinguishing boundary inputs. Do not derive expected values from implementation code.

Provide the requirement and case list after predicting expected values. Verify the known-bad rule fails.

**Independent practice.** Write a Vitest table for the title rule including 79, 80 and 81 and a separate trimmed blank case.

**Completion evidence.** Show 80 detects the mutant and submit actual run evidence for both versions. Record the local submission as **External practice · self-attested**.

**References.** [Vitest guide](https://vitest.dev/guide/) · [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)

### 16.02 — Choose a test level

**Stage caption.** “Pick the smallest test that reaches the failing boundary.”

**Objective.** Determine which test level can detect validation, storage and keyboard wiring defects.

**Inspection drawer.** A unit exercises an individual rule. Integration checks collaboration between parts such as an app and its storage adapter. End-to-end drives the application as a user. A smoke check is a quick check of a few critical actions. Coverage counts execution under a metric and does not measure all meaningful outcomes.

**Controls and state.** Select defect Rule accepts blank, Storage loses record, or Keyboard handler disconnected. Check level Unit, Integration or Browser. Unit directly tests title, Integration writes then reloads including validation, Browser uses keyboard with create and reload. Defect is detected if the selected test reaches it. Show reached boundaries.

**Reset state.** Storage loses record; Unit; no verdict.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Storage, Unit | Rule only → Fixture passes → Storage unexamined |
| Storage, Integration | Write → Reload → Expected record missing → FAIL |
| Keyboard, Integration | Adapter exercised → Fixture passes → Keyboard unexamined |
| Keyboard, Browser | Focus → Activate → Row missing → FAIL |
| Rule, Unit | Blank accepted unexpectedly → FAIL |

**Defect and repair.** An integration test mocks the adapter write and read with an array prefilled with expected output. Test the real adapter using an isolated fake Storage interface and a separately exercised browser workflow.

**AI drawer.**

> Map these risks to the first test level that reaches the relevant boundary. Explain what each lower-level check leaves open.

Share behaviors and suite outline. Verify real browser commands separately and don't delegate your release judgement.

**Independent practice.** Add one integration check across validation and storage and one browser check that creates through the keyboard and reloads.

**Completion evidence.** Choose the smallest sufficient stage tests and record actual local outcomes. Record the local submission as **External practice · self-attested**.

**References.** [Vitest guide](https://vitest.dev/guide/) · [Playwright best practices](https://playwright.dev/docs/best-practices) · [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf)

### 16.03 — Red, green and isolation

**Stage caption.** “An unexpected row can come from the previous test or from the code under test.”

**Objective.** Compare two failing runs and tell whether the unexpected row came from an earlier test or a defect in the current one.

**Inspection drawer.** Tests should start with known state. A test relying on a preceding test can pass in a suite and fail alone. Fixtures and mocks define inputs or hide dependencies. Use fresh stores and stable time when state or timestamps are relevant.

**Controls and state.** Choose Reset store between cases yes/no, and rule Fixed/Defect seeds a row after load. Run Case A stores Setup, then Case B expects empty on fresh Load. Fresh store empty. When no reset, Case B starts with Setup. Defect adds Ghost only when no Setup exists. With reset off and Defect, show the same leaked Setup failure. To diagnose, reset and repeat to expose Ghost. Log exact observed rows.

**Reset state.** Reset on; Fixed; initial store empty.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Reset on, Fixed | A: Setup written → Store reset → B: [] → PASS |
| Reset off, Fixed | A: Setup written → Store retained → B: [Setup] → FAIL: leaked setup |
| Reset on, Defect | A: Setup written → Store reset → B: [Ghost] → FAIL: seeded unexpected row |

**Defect and repair.** A patch tells learners to run tests in a particular order after B fails. Eliminate shared mutable state and rerun B alone and in the suite.

**AI drawer.**

> Inspect which state survives between these cases. Suggest setup that makes each case runnable alone without changing its oracle.

Provide test code and adapter setup. Confirm isolated execution and then execute the suite yourself.

**Independent practice.** Run one test individually and then with its neighbors. Capture a known bad failure and the same case passing with the fix.

**Completion evidence.** Identify the two distinct failing row lists and submit both failing and passing output. Record the local submission as **External practice · self-attested**.

**References.** [Vitest guide](https://vitest.dev/guide/) · [Playwright best practices](https://playwright.dev/docs/best-practices)

## Worked title-rule test

Use this example in a learner project with Vitest already configured. The test declares literal expected values and chooses the cases before reading implementation results. Save the rule and test alongside each other. With a direct Vitest invocation from the learner project, use `npx vitest run title.test.js` only after verifying Vitest is installed locally and listed in the project manifest.

```js
// title.js
export function validTitle(raw) {
  if (typeof raw !== 'string') return false;
  const length = Array.from(raw.trim()).length;
  return length >= 1 && length <= 80;
}
```

```js
// title.test.js
import { expect, test } from 'vitest';
import { validTitle } from './title.js';

test.each([
  ['', false],
  ['   ', false],
  ['a', true],
  ['a'.repeat(79), true],
  ['a'.repeat(80), true],
  ['a'.repeat(81), false],
  ['🧪'.repeat(80), true],
  [null, false],
])('validTitle(%j) is %s', (input, expected) => {
  expect(validTitle(input)).toBe(expected);
});
```

Temporarily change the upper comparison to `length < 80` in a private learner branch. Run the same test and identify the failing fixtures before restoring the inclusive bound. For the integration test, give the storage adapter a fresh store, add Read notes, initialize a second instance against the same store and compare IDs, titles and flags. Add a separate throwing-store test and check that success is absent. For end-to-end, use the real page with a fresh browser context. Find Task title by label and Add task by role/name. Submit with Enter from the button, verify the distinct title is visible, reload on the same origin and check it again. Run against a local production-like version for release evidence.
