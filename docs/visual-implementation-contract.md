# Source to Ship visual implementation contract

Status: curriculum specification · reviewed 2026-12-09

The [approved outline](course-outline.md) supplies chapters 01–22. The [HTML field manual](design/reference/backend_mechanics_interactive_field_manual.html) supplies the visual language. The [original frontend specification](design/reference/frontend_design_architecture_specification.md) records an earlier 00–13 curriculum and supplies shell details. Use the chapter specifications for educational behavior and the [simulation catalog](simulation-catalog.md) for legacy mappings. The original files are immutable reference artifacts.

## Design system

| Token | Value | Application |
| --- | --- | --- |
| Paper | `#F5F4F0` | Warm matte page and inactive ticket surface |
| White | `#FFFFFF` | Machine interiors and editable inputs |
| Stone | `#EBE9E2` | Drawers, toolbars, bins, recessed table headers |
| Ink | `#18181B` | Primary text, 1.5px borders, arrows and rails |
| Muted | `#64646B` | Supporting captions and metadata |
| Accent | `#D9480F` | Blades, stamps, active underline and focus accent |
| Accent tint | `#FFF1EB` | Selected inputs or focused evidence |
| Dot grid | `#D5D3CB` | Discrete dotted work area |

Use IBM Plex Sans and IBM Plex Mono at 400, 500 and 600. Mono labels, code and counters use tabular numerals. Use Ink on light surfaces for technical text and retain an explicit text label on every stamp. Orange and white have about 4.30:1 contrast, slightly below the 4.5:1 AA normal-text threshold. Use accent for structural borders, a bar or underline, and Ink labels on White or accent tint for ordinary text. Pair the orange focus signal with a visible Ink outline where background contrast needs it. Check actual adjacency and state colors.

When a mechanical stage serves the concept, use the prototype’s 1040px width, 1.5px square structures, 20px starting horizontal page padding, 410px as a desktop reference height for large stages, and a left chapter rail near 250px where the layout permits. Prototype proportions include 22px lesson titles, 15px captions, 12–13px controls and 11–12px metadata. Hold explanatory reading width to 72ch. Permit text enlargement and wrapping. Use native page flow for introductions, split code with adjacent outputs for execution, diagrams for relationships, and side-by-side comparisons for behavior differences. Use rails and tickets only where direction or transport needs to be visible. Use borders to separate meaningful structures.

Start with a familiar situation, visibly demonstrate the relevant rule, and give a concrete observation prompt before a control. Essential explanation lives in the reading flow. The 80/20 goal is an editorial preference for visual explanation, with no prescribed pixel or word ratio. Drawers carry raw logs, deeper technical examples and references. A prediction belongs where it helps the learner reason or earn assessed evidence. Keep native labels and error messages visible when needed. Exclude gradients apart from the functional dot pattern, glass, neon, stock illustrations, unnecessary icons, rounded dashboard cards, marketing heroes, simulated fake controls and cosmetic movement.

## Shell and architecture

- Next.js App Router routes per chapter and lesson with stable slugs, strict TypeScript, Tailwind CSS using the exact tokens, and MDX authored from specifications. Use React state for workbench runtime and localStorage for learning progress. Vitest covers state and contracts, Playwright covers user-visible flows, GitHub Actions runs checks, and Vercel hosts the site.
- Use semantic HTML for inputs, actions, status, tables and logs. Use SVG for rails and mechanical illustrations. Canvas is optional where profiling demonstrates a complex drawing need, with a separate semantic text representation. Keep simulation rules in pure typed state logic shared with the renderer and tests.
- The masthead shows the Source to Ship brand mark and wordmark. Sidebar navigation identifies the current page, groups all 22 chapters and derives a completed/total count by lesson. Collapse into an accessible disclosure on mobile. Provide visible Search and optional Ctrl/Cmd+K. Search results link to real chapter or lesson routes. Escape closes the dialog and restores focus. Show the lesson’s purpose before any assessment controls.
- Course website and learner projects are separate. The site is frontend-first with no backend, auth, accounts, payments, AI API calls, subscriptions, admin or tracking infrastructure. Simulated HTTP, storage, tool, database, incident and hosting behavior uses synthetic, deterministic fixtures. Display `SIMULATION · no external execution` above every workbench. No arbitrary source execution or use of learner text as HTML, shell, SQL or pathway to an external action.

