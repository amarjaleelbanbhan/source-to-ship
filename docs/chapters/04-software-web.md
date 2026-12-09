# 04. How Software and the Web Work

- **Prerequisites:** 01–03
- **Required prior knowledge:** Trace a browser event and an asynchronous success or failure
- **Difficulty and estimated duration:** Beginner · 105 minutes, including practice
- **Practical deliverable:** A DevTools request trace and a separate annotated teaching trace of a write attempt
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 04.01 Identify the effects of removing CSS or a JavaScript source while leaving the HTML button.
- 04.02 Distinguish a name lookup failure, transport failure and HTTP response.
- 04.03 Predict which client actions read records, create a record or hit an unsupported route.
- 04.04 Predict the first rejected gate and verify exactly one appended row for each successful request.
- 04.05 Distinguish in-memory state, same-origin browser storage and a modeled server store.

## Workbench

Browser → API → SQL Ledger on the solid outgoing rail. A dashed rail returns responses. Reuse authentic prototype tickets, plunger and ledger. Put environment and storage modes in the same three-station frame.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md) to modeled behavior. The station names describe domain states and event order. The [lesson redesign register](../implementation/lesson-redesign-register.md) records learner-facing compositions. Any interaction must be legible and keyboard-operable without motion.

### 04.01 — Files, runtime and dependencies

**Teaching sequence.** Start with one HTML button and a visible task count. Switching off CSS changes the sample appearance without changing its behavior. Switching off JavaScript leaves the same button reachable but its click no longer changes the count. Use the trace exercise to inspect those two differences.

**Stage caption.** “Follow the files that give a button meaning.”

**Objective.** Identify the effects of removing CSS or a JavaScript source while leaving the HTML button.

**Inspection drawer.** HTML defines the document, CSS styles its layout, and JavaScript runs in a runtime such as a browser. The DOM is the browser's representation of the document. A process is a running instance of a program. Compilers translate code and interpreters execute instructions from representations of code. Real engines can use both techniques. Libraries supply code a program calls. A framework can set the structure of the application.

**Controls and state.** Keep HTML fixed. Controls CSS present/absent and JS present/absent. Load draws labeled button and outputs styles. Press Add increments count if JS present. Changing file switches requires Load to take effect; Load resets count.

**Reset state.** CSS and JS present; unloaded; count 0.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Both present, Load then Add | Document built → CSS applied → Handler registered; then Click → Count: 1 |
| JS absent | Document built → CSS applied → No handler; then Click → Count: 0 |
| CSS absent and JS present | Document built → Default styles → Handler registered; then Click → Count: 1 |

**Defect and repair.** The button label remains present after a JS load failure. The top-level render is weak evidence of working behavior. Press the button and inspect its output.

**AI drawer.**

> Map each file in this small page to one browser responsibility. Identify anything that depends on a package.

Send file names and source snippets. Verify by toggling a file in a copy. Run the first diagnosis yourself.

**Independent practice.** Move the starter script into a separate local .js file and link it with a script src placed after the button. Break the path in your copy then correct it.

**Completion evidence.** Observe missing behavior and successful recovery in the workbench and compare real console output. Record the local submission as **External practice · self-attested**.

