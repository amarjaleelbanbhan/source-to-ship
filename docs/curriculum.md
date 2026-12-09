# Curriculum and lesson index

The [approved outline](course-outline.md) governs chapter order and scope. Use this index to locate exact teaching copy, mechanisms and independent practice. Lesson IDs remain stable across wording revisions. The [reference project](reference-project.md) supplies artifacts that carry between chapters.

Start with a file the learner can run and change. Chapters 02–04 build verification and code-reading habits before unfamiliar infrastructure. Planning chapters convert observations into decisions and acceptance cases. Students use those cases again during implementation, audit and release. Chapter 22 removes the guided project's scaffolding and asks for independent evidence.

## Part I — Foundations

### [01. Your First Working Program](chapters/01-first-working-program.md)

Prerequisites — None

- [01.01 Input, rule, output](chapters/01-first-working-program.md#0101--input-rule-output)
- [01.02 Read a working program](chapters/01-first-working-program.md#0102--read-a-working-program)
- [01.03 Modify and verify](chapters/01-first-working-program.md#0103--modify-and-verify)
- [01.04 Make a tiny task list](chapters/01-first-working-program.md#0104--make-a-tiny-task-list)

### [02. AI Literacy and Collaboration](chapters/02-ai-literacy.md)

Prerequisites — 01

- [02.01 What an LLM does](chapters/02-ai-literacy.md#0201--what-an-llm-does)
- [02.02 Context and limitations](chapters/02-ai-literacy.md#0202--context-and-limitations)
- [02.03 Prompt construction](chapters/02-ai-literacy.md#0203--prompt-construction)
- [02.04 Chat versus agent](chapters/02-ai-literacy.md#0204--chat-versus-agent)
- [02.05 Check claims](chapters/02-ai-literacy.md#0205--check-claims)

### [03. Programming and Computational Thinking](chapters/03-programming-thinking.md)

Prerequisites — 01–02

- [03.01 Types and variables](chapters/03-programming-thinking.md#0301--types-and-variables)
- [03.02 Conditions](chapters/03-programming-thinking.md#0302--conditions)
- [03.03 Loops and collections](chapters/03-programming-thinking.md#0303--loops-and-collections)
- [03.04 Functions and modules](chapters/03-programming-thinking.md#0304--functions-and-modules)
- [03.05 Async and errors](chapters/03-programming-thinking.md#0305--async-and-errors)
- [03.06 Independent modification](chapters/03-programming-thinking.md#0306--independent-modification)

### [04. How Software and the Web Work](chapters/04-software-web.md)

Prerequisites — 01–03

- [04.01 Files, runtime and dependencies](chapters/04-software-web.md#0401--files-runtime-and-dependencies)
- [04.02 Browser and web](chapters/04-software-web.md#0402--browser-and-web)
- [04.03 HTTP and API contracts](chapters/04-software-web.md#0403--http-and-api-contracts)
- [04.04 Authentication and SQL](chapters/04-software-web.md#0404--authentication-and-sql)
- [04.05 Persistence](chapters/04-software-web.md#0405--persistence)

## Part II — Planning

### [05. Idea Discovery and Validation](chapters/05-idea-validation.md)

Prerequisites — 01–04

- [05.01 Problem and audience](chapters/05-idea-validation.md#0501--problem-and-audience)
- [05.02 Alternatives and evidence](chapters/05-idea-validation.md#0502--alternatives-and-evidence)
- [05.03 Feasibility](chapters/05-idea-validation.md#0503--feasibility)
- [05.04 Decide and refine](chapters/05-idea-validation.md#0504--decide-and-refine)

### [06. Requirements, Scope and Delivery Plan](chapters/06-requirements.md)

Prerequisites — 05, 01

- [06.01 Observable requirements](chapters/06-requirements.md#0601--observable-requirements)
- [06.02 Cut scope and sequence](chapters/06-requirements.md#0602--cut-scope-and-sequence)
- [06.03 Acceptance before code](chapters/06-requirements.md#0603--acceptance-before-code)

### [07. UX, Interface Design and Accessibility](chapters/07-ux-accessibility.md)

Prerequisites — 06, 04

- [07.01 User journey and wireframe](chapters/07-ux-accessibility.md#0701--user-journey-and-wireframe)
- [07.02 Keyboard, labels and reflow](chapters/07-ux-accessibility.md#0702--keyboard-labels-and-reflow)
- [07.03 Saving, errors and feedback](chapters/07-ux-accessibility.md#0703--saving-errors-and-feedback)

### [08. Technology Choices and System Design](chapters/08-system-design.md)

Prerequisites — 04, 06–07

- [08.01 Choose system boundaries](chapters/08-system-design.md#0801--choose-system-boundaries)
- [08.02 Data model and invariants](chapters/08-system-design.md#0802--data-model-and-invariants)
- [08.03 Trade-offs and trust boundaries](chapters/08-system-design.md#0803--trade-offs-and-trust-boundaries)

## Part III — Preparation

### [09. Local Development Environment](chapters/09-development-environment.md)

Prerequisites — 04, 08

- [09.01 Terminal, path and version](chapters/09-development-environment.md#0901--terminal-path-and-version)
- [09.02 Lockfile and reproducible install](chapters/09-development-environment.md#0902--lockfile-and-reproducible-install)
- [09.03 Ports and configuration](chapters/09-development-environment.md#0903--ports-and-configuration)

### [10. Git, GitHub and Collaboration](chapters/10-git-github.md)

Prerequisites — 09, 06

- [10.01 Working tree, stage and commit](chapters/10-git-github.md#1001--working-tree-stage-and-commit)
- [10.02 Branches, remotes and review](chapters/10-git-github.md#1002--branches-remotes-and-review)
- [10.03 Revert and repository hygiene](chapters/10-git-github.md#1003--revert-and-repository-hygiene)

### [11. Coding Agents and Context Engineering](chapters/11-ai-agents.md)

Prerequisites — 02, 09–10

- [11.01 Repository map and instructions](chapters/11-ai-agents.md#1101--repository-map-and-instructions)
- [11.02 Guidance versus enforcement](chapters/11-ai-agents.md#1102--guidance-versus-enforcement)
- [11.03 Untrusted material and approvals](chapters/11-ai-agents.md#1103--untrusted-material-and-approvals)

## Part IV — Implementation

### [12. Implementation Workflow](chapters/12-implementation.md)

Prerequisites — 06, 10–11

- [12.01 Baseline and vertical slice](chapters/12-implementation.md#1201--baseline-and-vertical-slice)
- [12.02 Review, test and stop](chapters/12-implementation.md#1202--review-test-and-stop)
- [12.03 Evidence and commit handoff](chapters/12-implementation.md#1203--evidence-and-commit-handoff)

### [13. Building Application Features](chapters/13-application-features.md)

Prerequisites — 07–08, 12

- [13.01 Create and read real state](chapters/13-application-features.md#1301--create-and-read-real-state)
- [13.02 Edit, complete and delete](chapters/13-application-features.md#1302--edit-complete-and-delete)
- [13.03 Persistence, schema and failure](chapters/13-application-features.md#1303--persistence-schema-and-failure)

### [14. Debugging, Code Reading and Refactoring](chapters/14-debugging.md)

Prerequisites — 03, 10, 13

- [14.01 Reproduce and isolate](chapters/14-debugging.md#1401--reproduce-and-isolate)
- [14.02 Read traces and test a hypothesis](chapters/14-debugging.md#1402--read-traces-and-test-a-hypothesis)
- [14.03 Refactor under a regression check](chapters/14-debugging.md#1403--refactor-under-a-regression-check)

## Part V — Verification

### [15. AI Slop and Generated Code Auditing](chapters/15-ai-slop.md)

Prerequisites — 10, 13–14

- [15.01 Trace the real path](chapters/15-ai-slop.md#1501--trace-the-real-path)
- [15.02 Tests that prove too little](chapters/15-ai-slop.md#1502--tests-that-prove-too-little)
- [15.03 Evidence, provenance and priority](chapters/15-ai-slop.md#1503--evidence-provenance-and-priority)

### [16. Software Testing](chapters/16-testing.md)

Prerequisites — 06, 13–15

- [16.01 Oracles and boundaries](chapters/16-testing.md#1601--oracles-and-boundaries)
- [16.02 Choose a test level](chapters/16-testing.md#1602--choose-a-test-level)
- [16.03 Red, green and isolation](chapters/16-testing.md#1603--red-green-and-isolation)

### [17. Quality Assurance and Evaluation](chapters/17-evaluation.md)

Prerequisites — 07, 15–16

- [17.01 Trace requirements to evidence](chapters/17-evaluation.md#1701--trace-requirements-to-evidence)
- [17.02 Performance and representative evaluation](chapters/17-evaluation.md#1702--performance-and-representative-evaluation)
- [17.03 Release decision and limitations](chapters/17-evaluation.md#1703--release-decision-and-limitations)

### [18. Security, Privacy and Responsible Engineering](chapters/18-security.md)

Prerequisites — 04, 08, 11, 13, 16

- [18.01 Assets, identity and authorization](chapters/18-security.md#1801--assets-identity-and-authorization)
- [18.02 Safe data handling](chapters/18-security.md#1802--safe-data-handling)
- [18.03 Secrets, dependencies and residual risk](chapters/18-security.md#1803--secrets-dependencies-and-residual-risk)

## Part VI — Production

### [19. CI/CD and Release Gates](chapters/19-ci-cd.md)

Prerequisites — 10, 16–18

- [19.01 Triggers, runners and reproducibility](chapters/19-ci-cd.md#1901--triggers-runners-and-reproducibility)
- [19.02 Fail-closed gates](chapters/19-ci-cd.md#1902--fail-closed-gates)
- [19.03 Workflow trust and release handoff](chapters/19-ci-cd.md#1903--workflow-trust-and-release-handoff)

### [20. Production Deployment](chapters/20-deployment.md)

Prerequisites — 09, 17–19

- [20.01 Loopback, LAN and public reach](chapters/20-deployment.md#2001--loopback-lan-and-public-reach)
- [20.02 Build, preview and production](chapters/20-deployment.md#2002--build-preview-and-production)
- [20.03 External smoke and rollback](chapters/20-deployment.md#2003--external-smoke-and-rollback)

### [21. Maintenance and Ownership](chapters/21-maintenance.md)

Prerequisites — 14, 17, 20

- [21.01 Investigate a release incident](chapters/21-maintenance.md#2101--investigate-a-release-incident)
- [21.02 Restore and verify](chapters/21-maintenance.md#2102--restore-and-verify)
- [21.03 Own, update or retire](chapters/21-maintenance.md#2103--own-update-or-retire)

## Part VII — Independence

### [22. Capstone: From Idea to Production](chapters/22-capstone.md)

Prerequisites — 01–21

- [22.01 Define an independent project](chapters/22-capstone.md#2201--define-an-independent-project)
- [22.02 Build and submit evidence](chapters/22-capstone.md#2202--build-and-submit-evidence)
- [22.03 Independent change and final assessment](chapters/22-capstone.md#2203--independent-change-and-final-assessment)

## Evidence milestones

| After chapter | Student can independently show |
| --- | --- |
| 04 | A modified and verified browser program plus a trace separating browser, API and persistence. |
| 08 | A bounded feature tied to evidence, testable acceptance and a justified architecture. |
| 11 | A reproducible local setup, reviewed version history and scoped guidance with real verification. |
| 14 | An accessible CRUD loop and a regression investigated through actual evidence. |
| 18 | A traceable quality and security decision with known limitations. |
| 21 | Versioned release and evidence of an isolated recovery. |
| 22 | Original scope, independent code change, reproducible release and accountable ownership. |
