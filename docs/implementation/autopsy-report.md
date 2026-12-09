# Production autopsy

The independent baseline is `b1ef125`. A clean archive passed the original curriculum, lint, strict type, 209 Vitest, build and 17 Chromium Playwright checks. Those gates left the following gaps.

| Finding | Severity | Reproduction and root cause | Correction and regression |
| --- | --- | --- | --- |
| STS-A01 | High | Open 01.01 and 04.01 in concurrent tabs from a clean origin. Attest in the first, then the second. The stored snapshot contains only 04.01. Each tab writes its cached copy of the entire record. | Refresh the snapshot before a write and react to same-origin storage events. The browser test checks both records and an explicit clear across the tabs. |
| STS-A02 | High | Score a counter run, clear progress, then go back one checkpoint and return to the terminal checkpoint. Old evidence reappears. The completion effect runs whenever the cursor returns to the frontier. | Complete each run once. Explanation writes require a recorded case. The browser regression checks storage after replay and a correct explanation. |
| STS-A04 | Medium | Evaluate 16.01 with Spaces. The model returns the documented result but emits a separate flag the lesson cannot credit. | Use the same zero-length evidence flag for Blank and Spaces. The scenario check compares both runs and the earned flag. |
| STS-A05 | Medium | Edit the reviewer or residual text after completing 18.03. The completed output changes although the edited input was never submitted. The output reads live draft input. | Record both synthetic values in the terminal checkpoint and display the saved snapshot. The browser checks editing, submission, and reset. |
| STS-A06 | Medium | Inspect downloaded HTTP lesson assets. The 122,336-byte workbench chunk contains unrelated development and capstone modes. All family components share the same route entry. | Load the selected family at the client boundary with server prerendering enabled. See the measured asset results in the release record. |
| STS-A07 | Medium | Compare the idle inspection gate and deployment environment at 1440 px. The candidate uses a short generic rail and the permission control lacks a moving blade. | Restore original title and caption scale, desktop mechanism height and the gate blade and reject tray. Draw the blade state from the denied checkpoint. See [visual audit](visual-audit.md). |
| STS-A08 | Medium | Inspect production CSP at the static host. Framing and connections are constrained, but script sources are unspecified. | Restrict script and asset origins while retaining inline bootstrap and local styles for the static Next.js export. The Playwright smoke verifies policy and literal title rendering. |
| STS-A09 | Low | Compare 03.04 and 13.01 authored rows with complete traces. The shorthand omits the frame pop and the validation and write checkpoints. | Make those checkpoint sequences explicit. The scenario runner compares every rendered model event with the specification, in order. |
| STS-A10 | Medium | Feed a stale automatic advance after pause or dispatch the same one-checkpoint run twice from an identical render generation. Existing playback can advance while paused and accept the stale duplicate. | Distinguish timer ticks from manual advances and reject stale starts at the reducer. One unit check covers both and an accepted manual step. |
| STS-A11 | Low | Open Independent practice in 01.01. The authored starter is visible but only AI prompts have a clipboard control. | Fenced lesson examples now expose the same clipboard workflow. Chromium checks the actual clipboard text for both the starter and the prompt. |
| STS-A12 | Medium | In the family-split candidate, open Completion evidence before the workbench hydrates and check the attestation box. A browser can change the native value before the React handler is ready. | Keep JavaScript-driven workbench and clipboard controls disabled until their handlers are installed. The concurrent-tab regression checks the first write before sending the second. |
| STS-A13 | High | Open Independent practice in the boundary-test, release-workflow and capstone assessment lessons. Their worked test, workflow and full rubric are only in the repository because the catalog did not route the chapter appendices. | Publish the approved examples inside their respective practice drawers and verify the learner can reach each. |
| STS-A14 | Medium | In 07.02 run the repaired 320 fixture. At the “Focus: Add task” checkpoint the modeled focus readout still names Task title. The prior view shows layout differences only as text. | Set focus in the model on that checkpoint and draw the width and focus comparisons as accessible pairs of graphics and text. The browser check inspects both trace checkpoints before playback advances. |
| STS-A15 | High | On the Windows export, open the mobile chapter drawer and follow a lesson link. The trace records a 404 for the dotted Next.js route-segment URL, and the lesson body can stay blank. The matching payload exists in nested folders instead. [Next.js Windows export issue](https://github.com/vercel/next.js/issues/85374) | Generate the expected dotted aliases after export while preserving generated files. The touch regression now checks for segment 404s as well as completing the counter journey. |

## Chapter review

| Chapter | Observations and exercised scope |
| --- | --- |
| 01 | Counter limit and invalid input; separate handler and render; task creation and repeat completion. Corrected evidence reset and concurrent persistence. |
| 02 | API evidence, budgeted context, prompt constraints, chat/agent permissions and unsupported DOM method. The baseline probe confirmed the causal checkpoint for omitted context. |
| 03 | Coercion, branch assignment, array bounds, caller mutation, fulfilled/rejected promises and predicate results. Made the stack exit explicit in the mutation trace. |
| 04 | Document versus CSS/script loading; network versus HTTP results; method and route handling; guarded SQL commit; storage origin isolation. Expanded the POST trace reference. |
| 05 | Observed problem, sample scope, permission uncertainty, cost limits and evidence-based brief. |
| 06 | Requirement classification, dependency prerequisites and title edge cases. Spec now includes actual classification and dependency decision checkpoints. |
| 07 | Empty and returning journeys, simulated focus/width outcomes and accessible validation and save retry. |
| 08 | Same/cross-device decisions, uniqueness/title/type invariants and managed/static architecture trade-offs. |
| 09 | Working folder/PATH, clean installs, lock drift, and listener versus client receipts. |
| 10 | Index versus working tree, PR conflict resolution and no-op repeat, tracked versus ignored files. |
| 11 | Instruction discovery, advisory behavior, enforced permissions and scope. Restored the inspection blade and rejection tray cues. |
| 12 | Scope gate, boundary review and commit handoff. |
| 13 | Real versus constant view, ID-based changes, structured storage corruption and failed writes. Clarified write traces for first and repeat submissions. |
| 14 | Stable ID cause, controlled mutation, breakpoint timing and behavior-preserving change. Expanded the repeated replay checkpoint list. |
| 15 | False receipts, weak assertions and finding evidence. |
| 16 | Boundary oracle, test layer gaps and state isolation. Corrected the shared blank-title evidence flag. |
| 17 | Evidence-to-requirement coverage, budget checks and release decision. |
| 18 | Owner gates, separate SQL binding and a release risk record. Reviewer and issue now follow the submitted snapshot. |
| 19 | Job triggers, skipped gates, commit identity and deployment permission. |
| 20 | Loopback, LAN and public routes; gated promotion, rollback and retest. Restored bounded stations and reference spacing. |
| 21 | Impact and correlation, isolated restoration, maintenance ownership and retirement. |
| 22 | Independent project, versioned evidence and integrity veto. |

The [scenario register](scenario-verification.md) records individual executed assertions. Automated coverage does not substitute for a beginner pilot.
