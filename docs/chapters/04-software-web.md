# 04. How software and the web work

Status: implementation-ready syllabus draft; simulations/labs not executed. Review date: 2026-12-09.
Prerequisites: 01–03. Guided project: Student Task Planner.

## Learning outcome
Predict status and row count for valid, invalid, forbidden and failed requests.

## Visual stage
**Micro-caption:** A request crosses layers; the server decides whether a write is allowed.

Preserve prototype Browser → API → SQL ledger, paper ticket rail, auth stamp, SQL blocker, response return rail; add DOM event and DNS lesson modes.

Initial model: rows=[{id:1,title:Setup repo},{id:2,title:Read docs}], nextId=3, token=valid, ownerAllowed=true, dbUp=true, title=Write tests; busy=false.

Apply [shared implementation contract](../visual-implementation-contract.md). Each lesson is a mode of this bench; retain controls, live readout and raw evidence drawer. Reset returns to initial model. Use explicit SIMULATION label for modeled operations.

## Lesson sequence and behavior
### 04.01 — Files, runtime and dependencies
- Learner action: Connect file cards to runtime.
- Transition and visual feedback: HTML/CSS/JS render browser fixture; missing JS produces visible inert button.
- Acceptance fixture: Remove JS -> button no behavior; restore -> works.
- Inspect / teaching notes: Explain process, compiler/interpreter, libraries/frameworks.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 04.02 — Browser and web
- Learner action: Send GET page ticket.
- Transition and visual feedback: Resolve illustrative DNS, establish HTTPS, request resource, render HTML/CSS then run JS.
- Acceptance fixture: DNS fail -> no HTTP status; missing path ->404.
- Inspect / teaching notes: URL, DNS, HTTP, TLS are distinct; latency is illustrative.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 04.03 — HTTP and API contracts
- Learner action: Choose method/path and payload; send.
- Transition and visual feedback: GET /api/tasks returns 200 list; POST follows validation; unknown route 404.
- Acceptance fixture: GET never inserts; POST valid ->201.
- Inspect / teaching notes: Request method, headers, JSON body, response status.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 04.04 — Authentication and SQL
- Learner action: Toggle token, ownership, database; send POST.
- Transition and visual feedback: Snapshot inputs; 401 invalid token, 403 forbidden, 400 blank/too long, 500 db down; success append once then 201.
- Acceptance fixture: Initial rows 2; valid title ->3; invalid token ->3; blank ->3; db down ->3.
- Inspect / teaching notes: Auth does not prove authorization; SQL template INSERT INTO tasks(title) VALUES ($1) with separate parameters. No SQL on blocked cases.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 04.05 — Persistence
- Learner action: Choose memory/localStorage/database and reload fixture.
- Transition and visual feedback: Memory resets; localStorage survives same-origin reload; modeled database independent of browser.
- Acceptance fixture: Clear browser storage -> local removed; server fixture unchanged.
- Inspect / teaching notes: Cookies and storage differ; localStorage not a secure secret vault.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

## Inspect actual rule & prompt
Copyable prompt:
> Trace one API request through the actual source files, including validation, auth, database call and error handling. Do not change code. Identify evidence and unknowns.

## Independent exercise and completion
Deliverable: Trace a request from browser event to persistence and response. Evidence: Predict status and row count for valid, invalid, forbidden and failed requests. Include actual outputs or screenshots for external work, not simulated proof. Common mistakes drawer contrasts each acceptance failure with the corrected behavior; no fabricated success.

## Sources
- https://developer.mozilla.org/en-US/curriculum/
- https://owasp.org/projects/asvs
