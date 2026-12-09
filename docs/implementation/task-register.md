# Implementation task register

Case identifiers use the lesson ID and one-based row number in the specification. Verified means the mode has a model check and its default path ran in the full Chromium sweep. The suites group related rows and check selected alternate paths. Human acceptance and remaining limitations are in [known issues](known-issues.md).

| Task | Lesson specification | Scenario rows | Model suite | Status |
| --- | --- | ---: | --- | --- |
| STS-01.01 | [Input, rule, output](../chapters/01-first-working-program.md#0101--input-rule-output) | 3 | [extended](../../tests/unit/extended.test.ts) | Verified |
| STS-01.02 | [Read a working program](../chapters/01-first-working-program.md#0102--read-a-working-program) | 3 | [extended](../../tests/unit/extended.test.ts) | Verified |
| STS-01.03 | [Modify and verify](../chapters/01-first-working-program.md#0103--modify-and-verify) | 3 | [extended](../../tests/unit/extended.test.ts) | Verified |
| STS-01.04 | [Make a tiny task list](../chapters/01-first-working-program.md#0104--make-a-tiny-task-list) | 3 | [extended](../../tests/unit/extended.test.ts) | Verified |
| STS-02.01 | [What an LLM does](../chapters/02-ai-literacy.md#0201--what-an-llm-does) | 3 | [foundations](../../tests/unit/foundations.test.ts) | Verified |
| STS-02.02 | [Context and limitations](../chapters/02-ai-literacy.md#0202--context-and-limitations) | 3 | [foundations](../../tests/unit/foundations.test.ts) | Verified |
| STS-02.03 | [Prompt construction](../chapters/02-ai-literacy.md#0203--prompt-construction) | 3 | [foundations](../../tests/unit/foundations.test.ts) | Verified |
| STS-02.04 | [Chat versus agent](../chapters/02-ai-literacy.md#0204--chat-versus-agent) | 4 | [foundations](../../tests/unit/foundations.test.ts) | Verified |
| STS-02.05 | [Check claims](../chapters/02-ai-literacy.md#0205--check-claims) | 3 | [foundations](../../tests/unit/foundations.test.ts) | Verified |
| STS-03.01 | [Types and variables](../chapters/03-programming-thinking.md#0301--types-and-variables) | 3 | [foundations](../../tests/unit/foundations.test.ts) | Verified |
| STS-03.02 | [Conditions](../chapters/03-programming-thinking.md#0302--conditions) | 3 | [foundations](../../tests/unit/foundations.test.ts) | Verified |
| STS-03.03 | [Loops and collections](../chapters/03-programming-thinking.md#0303--loops-and-collections) | 4 | [foundations](../../tests/unit/foundations.test.ts) | Verified |
| STS-03.04 | [Functions and modules](../chapters/03-programming-thinking.md#0304--functions-and-modules) | 4 | [foundations](../../tests/unit/foundations.test.ts) | Verified |
| STS-03.05 | [Async and errors](../chapters/03-programming-thinking.md#0305--async-and-errors) | 3 | [foundations](../../tests/unit/foundations.test.ts) | Verified |
| STS-03.06 | [Independent modification](../chapters/03-programming-thinking.md#0306--independent-modification) | 5 | [foundations](../../tests/unit/foundations.test.ts) | Verified |
| STS-04.01 | [Files, runtime and dependencies](../chapters/04-software-web.md#0401--files-runtime-and-dependencies) | 3 | [extended](../../tests/unit/extended.test.ts) | Verified |
| STS-04.02 | [Browser and web](../chapters/04-software-web.md#0402--browser-and-web) | 4 | [extended](../../tests/unit/extended.test.ts) | Verified |
| STS-04.03 | [HTTP and API contracts](../chapters/04-software-web.md#0403--http-and-api-contracts) | 4 | [extended](../../tests/unit/extended.test.ts) | Verified |
| STS-04.04 | [Authentication and SQL](../chapters/04-software-web.md#0404--authentication-and-sql) | 6 | [extended](../../tests/unit/extended.test.ts) | Verified |
| STS-04.05 | [Persistence](../chapters/04-software-web.md#0405--persistence) | 4 | [extended](../../tests/unit/extended.test.ts) | Verified |
| STS-05.01 | [Problem and audience](../chapters/05-idea-validation.md#0501--problem-and-audience) | 3 | [planning](../../tests/unit/planning.test.ts) | Verified |
| STS-05.02 | [Alternatives and evidence](../chapters/05-idea-validation.md#0502--alternatives-and-evidence) | 4 | [planning](../../tests/unit/planning.test.ts) | Verified |
| STS-05.03 | [Feasibility](../chapters/05-idea-validation.md#0503--feasibility) | 5 | [planning](../../tests/unit/planning.test.ts) | Verified |
| STS-05.04 | [Decide and refine](../chapters/05-idea-validation.md#0504--decide-and-refine) | 3 | [planning](../../tests/unit/planning.test.ts) | Verified |
| STS-06.01 | [Observable requirements](../chapters/06-requirements.md#0601--observable-requirements) | 3 | [planning](../../tests/unit/planning.test.ts) | Verified |
| STS-06.02 | [Cut scope and sequence](../chapters/06-requirements.md#0602--cut-scope-and-sequence) | 4 | [planning](../../tests/unit/planning.test.ts) | Verified |
| STS-06.03 | [Acceptance before code](../chapters/06-requirements.md#0603--acceptance-before-code) | 4 | [planning](../../tests/unit/planning.test.ts) | Verified |
| STS-07.01 | [User journey and wireframe](../chapters/07-ux-accessibility.md#0701--user-journey-and-wireframe) | 3 | [planning](../../tests/unit/planning.test.ts) | Verified |
| STS-07.02 | [Keyboard, labels and reflow](../chapters/07-ux-accessibility.md#0702--keyboard-labels-and-reflow) | 3 | [planning](../../tests/unit/planning.test.ts) | Verified |
| STS-07.03 | [Saving, errors and feedback](../chapters/07-ux-accessibility.md#0703--saving-errors-and-feedback) | 4 | [planning](../../tests/unit/planning.test.ts) | Verified |
| STS-08.01 | [Choose system boundaries](../chapters/08-system-design.md#0801--choose-system-boundaries) | 4 | [planning](../../tests/unit/planning.test.ts) | Verified |
| STS-08.02 | [Data model and invariants](../chapters/08-system-design.md#0802--data-model-and-invariants) | 5 | [planning](../../tests/unit/planning.test.ts) | Verified |
| STS-08.03 | [Trade-offs and trust boundaries](../chapters/08-system-design.md#0803--trade-offs-and-trust-boundaries) | 4 | [planning](../../tests/unit/planning.test.ts) | Verified |
| STS-09.01 | [Terminal, path and version](../chapters/09-development-environment.md#0901--terminal-path-and-version) | 3 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-09.02 | [Lockfile and reproducible install](../chapters/09-development-environment.md#0902--lockfile-and-reproducible-install) | 4 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-09.03 | [Ports and configuration](../chapters/09-development-environment.md#0903--ports-and-configuration) | 4 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-10.01 | [Working tree, stage and commit](../chapters/10-git-github.md#1001--working-tree-stage-and-commit) | 3 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-10.02 | [Branches, remotes and review](../chapters/10-git-github.md#1002--branches-remotes-and-review) | 4 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-10.03 | [Revert and repository hygiene](../chapters/10-git-github.md#1003--revert-and-repository-hygiene) | 4 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-11.01 | [Repository map and instructions](../chapters/11-ai-agents.md#1101--repository-map-and-instructions) | 4 | [extended](../../tests/unit/extended.test.ts) | Verified |
| STS-11.02 | [Guidance versus enforcement](../chapters/11-ai-agents.md#1102--guidance-versus-enforcement) | 4 | [extended](../../tests/unit/extended.test.ts) | Verified |
| STS-11.03 | [Untrusted material and approvals](../chapters/11-ai-agents.md#1103--untrusted-material-and-approvals) | 4 | [extended](../../tests/unit/extended.test.ts) | Verified |
| STS-12.01 | [Baseline and vertical slice](../chapters/12-implementation.md#1201--baseline-and-vertical-slice) | 3 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-12.02 | [Review, test and stop](../chapters/12-implementation.md#1202--review-test-and-stop) | 3 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-12.03 | [Evidence and commit handoff](../chapters/12-implementation.md#1203--evidence-and-commit-handoff) | 3 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-13.01 | [Create and read real state](../chapters/13-application-features.md#1301--create-and-read-real-state) | 4 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-13.02 | [Edit, complete and delete](../chapters/13-application-features.md#1302--edit-complete-and-delete) | 5 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-13.03 | [Persistence, schema and failure](../chapters/13-application-features.md#1303--persistence-schema-and-failure) | 4 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-14.01 | [Reproduce and isolate](../chapters/14-debugging.md#1401--reproduce-and-isolate) | 3 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-14.02 | [Read traces and test a hypothesis](../chapters/14-debugging.md#1402--read-traces-and-test-a-hypothesis) | 3 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-14.03 | [Refactor under a regression check](../chapters/14-debugging.md#1403--refactor-under-a-regression-check) | 3 | [engineering](../../tests/unit/engineering.test.ts) | Verified |
| STS-15.01 | [Trace the real path](../chapters/15-ai-slop.md#1501--trace-the-real-path) | 4 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-15.02 | [Tests that prove too little](../chapters/15-ai-slop.md#1502--tests-that-prove-too-little) | 3 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-15.03 | [Evidence, provenance and priority](../chapters/15-ai-slop.md#1503--evidence-provenance-and-priority) | 4 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-16.01 | [Oracles and boundaries](../chapters/16-testing.md#1601--oracles-and-boundaries) | 5 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-16.02 | [Choose a test level](../chapters/16-testing.md#1602--choose-a-test-level) | 5 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-16.03 | [Red, green and isolation](../chapters/16-testing.md#1603--red-green-and-isolation) | 3 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-17.01 | [Trace requirements to evidence](../chapters/17-evaluation.md#1701--trace-requirements-to-evidence) | 4 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-17.02 | [Performance and representative evaluation](../chapters/17-evaluation.md#1702--performance-and-representative-evaluation) | 3 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-17.03 | [Release decision and limitations](../chapters/17-evaluation.md#1703--release-decision-and-limitations) | 5 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-18.01 | [Assets, identity and authorization](../chapters/18-security.md#1801--assets-identity-and-authorization) | 3 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-18.02 | [Safe data handling](../chapters/18-security.md#1802--safe-data-handling) | 3 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-18.03 | [Secrets, dependencies and residual risk](../chapters/18-security.md#1803--secrets-dependencies-and-residual-risk) | 5 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-19.01 | [Triggers, runners and reproducibility](../chapters/19-ci-cd.md#1901--triggers-runners-and-reproducibility) | 3 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-19.02 | [Fail-closed gates](../chapters/19-ci-cd.md#1902--fail-closed-gates) | 5 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-19.03 | [Workflow trust and release handoff](../chapters/19-ci-cd.md#1903--workflow-trust-and-release-handoff) | 5 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-20.01 | [Loopback, LAN and public reach](../chapters/20-deployment.md#2001--loopback-lan-and-public-reach) | 6 | [trace](../../tests/unit/trace.test.ts) | Verified |
| STS-20.02 | [Build, preview and production](../chapters/20-deployment.md#2002--build-preview-and-production) | 6 | [trace](../../tests/unit/trace.test.ts) | Verified |
| STS-20.03 | [External smoke and rollback](../chapters/20-deployment.md#2003--external-smoke-and-rollback) | 4 | [trace](../../tests/unit/trace.test.ts) | Verified |
| STS-21.01 | [Investigate a release incident](../chapters/21-maintenance.md#2101--investigate-a-release-incident) | 3 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-21.02 | [Restore and verify](../chapters/21-maintenance.md#2102--restore-and-verify) | 4 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-21.03 | [Own, update or retire](../chapters/21-maintenance.md#2103--own-update-or-retire) | 5 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-22.01 | [Define an independent project](../chapters/22-capstone.md#2201--define-an-independent-project) | 3 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-22.02 | [Build and submit evidence](../chapters/22-capstone.md#2202--build-and-submit-evidence) | 5 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
| STS-22.03 | [Independent change and final assessment](../chapters/22-capstone.md#2203--independent-change-and-final-assessment) | 4 | [quality-and-release](../../tests/unit/quality-and-release.test.ts) | Verified |
