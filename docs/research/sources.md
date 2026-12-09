# Research sources and chapter decisions

Reviewed 2026-12-09. Lesson references link directly to the relevant source. The table below records which research informed a chapter and what that research changed in its teaching or verification design. The specifications supply the misconception, AI failure, evidence oracle, simulation and external exercise at lesson level.

## Pedagogy and technical scope

CS2023 and SWEBOK supply coverage and dependencies across computing, design, requirements, construction, verification, operations and ethics. CS50 provides an example of reasoning and correctness before large framework abstractions. MDN and Full Stack Open supply web semantics and authentic browser inspection exercises. Full Stack Open assumes more programming background than this course, so the stack integration material comes after an initial browser-only path.

Sentance, Waite and Kallia's PRIMM study used school programming lessons with learners aged 11–14 and evaluated learning and teacher experience. This course adapts the sequence for an independently navigated lifecycle curriculum. The study does not establish outcomes for Source to Ship. No course cohort has been observed. Use a learner pilot to measure task completion, explanation and transfer.

## Chapter research matrix

| Chapter | Source base | Design and verification decision |
| --- | --- | --- |
| 01 | [Harvard CS50 Fall 2026 syllabus](#cs50), [Sentance, Waite & Kallia, Teaching computer programming with PRIMM (2019)](#primm), [MDN JavaScript Guide](#js), [MDN DOM](#dom) | Start from a working file and trace an event before modifying a rule. Transfer from the counter to a one-task page. Check the exact-limit case and unchanged state at overflow. |
| 02 | [ACM/IEEE-CS/AAAI CS2023 knowledge areas](#cs), [OpenAI prompt engineering](#model), [OpenAI Codex AGENTS.md](#codex), [OpenAI Codex approvals and security](#sandbox) | Use deterministic samples for claims and packing rather than implying a live assistant or a universal tokenizer. Separate answer evidence from tool permissions. |
| 03 | [Sentance, Waite & Kallia, Teaching computer programming with PRIMM (2019)](#primm), [MDN JavaScript Guide](#js), [TC39 ECMAScript expression semantics](#jsstd) | Trace values, types and branch selections in a restricted program. Empty data exposes off-by-one errors and all-done distinguishes opposing predicates. Verify actual JavaScript independently. |
| 04 | [MDN Curriculum](#mdn), [University of Helsinki Full Stack Open, Part 0](#fso), [MDN How the web works](#web), [IETF RFC 9110 HTTP Semantics](#http), [PostgreSQL 19 PREPARE](#sql), [MDN localStorage](#storage) | Use networking checkpoints to distinguish no response from HTTP errors. Bind SQL parameters and separate auth/permission. Real DevTools complements the modeled database. |
| 05 | [GOV.UK Service Manual on user needs](#users), [IEEE Computer Society SWEBOK v4.0a](#swe), [Open Source Initiative license list](#license) | Begin with existing workflow and bounded evidence. Keep synthetic interview exhibits separate from actual observation. Budget arithmetic and unresolved permissions get separate verdicts. |
| 06 | [IEEE Computer Society SWEBOK v4.0a](#swe), [W3C WCAG 2.2](#wcag), [MDN constraint validation](#forms) | Teach scope as a feature and quality decision. An acceptance oracle checks both status and unchanged data. Test boundaries prior to writing the code. |
| 07 | [W3C WCAG 2.2](#wcag), [W3C WAI Easy Checks](#wai), [MDN Curriculum](#mdn), [GOV.UK Service Manual on user needs](#users) | Repair semantic control, visible focus, name, responsive overflow and status feedback. Demand a real keyboard walkthrough because a mock fixture cannot establish conformance. |
| 08 | [IEEE Computer Society SWEBOK v4.0a](#swe), [ACM/IEEE-CS/AAAI CS2023 knowledge areas](#cs), [PostgreSQL 19 PREPARE](#sql), [MDN constraint validation](#forms), [Open Source Initiative license list](#license) | Choose minimal architecture from a persistence requirement, document a trust boundary and validate record invariants. Verify licensing and hosting assumptions independently. |
| 09 | [Node.js release lines](#node), [npm CLI v11 npm ci](#npm), [NIST SP 800-218, SSDF 1.1](#nist) | Differentiate directory, executable, lock, configuration and bind failures. Supported runtime guidance is rolling; record installed version and actual run output. |
| 10 | [Pro Git staging and commits](#git), [Git git-revert reference](#revert), [GitHub Skills Introduction to GitHub](#skills), [GitHub pull request reviews](#review) | Use index divergence, conflict, shared-history revert and ignore semantics as distinct observations. Do a real scratch commit and verify history. |
| 11 | [Anthropic Claude Code memory](#claude), [Anthropic Claude Code permissions](#perm), [OpenAI Codex AGENTS.md](#codex), [OpenAI Codex approvals and security](#sandbox), [NIST SP 800-218, SSDF 1.1](#nist) | Separate advisory discovery from tool execution enforcement and review. Show noncompliance and harmless denial. A manual scoped change remains viable. |
| 12 | [IEEE Computer Society SWEBOK v4.0a](#swe), [GitHub pull request reviews](#review), [Pro Git staging and commits](#git), [NIST SP 800-218, SSDF 1.1](#nist) | Tie the baseline to a version and keep changes inside an end-to-end acceptance slice. Report skipped verification and block scope expansion. |
| 13 | [MDN constraint validation](#forms), [MDN DOM](#dom), [MDN Node.textContent](#text), [MDN localStorage](#storage), [University of Helsinki Full Stack Open, Part 0](#fso) | Teach identity and actual renderer state. Empty, corrupt and write-blocked storage need different recovery. Verify CRUD with stable IDs. |
| 14 | [Chrome DevTools JavaScript debugging](#debug), [IEEE Computer Society SWEBOK v4.0a](#swe), [MDN JavaScript Guide](#js), [Vitest Getting Started](#vitest) | Isolate the first divergent value from the initial symptom. Reproduce on deterministic fixtures, then verify the corrected behavior and any refactor. |
| 15 | [GitHub pull request reviews](#review), [Vitest Getting Started](#vitest), [Playwright Best Practices](#play), [Open Source Initiative license list](#license), [W3C WAI Easy Checks](#wai) | Audit the reachable path, assumptions behind tests and ownership of evidence. Discriminate a polished false-success receipt from an actual state change. |
| 16 | [Vitest Getting Started](#vitest), [Playwright Best Practices](#play), [MDN JavaScript Guide](#js), [IEEE Computer Society SWEBOK v4.0a](#swe) | Choose tests by risk coverage, isolate state and use an independent oracle. Require the same check to detect an intentional benign defect and pass with repair. |
| 17 | [IEEE Computer Society SWEBOK v4.0a](#swe), [W3C WAI Easy Checks](#wai), [Google Web Vitals](#vitals), [NIST SP 800-218, SSDF 1.1](#nist) | Trace requirements, sample with documented conditions and define release holds. A lab maximum remains separate from field percentiles. |
| 18 | [NIST SP 800-218, SSDF 1.1](#nist), [OWASP ASVS 5.0.0](#asvs), [IETF RFC 9110 HTTP Semantics](#http), [MDN Node.textContent](#text), [PostgreSQL 19 PREPARE](#sql), [GitHub Actions secure use](#hardening) | Use assets and trust boundaries to drive verified defensive controls. Assess expected denials and no mutation. Record unresolved privacy and dependency concerns. |
| 19 | [Understanding GitHub Actions](#actions), [GitHub Actions secure use](#hardening), [npm CLI v11 npm ci](#npm), [NIST SP 800-218, SSDF 1.1](#nist) | Keep candidate identity across trigger, sequential checks and artifacts. Teach branch enforcement as configuration and avoid giving verify jobs deploy privileges. |
| 20 | [Vercel deployment environments](#vercel), [Vercel Instant Rollback](#rollback), [IETF RFC 1122, §3.2.1.3](#loop), [IETF RFC 1918 private addressing](#lan), [MDN How the web works](#web), [PostgreSQL 19 Backup and Restore](#backup) | Distinguish loopback, private routing, preview and production. Verify exact release and prior compatible artifact. Provider promotion modes differ. |
| 21 | [Google SRE Workbook incident response](#sre), [PostgreSQL 19 Backup and Restore](#backup), [Vercel Instant Rollback](#rollback), [IEEE Computer Society SWEBOK v4.0a](#swe), [NIST SP 800-218, SSDF 1.1](#nist) | Start with a factual incident timeline, then distinguish mitigation, data restoration and explanation. Verify an isolated restore with known IDs. |
| 22 | [Harvard CS50 Fall 2026 syllabus](#cs50), [ACM/IEEE-CS/AAAI CS2023 knowledge areas](#cs), [Sentance, Waite & Kallia, Teaching computer programming with PRIMM (2019)](#primm), [IEEE Computer Society SWEBOK v4.0a](#swe), [NIST SP 800-218, SSDF 1.1](#nist), [Playwright Best Practices](#play) | Independent project and unassisted transfer are separate from guided operation. Verify dossier consistency and apply critical integrity and security veto. |

## Register

Versioned documents below name their edition. Rolling product and framework docs were reviewed by capability, without an installed version claim. For an actual lab, record the installed Node and npm versions, Git version, browser, agent surface and version when used, and test runner versions from the learner environment. Recheck vendor permissions, feature availability and hosting settings before publication.

| Key | Source | Applicable material |
| --- | --- | --- |
| <a id="cs50"></a>cs50 | [Harvard CS50 Fall 2026 syllabus](https://cs50.harvard.edu/college/2026/fall/syllabus/) | Beginner problem decomposition and independent final project |
| <a id="cs"></a>cs | [ACM/IEEE-CS/AAAI CS2023 knowledge areas](https://csed.acm.org/knowledge-areas/) | Computing, HCI, software engineering and ethics breadth |
| <a id="swe"></a>swe | [IEEE Computer Society SWEBOK v4.0a](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) | Requirements, architecture, construction, testing, quality, security and maintenance knowledge areas |
| <a id="mdn"></a>mdn | [MDN Curriculum](https://developer.mozilla.org/en-US/curriculum/) | Ordering and standards for beginner web literacy |
| <a id="primm"></a>primm | [Sentance, Waite & Kallia, Teaching computer programming with PRIMM (2019)](https://primmportal.com/wp-content/uploads/2020/10/teaching-computer-programming-with-primm-a-sociocultural-perspective.pdf) | Predict, Run, Investigate, Modify and Make |
| <a id="js"></a>js | [MDN JavaScript Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide) | Types, control flow, arrays, modules, errors and promises |
| <a id="dom"></a>dom | [MDN DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model) | Document representation and script interaction |
| <a id="http"></a>http | [IETF RFC 9110 HTTP Semantics](https://www.rfc-editor.org/rfc/rfc9110.html) | Method and status semantics, particularly 201, 400, 401, 403, 404, 405 and 500 |
| <a id="sql"></a>sql | [PostgreSQL 19 PREPARE](https://www.postgresql.org/docs/19/sql-prepare.html) | Statement parameters such as $1 |
| <a id="storage"></a>storage | [MDN localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) | Origin, string values, persistence and access exceptions |
| <a id="web"></a>web | [MDN How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works) | URLs, DNS, request and rendering sequence |
| <a id="users"></a>users | [GOV.UK Service Manual on user needs](https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs) | Research actual users and current practices |
| <a id="wcag"></a>wcag | [W3C WCAG 2.2](https://www.w3.org/TR/WCAG22/) | Keyboard, focus, reflow, contrast, status and error criteria |
| <a id="fso"></a>fso | [University of Helsinki Full Stack Open, Part 0](https://fullstackopen.com/en/part0/fundamentals_of_web_apps) | Real DevTools observation and client/server flow |
| <a id="license"></a>license | [Open Source Initiative license list](https://opensource.org/licenses) | License provenance |
| <a id="node"></a>node | [Node.js release lines](https://nodejs.org/en/about/previous-releases) | Choosing a supported release line |
| <a id="npm"></a>npm | [npm CLI v11 npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci) | Clean install and manifest/lock disagreement |
| <a id="git"></a>git | [Pro Git staging and commits](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository) | Index, working tree and snapshots |
| <a id="revert"></a>revert | [Git git-revert reference](https://git-scm.com/docs/git-revert) | New commit for inverse change |
| <a id="skills"></a>skills | [GitHub Skills Introduction to GitHub](https://github.com/skills/introduction-to-github) | Practical branching and PR exercise |
| <a id="claude"></a>claude | [Anthropic Claude Code memory](https://code.claude.com/docs/en/memory) | Advisory project guidance discovery |
| <a id="perm"></a>perm | [Anthropic Claude Code permissions](https://code.claude.com/docs/en/permissions) | Actual action permissions distinct from prompt guidance |
| <a id="codex"></a>codex | [OpenAI Codex AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md) | Agent instruction discovery and scope |
| <a id="sandbox"></a>sandbox | [OpenAI Codex approvals and security](https://learn.chatgpt.com/docs/agent-approvals-security) | Sandbox and approval distinctions |
| <a id="review"></a>review | [GitHub pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews) | Review comments, approval and requested changes |
| <a id="forms"></a>forms | [MDN constraint validation](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Constraint_validation) | Browser field validation and server boundary |
| <a id="debug"></a>debug | [Chrome DevTools JavaScript debugging](https://developer.chrome.com/docs/devtools/javascript) | Breakpoints, call stack and scope inspection |
| <a id="text"></a>text | [MDN Node.textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent) | Plain text assignment versus HTML interpretation |
| <a id="vitest"></a>vitest | [Vitest Getting Started](https://vitest.dev/guide/) | Automated JS tests |
| <a id="play"></a>play | [Playwright Best Practices](https://playwright.dev/docs/best-practices) | User-visible assertions and isolation |
| <a id="nist"></a>nist | [NIST SP 800-218, SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final) | Secure lifecycle and evidence |
| <a id="asvs"></a>asvs | [OWASP ASVS 5.0.0](https://owasp.org/projects/asvs/) | Defensive application checks |
| <a id="wai"></a>wai | [W3C WAI Easy Checks](https://www.w3.org/WAI/test-evaluate/preliminary/) | Limits of preliminary accessibility checks |
| <a id="vitals"></a>vitals | [Google Web Vitals](https://web.dev/articles/vitals) | Field metrics and sample aggregation |
| <a id="actions"></a>actions | [Understanding GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) | Event, workflow, runner, job and step |
| <a id="hardening"></a>hardening | [GitHub Actions secure use](https://docs.github.com/en/actions/reference/security/secure-use) | Least privilege and handling untrusted changes |
| <a id="vercel"></a>vercel | [Vercel deployment environments](https://vercel.com/docs/deployments/environments) | Local/preview/production and promotion modes |
| <a id="rollback"></a>rollback | [Vercel Instant Rollback](https://vercel.com/docs/instant-rollback) | Prior deployment and promotion behavior |
| <a id="loop"></a>loop | [IETF RFC 1122, §3.2.1.3](https://www.rfc-editor.org/info/rfc1122/) | Loopback address semantics |
| <a id="lan"></a>lan | [IETF RFC 1918 private addressing](https://www.rfc-editor.org/info/rfc1918/) | Private address routing boundaries |
| <a id="sre"></a>sre | [Google SRE Workbook incident response](https://sre.google/workbook/incident-response/) | Incident evidence and mitigation roles |
| <a id="backup"></a>backup | [PostgreSQL 19 Backup and Restore](https://www.postgresql.org/docs/19/backup.html) | Distinct backup and restoration methods |
| <a id="jsstd"></a>jsstd | [TC39 ECMAScript expression semantics](https://tc39.es/ecma262/multipage/ecmascript-language-expressions.html) | Addition and conversion semantics |
| <a id="model"></a>model | [OpenAI prompt engineering](https://developers.openai.com/api/docs/guides/prompt-engineering) | Non-deterministic outputs, constraints and evaluation |

The original outline's IEEE topics URL could not be retrieved in research. Chapter references use the IEEE Computer Society's guide PDF, version 4.0a. The hosting lesson uses an instructional approval policy and distinguishes it from site settings. Vercel's reviewed docs state that a preview-to-production promotion can rebuild under production variables, whereas a staged production deployment can be promoted without a rebuild. Version identity and smoke checks remain required when the artifact changes. [Vercel environments](https://vercel.com/docs/deployments/environments)

The [visual contract](../visual-implementation-contract.md) and [reference catalog](../simulation-catalog.md) describe decisions made using the two owner-supplied files. Those artifacts supply layout and interaction examples. Their prototype output is not evidence of real service behavior.

The Chapter 19 example also uses the official action repositories. Tag-to-commit identities for checkout v7.0.1 and setup-node v6.4.0 were checked against their Git remotes on the review date. [Checkout](https://github.com/actions/checkout) · [Setup Node.js](https://github.com/actions/setup-node)