**References.** [MDN Curriculum](https://developer.mozilla.org/en-US/curriculum/) · [MDN DOM](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model) · [Full Stack Open](https://fullstackopen.com/en/part0/fundamentals_of_web_apps)

### 04.02 — Browser and web

**Teaching sequence.** Begin with one request and response. Link to 04.01 for the HTML, CSS and JavaScript layers. Then vary DNS, HTTPS and the resource path. Show a task list for a successful response, the server’s error page for a missing resource, and a browser connection message without an HTTP response for failed DNS or HTTPS.

**Stage caption.** “A page request needs an address and a connection first.”

**Objective.** Distinguish a name lookup failure, transport failure and HTTP response.

**Inspection drawer.** The URL identifies a scheme, host and resource path among other parts. DNS can resolve a hostname to an address. For this fresh HTTPS connection the browser then establishes secure transport before it can send the HTTP request. An HTTP status exists only once a response arrives. Real browsers can reuse cached names and connections.

**Controls and state.** Controls DNS resolved/failed, HTTPS ready/failed and route / or /missing for fictional https://planner.example. Send GET visits DNS, transport, host and renderer, cutting off at first failure. The fixture models a fresh connection.

**Reset state.** DNS resolved, HTTPS ready, route /; receipt —.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Default | Name resolved → HTTPS connected → GET / → HTTP 200 → Page rendered |
| DNS failed | Name lookup failed → No HTTP response |
| HTTPS failed with DNS resolved | Name resolved → HTTPS connection failed → No HTTP response |
| /missing and connection succeeds | Name resolved → HTTPS connected → GET /missing → HTTP 404 → Missing page |

**Defect and repair.** An error banner calls failed name lookup a 404. A server supplies 404 after receiving a request for a missing resource. Compare the last visited station.

**AI drawer.**

> Draw the dependency order for a fresh HTTPS page request. For each failure name the evidence I can inspect in the browser.

Supply the illustrative URL and failure scenarios. Verify against the MDN sequence and real DevTools. Do the first classification independently.

**Independent practice.** Open the Network pane, reload a public static documentation page and record the actual request URL, method and status for its document. Avoid recording private headers.

**Completion evidence.** Classify each workbench failure and submit a redacted request record. Record the local submission as **External practice · self-attested**.

**References.** [MDN How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works) · [Full Stack Open](https://fullstackopen.com/en/part0/fundamentals_of_web_apps)

### 04.03 — HTTP and API contracts

**Stage caption.** “The method and path tell the API what was requested.”

**Objective.** Predict which client actions read records, create a record or hit an unsupported route.

**Inspection drawer.** HTTP carries methods, headers, optional content and responses. JSON represents structured values. This API accepts GET and POST at /api/tasks. GET reads the current rows. POST calls the full state machine in 04.04 with authentication, permission and database availability fixed to yes here. A valid title is a JSON string with 1–80 Unicode code points after trim.

**Controls and state.** Select GET/POST/PUT and /api/tasks or /api/other. Title is editable text for POST. Route first, method second. Unsupported method returns 405 and Allow: GET, POST. On GET, receipt body is JSON array. On POST, use the exact 04.04 response and trace. No real transport.

**Reset state.** Two rows from 04.04; GET /api/tasks; title Write tests; last response —.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| GET /api/tasks | Route found → Read ledger → HTTP 200 → Rows: 2 |
| POST /api/tasks, Write tests | POST /api/tasks → Identity verified → Create allowed → Title accepted → Committed #3 → HTTP 201 Created → Rows: 3 |
| GET /api/other | Route missing → HTTP 404 → Rows unchanged |
| PUT /api/tasks | Method unsupported → HTTP 405, Allow: GET, POST → Rows unchanged |

**Defect and repair.** A read handler inserts a starter row on every load. Repeat GET and compare ledger before and after. Keep seed initialization outside the read operation.

**AI drawer.**

> Construct a table of GET and POST for this route and name the possible row effects. Include the unsupported method.

Share route definitions and examples. Compare 405 details against RFC 9110 and run the stage first.

**Independent practice.** Open Network on a project you control and classify one request. If your app is static, classify the initial document GET and write a proposed JSON receipt for the optional API.

**Completion evidence.** Show repeat GET with identical app state and distinguish hypothetical POST from the actual observed request. Record the local submission as **External practice · self-attested**.

**References.** [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html) · [Full Stack Open](https://fullstackopen.com/en/part0/fundamentals_of_web_apps)

### 04.04 — Authentication and SQL

**Stage caption.** “The write crosses separate identity, permission and validation gates.”

**Objective.** Predict the first rejected gate and verify exactly one appended row for each successful request.

**Inspection drawer.** Authentication establishes the request's identity. Authorization checks that identity's permission to create tasks. Validation checks input against the title rule. Use PostgreSQL parameters to keep data separate from SQL statement text. A write becomes visible when committed. This browser simulation models outcomes and performs zero actual HTTP requests, JWT checks or PostgreSQL transactions.

**Controls and state.** Controls Token Valid/Invalid, Create permission Allowed/Forbidden, Database Available/Unavailable and editable Title. Send POST snapshots all four and uses fixed path /api/tasks. States Browser → Authenticate → Authorize → Validate → SQL commit → Return → Idle. Failures branch straight to Return. Until Return settles, keep the previous Last response. Rows and nextId change atomically at successful commit only. See receipt and raw-output rules below.

**Reset state.** Rows [{id:1,title:'Setup repo'},{id:2,title:'Read docs'}]; nextId=3; Valid, Allowed, Available; title Write tests; Last response —.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Default | POST /api/tasks → Identity verified → Create allowed → Title accepted → Committed #3 → HTTP 201 Created → Rows: 3 |
| Invalid token plus forbidden and empty | POST /api/tasks → Authentication failed → HTTP 401 Unauthorized → Rows: 2 |
| Valid and forbidden with blank title | POST /api/tasks → Identity verified → Create denied → HTTP 403 Forbidden → Rows: 2 |
| Valid and allowed with spaces only or 81 code points | POST /api/tasks → Identity verified → Create allowed → Invalid title → HTTP 400 Bad Request → Rows: 2 |
| Valid and allowed, database unavailable | POST /api/tasks → Identity verified → Create allowed → Title accepted → Database unavailable; no commit → HTTP 500 Internal Server Error → Rows: 2 |
| Valid and allowed, 80 code points | POST /api/tasks → Identity verified → Create allowed → Title accepted → Committed #3 → HTTP 201 Created → Rows: 3 |

**Defect and repair.** The prototype treats blank titles as a default and shows interpolated SQL. Submit spaces to show explicit 400 under the corrected rule. Run a title with an ordinary apostrophe such as Read Sam's notes and compare the unchanged SQL statement with the separately bound value.

**AI drawer.**

> From this route contract, construct a decision table for identity, permission, input and storage errors. Keep parameter values separate from statement text.

Supply priority order, title bounds and receipt shape. Recalculate row counts independently. Use only synthetic records.

**Independent practice.** Write a response and row-count table for each branch before running it. Inspect the raw drawer to compare a rejected write with an accepted apostrophe title.

**Completion evidence.** Match all five statuses, confirm gate priority and show that repeated accepted POSTs create distinct IDs. Submit the predicted table with the annotated evidence. Record the local submission as **External practice · self-attested**.

**References.** [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110.html) · [PostgreSQL PREPARE](https://www.postgresql.org/docs/19/sql-prepare.html) · [OWASP ASVS](https://owasp.org/projects/asvs/)

### 04.05 — Persistence

**Stage caption.** “Reload the browser. See which copy survives.”

**Objective.** Distinguish in-memory state, same-origin browser storage and a modeled server store.

**Inspection drawer.** A reload recreates application memory. localStorage holds strings per origin, normally across reloads. Clearing local storage does not delete records held by an independent server. Cookies travel with qualifying requests according to cookie rules. Local storage values are read by script and are not automatically submitted with HTTP.

**Controls and state.** Select Memory, Browser storage or Server ledger and press Save synthetic title. Each store has an independent slot. Reload clears memory only; Clear browser storage clears that slot only. Switch origin between A and B to see an independent browser slot while the modeled client continues to target the same server fixture.

**Reset state.** Origin A; Memory; all slots empty; sample title Read notes.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Memory, Save then Reload | Memory saved → Reload → Memory empty |
| Browser storage, Save then Reload | Origin A saved → Reload → Read notes restored |
| Server ledger, Save then Clear browser storage | Server saved → Browser slot cleared → Server still has Read notes |
| Browser storage, Save at A then switch B | Origin A saved → Origin B → No local record |

**Defect and repair.** An interface says “synced” after localStorage.setItem. Open a different origin and compare. Label the record as saved on this browser and test unavailable storage separately in 13.03.

**AI drawer.**

> Label each value with the store that owns it and predict what reload and origin changes do.

Share only the storage design. Compare to the browser's Storage pane. Use synthetic titles and skip AI for actual inspection.

**Independent practice.** On a localhost origin you control, use DevTools to inspect a synthetic key before and after reload. Remove only the key you created. If a local server is unavailable, complete the inspection in Chapter 09.

**Completion evidence.** Show each persistence outcome in stage and submit a scoped storage observation. Record the local submission as **External practice · self-attested**.

**References.** [MDN localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) · [Full Stack Open](https://fullstackopen.com/en/part0/fundamentals_of_web_apps)

## API ticket, ledger and raw-drawer rules

- Ticket header reads `POST /api/tasks`. Show the captured title using a text node and the original request body as JSON. Use fixture identity labels `SIM_VALID` and `SIM_INVALID`. The raw drawer is a semantic request and response summary, with no claim of byte-for-byte network traffic. On 401 include `WWW-Authenticate: Bearer` in the response summary. Error JSON is a single `error` field, respectively `Authentication required`, `Create forbidden`, `Enter a title with 1–80 characters`, or `Could not save task`. For 201 return the new row with `id` and normalized `title`.
- After title validation and when the SQL station is reached, display the constant statement and show `$1` as a separately JSON-encoded trimmed title. Show `No SQL attempted` when authentication, authorization or validation fails. For database unavailable show the proposed statement with `Not executed · database unavailable`. Only a committed row increments nextId. The counter is the number of rows, never the last ID. Show all rows, including within a scrolling ledger region when needed.

```sql
INSERT INTO tasks (title)
VALUES ($1)
RETURNING id, title;
```

- Accept duplicate titles as separate records with distinct IDs. With two completed submissions for the same title, expect rows 3 and 4. Accept one dispatch while busy, including keyboard activation. Reset restores the two fixtures even if the ticket is between stations, and invalidates any pending animation callback. The plunger stamps identity before authorization, followed by a separate authorization blocker. Return receipts always follow the same dashed rail.
- At mobile widths stack Browser, API and Ledger in logical order and show the receipt directly below the active checkpoint. Use text for the SQL readout and headers for the ledger, even if the ticket's artwork is SVG.
