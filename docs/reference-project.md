# Student Task Planner

The guided project starts as the [Chapter 01 browser counter](chapters/01-first-working-program.md#local-starter-for-01010103) and becomes a small single-user planner. The core is an HTML page, CSS and JavaScript with optional local tooling for tests and release packaging. It is distinct from the future Next.js course website. The [capstone](chapters/22-capstone.md) requires an independently selected problem and implementation.

## Product boundaries

The learner can add, read, rename, complete and delete a task. Reload on the same origin and browser profile to resume. Display how many tasks are complete. Keep feedback legible for keyboard, zoom and reduced-motion users. Sync, accounts, collaboration, notifications, paid services and AI calls are outside core requirements. Use synthetic task titles in course work.

## Core acceptance

| ID | Required behavior and representative observation |
| --- | --- |
| PLAN-01 | Adding a valid trimmed title creates one pending row with new ID. Accept 1–80 Unicode code points after ECMAScript trim, including 80. Reject blank, 81 and non-string values at the domain boundary. Preserve accepted punctuation and display as text. Invalid submission leaves accepted rows intact. |
| PLAN-02 | Read all accepted records. Rename, complete and delete by stable ID. Reject unknown IDs without a mutation. Invalid rename keeps the old title. Repeated completion leaves the row complete and count unchanged. Duplicate titles are allowed. |
| PLAN-03 | Restore valid stored state on same-origin reload. Do not silently overwrite corrupted data. If a write fails, keep the last adopted rows and unsaved draft, show a visible error and allow retry. |
| PLAN-04 | Input has visible Task title label, the keyboard activates Add task and each row action, focus remains visible and ordered, and the user can add a task and recover from an invalid title at 320 CSS px. |
| PLAN-05 | Release record identifies exact commit and verification. Smoke add, complete and reload on candidate artifact. Record previous known-good artifact and rehearse restore using a separate copy. |

## Domain and local storage

The persisted envelope is `{version:1,nextId:3,tasks:[{id:1,title:"Setup repo",completed:true},{id:2,title:"Read docs",completed:false}]}` as a synthetic example. A new installation uses `version=1`, `nextId=1` and an empty task list. IDs are positive safe integers and unique. nextId exceeds all assigned IDs in the current workspace and does not decrease after deletion. Reject adds when increment would exceed safe integer range. Completed is a boolean. Use Unicode code point count, such as `Array.from(trimmed).length`. Row order follows insertion. Render summaries from records. Entry and edit drafts are temporary state.

Use key `student-task-planner:v1`. Read once, parse JSON and validate version, ID invariants, canonical titles and boolean types before adoption. Missing key means fresh state. For a corrupt or unsupported value retain raw content and block normal writes. Provide a clearly labeled local copy/export of that value and an explicit confirmed reset option. Do not auto-overwrite the original. For normal writes build candidate state, serialize, attempt storage write, and adopt candidate in memory only on successful write. Keep draft text if possible. Scope core work to one active tab. If another tab changes the key, signal that reload is needed before another edit. This avoids promising cross-tab merging or transactions. A learner can inspect the actual origin and key in browser developer tools.

## Guided progression

| Chapters | Student project step and evidence |
| --- | --- |
| 01–04 | Run the single-file counter. Trace handler, types, limits and web requests. Keep one changed version with actual case observations. |
| 05–08 | Capture a specific problem and preliminary evidence. Decide scope and write PLAN-01–05 cases, a wireframe, data model and decision record. |
| 09–11 | Set up local server, record versions and URL, create a baseline commit and practice a focused review and revert. Write a brief for a chat, agent or manual peer workflow. |
| 12–14 | Add one behavior through the interface and state, then expand to CRUD and storage. Reproduce the sorted-ID bug with synthetic data, patch and record a regression check. |
| 15–18 | Audit the true renderer and receipt, execute rule/adapter/browser checks, review accessibility and data handling, record limitations. |
| 19–21 | Gate a candidate, verify a hosted or local release, rehearse known version rollback and restore synthetic data in a separate copy. |

## Minimal local serving exercise

This is learner lab content for Chapter 09. Copy the counter starter into a separate learner project as `index.html`. Save the following as `serve.mjs` next to it. This serves one file on loopback and uses the built-in Node libraries, with no package installation. The simple server is for this exercise only.

```js
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const host = '127.0.0.1';
const port = 4173;
const entry = new URL('./index.html', import.meta.url);

const server = createServer(async (request, response) => {
  if (request.method !== 'GET') {
    response.writeHead(405, { Allow: 'GET' });
    response.end('Method not allowed');
    return;
  }
  if (request.url !== '/') {
    response.writeHead(404);
    response.end('Not found');
    return;
  }
  try {
    const page = await readFile(entry);
    response.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    response.end(page);
  } catch {
    response.writeHead(500);
    response.end('Cannot read index.html');
  }
});

server.on('error', (error) => {
  console.error(error.code ?? 'START_FAILED');
  process.exitCode = 1;
});
server.listen(port, host, () => console.log('http://127.0.0.1:4173/'));
```

Use a supported Node release, record `node --version`, then run `node serve.mjs` from the learner project. Open the printed URL with the trailing slash. Check that Add works and the document request succeeds in DevTools. For a failure test, rename `index.html` temporarily in your learner project, reload, observe the 500 and restore the file. Stop the process via Ctrl+C. This exact lab serves inline HTML/CSS/JS only. When you split assets later, use a reviewed static-serving tool or a reviewed allowlist in your learner project and record the resulting command. Keep localhost origin stable for storage labs.

## Optional HTTP and PostgreSQL extension

Use only when there is a requirement for shared data. Split browser from trusted server and persist records with a generated primary key, server-resolved owner, nonnull title and boolean. For a real multi-user service choose a supported authentication/session library, TLS, and a least-privilege database role. This extension requires its own runtime and threat model. The course site will simulate it and does not need to ship a server.

Use `GET /api/tasks` for owner-scoped list, `POST /api/tasks` for validated create, `PATCH /api/tasks/{id}` for title and/or completion changes and `DELETE /api/tasks/{id}` for deletion. Use JSON on successful read (200), create (201) and edit (200); successful deletion can return 204 with no body. Resolve identity before checking ownership. Use 400 for bad payload and ID format, 401 plus applicable challenge for missing or invalid authentication, and 404 for unknown or out-of-scope item IDs to avoid exposing existence. Policy for known authenticated users denied permission to create may use 403 as in [04.04](chapters/04-software-web.md#0404--authentication-and-sql). Parameterize all record values, scope server queries to owner, reject unrecognized update fields and use generic 500 errors without internal details. A shown 201 follows actual success. The educational 04.04 fixture simplifies the schema and models a single create-permission decision.

## Student path and release evidence

Manual and chat-based workflows use the same requirements, diffs, checks and learner-owned decisions as a coding agent. Local Git review and a locally served distribution can stand in for an account-based remote and hosted release. Record the substitute explicitly. If using Vercel, review the current environment settings and first-deployment behavior before operating. The simulated promotion rule is classroom policy. For a local release, save a clearly versioned copy of the static files, serve that copy on a known loopback origin, and record actual smoke results. Do not use file URLs to compare localStorage across browsers. [MDN localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage) · [Vercel environments](https://vercel.com/docs/deployments/environments)
