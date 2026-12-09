
# Verification evidence

## Reference slice

- Both approved PR merge results are ancestors of the implementation branch. PR #2 merged into the curriculum branch.
- Generated three reference captures in Chrome 158 at 1440 × 900. Inspected candidate HTTP at desktop and 360 CSS px, and the candidate gate and deployment stages. Candidate preserves paper, Stone, Plex, ticket rails, ledger and drawers. The course shell and accessible status controls add structural space. Final owner visual approval remains open.
- Node 26.12.1 on Windows. `npm run check:curriculum` confirmed 22 chapters, 75 unique lesson IDs and 285 documented scenario rows. `npm run lint`, `npm run typecheck` and `npm test` passed, with 47 Vitest checks.
- `npm run build` produced 100 static pages including framework-generated pages. `npx playwright test` passed 8 checks with the installed Chrome 158 executable. The suite opened 22 chapter and 75 lesson routes, checked a missing URL, exercised keyboard search and saved evidence, and verified HTTP, agent, preview, task-list and origin-storage outcomes. The HTTP test covered 320/360/768/1440 CSS px and passed an axe scan with WCAG tags at the desktop checkpoint.
- `npm audit --audit-level=high` completed with zero reported vulnerabilities. Vercel CLI had no existing credentials. The initiated login flow was canceled.

## Foundations

