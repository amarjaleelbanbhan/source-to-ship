# Book 01 independent audit remediation

Baseline `aef43f9e2a151614069de6c418b68c7dbce5c044`. The attached audit names this same revision. Each row tracks the report's inventory ID. Subsystem observations and lesson-level aliases refer to these rows. The classifications below are provisional wherever source inspection or browser reproduction is incomplete.

## Finding inventory

| Audit ID / priority | Scope | Verification and root cause | Correction / remaining limitation | Issue / implementation and evidence |
| --- | --- | --- | --- | --- |
| AUD-001 P0 | 04.01 | Confirmed on source and production. Orientation discusses package provenance while the workbench loads browser files. | Explain HTML, CSS and JS where the learner sees the connection. | [#12](https://github.com/amarjaleelbanbhan/source-to-ship/issues/12). Patch and browser regression in progress. |
| AUD-002 P1 | Shared workbench | Confirmed in source. A nonempty prediction gates credit even when it disagrees with the observed outcome. Input edits leave the old selection intact. | Compare the captured prediction with the completed run. List required cases and distinguish execution from explanation. | [#25](https://github.com/amarjaleelbanbhan/source-to-ship/issues/25). Patch in progress. |
| AUD-003 P1 | Shared trace grading | Partially confirmed. Default cause is the final check, which can be unrelated. The report's full affected count needs per-case verification. | Assign explicit causes where the grader rejects the observable decision. | [#25](https://github.com/amarjaleelbanbhan/source-to-ship/issues/25). Per-case verification pending. |
| AUD-004 P1 | Shared workbench | Partially confirmed. Live inputs can appear beside retained output. Showing the last run is useful when clearly identified. The count of affected lessons remains unverified. | Mark edited input and retained checkpoints. Correct genuine state leakage separately. | [#25](https://github.com/amarjaleelbanbhan/source-to-ship/issues/25). Patch in progress. |
| AUD-005 P1 | 20.02 and other targets | Partially confirmed. Compact targets are visible in CSS. WCAG 2.5.8 also allows spacing and other exceptions, so a 16px measurement alone cannot establish a violation. | Give small controls and navigation links a usable target and measure examples at mobile widths. | [#26](https://github.com/amarjaleelbanbhan/source-to-ship/issues/26). Browser and manual AT evidence pending. |
| AUD-006 P1 | 03.03 | Confirmed in source. The model throws after reading beyond a boolean array. JavaScript returns undefined for the indexed access itself. | Show the expression that attempts to read a property from the missing element. | Fix and browser evidence pending. |
| AUD-007 P1 | 08.02 | Confirmed in source. Invalid attempts reuse the inserted row's ID, so duplicate validation can mask the intended errors. | Give invalid fixtures unused IDs and exercise them after a valid insert. | [#27](https://github.com/amarjaleelbanbhan/source-to-ship/issues/27). See checkpoint. |
| AUD-008 P1 | 13.01 | Confirmed in source. Total rows are used as a proxy for prior live saves. | Count live saves separately so a fixed-display run cannot take the first live evidence slot. | [#27](https://github.com/amarjaleelbanbhan/source-to-ship/issues/27). See checkpoint. |
| AUD-009 P1 | 14.02 | Confirmed in source. First paused checkpoint inherits state from the previous run. | Initialize the click pause with this run's state. | [#27](https://github.com/amarjaleelbanbhan/source-to-ship/issues/27). See checkpoint. |
| AUD-010 P1 | 18.02 | Requires further investigation. SQL binding is modeled. HTML output needs separate source and browser review against the stated objective. | Use an inert string example and distinguish database parameters from safe browser rendering. | Pending. |
| AUD-011 P1 | 20.01 | Confirmed in source. Every receipt renders under the public host even when another destination handled it. | Place response at the client or the host that actually handled the request. | [#28](https://github.com/amarjaleelbanbhan/source-to-ship/issues/28). See checkpoint. |
| AUD-012 P1 | 22.03 | Confirmed in source. The rubric veto names an exposed credential while the example describes recording integrity. | Align the rubric, explanation and scores around one observable fixture. | [#28](https://github.com/amarjaleelbanbhan/source-to-ship/issues/28). See checkpoint. |
| AUD-013 P1 | Curriculum CLI | Confirmed mechanism in Node release notes. It imports TypeScript directly and advertises Node 22.13. Node 22.18 enabled type stripping by default. | Verify or amend minimum supported runtime. | [#29](https://github.com/amarjaleelbanbhan/source-to-ship/issues/29). See checkpoint. |
| AUD-014 P1 | Lesson particulars | Group of 19 entries below. | Review each separately. | See subentries. |
| AUD-014a P1 | 02.05 | Confirmed wording discrepancy between property assignment and invented method call. | Distinguish the two actions in the source drawer. | [#28](https://github.com/amarjaleelbanbhan/source-to-ship/issues/28). See checkpoint. |
| AUD-014b P1 | 03.02, 03.04 | Partially confirmed in source. Controlled input and output can diverge. Popping the empty list currently awards mutation evidence. | Distinguish pending input from prior result and award mutation only when the list changes. | Pending. |
| AUD-014c P1 | 04.01 | Confirmed. The file list is hardcoded independent of the input switches. | List the files that will actually be available on the next load. | [#12](https://github.com/amarjaleelbanbhan/source-to-ship/issues/12). Patch in progress. |
| AUD-014d P1 | 04.04 | Partially confirmed. The boundary case is a hidden 80-character condition. Repetition counts learner-created rows only. The seeds are not learner attempts. | Make the 80-character case discoverable and explain how to repeat a title. | Pending. |
| AUD-014e P1 | 04.05 | Requires further investigation. The form accepts a blank fixture value and reload display depends on the selected storage target. | Verify what persists for every store and what the lesson promises about the draft. | Pending. |
| AUD-014f P1 | 02.01, 03.02, 03.04, 03.05 | Confirmed in source that the specified branches are absent from required evidence. | Compare with each intended learning objective and preserve valid existing progress. | Pending. |
| AUD-014g P1 | 06.02 | Confirmed source discrepancy. Orientation names an Edit control absent from the model, and the prerequisites are buried in the spec. | Put the actual prerequisite beside the feature list. | [#28](https://github.com/amarjaleelbanbhan/source-to-ship/issues/28). See checkpoint. |
| AUD-014h P1 | 09.03 | Confirmed reference mismatch. RFC 1918 private address blocks do not define 127.0.0.1 loopback. | Cite the exact loopback standard or registry. | [#28](https://github.com/amarjaleelbanbhan/source-to-ship/issues/28). See checkpoint. |
| AUD-014i P1 | 10.02 | Requires further investigation. The lesson already distinguishes local merge rehearsal from remote checks under #20. Early approval feedback and resolution changes require separate reproduction. | Exercise the decision sequence from fresh state. | [#20](https://github.com/amarjaleelbanbhan/source-to-ship/issues/20). Pending. |
| AUD-014j P1 | 11.01 | Requires further investigation. The claim depends on current Claude Code discovery and explicit imports. | Verify official documentation and represent file discovery accurately. | Pending. |
| AUD-014k P1 | 11.02 | Requires further investigation across consecutive proposals. | Distinguish the current decision from the previously staged worktree. | Pending. |
| AUD-014l P1 | 11.03 | Requires further investigation. Retained evidence and newly attached evidence can legitimately differ. | Label which evidence belongs to this attempt. | Pending. |
| AUD-014m P1 | 12.03 | Partially confirmed. Reviewed packet intentionally retains submitted values. Relationship to pending edits lacks a clear label. | Label reviewed and pending inputs. | [#25](https://github.com/amarjaleelbanbhan/source-to-ship/issues/25). Pending. |
| AUD-014n P1 | 13.02, 13.03 | Requires further investigation. Compare fixture titles and persistence envelope with the displayed objective and practice. | Show the claimed property at the dated revision or narrow the claim. | Pending. |
| AUD-014o P1 | 15.02, 16.02 | Requires further investigation. A broad test may detect a defect without satisfying a smallest-sufficient-test objective. | Distinguish detection from test selection and require the weak-test demonstration explicitly. | Pending. |
| AUD-014p P1 | 16.03 | Confirmed copy and model mismatch. The objective promises an accidental pass but the fixture reports a leaked-setup failure. | Align objective and demonstrated outcome, including what the failing check proves. | Pending. |
| AUD-014q P1 | 18.03, 22.01 | Requires further investigation. Role and rule selectors need separate checks against what each exercise promises. | Connect meaningful controls or label them as illustrative input. | [#21](https://github.com/amarjaleelbanbhan/source-to-ship/issues/21) for capstone context. Pending. |
| AUD-014r P1 | 20.02, 20.03 | Partially confirmed. Preview UI has a success fallback for every non-blocked promotion outcome. Schema and evidence paths after rollback need separate testing. | Render actual promotion state and verify schema failure across operation order. | Pending. |
| AUD-014s P1 | 21.01, 21.02, 21.03 | Requires further investigation. Separate failed smoke check, user impact, rollback and restore evidence. | Give each action an observable outcome and verify condition precedence. | Pending. |
| AUD-015 P2 | Search | Confirmed in source. Search indexes ID and title only and discards matches beyond 20 without disclosure. | Add relevant terms and disclose the match count. | Pending. |
| AUD-016 P2/P3 | Cross-cutting particulars | Group of five entries below. | Review each separately. | See subentries. |
| AUD-016a P2 | Accessibility | Partially confirmed. Current-page indication is absent from Terms. Heading structure and live-region timing need manual verification. Missing button type outside a form is not evidence of a broken interaction. | Add current-page indication and test announced transitions with assistive technology. | [#26](https://github.com/amarjaleelbanbhan/source-to-ship/issues/26). Pending. |
| AUD-016b P2 | Workbench terminology | Requires further investigation per listed control. Some enum values are also ordinary instructional words. | Replace unexplained internal values where they impede interpretation. | Pending. |
| AUD-016c P2 | Progress recovery | Confirmed. One generic saving message can cover corrupt or unavailable storage. | Tell learners what happened and what Clear saved progress can do. | Pending. |
| AUD-016d P2 | 07.02, 08.02, 12.02, 14.03, 15.03 | Requires further investigation per component. Chapter 07 unused orientation does not by itself imply missing instruction. | Check each displayed control, link and promise independently. | Pending. |
| AUD-016e P3 | 01.01, 01.04, 02.03, 04.01, 07.01, 13.01, 19.02 | Partially confirmed. Static Add presentation can imply operability. Missing hydration guard alone is not evidence of lost input. | Separate visual specimens from controls and reproduce other reported behaviors before editing. | [#12](https://github.com/amarjaleelbanbhan/source-to-ship/issues/12) for 04.01; other items pending. |

## Interpretation and acceptance

The report counts renderer categories. Those counts can describe reuse. They cannot measure visual learning time or show that a beginner can transfer a skill. Keep [#5](https://github.com/amarjaleelbanbhan/source-to-ship/issues/5), [#7](https://github.com/amarjaleelbanbhan/source-to-ship/issues/7) and [#9](https://github.com/amarjaleelbanbhan/source-to-ship/issues/9) open. The participant card and moderator sheet in [Book 01 acceptance](book01-acceptance.md) remain applicable. Beginner pilot, manual assistive-technology review and owner acceptance are pending.

The audit reports positive security and privacy observations alongside residual risks. No incident is alleged. Replay traces and workshop fixtures describe model behavior. They do not establish production security or performance. The report's cached timing sample does not establish a durable performance baseline.

## Checkpoint

The inventory contains 40 rows, including two parent groups. A row without a corrective commit or browser result remains open for verification. Local test runs, hosted checks and human evidence will be identified explicitly as each correction is verified.

### First correction batch

- `73860bc6c0efa38c9d90d8b319c10ce9d16afbf3` records observed scenarios independently of optional predictions, distinguishes edited inputs from retained trace output, and corrects run-order defects in 08.02, 13.01 and 14.02. It fixes three specific causal checkpoints in 05.04, 09.01 and 22.01. The 09.01 and 22.01 chapter specifications now include the improved cause and preserve the original outcomes. Other causal graders still require review.
- `91ed3d1e42b744da219ef3e237ff7fec9d8546a0` corrects 04.01 orientation and file display, the 02.05 snippet explanation, the 06.02 feature sequence, 20.01 receipt placement and 22.03 veto fixture. It adds current-page indication to the Terms link, improves compact control targets and aligns the Node minimum with default type stripping. [Node 22.18 release notes](https://nodejs.org/en/blog/release/v22.18.0) · [RFC 1122 loopback](https://www.rfc-editor.org/info/rfc1122/) · [WCAG 2.5.8](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html)
- Local checks on Node v26.12.1 passed lint, strict types, curriculum validation, 500 unit tests including all 285 scenario rows, dependency audit with zero vulnerabilities, and the static export with 105 generated routes and 100 segment aliases. Running on exactly Node 22.18 remains unverified.
- Production 04.01 displayed “Files need a program that can run them”. The local candidate displayed “Separate structure, styling and behavior”. Chromium at 390 CSS px with reduced motion accepted a keyboard toggle of JavaScript, removed app.js from the pending file list, and left the count unchanged when pressing the modeled Add action without the script. Desktop before and after plus the mobile workbench were captured as local screenshots.
- Chromium passed the four focused audit browser regressions for 04.01 files, 01.01 prediction mismatch and stale input, 08.02 invalid records after insertion, and Terms navigation at 320 CSS px. The full browser run and hosted deployment evidence are separate gates.
- Local Firefox returned `browserType.launch: spawn UNKNOWN` when starting the installed Firefox executable before opening any page. This attempt gives no Firefox application result.

## Lesson claims from section 6

This index preserves the audit's claims for follow-up. IDs of the form BUG-xx are scoped to the lesson because the report reuses them for unrelated observations. The finding inventory and checkpoint entries above contain the independently verified evidence. Claims here without matching evidence are still under review. Visual and comprehension judgments that require a learner remain open.

| Lesson | Reported deficiencies |
| --- | --- |
| 01.01 | BUG-02, BUG-20, BUG-21, BUG-23; `'invalid'` case omitted from `progress.ts:46`. |
| 01.02 | BUG-02, BUG-19 (orientation references non-existent code lines in workbench); no visual code-to-execution bridge. |
| 01.03 | BUG-02, BUG-14, BUG-15, BUG-20, BUG-21; `'changed'` not required in `progress.ts:48`; no visual boundary representation. |
| 01.04 | BUG-02, BUG-20, BUG-21, BUG-22, BUG-24. |
| 02.01 | BUG-02, BUG-11, BUG-13, BUG-21, BUG-22; hidden evidence panel in `AIConversation`. |
| 02.02 | BUG-02, BUG-21, BUG-22; redundant inferior workbench below `ContextWindow`; minor orientation wording mismatch ("reply"). |
| 02.03 | BUG-02, BUG-13, BUG-14, BUG-21, BUG-25; no visual demo; second half of objective ("identify one remaining unknown") completely absent from UI. |
| 02.04 | BUG-02, BUG-16; `'chat'` omitted from `requirements['02.04']`; no visual chat-vs-tool-gate contrast. |
| 02.05 | BUG-04 (P1 contradiction), BUG-02, BUG-21; `visible` stays `'Done'` if A is run before B. |
| 03.01 | BUG-02, BUG-13, BUG-14, BUG-19, BUG-21, BUG-22. |
| 03.02 | BUG-02, BUG-06 (P1), BUG-11 (P1), BUG-13, BUG-21; imprecise "comparison" phrasing; no visual branch diagram. |
| 03.03 | BUG-03 (P1), BUG-02, BUG-13, BUG-22. |
| 03.04 | BUG-07 (P1), BUG-11 (P1), BUG-02; no code/stack visualization; arguments vs. local variables unshown. |
| 03.05 | BUG-02, BUG-11, BUG-14; second half of objective ("screen can render while waiting") not demonstrated. |
| 03.06 | BUG-02, BUG-13, BUG-14, BUG-21; anti-AI-slop repetition of `03.03`. |
| 04.01 | BUG-01 (P0), BUG-05 (P1), BUG-17 (P2), BUG-02. |
| 04.02 | BUG-02, BUG-13, BUG-21, BUG-22. |
| 04.03 | BUG-02, BUG-18, BUG-20, BUG-21. |
| 04.04 | BUG-10 (P1), BUG-02, BUG-21; minor drawer heading skip. |
| 04.05 | BUG-12 (P1), BUG-19 (P2), BUG-02, BUG-21. |
| 05.01 | BUG-02, BUG-13, BUG-14, BUG-21; superficial dropdown-to-verdict simulation; second half of objective unexercised. |
| 05.02 | BUG-02, BUG-19, BUG-21; `aria-label` on role-less `<div>` (`planning-workbenches.tsx:48`); circular `cause` on `Source out of scope`. |
| 05.03 | BUG-08 (P1), BUG-02, BUG-13, BUG-20, BUG-21; unannotated irrelevant `Permission reviewed` switch; no visual balance meter. |
| 05.04 | BUG-09 (P1), BUG-02, BUG-13, BUG-19, BUG-21; superficial checkbox-counting simulation. |
| 06.01 | Stale verdict on input change; wrong answers earn completion credit; duplicate prediction UI; unexplained `320 CSS px` and missing visible functional/quality definitions; generic text-in-boxes slop. |
| 06.02 | Hidden prerequisite rules dropped by `catalog.ts`; orientation mentions nonexistent `Edit` feature; stale verdict on toggle; `4/7` satisfies `7/7` completion case; zero visual dependency/budget representation. |
| 06.03 | Undefined `PLAN-01` ID in AI drawer; visually indistinguishable 80-char vs 81-char `A` strings; confusing double-prediction UX (`Expect one row added` + `Record a prediction`). |
| 07.01 | Stale output and `"1 tasks"` typo in `JourneyWorkbench`; dead `lesson-orientation.ts:33`; hidden/mismatched AI prompt vs markdown; conditionally mounted `role="status"`; unexplained disabled repair button when returning-user checkbox is checked. |
| 07.02 | Stale output in `LayoutWorkbench`; broken focus-rail highlight at 768px; missing slider pixel readout & `aria-valuetext` and non-clearing input in `FocusPreview`; dead `lesson-orientation.ts:34`; no interactive contrast-ratio demonstration. |
| 07.03 | `SaveWorkbench` stale error status while editing after failure; `Focus: Task title` step timing mismatch with `onFinish`; dead `lesson-orientation.ts:35`. |
| 08.01 | Stale output in `BoundaryDesignWorkbench`; redundant text-in-boxes workbench; missing `<figcaption>`/`aria-label` on `<figure>` in `ArchitecturePaths`. |
| 08.02 | P1 completion soft-lock (`string` and `blank` reuse `id: 3`); P1 stale verdict; P2 mismatched PostgreSQL `PREPARE` reference; zero schema/field-highlight visual. |
| 08.03 | P1 broken `inspectArchitecture` logic and `cause` index; P1 stale verdict; P2 orientation/workbench conceptual mismatch; unrendered rules; text-in-boxes slop. |
| 09.01 | P1 stale output; P2 wrong `cause` index (`package.json found` blamed for missing `node`); P2 zero terminal/directory visual; conflates `package.json` check with `node --version`. |
| 09.02 | Undefined `"preflight"` terminology; `"can fail"` softens deterministic `npm ci` error; persistent `state.installed = true` confuses failed follow-up runs. |
| 09.03 | P1 wrong RFC 1918 citation for loopback; P2 conflicting live config readout while listening; P2 no visual network/port/browser diagram. |
| 10.01 | `GitIndexWorkbench` stacks the 3 Git areas vertically instead of side-by-side and lacks a live `git diff` / `git diff --cached` preview. |
| 10.02 | P1 wrong `Approve` error on reset, dead-end resolution lock, overwhelming 18-option prediction list & 6-button bar; P2 fabricated fetch-before-conflict GitHub workflow; naming disconnect between `BranchGraph` and workbench; missing conflict-diff visual. |
| 10.03 | `HygieneWorkbench` omits `ignoreFile` result from stations; stale `state.ignored` when switching tracked/untracked fixture; no visual commit graph or `git status` view. |
| 11.01 | P1 false/outdated claim about Claude Code + `AGENTS.md`; P1 stale output; P2 circular `cause` index; zero actual instruction-file or repo-map content shown. |
| 11.02 | P1 stale `state.worktree` returned as run `result` breaking predictions and semantics; P2 static `Advisory reader` when instructions OFF; P2 ignored `Agent response` control on scoped card; P2 circular `cause` index on `ignored-defect`. |
| 11.03 | P1 stale output; P1 sticky `state.evidence` contradiction; P2 overly redacted teaching card that fails to teach prompt-injection recognition; missing explanation of scope enforcement on mistaken approval. |
| 12.01 | Text-in-boxes template; wrong `cause` index on baseline fail; stale `Edit gate`; unexplained `C0`/`PLAN-01` jargon; no visual vertical-slice layer diagram. |
| 12.02 | Disconnected review decision buttons; wrong `cause` index on `extra`; uncontextualized `60` and spread-length syntax; markdown spec drift. |
| 12.03 | Frozen Station 2 after first run; active no-op switches post-commit; arbitrary single-cause selection among 3 co-equal gates; text-in-boxes template; button label `"Stage commit"` blurs staging vs committing. |
| 13.01 | Order-dependent unreachable `'live'` evidence trap; empty `<tbody>` in `RecordAndDisplay`; missing `aria-labelledby`/`useInteractive()` on `RecordAndDisplay`; redundant workbench layout. |
| 13.02 | Orientation contradicts workbench (duplicate titles vs reversed order); no broken index-based contrast; raw enum rendered in Station 1; destructive dead-end state; no view-index vs ID visual. |
| 13.03 | Promised schema migration absent; `next` ID missing from envelope (contradicts Independent Practice); 1-step tautological `cause = 0` on `corrupt-save` and `already`; stale `Storage status`; no concept visualization. |
| 14.01 | Overly trivial 1-switch model fails to teach step-minimization/isolation; stale `Observed change` creates direct on-screen contradiction; no clickable task-list UI visual; text-in-boxes template. |
| 14.02 | Confirmed P1 stale state leak on `Breakpoint: Click`; breakpoint pause UX obscured by collapsed `Play trace`; inconsistent `#` formatting in `DebugTrace`; missing `aria-labelledby`/`useInteractive()` on `DebugTrace`. |
| 14.03 | `RefactorWorkbench` collapses `helper` and `blank` to identical label `'Extract helper'`; stale `Oracle receipt`; premature undefined `"oracle"` jargon; redundant barren workbench beneath a much better concept demo. |
| 15.01 | Confirmed P1 circular `cause = 2` bug; zero code shown despite `"code card"` spec; static meta-prose `AntiSlopExample`; stale outputs on input change; text-in-boxes template. |
| 15.02 | Confirmed P1 false-positive completion on `Live` + `Header exists`; stale `Test report`; no real test assertion syntax shown; missing `aria-labelledby`/`useInteractive()` on `WeakAssertion`. |
| 15.03 | Raw internal enums rendered in UI; tautological 1-step `mismatch` trace; zero provenance or priority ranking modeled; stale verdict; zero concrete defect/evidence artifacts shown. |
| 16.01 | Stale `Test report`; raw enum in `Input specimen`; `PLAN-01` rule hidden inside drawer; unexplained `"mutant"` and `Array.from`/Unicode emoji rationale in worked example. |
| 16.02 | Oversized levels falsely pass completion; wrong `cause` index rejects `Rule only`/`Adapter exercised`; raw enum rendered in UI; stale output; no visual layer-reach diagram. |
| 16.03 | Direct objective/simulation contradiction (`accidental pass` vs `FAIL: leaked setup`); missing Red-Green TDD flow promised by title and orientation; wrong `cause` index rejecting `Store retained`; un-explained bug masking on `reset: false, seed: true`; stale outcome; text-in-boxes template. |
| 17.01 | BUG-SYS-01, BUG-SYS-02, BUG-SYS-03, BUG-SYS-04, BUG-17.01-01; no trace-matrix visual; unexplained jargon in visible layer. |
| 17.02 | BUG-SYS-01, BUG-SYS-03, BUG-SYS-04, BUG-17.02-01. |
| 17.03 | BUG-SYS-01, BUG-SYS-03, BUG-SYS-04, BUG-17.03-01; switch-flipping disguised as release governance. |
| 18.01 | BUG-SYS-01, BUG-SYS-03, BUG-SYS-04, BUG-18.01-01; unexplained `401 Unauthorized` naming; superficial 1-dropdown simulation. |
| 18.02 | BUG-SYS-01, BUG-SYS-03, BUG-SYS-04, BUG-18.02-01, BUG-18.02-02; unexplained `$1` SQL placeholder. |
| 18.03 | BUG-SYS-01, BUG-SYS-03, BUG-SYS-04, BUG-18.03-01; inconsistent `'Hold'`/`'Release hold'` labels; trivial 1-to-1 dropdown matching. |
| 19.01 | BUG-SYS-01, BUG-SYS-02, BUG-SYS-03, BUG-SYS-04, BUG-19.01-01; orientation/workbench mismatch. |
| 19.02 | BUG-SYS-01, BUG-SYS-04, BUG-19.02-01; static gate cards that don't visualize fail-closed propagation. |
| 19.03 | BUG-SYS-01, BUG-SYS-03, BUG-SYS-04, BUG-19.03-01; mechanical track mismatch. |
| 20.01 | BUG-SYS-01, BUG-SYS-03, BUG-SYS-04, BUG-20.01-01. |
| 20.02 | BUG-SYS-01, BUG-SYS-04, BUG-20.02-01. |
| 20.03 | BUG-SYS-01, BUG-SYS-02, BUG-SYS-04, BUG-20.03-01. |
| 21.01 | BUG-SYS-01, BUG-SYS-02, BUG-SYS-03, BUG-SYS-04, BUG-21.01-01; orientation/simulation mismatch. |
| 21.02 | BUG-SYS-01, BUG-SYS-04, BUG-21.02-01. |
| 21.03 | BUG-SYS-01, BUG-SYS-02, BUG-SYS-03, BUG-SYS-04, BUG-21.03-01; superficial 3-switch boolean gate. |
| 22.01 | BUG-SYS-01, BUG-SYS-02, BUG-SYS-04, BUG-22.01-01, BUG-22.01-02. |
| 22.02 | BUG-SYS-01, BUG-SYS-02, BUG-SYS-03, BUG-SYS-04, BUG-22.02-01; superficial 4-toggle checklist with no actual evidence artifacts. |
| 22.03 | BUG-SYS-01, BUG-SYS-03, BUG-SYS-04, BUG-22.03-01. |


## Previously reported issues

The first full Chromium run reopened all 75 authored routes and checked the existing targeted regressions. In particular it passed the visible DOM claim with its reference (#11), the blocked and repaired 07.01 wireframes (#13), the behavior comparison for three refactors (#14), the meaningful failing title assertion (#15), the maximum budget with measurement conditions (#16), the three neutral patch diffs (#17), and attached MDN evidence with separately executed snippets (#22). These fix the original failures. Separately listed regressions stay open.

The wording of the repeat reports on #19, #20 and #21 overstates three current behaviors. In 09.02 the unreviewed branch is a workbench release decision and the real lockfile command has no approval prompt. In 10.02 local fetch is a prerequisite for the labeled local rehearsal, and the existing browser regression checks that hosted main and PR approval stay unchanged. In 22.01 the four attached cards satisfy a preliminary completeness check and the existing browser check deliberately expects a weak attached rule to remain weak. The rule-selector reset and other distinct defects remain separate.

The 04.05 model reports the currently selected store after reload. The individual memory, browser and server stations remain visible and show their own preserved slots. The audit's claim that the selector hides surviving stores is unsupported by that renderer. Empty-title acceptance and clear action labeling remain separate findings.

### Hosted first batch and second correction batch

- GitHub Actions passed for `61dc1d1503355d6c0a225bed3134cd12d385ae3a`, including Chromium and representative Firefox and WebKit. Local Chromium passed 74 browser tests, including the normal navigation path, static export, reduced motion, progress persistence and a default trace on every lesson. [Actions run](https://github.com/amarjaleelbanbhan/source-to-ship/actions/runs/48503576983)
- Vercel reported the same Git SHA and ready state. Authenticated HTTP requests returned 200 for the home page and 04.01 with the corrected introduction. [Git-backed preview](https://source-to-ship-h75wad1c2-amarjaleelbanbhans-projects.vercel.app)
- `b85b4132971d08a2e4b305e7e035ea8c05b4d9fa` corrects the 03.03 JavaScript record-read trace and the 03.04 empty pop evidence, exposes the 18.02 text-vs-markup example, clarifies 11.01 and 11.03, expands search to technical terms, and explains unreadable progress. [#31](https://github.com/amarjaleelbanbhan/source-to-ship/issues/31) · [#32](https://github.com/amarjaleelbanbhan/source-to-ship/issues/32) · [#33](https://github.com/amarjaleelbanbhan/source-to-ship/issues/33) · [Claude Code instructions documentation](https://code.claude.com/docs/en/memory#agents-md)
- The same commit distinguishes repeated promotion in 20.02 and gives native checkboxes a 24 CSS px target. On 20.02 at 390 CSS px, keyboard toggling and repeated promotion worked and the axe target-size rule reported no violations. Focused browser checks passed in Chromium (10) and WebKit (8). CI now includes the focused audit tests in Firefox and WebKit.
- The official Windows Node v22.18.0 binary successfully ran the curriculum validator at the newly declared minimum. All 500 unit tests and all 285 scenario rows passed on v26.12.1 for the second batch. The corrected 03.03 scenario asserts that the array index yields undefined and the property read causes the error.

### Third correction batch

- `b6ab8f19efd6a3761ca9d872010585e136ade4e6` fixes 06.01 incorrect classification credit, 06.02 exact-budget credit, 15.02 shallow-test evidence and 16.02 test-scope evidence. Wrong or non-target runs still display their actual result. [#34](https://github.com/amarjaleelbanbhan/source-to-ship/issues/34)
- The same commit fixes 11.02 repeat-request outcomes, 20.03 changed-schema probing, 21.01 mitigation without a user report, 21.02 distinct restore mismatch evidence and 21.03 the unverified export checkpoint. The capstone exercise now resets its selected acceptance rule with the rest of the fixture. [#35](https://github.com/amarjaleelbanbhan/source-to-ship/issues/35) · [#21](https://github.com/amarjaleelbanbhan/source-to-ship/issues/21)
- 04.04 now displays the current trimmed character count, 04.05 rejects blank titles while retaining existing storage, and 16.03 distinguishes two modeled failures. [#36](https://github.com/amarjaleelbanbhan/source-to-ship/issues/36)
- Chromium visited the default screen of all 75 published lesson routes and found 75 HTTP 200 responses with rendered headings and workbenches. This checks reachability and rendered orientation. It does not exercise every reported behavior.
- Local lint, curriculum validation, 504 unit tests, all 285 scenario rows, build and 12 focused Chromium browser tests passed. Focused observations include the actual wrong and corrected 06.01 selections, a valid 04.05 title surviving a whitespace save, the original 21.02 verified restore surviving later failures separately, and the 22.01 rule returning to its default after reset. The other changed transition outcomes have model regressions or unchanged fixture checks and still need targeted browser observations.