## Workbench runtime

Apply this section to modeled technical exercises. The contract does not require a simulation, visible checkpoint toolbar, or log for a diagram, illustration or worked example.

| State / event | Shared behavior |
| --- | --- |
| Initial render | Show the lesson's reset state. Prediction blank, steps empty, outputs at the lesson's idle values, log empty, drawer headings visible. Enable focusable actions that make sense. |
| Input change | Accept listed radio/select/switch values only. Text fields retain raw input until the lesson action validates it. Keep editable draft distinct from committed value. Block unsupported enum event payloads without changing the stage. |
| Predict | Show `What do you expect to happen?`. Offer distinct readouts from the current lesson's cases, with the most specific applicable outcome used for scoring. Keep prediction optional for exploration. Record prediction and input snapshot with each scored run. |
| Run or named lesson action | Start one run with snapshot of configuration and relevant domain state. Display first checkpoint and log event. Inputs that affect the run are locked until terminal. Multi-action examples preserve state across their named actions. Every case without an explicit predecessor starts from reset state. |
| Step | `Next step` advances exactly one domain checkpoint. `Previous step` displays the earlier saved snapshot as history and does not replay side effects. While reviewing history disable domain actions. Next walks history up to the frontier before advancing again. |
| Play and pause | `Play trace` advances active checkpoints in order when unpaused. Allow reading time and provide `Pause`. Inactive tabs pause playback. Resume or step after returning. Motion is optional presentation between event states. No event or side effect depends on frame counts, animation-end events or redraw frequency. |
| Terminal and retry | Derive status, visible art, raw view and evidence log from the terminal state. Recover by changing the relevant input and starting a new run. Keep domain state unless the lesson describes a reset, a clean replay fixture or a state transition. Repeated legitimate actions follow the lesson rule, while duplicate dispatch during a run does nothing. |
| Invalid input and modeled failure | Show the case's specific text, keep existing data intact where specified, and let the learner recover. Do not silently repair the input. Link field errors to the field. Unknown UI enum events have no effects. |
| Reset workbench | Cancel scheduling and advance a run generation token. Discard witness snapshots and next-event callbacks for the canceled run. Restore the entire listed initial domain and control configuration, empty log and no draft prediction. Keep saved progress. Focus stays on Reset. |
| Route change or dispose | Cancel active playback and ignore pending callbacks from that generation. When returning, rebuild the workbench from reset state and hydrate progress separately. |

Build each trace from deterministic events with a monotonically increasing step number, station, case inputs if applicable, detail, and outcome. Use the result strings in the lesson tables as the log lines. Avoid wall-clock data unless explicitly required by the lesson. Use elapsed time for optional visual interpolation between existing snapshots. On narrow viewports use vertical station rails, with status following the active station and natural page scrolling. Use horizontally scrollable raw code regions only when wrapping would distort the format.

Controls use native buttons, radios, checkboxes, labeled inputs and details/disclosures with accurate expanded states. Every drag or routing action has an equivalent named control. Keep DOM order aligned with visual stations. Announce one meaningful result per action in a polite live region, with assertive announcements reserved for errors needing immediate attention. Avoid per-frame live updates or moving focus automatically during a trace. Status and state remain visible in text with motion off. With prefers-reduced-motion or student setting, show the new state or blocked ticket instantly. Step, Reset, keyboard operation, counters and records stay available. Offer Copy from an activated button with a reported success only after the clipboard operation succeeds, or selectable text if it fails.

## Learning and persistence

