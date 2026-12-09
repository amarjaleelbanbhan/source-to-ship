# Implementation readiness

The documentation is ready for a first implementation slice and review. The approved 22 chapters now have 75 lesson specifications and 75 scenario-based simulation modes, organized into 22 workbench families. Each mode defines teaching copy, controls, initial values, transitions, evidence, a failure or contrast case, AI collaboration and independent practice. The shared contract supplies keyboard, mobile, motion, reset, repeat-action and persistence acceptance cases.

## Scope reviewed

| Perspective | Review performed | Remaining evidence |
| --- | --- | --- |
| Beginner | Followed prerequisites back to the first runnable counter and checked that browser, API, storage and Git terms have earlier grounding. Added a dependency-free serving exercise and an account-free evidence path. | Observe beginners running and explaining unfamiliar scenarios. Adjust time estimates from actual sessions. |
| Software engineering | Inspected HTTP priority, SQL parameters, row-count invariants, Git snapshots, stateful CRUD, storage corruption, artifact identity and compatible rollback. | Execute real integrations only if optional backend is built. Run remaining learner labs in declared environments. |
| Learning design | Followed Predict, Run, Investigate, Modify and Make through each mode; checked that simulated outcomes and external submissions are recorded distinctly. | Pilot independent transfer, especially the capstone and less-scaffolded stages. |
| Frontend implementation | Reconciled design references, required text state alongside art, used the same transitions at any frame rate and specified mobile and keyboard alternatives. | Implement and test reducers and UI, run viewport comparison and assistive technology checks, and sign off on the prototype match. |
| Security and privacy | Traced permission vs. guidance, authentication vs. owner authorization, parameter binding and valid input handling, CI and deployment privileges, and local-only progress. | Review actual code, dependency pins, data flows, headers and release settings during implementation. |

## Implementation order

1. Build the shell, route and content manifest. Implement shared toolbar, labeled controls, text status, drawers, deterministic event sequence, and versioned progress.
2. Port the three referenced mechanisms using their corrected rules. Start with 04.04 HTTP ledger, 11.02 permissions and 20.01–20.03 reachability, build and rollback. Verify semantic operation before layering on motion.
3. Run a first vertical slice with the counter and HTTP trace. Compare desktop screenshots to the original artifacts and inspect responsive, keyboard and reduced-motion behavior. Use Vitest for the transition model and Playwright for user-visible behavior.
4. Extend through chapter order using the common components. Land each stage with its local case table, source review and accessibility checks. Pilot a sequence from first program to one shipping exercise before publishing the full course.

## Verification record

Executed during this sprint on 2026-12-09:

- A Python 3.14.6 structural check found 22 sequential chapter files, 75 unique lesson IDs present exactly once in the index, 285 lesson scenario rows, and 293 resolving internal links and fragments in authored Markdown. It checked expected metadata and lesson sections, copyable prompts, linked references, and common placeholder markers. Structural checks do not evaluate every semantic outcome.
- Reviewed 44 entries in the [research register](research/sources.md). The HTTP availability check obtained successful responses for 55 distinct external URLs across authored course Markdown after retrying RFC 1918 with curl. The count includes sources linked from the original outline and supplemental workflow documentation. Illustrative domains and URLs inside the immutable HTML reference were outside that check.
- Compared the two source attachments with the checkout and stored Git blobs byte-for-byte. The original Markdown hash is `48088e5d562b8c670e8d69cd09b67e0e35f898dbc02b24947153ee9c9f613926`. The original HTML hash is `1199ce267c5fb998d3a9f69d58f74c8ae674e8c2c18fe727f589361ff203bbf4`.
- Ran three scratch checks under Node v26.12.1 using `node --test`. Two executed the exact Chapter 01 embedded script and its prescribed increment/limit modification with a stubbed DOM. Both passed. One executed the Chapter 09 embedded local server and observed 200, 404, 405 with Allow, 500 with the entry file temporarily absent, and 200 after recovery. It passed. The scratch harness and exercise copies are outside the repository.
- Checked the documentation diff with `git diff --check`. The repository changes are documentation, preserved artifacts and a path-scoped Git attribute that preserves their bytes.

Future acceptance tables, the Vitest example and GitHub Actions exercise, other practical labs, the browser interface, end-to-end accessibility and visual checks, and learner outcomes remain unexecuted or unobserved. The five-perspective review was a documentation audit by the authoring agent. External educator, security, accessibility and beginner feedback remain open. The first implementation slice can proceed from these specs. Re-evaluate vendor behavior when selecting versions and before publication.
