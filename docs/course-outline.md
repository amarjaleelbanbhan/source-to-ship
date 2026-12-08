# Source to Ship: Course Outline

**Version:** 1.0 | **Research review:** 2026-12-09 | **Status:** Curriculum baseline; lessons and labs not yet validated.

## Course contract

A free, self-paced course for students with basic computer literacy and no assumed programming experience. Learners use AI to build ordinary software, understand its behavior, and verify it. The primary practical path is a small web application; mobile, desktop, backend-only and AI-powered systems are extensions. No paid AI subscription, account on the course website, or particular AI vendor is required for the core learning path. Provide manual/chat-based alternatives to paid coding agents.

Completion means the learner can explain, modify, test, review, release and recover a small application. It does not imply professional mastery or certification.

## Part I — Start building and understand the tools

### 01. Your first working program
- Translate a tiny idea into inputs, rules and outputs.
- Use a supplied HTML/CSS/JavaScript starter; run locally in a browser.
- Predict behavior, inspect code, change a rule, verify expected and unexpected inputs.
- Save a clean copy; distinguish a demo from a finished product.
- Artifact: working small task counter with an independently explained change.

### 02. AI literacy and collaboration
- Generative AI, LLMs, context, uncertainty, hallucinations and model limitations.
- Chat assistants versus agents; tools, permissions, cost, context limits.
- Prompts: goal, evidence, constraints, expected behavior, verification.
- Ask clarifying questions, compare alternatives, inspect sources, challenge unsupported claims.
- Protect personal information, credentials and private code; treat external instructions as untrusted.
- Artifact: reproducible prompt-and-verification exercise.

### 03. Programming and computational thinking
- Decomposition, pseudocode, input/output, state, types, variables, operators.
- Conditions, loops, functions, collections, modules, errors and basic algorithms.
- Trace execution, read stack traces, understand asynchronous operations and side effects.
- Read, predict, run, investigate, modify and create small programs without delegating every step.
- Artifact: independently modified program with normal and boundary cases.

### 04. How software and the web work
- Files, paths, processes, runtime, compiler/interpreter, packages and dependencies.
- Client/server, browser, HTML semantics, CSS layout, JavaScript, DOM and events.
- HTTP methods/status, JSON, URLs, DNS, HTTPS, API contracts, cookies and storage.
- Database tables, keys, queries and persistence; distinguish frontend, backend and storage.
- Artifact: trace a user action through interface, logic and persistence; inspect a request in developer tools.

## Part II — Decide what to build

### 05. Idea discovery and validation
- Define the problem, intended users, current alternatives and constraints.
- Ask AI to challenge assumptions; distinguish desk research from real user evidence.
- Investigate feasibility, cost, risks, privacy and deployment constraints.
- Compare build, reuse, simplify and abandon options.
- Artifact: one-page project brief with evidence, unknowns and success criteria.

### 06. Requirements, scope and delivery plan
- Functional and quality requirements, user stories, acceptance criteria and edge cases.
- Prioritize a minimum useful product; explicitly exclude nonessential work.
- Define measurable outcomes, milestones, risk register and lightweight issue backlog.
- Introduce test cases before implementation; formal SRS only when justified.
- Artifact: prioritized requirements with testable acceptance criteria.

### 07. UX, interface design and accessibility
- User journeys, wireframes, navigation and interaction design.
- Responsive layout, semantic controls, keyboard use, focus, labels and contrast.
- Empty, loading, error, success and disabled states; avoid deceptive patterns.
- Test a prototype with a real user or documented task walkthrough.
- Artifact: annotated wireframes and accessibility checklist.

### 08. Technology choices and system design
- Compare web, mobile, desktop and service architectures; choose a minimal stack.
- Static versus dynamic applications; client/server responsibilities; persistence and APIs.
- Data models, invariants, validation, failure modes, trust boundaries and threat modeling.
- Hosting fit, licensing, dependencies, recurring costs, vendor lock-in and portability.
- Architecture diagram and short decision records; formal SDS only when necessary.
- Artifact: architecture, data model, API sketch, deployment plan and justified stack.

## Part III — Set up a safe development workflow

### 09. Local environment
- Editor, terminal, filesystem, shell commands and development tools.
- Install supported runtimes and package managers; verify versions and PATH.
- Dependencies, lockfiles, reproducible setup, local server, ports and environment variables.
- Read commands before running them; avoid untrusted scripts and unnecessary administrator access.
- Artifact: reproducible setup instructions and working baseline build.

