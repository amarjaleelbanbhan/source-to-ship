# Simulation catalog

There are 22 workbench families and 75 lesson simulations. One simulation is the independently selectable interaction mode for a stable lesson ID. A fixture variation within a mode does not add to the count. These counts identify existing technical exercises. Each lesson may teach through a worked example, comparison, drawing, sequence, or case before the existing verification activity. See the [contract](visual-implementation-contract.md) for event handling and the [curriculum](curriculum.md) for direct lesson links.

| Chapter | Workbench family | Lesson modes |
| --- | --- | --- |
| [01](chapters/01-first-working-program.md) | Input, rule and output workbench | 01.01 Input, rule, output, 01.02 Read a working program, 01.03 Modify and verify, 01.04 Make a tiny task list |
| [02](chapters/02-ai-literacy.md) | AI context cartridge rack | 02.01 What an LLM does, 02.02 Context and limitations, 02.03 Prompt construction, 02.04 Chat versus agent, 02.05 Check claims |
| [03](chapters/03-programming-thinking.md) | Execution tape and variable memory | 03.01 Types and variables, 03.02 Conditions, 03.03 Loops and collections, 03.04 Functions and modules, 03.05 Async and errors, 03.06 Independent modification |
| [04](chapters/04-software-web.md) | Browser, API and SQL ticket railway | 04.01 Files, runtime and dependencies, 04.02 Browser and web, 04.03 HTTP and API contracts, 04.04 Authentication and SQL, 04.05 Persistence |
| [05](chapters/05-idea-validation.md) | Problem and evidence desk | 05.01 Problem and audience, 05.02 Alternatives and evidence, 05.03 Feasibility, 05.04 Decide and refine |
| [06](chapters/06-requirements.md) | Scope cutter and requirements board | 06.01 Observable requirements, 06.02 Cut scope and sequence, 06.03 Acceptance before code |
| [07](chapters/07-ux-accessibility.md) | Interface and accessibility laboratory | 07.01 User journey and wireframe, 07.02 Keyboard, labels and reflow, 07.03 Saving, errors and feedback |
| [08](chapters/08-system-design.md) | Architecture assembly board | 08.01 Choose system boundaries, 08.02 Data model and invariants, 08.03 Trade-offs and trust boundaries |
| [09](chapters/09-development-environment.md) | Runtime, dependency and configuration slots | 09.01 Terminal, path and version, 09.02 Lockfile and reproducible install, 09.03 Ports and configuration |
| [10](chapters/10-git-github.md) | Git commit and branch track | 10.01 Working tree, stage and commit, 10.02 Branches, remotes and review, 10.03 Revert and repository hygiene |
| [11](chapters/11-ai-agents.md) | Advisory reader and permission gate | 11.01 Repository map and instructions, 11.02 Guidance versus enforcement, 11.03 Untrusted material and approvals |
| [12](chapters/12-implementation.md) | Implementation conveyor | 12.01 Baseline and vertical slice, 12.02 Review, test and stop, 12.03 Evidence and commit handoff |
| [13](chapters/13-application-features.md) | CRUD and persistence workbench | 13.01 Create and read real state, 13.02 Edit, complete and delete, 13.03 Persistence, schema and failure |
| [14](chapters/14-debugging.md) | Fault isolation and trace laboratory | 14.01 Reproduce and isolate, 14.02 Read traces and test a hypothesis, 14.03 Refactor under a regression check |
| [15](chapters/15-ai-slop.md) | Repository autopsy station | 15.01 Trace the real path, 15.02 Tests that prove too little, 15.03 Evidence, provenance and priority |
| [16](chapters/16-testing.md) | Testing laboratory | 16.01 Oracles and boundaries, 16.02 Choose a test level, 16.03 Red, green and isolation |
| [17](chapters/17-evaluation.md) | Measurement and evidence workbench | 17.01 Trace requirements to evidence, 17.02 Performance and representative evaluation, 17.03 Release decision and limitations |
| [18](chapters/18-security.md) | Trust boundary laboratory | 18.01 Assets, identity and authorization, 18.02 Safe data handling, 18.03 Secrets, dependencies and residual risk |
| [19](chapters/19-ci-cd.md) | CI/CD gate pipeline | 19.01 Triggers, runners and reproducibility, 19.02 Fail-closed gates, 19.03 Workflow trust and release handoff |
| [20](chapters/20-deployment.md) | Localhost-to-production machine | 20.01 Loopback, LAN and public reach, 20.02 Build, preview and production, 20.03 External smoke and rollback |
| [21](chapters/21-maintenance.md) | Incident and recovery station | 21.01 Investigate a release incident, 21.02 Restore and verify, 21.03 Own, update or retire |
| [22](chapters/22-capstone.md) | Independent project workbench | 22.01 Define an independent project, 22.02 Build and submit evidence, 22.03 Independent change and final assessment |