- Added all AI literacy and program execution modes. Updated the HTTP return path to use the receipt rail and represented permission denial with a drop toward the rejection area.
- `npm test` passed 73 checks. Lint, type checking and the static build passed. The Chromium suite passed nine tests initially. A search for the visible task count also matched a hidden prediction option. Scoping the assertion to the task station made the tenth test pass without changing the application or the expected behavior.
- The [first hosted checkpoint](https://github.com/amarjaleelbanbhan/source-to-ship/actions/runs/48233670349) passed on eac2625. The current checkpoint requires its own hosted run.

## Planning and design

- Completed Chapters 05–08 with evidence, scope, boundary, responsive journey and architecture decisions. Storage feedback retains a failed draft, clears only after commit, and focuses the title after validation failure.
- `npm test` passed 106 checks. Lint, type checking, static build and 11 Chromium Playwright checks passed.
- The [Foundations hosted run](https://github.com/amarjaleelbanbhan/source-to-ship/actions/runs/48234472229) passed on e50d4a6.

## Engineering workflows

- Added Chapters 09, 10, 12, 13 and 14. The Git model preserves unstaged edits and aborts unapproved merges. The persistence model exposes failure and protects the original. The debugger pauses the playback frontier before a write.
- Lint, type checking, 130 unit checks and static build passed. Chromium passed 12 tests initially. The breakpoint test retest passed after targeting the combobox role by its accessible name and scoping the output assertion to its station. The debugger verification still checks pause and qualifying mutation.

## Complete curriculum

- All 75 modes now emit model-backed outcomes. Each route opens with the authored lesson and its independent exercise. Chapter 22 separates modeled rubric decisions from human project evidence.
- `npm test` passed 208 cases. Lint, type checking, metadata validation and the Next.js production build passed.
- The Chromium suite passed 13 tests, including the default learner action on every workbench and selected alternate and failure paths. The sweep checked console errors and external runtime requests. The service returned the intended missing-route page.
- The [Engineering hosted run](https://github.com/amarjaleelbanbhan/source-to-ship/actions/runs/48236368223) passed on 3399be6.

## Release review

- The [full-curriculum hosted run](https://github.com/amarjaleelbanbhan/source-to-ship/actions/runs/48237118376) exposed a keyboard shortcut race during hydration. Search and progress reset become available when their client handlers are ready. The browser check waits for the Search button to be enabled, then uses the keyboard shortcut and opens the lesson result.
- The local release sweep found that a visible validation message changed a task input’s accessible name. Moving the message outside the label preserves the name, associates the message as its accessible description, and keeps focus on the invalid field.
- Chapters 04, 07, 13, 18, 20 and 21 gained checks for literal input and accessible errors, recovery after invalid persistence, separate review evidence, deployment build configuration errors, and unconfirmed incident impact. The browser suite distinguishes simulated verification from capstone attestation.
- Lesson text is compiled from repository Markdown with JSX and ESM disabled. The browser receives synthetic fixtures and local learning records. Headers restrict framing, objects and network connections. Browser verification checks literal text rendering and confirms the all-mode sweep stays on the local origin. The lockfile audit reported zero vulnerabilities, and a pattern search found no common credential signatures in application, test, workflow or script paths.
- The Markdown audit checked 495 internal links, 75 unique indexed lessons and 285 published scenario rows. The rendered export check parsed 102 HTML files and found 210 unique internal destinations, including anchors. The metadata command verifies the live mode list and both original reference hashes.
- On `c7862c8`, `npm run lint`, `npm run typecheck`, `npm test` (209 checks), `npm run build` and Playwright (17 checks) passed locally. The [hosted run](https://github.com/amarjaleelbanbhan/source-to-ship/actions/runs/48238664621) passed all workflow steps on the same commit. The sweep operates all 75 default modes and representative alternate paths.
- Visual review compared the prototype’s three 1440 CSS px scenes with final HTTP, agent and deployment screenshots. The desktop course uses the same paper, typography and mechanical primitives inside a persistent chapter shell. The agent stage separates advisory, permission and review controls. Deployment reachability and release promotion use separate modes. On narrow screens, stations stack in reading order. The screenshots supplied with the release capture these differences and the capstone.
- A follow-up sweep visited the home page, glossary, every chapter and every lesson at 320 CSS px. After constraining the capstone prediction control to its stage, all 99 routes returned HTTP 200 without horizontal document overflow. The capstone browser test also checks the width after exercising both assessment outcomes.

## Performance

Loopback static export, Chrome 158.0.8127.107, three cold contexts per profile. Values are medians for opening lesson 04.04 and playing its trace. The narrow profile uses 4× CPU slowdown. Layout shift is the observed sum without recent input. These measurements depend on the host and omit network latency.

| Metric | Desktop baseline | Desktop candidate | Narrow baseline | Narrow candidate |
| --- | ---: | ---: | ---: | ---: |
| Resource requests | 58 | 25 | 35 | 25 |
| Decoded script bytes | 596,325 | 599,304 | 596,325 | 599,304 |
| Load event, ms | 491 | 456 | 1,551 | 1,840 |
| Layout shift | 0.0086 | 0.0086 | 0.1456 | 0.0007 |
| Trace frame interval p95, ms | 17.2 | 17.0 | 16.7 | 16.8 |
| Used JavaScript heap, MB | 6.06 | 6.43 | 6.69 | 6.49 |

Suppressing automatic chapter and lesson-tab prefetch cut initial requests. Giving narrow lesson tabs stable widths eliminated the font-swap row break on the measured route while retaining complete accessible names. The browser loaded self-hosted IBM Plex on each sample. The mobile load median was slower on this sample. The measurements show lower request volume and improved narrow layout stability.

On application commit `c7862c8`, selecting the 04.04 tab from lesson 04.03 reached the destination heading and workbench button in a median 375 ms at 1440 CSS px and 1,130 ms at 360 CSS px with 4× CPU slowdown. Each measurement includes Playwright click and locator overhead.

## Independent production autopsy

- Rebuilt an archive of `b1ef125` independently with Node 26.12.1 and npm 12.2.1. Curriculum validation, lint, strict type checking, 209 Vitest checks, static export and 17 Chrome browser tests passed. The two-tab overwrite and replay-after-clear still reproduced on that baseline.
- The new scenario gate compares case-level event sequences with 285 authored rows. Some fixture checks also assert protected state, boundary values and ordered decisions. See the [scenario register](scenario-verification.md) and [findings](autopsy-report.md).
- The first after-build width sweep returned all 99 routes with no visible-control or document overflow at all six specified widths. Native focus, live status, keyboard operation, touch, and open drawers require separate browser checks. The [visual audit](visual-audit.md) records the screenshot conditions.
- The audit traced input text through React text rendering and local models. No application service accepts learner source. The dependency audit reported zero vulnerabilities, and a tracked-file scan found no common credential signatures. Static CSP limits script sources to the deployment origin and permits inline bootstrap required by the export. The release does not claim a nonce or hash-only CSP.
- The Windows touch trace found segment 404s despite successful direct routes. Normalizing the export created 99 aliases, and a repeat normalization created zero. Four consecutive mobile counter journeys passed with the new assertion that no router payload returned 404. A portable unit test checks alias content and rejects a conflicting payload. [Upstream Windows export report](https://github.com/vercel/next.js/issues/85374)
- An isolated negative control showed that the original blank-as-spaces fixture failed the new learning-evidence oracle. The context omission control already passed, so the speculative implementation change was dropped.

### Independent performance comparison

Five new browser contexts per profile on Chrome 158, with the static server on loopback and no network throttle. The narrow profile used a 360 CSS px viewport and 4× CPU slowdown. The protocol sampled start-up and the 04.04 trace. The measured after-build in this table uses the workbench family split before the later router alias correction.

| Median metric | Desktop baseline | Desktop split | Narrow baseline | Narrow split |
| --- | ---: | ---: | ---: | ---: |
| JavaScript transfer, bytes | 601,466 | 510,738 | 601,466 | 510,738 |
| Load event, ms | 626 | 769 | 1,200 | 1,469 |
| Summed observed long tasks, ms | 213 | 150 | 463 | 393 |
| Script evaluation, ms | 162 | 175 | 274 | 252 |
| Used JavaScript heap, MB | 6.49 | 6.56 | 6.54 | 6.59 |
| Observed layout shift | 0.0086 | 0.0084 | 0.0007 | 0.0007 |
| Trace frame interval p95, ms | 17.1 | 17.2 | 17.2 | 17.4 |

The 122,336-byte baseline workbench asset included unrelated chapters. Splitting families reduced HTTP lesson JavaScript transfer by around 15%. IBM Plex loaded in all samples. Narrow load times varied from 905–1,974 ms at baseline and 1,205–3,893 ms in this candidate sample. Startup latency showed no reliable improvement under these conditions. Script timing includes work beyond hydration. The later touch failure identified a separate, reproducible Windows route-cache issue.
