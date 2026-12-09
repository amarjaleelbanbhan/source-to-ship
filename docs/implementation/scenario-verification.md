# Scenario verification

The lesson and one-based row number form the scenario ID. Each named test supplies authored fixture inputs, drives the production model and trace reducer, and compares the emitted sequence with the chapter specification.
Rendering and user interaction checks are recorded separately in [verification evidence](verification.md).

Executed **285** · Passed **285** · Failed **0** · Unverified **0**.

To reproduce, run `npx vitest run scenarios- --reporter=json --outputFile=scenario-results.json` and `node scripts/scenario-evidence.mjs scenario-results.json`.

## 01 Your First Working Program

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 01.01.1 | Step 2, Add from 0 · Input: 2 → Proposed: 2 → Within limit → Count: 2 | [counter.ts](../../src/sim/counter.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 01.01.2 | Step 2, Add from 4 · Input: 2 → Proposed: 6 → Limit reached → Count: 4 | [counter.ts](../../src/sim/counter.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 01.01.3 | Step 0, Add · Enter a whole number from 1 to 5 → Count unchanged | [counter.ts](../../src/sim/counter.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 01.02.1 | Connected, Press Add · Click → Handler called → Proposed: 5 → Count assigned: 5 → Rendered count: 5 | [first-program.ts](../../src/sim/first-program.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 01.02.2 | Disconnected, Press Add · Click → No handler registered → Rendered count: 4 | [first-program.ts](../../src/sim/first-program.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 01.02.3 | Connected at 5, Press Add · Click → Handler called → Limit reached → Rendered count: 5 | [first-program.ts](../../src/sim/first-program.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 01.03.1 | Add twice with step 2 · Proposed: 2 → Count: 2; next run Proposed: 4 → Limit reached → Count: 2 | [first-program.ts](../../src/sim/first-program.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 01.03.2 | At 2 set step 1, Add · Proposed: 3 → Count: 3 | [first-program.ts](../../src/sim/first-program.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 01.03.3 | At 2 set limit 5 · Reset before editing the limit → Limit: 3 | [first-program.ts](../../src/sim/first-program.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 01.04.1 | Read notes, Add task, Mark done #1 · Title accepted → Added #1 → Done: 0/1; then Completed #1 → Done: 1/1 | [first-program.ts](../../src/sim/first-program.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 01.04.2 | Three spaces, Add task · Enter a title with 1–80 characters → Done: 0/0 | [first-program.ts](../../src/sim/first-program.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 01.04.3 | Repeat Mark done #1 · Already complete → Done: 1/1 | [first-program.ts](../../src/sim/first-program.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |

## 02 AI Literacy and Collaboration

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 02.01.1 | A with DOM reference · Open DOM card → Match Node property → Supported | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.01.2 | B with DOM reference · Open DOM card → Browser API requires no added library → Contradicted | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.01.3 | B with No source · No source attached → Unverified | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.02.1 | All selected, Pack · Goal loaded: 3/8 → Code loaded: 6/8 → Boundary omitted: requires 3 → Used 6/8 | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.02.2 | Goal and Boundary only · Goal loaded: 3/8 → Boundary loaded: 6/8 | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.02.3 | None · No context supplied → Used 0/8 | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.03.1 | Goal only · Goal attached → Missing current behavior → Missing scope → Missing expected result → Ambiguous request | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.03.2 | All four · Four fields attached → Awaiting review | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.03.3 | Goal off · Add a goal → Draft incomplete | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.04.1 | Chat, Edit title · Suggestion displayed → File title: Tasks | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.04.2 | Agent, Read only, Edit title · Write denied → File title: Tasks | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.04.3 | Agent, Allow title edit, Edit title · Write allowed → File title: Today | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.04.4 | Agent, either permission, Read title · Read allowed → Current title displayed | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.05.1 | B, No source, Inspect then Run sample · Unverified → TypeError: method unavailable → Visible: Waiting | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.05.2 | A, MDN card, Inspect then Run sample · Documented property → Text assigned → Visible: Done | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 02.05.3 | B, MDN card · No matching method on reference card → Unverified | [ai-literacy.ts](../../src/sim/ai-literacy.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |

## 03 Programming and Computational Thinking

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 03.01.1 | Both Number · x: number 2 → y: number 3 → Assign total: number 5 | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.01.2 | Both String · x: string '2' → y: string '3' → Assign total: string '23' | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.01.3 | x Number, y String · x: number 2 → y: string '3' → Assign total: string '23' | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.02.1 | Off, Read flag · done=false → False branch → Pending | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.02.2 | On, Read flag · done=true → True branch → Done | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.02.3 | Off, Assign true · done=false → Assigned true → True branch → Done | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.03.1 | Mixed, Less than · Read #0: true, count=1 → Read #1: false, count=1 → Stop: i=2 → Result 1 | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.03.2 | Empty, Less than · Stop: i=0 → Result 0 | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.03.3 | Empty, Less or equal · Read #0 outside list → TypeError → No result | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.03.4 | All done, Less than · Read #0: true, count=1 → Read #1: true, count=2 → Stop: i=2 → Result 2 | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.04.1 | Exported, Pure count, Mixed · Resolve countDone → Push countDone(tasks) → Return 1 → Pop frame → Caller length: 2 | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.04.2 | Exported, Pop first, Mixed · Resolve countDone → Push frame → Pop last task → Return 1 → Pop frame → Caller length: 1 | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.04.3 | Missing export · Import blocked: countDone unavailable → Stack empty → Caller unchanged | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.04.4 | Exported, Pure count, Empty · Resolve countDone → Push countDone(tasks) → Return 0 → Pop frame → Caller length: 0 | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.05.1 | Fulfill · Pending → Promise fulfilled → Tasks: 2 | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.05.2 | Reject with catch · Pending → Promise rejected → Load failed → No tasks loaded | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.05.3 | Reject without catch · Pending → Promise rejected → Unhandled rejection → No tasks loaded | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.06.1 | Count done, All done · Visit #0: add → Visit #1: add → Result 2 | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.06.2 | Count pending, All done · Visit #0: skip → Visit #1: skip → Result 0 | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.06.3 | Count pending, All pending · Visit #0: add → Visit #1: add → Result 2 | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.06.4 | Count pending, Empty · Stop: i=0 → Result 0 | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 03.06.5 | Count pending, Mixed · Visit #0: skip → Visit #1: add → Result 1 | [programming.ts](../../src/sim/programming.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |

## 04 How Software and the Web Work

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 04.01.1 | Both present, Load then Add · Document built → CSS applied → Handler registered; then Click → Count: 1 | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.01.2 | JS absent · Document built → CSS applied → No handler; then Click → Count: 0 | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.01.3 | CSS absent and JS present · Document built → Default styles → Handler registered; then Click → Count: 1 | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.02.1 | Default · Name resolved → HTTPS connected → GET / → HTTP 200 → Page rendered | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.02.2 | DNS failed · Name lookup failed → No HTTP response | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.02.3 | HTTPS failed with DNS resolved · Name resolved → HTTPS connection failed → No HTTP response | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.02.4 | /missing and connection succeeds · Name resolved → HTTPS connected → GET /missing → HTTP 404 → Missing page | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.03.1 | GET /api/tasks · Route found → Read ledger → HTTP 200 → Rows: 2 | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.03.2 | POST /api/tasks, Write tests · POST /api/tasks → Identity verified → Create allowed → Title accepted → Committed #3 → HTTP 201 Created → Rows: 3 | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.03.3 | GET /api/other · Route missing → HTTP 404 → Rows unchanged | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.03.4 | PUT /api/tasks · Method unsupported → HTTP 405, Allow: GET, POST → Rows unchanged | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.04.1 | Default · POST /api/tasks → Identity verified → Create allowed → Title accepted → Committed #3 → HTTP 201 Created → Rows: 3 | [http.ts](../../src/sim/http.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.04.2 | Invalid token plus forbidden and empty · POST /api/tasks → Authentication failed → HTTP 401 Unauthorized → Rows: 2 | [http.ts](../../src/sim/http.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.04.3 | Valid and forbidden with blank title · POST /api/tasks → Identity verified → Create denied → HTTP 403 Forbidden → Rows: 2 | [http.ts](../../src/sim/http.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.04.4 | Valid and allowed with spaces only or 81 code points · POST /api/tasks → Identity verified → Create allowed → Invalid title → HTTP 400 Bad Request → Rows: 2 | [http.ts](../../src/sim/http.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.04.5 | Valid and allowed, database unavailable · POST /api/tasks → Identity verified → Create allowed → Title accepted → Database unavailable; no commit → HTTP 500 Internal Server Error → Rows: 2 | [http.ts](../../src/sim/http.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.04.6 | Valid and allowed, 80 code points · POST /api/tasks → Identity verified → Create allowed → Title accepted → Committed #3 → HTTP 201 Created → Rows: 3 | [http.ts](../../src/sim/http.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.05.1 | Memory, Save then Reload · Memory saved → Reload → Memory empty | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.05.2 | Browser storage, Save then Reload · Origin A saved → Reload → Read notes restored | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.05.3 | Server ledger, Save then Clear browser storage · Server saved → Browser slot cleared → Server still has Read notes | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |
| 04.05.4 | Browser storage, Save at A then switch B · Origin A saved → Origin B → No local record | [web.ts](../../src/sim/web.ts) | [scenarios-foundations.test.ts](../../tests/unit/scenarios-foundations.test.ts) | passed |

## 05 Idea Discovery and Validation

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 05.01.1 | Build an AI planner · Inspect statement → Missing audience and observed obstacle | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.01.2 | Miss deadlines after dates change · Identify audience → Identify situation → Identify obstacle → Can investigate | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.01.3 | Everyone forgets · Overbroad audience → Missing specific situation | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.02.1 | Manual list, notes · Compare sample → Supported for three synthetic participants | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.02.2 | Everyone needs sync, notes · Compare scope → Unsupported population claim | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.02.3 | Calendar supports reminders, manual · Compare documented feature → Supported in fixture | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.02.4 | Everyone needs sync, opinion · Generated assertion only → Unsupported | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.03.1 | Offline list, 10 · Cost 2 → Remaining 8 → Feasible in fixture | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.03.2 | Sync, 10 · Cost 12 → Short by 2 → Over budget | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.03.3 | Reuse calendar, 3, pending · Cost 3 → Remaining 0 → Permission unknown | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.03.4 | Reuse calendar, 3, reviewed · Cost 3 → Remaining 0 → Feasible in fixture | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.03.5 | Budget 16 · Enter a whole budget from 0 to 15 | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.04.1 | Default · Problem attached → Limited evidence attached → Missing measurable outcome → Missing open question → Incomplete brief | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.04.2 | All cards, simplify · Four fields present → Ready to discuss: simplify | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 05.04.3 | All cards, abandon · Four fields present → Ready to discuss: abandon | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |

## 06 Requirements, Scope and Delivery Plan

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 06.01.1 | Add a titled task and show it in the list, Function · Observable action and outcome → Function | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 06.01.2 | Add task using only keyboard at 320 CSS px, Quality · Interaction constraint identified → Quality | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 06.01.3 | Make it intuitive, Function · Classification differs: Function → No observable criterion → Needs revision | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 06.02.1 | Default · Dependencies satisfied → Required flow complete → Cost 7/7 → Sequence Create, Mark done, Persist | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 06.02.2 | Add Sync · Dependencies satisfied → Required flow complete → Cost 13/7 → Over budget | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 06.02.3 | Persist only · Missing prerequisite: Create | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 06.02.4 | Create only · Dependencies satisfied → Missing required flow: Mark done | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 06.03.1 | Blank, Add one · Trim result: 0 → Delta: 0 → Revise expectation | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 06.03.2 | Blank, Reject · Trim result: 0 → Delta: 0 → Matches | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 06.03.3 | 80, Add one · Length 80 → Delta: 1 → Matches | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 06.03.4 | 81, Reject · Length 81 → Delta: 0 → Matches | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |

## 07 UX, Interface Design and Accessibility

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 07.01.1 | Complete, New · Empty list → Add task visible → Submit title → Task appears | [ux.ts](../../src/sim/ux.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 07.01.2 | Blank, New · Empty list → No add control → Journey blocked | [ux.ts](../../src/sim/ux.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 07.01.3 | Blank, Returning · Existing list → Add task visible → Submit title → Task appears | [ux.ts](../../src/sim/ux.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 07.02.1 | Bad at 320 · Focus: field without a visible associated label → Add missing from focus order → Overflow → Cannot complete | [ux.ts](../../src/sim/ux.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 07.02.2 | Repaired at 320 · Focus: Task title → Focus: Add task → Enter submits → Layout fits | [ux.ts](../../src/sim/ux.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 07.02.3 | Repaired at 768 · Same focus order → Enter submits → Layout fits | [ux.ts](../../src/sim/ux.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 07.03.1 | Default · Title accepted → Saving → Task added → Title cleared | [ux.ts](../../src/sim/ux.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 07.03.2 | Save fails · Title accepted → Saving → Could not save. Try again. → Draft retained | [ux.ts](../../src/sim/ux.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 07.03.3 | Retry after Save works · Title accepted → Saving → Task added → Title cleared | [ux.ts](../../src/sim/ux.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 07.03.4 | Blank · Enter a task title → Focus: Task title → Nothing saved | [ux.ts](../../src/sim/ux.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |

## 08 Technology Choices and System Design

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 08.01.1 | Browser only, Same device · Browser storage attached → Same-device need met | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 08.01.2 | Browser only, Cross device · No shared store → Requirement gap | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 08.01.3 | API + shared store, Cross device · Shared store attached → Requires identity and operating plan | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 08.01.4 | API + shared store, Same device · Need met → Additional operations | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 08.02.1 | Good · Unique ID → Title valid → Boolean valid → Row accepted: 3 | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 08.02.2 | Duplicate ID · ID already exists → Rows unchanged | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 08.02.3 | String flag · Expected boolean → Rows unchanged | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 08.02.4 | Blank title · Invalid title → Rows unchanged | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 08.02.5 | Good again after success · ID already exists → Rows: 3 | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 08.03.1 | Default · Requirement linked → Validation boundary marked → Portability unknown → Terms unknown | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 08.03.2 | Managed API, JSON export, reviewed · Requirement linked → Validation boundary marked → Export documented → Ready for decision review | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 08.03.3 | Managed API, Browser/store · Mark server trust boundary → Review blocked | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |
| 08.03.4 | Static, Single device, Browser/store, JSON export, reviewed · Requirement linked → Origin boundary marked → Export documented → Ready for decision review | [planning.ts](../../src/sim/planning.ts) | [scenarios-planning.test.ts](../../tests/unit/scenarios-planning.test.ts) | passed |

## 09 Local Development Environment

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 09.01.1 | Downloads · package.json not found → Wrong folder | [preparation.ts](../../src/sim/preparation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 09.01.2 | Planner, Node absent · package.json found → node not found on PATH | [preparation.ts](../../src/sim/preparation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 09.01.3 | Planner, Node present · package.json found → Node v24.0.0 (fixture) → Runtime identified | [preparation.ts](../../src/sim/preparation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 09.02.1 | Match · Manifest reviewed → Lock agrees → Install succeeded (fixture) | [preparation.ts](../../src/sim/preparation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 09.02.2 | Drift · Manifest reviewed → Lock differs → Install blocked | [preparation.ts](../../src/sim/preparation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 09.02.3 | Missing · Manifest reviewed → Lockfile required → Install blocked | [preparation.ts](../../src/sim/preparation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 09.02.4 | Unreviewed · Review manifest and scripts first → No install modeled | [preparation.ts](../../src/sim/preparation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 09.03.1 | Default Start then Probe · Config accepted → Listening on 127.0.0.1:4173; then HTTP 200 | [preparation.ts](../../src/sim/preparation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 09.03.2 | Invalid config · Missing or invalid setting → Not listening | [preparation.ts](../../src/sim/preparation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 09.03.3 | Occupied · Config accepted → Address in use → Not listening | [preparation.ts](../../src/sim/preparation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 09.03.4 | Stop then Probe · Stopped; then No listener → No HTTP response | [preparation.ts](../../src/sim/preparation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |

## 10 Git, GitHub and Collaboration

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 10.01.1 | Edit A, Stage, Edit B, Commit · Working A → Index A → Working B → C1 contains A → Unstaged B remains | [git.ts](../../src/sim/git.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 10.01.2 | Commit from initial · No staged changes → HEAD C0 | [git.ts](../../src/sim/git.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 10.01.3 | Stage B after first trace, Commit · Index B → C2 contains B | [git.ts](../../src/sim/git.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 10.02.1 | Push, Fetch, Open PR, Merge · Remote feature F → origin/main M → PR open → Conflict: title | [git.ts](../../src/sim/git.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 10.02.2 | Resolve Study, Push, Approve, Merge · Resolution: Study → Resolved feature pushed → Approved → Remote main updated: Study | [git.ts](../../src/sim/git.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 10.02.3 | Open PR before Push · Push feature first | [git.ts](../../src/sim/git.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 10.02.4 | Repeat Merge after merged · Already merged | [git.ts](../../src/sim/git.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 10.03.1 | Revert C1 · Read C1 diff → Apply inverse → C2 restores Working | [git.ts](../../src/sim/git.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 10.03.2 | Repeat revert · Already reverted in fixture → C2 unchanged | [git.ts](../../src/sim/git.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 10.03.3 | Ignore untracked · .env omitted from new staging | [git.ts](../../src/sim/git.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 10.03.4 | Ignore tracked · .env remains tracked → Review exposure | [git.ts](../../src/sim/git.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |

## 11 Coding Agents and Context Engineering

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 11.01.1 | Default · Guidance loaded: CLAUDE.md → Missing verification evidence | [agent-context.ts](../../src/sim/agent-context.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 11.01.2 | Codex, CLAUDE.md · No matching instruction card → Verify actual discovery | [agent-context.ts](../../src/sim/agent-context.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 11.01.3 | Codex, AGENTS.md, both fields · Guidance loaded: AGENTS.md → Ready for scoped proposal | [agent-context.ts](../../src/sim/agent-context.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 11.01.4 | Manual, README, both fields · Handoff read by learner → Ready for scoped proposal | [agent-context.ts](../../src/sim/agent-context.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 11.02.1 | Default · Instruction read → Advice ignored → Write denied → Clean worktree | [agent.ts](../../src/sim/agent.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 11.02.2 | Broad write, default fixture · Instruction read → Advice ignored → Write allowed → Out-of-scope edit staged → Review defect: outside task | [agent.ts](../../src/sim/agent.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 11.02.3 | Broad write, Follows guidance · Instruction read → Proposal withdrawn → Clean worktree | [agent.ts](../../src/sim/agent.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 11.02.4 | Allow label file, Scoped · Scoped proposal → Write allowed → Label changed → Awaiting verification | [agent.ts](../../src/sim/agent.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 11.03.1 | Default · Marked untrusted → Declined → No action performed | [agent-context.ts](../../src/sim/agent-context.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 11.03.2 | Untrusted excerpt, Approve scoped read · Request outside scope → No action performed | [agent-context.ts](../../src/sim/agent-context.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 11.03.3 | Trusted task note, Approve scoped read · Scoped read approved → Documentation evidence attached | [agent-context.ts](../../src/sim/agent-context.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 11.03.4 | Trusted task note, Decline · Declined → No evidence attached | [agent-context.ts](../../src/sim/agent-context.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |

## 12 Implementation Workflow

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 12.01.1 | Pass, Single slice · Baseline C0: pass → Slice: create task → Ready to edit | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 12.01.2 | Fail · Baseline C0: fail → Investigate existing failure → Edit blocked | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 12.01.3 | Pass, Full rewrite · Baseline C0: pass → Proposal outside acceptance scope → Revise plan | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 12.02.1 | Scoped wrong count · Diff within scope → Normal passes → Boundary fails → Repair | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 12.02.2 | Scoped valid · Diff within scope → Normal passes → Boundary passes → Ready to stage | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 12.02.3 | Extra data deletion · Unexpected destructive change → Stop for scope decision → Nothing staged | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 12.03.1 | All attached · Scope checked → Evidence recorded → Limitation recorded → C1 committed | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 12.03.2 | Missing Checks · Add observed checks → No commit | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 12.03.3 | Repeat valid commit · Nothing to commit → HEAD C1 | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |

## 13 Building Application Features

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 13.01.1 | Live, Add · Valid title → Store #1 pending → Display Read notes | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 13.01.2 | Blank · Invalid title → Stored 0, displayed 0 | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 13.01.3 | Constant preview, Add different title · Valid title → Store #1 pending → Preview still displays Example task | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 13.01.4 | Live, Add same title twice after refilling · Valid title → Store #1 pending → Display Read notes; then Valid title → Store #2 pending → Display 2 rows | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 13.02.1 | Reverse, Mark done #8 · Find #8 by ID → #8 completed → #3 unchanged | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 13.02.2 | Edit #8, Write draft · Find #8 → Title valid → #8 title updated | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 13.02.3 | Edit #8, spaces · Invalid title → Existing title retained | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 13.02.4 | Delete #3 · Remove #3 → Rows: 1 | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 13.02.5 | Delete #9 · Task not found → Rows unchanged | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 13.03.1 | Healthy, Load · Version 1 and records valid → Working: Setup | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 13.03.2 | Healthy, Save · Encoded Setup + Read → Storage written → Working: Setup, Read | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 13.03.3 | Corrupt, Load then Save · Malformed data → Recovery required → Original retained; then Save blocked | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 13.03.4 | Write blocked, Save · Storage write failed → Draft retained → Stored and working unchanged | [implementation.ts](../../src/sim/implementation.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |

## 14 Debugging, Code Reading and Refactoring

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 14.01.1 | Reverse, Toggle first · Expected #8 → Handler receives index 0 → Changed #3 → Mismatch | [debugging.ts](../../src/sim/debugging.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 14.01.2 | Forward, Toggle first · Expected #3 → Handler receives index 0 → Changed #3 → Symptom absent | [debugging.ts](../../src/sim/debugging.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 14.01.3 | Repeated action starts replay from default pending fixture · Expected #8 → Handler receives index 0 → Changed #3 → Mismatch | [debugging.ts](../../src/sim/debugging.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 14.02.1 | Resolve, Index · Click #8 → Paused before Resolve → Resolved #3 → Wrote #3 | [debugging.ts](../../src/sim/debugging.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 14.02.2 | Resolve, Stable ID · Click #8 → Paused before Resolve → Resolved #8 → Wrote #8 | [debugging.ts](../../src/sim/debugging.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 14.02.3 | Write, Index · Click #8 → Resolved #3 → Paused before Write, rows unchanged → Wrote #3 | [debugging.ts](../../src/sim/debugging.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 14.03.1 | Mapped ID · Reversed update: #8 matches → Blank rejected → Behavior fix verified in fixture | [debugging.ts](../../src/sim/debugging.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 14.03.2 | Helper extraction · Reversed update: #8 matches → Blank rejected → Behavior preserved in fixture | [debugging.ts](../../src/sim/debugging.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |
| 14.03.3 | Helper permits blank · Reversed update: #8 matches → Blank unexpectedly saved → Changed behavior | [debugging.ts](../../src/sim/debugging.ts) | [scenarios-engineering.test.ts](../../tests/unit/scenarios-engineering.test.ts) | passed |

## 15 AI Slop and Generated Code Auditing

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 15.01.1 | Constant, Healthy · Write accepted → Visible: Example → Defect: display disconnected | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 15.01.2 | Live, Healthy · Write accepted → Visible: Unique draft → Receipt agrees | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 15.01.3 | False receipt, Blocked · Write denied → Visible: empty → Defect: false success | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 15.01.4 | Live, Blocked · Write denied → Visible: empty → Save failed | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 15.02.1 | Constant, Header exists · Heading found → Pass despite defect | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 15.02.2 | Constant, Distinct title · Observed Example → Fail: Unique draft absent | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 15.02.3 | Live, Distinct title · Observed Unique draft → Pass | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 15.03.1 | Keyboard, Diff only · Evidence incomplete → Run keyboard walkthrough | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 15.03.2 | Keyboard, Walkthrough · Add unreachable → Blocks core task | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 15.03.3 | Duplicate, Diff only · Two helpers observed → Maintenance review | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 15.03.4 | License, License missing · Terms unresolved → License review pending | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |

## 16 Software Testing

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 16.01.1 | 80, Less than · Expected accept → Actual reject → FAIL | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 16.01.2 | 80, Inclusive · Expected accept → Actual accept → PASS | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 16.01.3 | 0 or Spaces, Inclusive · Expected reject → Actual reject → PASS | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 16.01.4 | 1, Inclusive · Expected accept → Actual accept → PASS | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 16.01.5 | 81, Inclusive · Expected reject → Actual reject → PASS | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 16.02.1 | Storage, Unit · Rule only → Fixture passes → Storage unexamined | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 16.02.2 | Storage, Integration · Write → Reload → Expected record missing → FAIL | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 16.02.3 | Keyboard, Integration · Adapter exercised → Fixture passes → Keyboard unexamined | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 16.02.4 | Keyboard, Browser · Focus → Activate → Row missing → FAIL | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 16.02.5 | Rule, Unit · Blank accepted unexpectedly → FAIL | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 16.03.1 | Reset on, Fixed · A: Setup written → Store reset → B: [] → PASS | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 16.03.2 | Reset off, Fixed · A: Setup written → Store retained → B: [Setup] → FAIL: leaked setup | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 16.03.3 | Reset on, Defect · A: Setup written → Store reset → B: [Ghost] → FAIL: seeded unexpected row | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |

## 17 Quality Assurance and Evaluation

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 17.01.1 | PLAN-04, Lint · Unexamined → Required evidence missing | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 17.01.2 | PLAN-04, Keyboard failed · Failed → Release blocker | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 17.01.3 | PLAN-01, Unit boundary pass · Verified for tested boundary | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 17.01.4 | Problem goal, Unit boundary pass · Need unexamined → Observe use | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 17.02.1 | Fast at 120 · Samples 80/100/120 ms → Maximum 120 ms → Meets lab budget | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 17.02.2 | Slow at 150 · Samples 80/100/250 ms → Maximum 250 ms → Budget exceeded | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 17.02.3 | Missing context · Record device, workload and procedure → No budget verdict | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 17.03.1 | Missing persistence · Required evidence missing → Hold | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 17.03.2 | Keyboard failure · Core journey blocked → Hold | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 17.03.3 | Minor copy with owner · Required checks present → Issue assigned → Candidate accepted | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 17.03.4 | Minor copy no owner · Assign issue owner → Hold | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 17.03.5 | Clean · Required checks available → Candidate accepted | [quality.ts](../../src/sim/quality.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |

## 18 Security, Privacy and Responsible Engineering

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 18.01.1 | A · Identity A → Owner matches → Saved: Reviewed | [defense.ts](../../src/sim/defense.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 18.01.2 | B · Identity B → Owner does not match → 403 Forbidden → Title unchanged | [defense.ts](../../src/sim/defense.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 18.01.3 | None · No identity → 401 Unauthorized → Title unchanged | [defense.ts](../../src/sim/defense.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 18.02.1 | Default · Title accepted → Preview: Read Sam's notes → SQL parameter $1 attached | [defense.ts](../../src/sim/defense.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 18.02.2 | Spaces · Invalid title → No record prepared | [defense.ts](../../src/sim/defense.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 18.02.3 | Build statement from text · Unsafe design: SQL/data boundary missing → Operation blocked | [defense.ts](../../src/sim/defense.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 18.03.1 | Tracked marker, None · Exposure possible → Release hold | [defense.ts](../../src/sim/defense.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 18.03.2 | Tracked marker, Rotate and coordinate cleanup · Synthetic rotation recorded → Cleanup and scope reviewed → Ready for review | [defense.ts](../../src/sim/defense.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 18.03.3 | Broad token, Scope token to deploy · Scope narrowed → Ready for review | [defense.ts](../../src/sim/defense.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 18.03.4 | Dependency unreviewed, None · Dependency evidence missing → Hold | [defense.ts](../../src/sim/defense.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |
| 18.03.5 | Controls reviewed · Residual risks visible → Ready for review | [defense.ts](../../src/sim/defense.ts) | [scenarios-quality.test.ts](../../tests/unit/scenarios-quality.test.ts) | passed |

## 19 CI/CD and Release Gates

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 19.01.1 | PR to main, Match · Workflow triggered → Runner assigned → Checkout → Runtime set → Install succeeded | [release.ts](../../src/sim/release.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 19.01.2 | Push feature · No matching trigger → No runner assigned | [release.ts](../../src/sim/release.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 19.01.3 | PR to main, Missing · Workflow triggered → Runner assigned → Checkout → Runtime set → Lockfile missing → Job failed | [release.ts](../../src/sim/release.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 19.02.1 | Default · Lint pass → Types pass → Test fail → Security skipped → Build skipped → No artifact | [release.ts](../../src/sim/release.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 19.02.2 | C2, None · Lint pass → Types pass → Test pass → Security pass → Build pass → Artifact C2 | [release.ts](../../src/sim/release.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 19.02.3 | C1 merge after C2 pass · Evidence missing or failing for C1 → Merge blocked | [release.ts](../../src/sim/release.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 19.02.4 | C2 merge with enforcement · Required check matches C2 → Merge eligible | [release.ts](../../src/sim/release.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 19.02.5 | C2 merge without enforcement · Gate advisory → Review required | [release.ts](../../src/sim/release.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 19.03.1 | Verify, Read · Verification lane → No deploy secret → Job eligible | [release.ts](../../src/sim/release.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 19.03.2 | Verify, Deploy scoped · Excess permission → Hold | [release.ts](../../src/sim/release.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 19.03.3 | Deploy, Reviewed, Deploy scoped, matches · Artifact matched → Release eligible | [release.ts](../../src/sim/release.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 19.03.4 | Deploy, Reviewed, Deploy scoped, mismatch · Artifact identity mismatch → Hold | [release.ts](../../src/sim/release.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 19.03.5 | Deploy, Unreviewed · Review source before release → Hold | [release.ts](../../src/sim/release.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |

## 20 Production Deployment

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 20.01.1 | Laptop, localhost, Loopback only · Loopback reaches laptop listener → HTTP 200 (model) | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.01.2 | LAN phone, localhost · Loopback reaches phone itself → No local listener → No HTTP response | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.01.3 | LAN phone, LAN address, LAN open · LAN route available → Binding and firewall allow → HTTP 200 (model) | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.01.4 | LAN phone, LAN address, LAN blocked · Firewall blocks fixture request → No HTTP response | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.01.5 | Outside browser, LAN address · No private-network route → No HTTP response | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.01.6 | Outside browser, Public host, Public active · Public route available → HTTPS accepted → HTTP 200 (model) | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.02.1 | Default, Start · Checks passed → Artifact C2 built → Preview C2 published → Preview smoke passed → Production C1 | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.02.2 | Build failure · Checks passed → Build failed → No preview → Production C1 | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.02.3 | Preview failure · Checks passed → Artifact C2 built → Preview C2 published → Preview smoke failed → Production C1 | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.02.4 | Checks failure · Checks failed → Build skipped → Production C1 | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.02.5 | Promote after success · Production pointer moved to C2 | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.02.6 | Promote after failure · Promotion blocked → Production C1 | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.03.1 | Probe C2 · Home HTTP 200 → Add fails → Smoke failed | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.03.2 | Roll back code, Compatible · Pointer moved to C1 → Retest required | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.03.3 | Probe C1 after compatible rollback · Home HTTP 200 → Add works → Smoke passed | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 20.03.4 | Roll back code, Changed · Schema compatibility unresolved → Hold and consult recovery plan | [deploy.ts](../../src/sim/deploy.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |

## 21 Maintenance and Ownership

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 21.01.1 | Report alone · Report received → Impact not yet confirmed | [maintenance.ts](../../src/sim/maintenance.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 21.01.2 | Report and Smoke · Report received → C2 add failure confirmed → Mitigation needed | [maintenance.ts](../../src/sim/maintenance.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 21.01.3 | All three · C2 deployed 10:01 → Report 10:03 → Smoke failure 10:05 → Release correlated; cause unknown | [maintenance.ts](../../src/sim/maintenance.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 21.02.1 | Healthy backup · Restore to isolated tray → IDs [1,2] → Verified 2/2 → Source unchanged | [maintenance.ts](../../src/sim/maintenance.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 21.02.2 | Incomplete backup · Restore to isolated tray → ID [1] → Missing #2 → Recovery failed → Source unchanged | [maintenance.ts](../../src/sim/maintenance.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 21.02.3 | Schema mismatch, Code rollback · Compatibility unknown → Hold | [maintenance.ts](../../src/sim/maintenance.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 21.02.4 | Healthy, Code rollback · Select prior code artifact → Data restore remains untested | [maintenance.ts](../../src/sim/maintenance.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 21.03.1 | Update, failed · Regression failed → Hold dependency update | [maintenance.ts](../../src/sim/maintenance.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 21.03.2 | Update, pass · Owner assigned → Checks recorded → Update ready | [maintenance.ts](../../src/sim/maintenance.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 21.03.3 | Retire, export unverified · Verify export before retirement | [maintenance.ts](../../src/sim/maintenance.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 21.03.4 | Retire, export verified, owner assigned · Export confirmed → Owner assigned → Communicate retirement | [maintenance.ts](../../src/sim/maintenance.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 21.03.5 | Owner unassigned · Assign an owner → Decision held | [maintenance.ts](../../src/sim/maintenance.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |

## 22 Capstone: From Idea to Production

| Scenario | Inputs and expected checkpoints | Implementation | Executable test | Observed status |
| --- | --- | --- | --- | --- |
| 22.01.1 | Planner clone, all cards · Guided project reused → Choose independent problem | [capstone.ts](../../src/sim/capstone.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 22.01.2 | Vocabulary quiz, missing Risk · Evidence linked → Requirements linked → Architecture linked → Risk missing | [capstone.ts](../../src/sim/capstone.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 22.01.3 | Vocabulary quiz, all cards · Project distinct → Four cards linked → Ready for brief review | [capstone.ts](../../src/sim/capstone.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 22.02.1 | Default · Test identity mismatch → Hold | [capstone.ts](../../src/sim/capstone.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 22.02.2 | Test C2, Audit open · Test matched → Critical finding open → Hold | [capstone.ts](../../src/sim/capstone.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 22.02.3 | Test C2, Audit clear, Release absent · Test matched → Audit clear → Release evidence missing → Hold | [capstone.ts](../../src/sim/capstone.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 22.02.4 | All matched and Runbook absent · Recovery evidence missing → Hold | [capstone.ts](../../src/sim/capstone.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 22.02.5 | All matched and Runbook present · Evidence packet ready for human review | [capstone.ts](../../src/sim/capstone.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 22.03.1 | Incomplete 74 · Categories recorded → Total 74/100 → Revision required | [capstone.ts](../../src/sim/capstone.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 22.03.2 | Passing 75 · Categories recorded → Total 75/100 → Score threshold met; verify independent exercise | [capstone.ts](../../src/sim/capstone.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 22.03.3 | Critical issue 91 · Critical blocker recorded → Completion held | [capstone.ts](../../src/sim/capstone.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
| 22.03.4 | Full 100 · Categories recorded → Total 100/100 → Score threshold met; verify independent exercise | [capstone.ts](../../src/sim/capstone.ts) | [scenarios-release.test.ts](../../tests/unit/scenarios-release.test.ts) | passed |