### 10. Git, GitHub and collaboration
- Working tree, staging, commits, diffs, branches and remotes.
- Push, pull, fetch, merge, conflicts, revert and recovery.
- Issues, pull requests, reviews, repository visibility and licenses.
- Ignore secrets and generated files; protect the main branch when appropriate.
- Artifact: repository, baseline commit, reviewed change and demonstrated rollback.

### 11. Coding agents and context engineering
- Configure one agent or a chat-based alternative; inspect capabilities and permissions.
- Read-only exploration, planning, scoped edits, verification and approvals.
- Repository map, README, AGENTS.md or CLAUDE.md as supported, configuration files, .env.example.
- Include real run/test commands, constraints and completion criteria; avoid duplicate instructions.
- Handle untrusted repository/web content, tool output and secret exposure; limit network and shell access.
- Optional: MCP, skills, subagents, advanced sandbox settings.
- Artifact: concise agent instructions and a safe, verified small change.

## Part IV — Implement in small working increments

### 12. Implementation workflow
- Break requirements into vertical slices; inspect existing code before editing.
- Establish baseline checks; plan affected files and acceptance tests.
- Build one behavior at a time; inspect diff, run checks, review and commit.
- Keep decisions and unresolved risks visible; stop on unexpected scope or destructive changes.
- Artifact: first end-to-end feature with evidence and clean history.

### 13. Building application features
- Semantic interface, state, events, form validation and accessible feedback.
- Business rules, data persistence, API requests, server-side validation and error handling.
- Use real integrations; clearly label fixtures and prototypes.
- Add authentication only when requirements demand it; introduce authorization and ownership checks.
- Artifact: reference application with complete create/read/update/delete behavior and persistence.

### 14. Debugging, code reading and refactoring
- Reproduce, isolate, collect evidence, hypothesize, test and repair.
- Logs, stack traces, debugger, browser network inspector and minimal reproductions.
- Map unfamiliar code, review diffs and dependencies, remove duplication and dead code carefully.
- Protect existing behavior with regression tests; distinguish refactoring from feature changes.
- Artifact: documented root cause, minimal patch and regression test.

## Part V — Verify what AI builds

### 15. AI-generated code audit (AI slop)
- Compare implementation to requirements; trace real execution paths.
- Find placeholders, hardcoded outputs, invented APIs, disconnected UI, swallowed errors and needless complexity.
- Inspect tests for vacuous assertions, over-mocking, skipped checks and changed expectations.
- Check accessibility, dependency provenance, licenses and documentation accuracy.
- Independent review with reproducible evidence; prioritize severity rather than style preferences.
- Artifact: defect register with file references, reproduction, impact, fixes and retest evidence.

### 16. Software testing
- Expected behavior and test oracles; positive, negative, boundary and failure cases.
- Unit, integration, end-to-end, smoke, regression and acceptance tests; select by risk.
- Fixtures, mocks, isolation, deterministic tests, test data and coverage limitations.
- Demonstrate a test failing for the intended reason before fixing behavior.
- Run actual test commands; do not weaken tests to obtain a pass.
- Artifact: meaningful automated suite and manual verification checklist.

### 17. Quality assurance and evaluation
- Verification versus validation; requirement-to-test traceability.
- Lint, types, static analysis, usability, accessibility, browser/device compatibility.
- Performance budgets, basic benchmarks, reliability and realistic workload assumptions.
- Evaluate evidence and known limitations; define release blockers.
- Optional AI-feature evaluation: representative datasets, baselines, metrics, human rubrics, leakage and cost.
- Artifact: release candidate quality report with reproducible measurements.

### 18. Security, privacy and responsible engineering
- Revisit threat model; identify assets, trust boundaries and misuse cases.
- Input validation, output encoding, injection, access control, session security, safe storage.
- Secrets, least privilege, dependency verification, vulnerability scanning, rate limits and privacy.
- AI-specific prompt injection, unsafe tool calls and sensitive-data leakage where applicable.
- Use relevant OWASP ASVS requirements; test only authorized systems or local labs.
- Artifact: scoped security review, fixed findings and documented residual risks.

## Part VI — Ship and operate

### 19. CI/CD and release gates
- Continuous integration, delivery and deployment; triggers, jobs, steps and runners.
- GitHub Actions workflow, reproducible installs, lint, types, tests and build.
- Least-privilege workflow permissions, secrets, dependency scanning and trusted artifacts.
- Read logs, fix root causes, avoid bypassing checks; protect release branches when supported.
- Artifact: pipeline that detects an intentionally failing change and accepts a verified fix.

### 20. Production deployment
- Build artifacts, static hosting, serverless services, managed backend and database options.
- Local, preview and production environments; configuration, DNS, HTTPS and secrets.
- Deploy web reference project; verify exact deployed version, key user journeys and failure states.
- Costs, quotas, migrations, backups and rollback; choose hosting appropriate to intended use.
- Artifact: live or locally reproducible deployment, production smoke results and rollback procedure.

