# Skills dry-run record

Evaluated 2026-12-09 against curriculum commit `23be223b28d2fb08a56969b7095ea31269f46792`. These are author-run workflow checks. The screenshot experiment used a browser. The other four exercises used published cases or synthetic text fixtures to review the reasoning and expected evidence. No course application or hosted pipeline was used.

## 1. Plan Browser → API → SQL

**Prompt.** Explain what 04.04 should do at the identity, authorization, validation and write stations. Define the evidence from a failed run and from success.

**Evaluation.** Route to interactive-learning and simulation-engineering, with field-manual-design for the physical layout. Start at two rows and ID 3. Capture title, token, permission and database switches at dispatch. Use Browser → API gates → SQL ledger → dashed return receipt. On invalid identity plus denied permission and a blank title, stop at 401, include the teaching challenge, skip SQL and retain both rows. A valid identity with denied permission gives 403 before title validation. An authorized whitespace title gives 400. An unavailable database gives 500 without commit. A valid apostrophe-bearing title gives 201 after the commit, with normalized title as a separate `$1` parameter. The receipt, ledger, next ID and log follow the same model. Require a learner prediction, causal event selection, modified case, and separately self-attested independent exercise. State there are no real requests or transactions.

**Result.** The plan matches the case ordering, protects rows on failure, and identifies the successful state delta and a distinct modification case. Comparing the prototype with the lesson exposed why its valid-token stamp and destructive title sanitization cannot supply the technical specification. [04.04 and raw-drawer rules](../chapters/04-software-web.md#0404--authentication-and-sql)

## 2. Review a defective React component

**Prompt.** Review this synthetic 04.04 fragment. Requirements call for a real modeled dispatch, rejection on invalid identity and progress derived from earned evidence.

```tsx
function Fixture() {
  const [title, setTitle] = useState('');
  const [complete, setComplete] = useState(false);
  return <>
    <input placeholder="Task title" value={title}
      onChange={event => setTitle(event.target.value)} />
    <button onClick={() => setComplete(true)}>Send POST</button>
    {complete && <p>201 Created · Lesson complete</p>}
  </>;
}
```

**Evaluation.** Route to anti-ai-slop, then engineering-verification. Read from button to receipt. With empty title, the click calls only `setComplete(true)`. It ignores title, has no authentication fixture, never passes through a model, and displays success with no row delta. The receipt also sets completion without a prediction, a modified case or explanation. The placeholder supplies no persistent visible label. A test that asserts the success line after clicking passes on exactly the defect.

**Result.** The review identified three distinct user-facing problems and proposed a discriminating browser oracle. Set invalid identity, submit with the keyboard, assert 401, two rows and no earned completion. Then restore identity, submit valid input, assert a single new row and an accurate 201 receipt. Use a separate test for completion evidence. This was code-path inspection. React and Playwright were not run.

## 3. Detect intentional visual drift

**Prompt.** Compare the same idle ledger in the historical HTML and a design variant. Identify differences that violate the field manual.

**Evaluation.** Route to field-manual-design. Opened the immutable prototype in Chrome 158.0.8127.107 with DevTools Protocol at 1440 × 900 CSS px and scale 1. Selected the ledger tab and verified the visible ledger width. Waited for the IBM Plex font loads. Captured the untouched view, then injected only transient CSS in the same tab and captured the second view. Visually inspected both screenshots and compared computed styles.

| Property | Historical reference | Deliberate drift fixture |
| --- | --- | --- |
| Paper | `#F5F4F0` | `#EEF0FF` |
| Text family | IBM Plex Sans and Mono | System UI |
| Structural frame | Square with prototype border declared as 1.5px | 24px radius and no outer border |
| Stage fill | Discrete dot grid | Purple-blue gradient |
| Primary signal | Burnt Orange | Violet |

**Result.** The observed deviations were rejected. This validated the comparison process on a stable desktop state. The original assets stayed byte-for-byte intact. The fixture is not a website implementation or acceptance baseline. Keyboard, mobile and reduced-motion signoff still belong to the eventual app.

## 4. Design a deterministic simulation test

**Prompt.** Specify a regression test for a reset while a 04.04 commit is pending. Show how it distinguishes a stale callback from a true replay.

**Evaluation.** Route to simulation-engineering and engineering-verification. Begin with two fixture rows and next ID 3. Dispatch a valid title, reach immediately before SQL commit, save the run generation, and dispatch Reset. Deliver the old generation's advance action. Assert the original two rows, next ID 3, cleared trace and idle controls. Verify previously earned progress stays intact. Dispatch a fresh valid title twice rapidly, step to terminal, and assert one commit event, row ID 3, next ID 4 and one 201. Step backward to the checkpoint before commit and forward again. Assert the frontier ledger and event log still contain exactly one effect. Repeat the test without any renderer or animation clock, then use the same oracle for reduced motion in the future browser flow.

**Result.** The test design can fail for stale generation, double dispatch or replay mutation independently. Protect row count, next ID and event sequence so a success stamp alone cannot pass. No reducer, test runner or animation was added.

## 5. Investigate a hypothetical failed CI run

**Prompt.** A PR check reports a red build gate. Synthetic log for checked-out candidate C1 shows Checkout OK, Setup Node OK, `npm ci` nonzero because the lockfile disagrees with the manifest, then Tests skipped and Build skipped.

**Evaluation.** Route to release-engineering and systematic-debugging. The first failing required step in this fixture is install. Compare the manifest and lockfile changes at the tested SHA and reproduce with a matching Node/npm pair in a scratch checkout when the app exists. If the dependency change is intended, update the lockfile through the normal reviewed workflow and test the new candidate. If accidental, remove the unintended manifest change. In both cases require a clean install and real test/build evidence for the new SHA. Leave `npm ci`, the required check, and artifact gate intact. Confirm branch protection separately before claiming merge enforcement.

**Result.** The account assigns failure to C1's install, preserves later outcomes as skipped, and identifies the evidence that would clear a release hold. No live run was rerun and no workflow or deployment settings changed.