## Reusable physical components

| Component | Responsible for | Used in |
| --- | --- | --- |
| Frame | Keep related physical structures together where a transport or gate model calls for it | 04.04, 11.02, 19.02–19.03, 20.01–20.02 |
| Paper ticket and rail | Carry a captured input or decision summary to the next named station | 04, 10–12, 18–20 |
| Gate and chute | Stop or divert a blocked transition and expose the rule that blocked it | 04, 06, 11, 18–20, 22 |
| Ledger and evidence drawer | Render durable domain records and user-visible trace; permit raw inspection | 04–06, 10, 13, 15–22 |
| Code tape and slots | Show current instruction, typed value, runtime or resolved dependency | 01–03, 09, 14, 16 |
| Receipt | Show what a request, release action or write returned and why | As appropriate |

## Old 00–13 frontend map

Use old numbers only in reference documentation.

| Original chapter | Original mechanism | Approved lesson IDs | Behavior revision |
| --- | --- | --- | --- |
| 00 | Context budget | 02.02 | Show teaching units and explicit overflow. |
| 01 | Scope cutter | 05.01–05.04, 06.02 | Separate evidence of need from effort and exclusions. |
| 02 | User-flow rail | 06.01, 06.03, 07.01 | Link explicit acceptance cases to an observable journey. |
| 03 | Browser/API/SQL | 04.03–04.04, 08.01 | Separate request-level flow from architectural choice. |
| 04 | Runtime and env | 09.01–09.03 | Distinct directory, executable, lock and bind failures. |
| 05 | Git rollback | 10.01–10.03 | Model index and shared-history revert. |
| 06 | CLAUDE.md gate | 11.01–11.03 | Separate advice, permissions and review. |
| 07 | Implementation conveyor | 12.01–12.03, 13.01–13.03 | Small vertical increments and real state handling. |
| 08 | Project autopsy | 15.01–15.03 | Tie severity to reproducible observations. |
| 09 | Testing pyramid | 16.01–16.03, 17.01–17.03 | Choose test level by reach, then inspect release evidence. |
| 10 | Security stamp | 18.01–18.03, 04.04 | Separate identity, owner permission, validation and safe storage. |
| 11 | CI quality gates | 19.01–19.03 | Tie checks to candidate and require configured enforcement. |
| 12 | Localhost and deploy | 20.01–20.03 | Include LAN, preview failure, smoke and prior version. |
| 13 | Maintenance tape | 21.01–21.03 | Rehearse isolated restore and operating decision. |

New direct workbench designs cover first programming, task memory, UX repair, stateful CRUD, debugging and the independent capstone. The original frontend spec also mentioned a second HTTP ledger under implementation. Use the 04.04 fixture as the canonical write flow and cross-reference from optional backend design in 08, 13 and 18.

## HTML prototype inspection

The supplied file has three diagram tabs. The first uses Canvas for a conveyor, dispenser, sliding toothed gate, repository stacks and rejected cards with diagonal hatch. It uses a seeded card assortment and decides rejection from an isSlop flag plus the advisory toggle. Per-frame card positions drive decisions. The revised gate uses actual modeled request scope and permission transitions. Review can find a defect after an allowed edit.

The second diagram uses a three-column DOM grid, SVG solid/dashed rails, an authentication stamp, SQL table and raw transcript drawer. A narrow-width media query stacks raw transcript columns and the build strip. The ledger retains a 780px minimum grid inside its scrolling stage, and its original ticket geometry stays horizontal. The new layout uses named stage checkpoints and vertical mobile rails. Keep the printout, spring feel and blocker. Replace the defaulted/truncated input, combined check and string-built SQL display with the exact 04.04 contract. Use actual cardinality rather than the last inserted ID. Use commit result, rather than the authentication plunger, to produce 201.

The third diagram uses a Canvas laptop boundary, external device boxes, an application block and folded paper envelopes. Its build strip always finishes, including a container milestone, and the envelope outcomes depend on the deployment flag during animation. Chapter 20 gives each request a stable snapshot with a source, destination and service state. It distinguishes loopback, LAN and public access and distinguishes build, smoke, promotion and rollback.

The style sheet includes IBM Plex fonts, square 1.5px ink borders, warm paper, dotted stage wrappers, Stone trays and a narrow layout breakpoint near 720px. Canvas surfaces use device pixel ratio and drawings pause when their tab is inactive. The shared contract replaces frame-driven logic with explicit progress, provides semantic readouts, limits motion and makes every control keyboard operable. The clipboard control offers a truthful success/failure state. Use this page for differences and the original file for visual comparison.