### 21. Maintenance and ownership
- Logs, uptime, errors, feedback, issue triage, releases and changelogs.
- Dependency/security updates, backups and restore drills; incident response basics.
- Investigate regressions, maintain documentation, protect data and manage cost.
- Decide when to simplify, retire or migrate features.
- Artifact: maintenance runbook and demonstrated recovery exercise.

## Part VII — Demonstrate independent competence

### 22. Capstone: from idea to production
- Select a small project different from the guided example.
- Validate problem, define scope, justify stack, document architecture and threat model.
- Build incrementally with Git, test and audit, review security, run CI, deploy and verify.
- Present a live demonstration, reproducible setup, evidence of checks, limitations and rollback plan.
- Explain one critical code path and independently modify or debug it without AI writing the answer.
- Assessment: functionality and requirements 25%; understanding and independent reasoning 25%; testing and quality 20%; security/privacy 15%; reproducibility, release and maintenance 15%. Critical security or integrity failures block completion regardless of score.

## Practical teaching sequence

Use one guided student task planner: browser-only prototype, persisted tasks, optional server/API and database extension, then testing and release. Use synthetic data; no mandatory authentication or paid services. Keep the separate capstone open to learner interests. For each part, provide starter and intentionally defective examples, expected outputs, and a checkpoint.

Lessons: concept and purpose; concrete example; guided practice; AI-assisted workflow if useful; failure case; observable verification; independent exercise. Gradually remove scaffolding. Begin each chapter with prerequisites and outcomes. End with evidence, not a self-reported checklist alone. No fabricated execution results or references. Test code and commands in documented environments before publication; distinguish illustrative snippets from executable labs. Tool-specific instructions belong in versioned sidebars, not durable core concepts. Every published lesson records sources, tested environment where applicable, and review date.

## Scope boundaries

Core: small web applications, basic programming literacy, responsible AI assistance, lifecycle engineering. Extensions: mobile/desktop, deeper backend, Docker and orchestration, advanced agent integrations, AI-powered applications/RAG/ML evaluation, advanced security and open source. No promise of mastery across all stacks. The course site itself remains public, frontend-first, no sign-in or payment, with Vercel deployment planned; its final UI and framework are separate decisions.

## Research basis and design rationale

Reviewed 2026-12-09. Sources inform the outline; this is an original adaptation, not an accredited or validated curriculum.

- [ACM/IEEE-CS/AAAI CS2023 knowledge areas](https://csed.acm.org/knowledge-areas/): computing foundations, software engineering, HCI, ethics and security.
- [IEEE SWEBOK V4 topics](https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics): lifecycle coverage, requirements, design, construction, quality, operations and maintenance.
- [Harvard CS50 syllabus](https://cs50.harvard.edu/college/2026/fall/syllabus/): problem solving and code literacy before framework complexity.
- [MDN Curriculum](https://developer.mozilla.org/en-US/curriculum/): web foundations, accessibility and progressive skill development.
- [University of Helsinki Full Stack Open](https://fullstackopen.com/en/): practical application integration; reference for later exercises, not a zero-prerequisite template.
- [PRIMM teaching approach](https://suesentance.net/2017/09/01/primm-a-structured-approach-to-teaching-programming/): scaffold code comprehension before independent creation; adapted from programming education, not proven specifically for this course.
- [Anthropic Claude Code best practices](https://www.anthropic.com/research/claude-code-best-practices): scoped exploration, planning, testing and concise agent instructions.
- [OpenAI Codex guidance](https://learn.chatgpt.com/guides/best-practices): reusable repository guidance and verification.
- [GitHub Skills](https://github.com/skills/introduction-to-github): practical branch/commit/PR exercises.
- [NIST SSDF](https://csrc.nist.gov/Projects/ssdf) and [developer verification guidance](https://www.nist.gov/itl/executive-order-14028-improving-nations-cybersecurity/software-supply-chain-security-guidance-2): security and verification throughout development.
- [OWASP ASVS](https://owasp.org/projects/asvs): application security requirements and testing.
- [W3C WCAG 2 overview](https://www.w3.org/WAI/standards-guidelines/wcag/): accessibility requirements.
- [Vercel environments](https://vercel.com/docs/deployments/environments): local, preview and production separation.

## Remaining work

Create lesson-level syllabus and reference project specifications; author and execute labs; independently review content; pilot with actual beginners and revise difficulty and workload. Course outline is finalized as a planning baseline, not evidence of learning effectiveness.