1. **Predict.** Submit a predicted final readout for the guided input. Keep the prediction visible next to the result after a run.
2. **Run and investigate.** Operate the mechanism and inspect the checkpoint that explains the outcome. Show selectable event lines, and a `Which event explains the outcome?` question. For each scored case, the reference event is the first rule or state-changing decision that distinguishes its terminal result. Store the selected event ID and compare it to the case's reference event; permit correction.
3. **Modify.** Start or continue as specified using a different fixture or rule. Check its distinct result. Lessons requiring additional scenarios assign one evidence flag per named completion case.
4. **Make.** Submit the local result independently. External practice is labeled `External practice · self-attested`. The site records a completion flag and does not collect a screenshot, credential, source tree or external result text.

Report stage evidence separately from external practice. A lesson stage is verified once a prediction has been recorded, the guided run and required modification cases have reached their terminal states, and the learner identifies a causative event for at least one guided and one modified result. If the chapter lists a stricter criterion use it. For lessons with several valid observations, display the achieved evidence flags and allow more runs. Keep prediction correctness as feedback; learning from a wrong prediction can still meet the criterion after explaining the result. Site chapter completion counts lessons with earned stage evidence and self-attested external practice.

Persist one key `source-to-ship:progress:v1` with `version:1` and a map by lesson ID of earned case flags, explanation flags and external-attested boolean. Values come only from current lesson IDs and known case IDs in the manifest. Persist verified flags on terminal/evidence actions, not on partial playback. Reuse them on refresh and across lesson navigation. Invalid entries are ignored; unreadable, denied or full storage falls back to in-memory progress and reports `Progress can’t be saved in this browser`. On wrong schema version start a fresh in-memory record and preserve the stored entry until explicit progress reset. Never seed fresh progress from an unrelated origin or old reference numbering. Provide a separate confirmed Clear saved progress action scoped to this key. No simulated app state persists with the progress record.

## Shared acceptance tests for each lesson

Apply these cases with the lesson's own table and initial state. They are behavioral requirements for future tests.

| Given | When | Then |
| --- | --- | --- |
| Fresh lesson with no progress | Load its URL | Correct ID, caption, reset controls, station labels and simulation label render. Logs and predictions are empty. |
| Guided inputs | Run and step from checkpoint zero | Every expected event appears in order, visible state and log agree, and result matches the table. |
| Invalid/boundary cases | Submit listed invalid values and adjacent accepted boundaries | Each result matches its case; nothing silently falls back to a default. If controls offer fixed fixtures only, reject an unknown dispatched enum without a mutation. |
| Failure with a recoverable input | Run failure, then repair the input and retry | First run cannot claim success or mutate protected data. Recovery follows the successful transition once. |
| Active run | Press action twice rapidly or mix click and Enter | One active run and one decision sequence. For an accepted deliberate repeat after settlement, assert the documented repeated outcome. |
| Active or finished run | Reset twice, then run again | Identical initial state after both resets. No old callbacks, duplicate logs or erased saved evidence. |
| Run in progress | Pause, read previous state, then resume | History traversal changes displayed snapshots only. Resume advances from the frontier, with no replayed commits or duplicate counters. |
| Keyboard only | Traverse toolbar, change inputs, submit, open drawers, replay, reset | Labels, focus order, visible focus, controls, announced outcome and keyboard equivalents match the accessible flow. Check accessible names and table headers. |
| 320, 360, 768 and 1440 CSS px | Operate and resize at mid-run | No page-level horizontal scroll for core content. Same outcome and station order, controls visible, no overlay obscuring focus. Code/technical table regions may scroll independently with a label and keyboard access. |
| Reduced motion and throttled viewport | Run identical inputs | Same events, logs and terminal state at normal speed, at throttled frame delivery and with motion disabled. |
| Earned progress and a partial run | Reload or move between routes | Earned stage and external flags restored, unearned case flags absent. Simulated state returns to initial. |
| Invalid, blocked or full localStorage | Load and earn a result | Mechanism still works and reports storage limitation without fabricated progress. |

Before signoff compare the actual lesson to its previous rendering and compare prototype primitives where the same mechanism is used, exercise a narrow viewport, and conduct keyboard and reduced-motion review. Use Vitest for transition cases, Playwright for end-to-end behavior, and manual checks for assistive technology and experiential legibility. Report executed evidence once each exists.
