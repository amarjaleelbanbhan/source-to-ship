# 20. Production Deployment

- **Prerequisites:** 09, 17–19
- **Required prior knowledge:** Identify a listening address, a built artifact and a verified commit
- **Difficulty and estimated duration:** Intermediate · 100 minutes, including practice
- **Practical deliverable:** A deployed or locally reproducible release, versioned smoke evidence and rollback procedure
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 20.01 Predict reachability from the laptop, same LAN or external network.
- 20.02 Predict whether a failed candidate can affect the healthy production version.
- 20.03 Distinguish application rollback from restoring a changed data schema.

## Workbench

Laptop boundary → build strip → preview/public host and request envelopes. Retain boxed laptop and host, paper envelopes and solid versus dashed rails.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md) to modeled behavior. The station names describe domain states and event order. The [lesson redesign register](../implementation/lesson-redesign-register.md) records learner-facing compositions. Any interaction must be legible and keyboard-operable without motion.

### 20.01 — Loopback, LAN and public reach

**Teaching sequence.** Use a source and destination comparison to establish the difference between a loopback address, a LAN address, and a public host before running the detailed failure scenarios.

**Stage caption.** “Ask which machine owns the address on the request envelope.”

**Objective.** Predict reachability from the laptop, same LAN or external network.

**Inspection drawer.** localhost refers to the requesting machine's loopback interface. A peer cannot use its own localhost to reach your process. A private address can be reachable on a LAN if the service binds to it and firewall/routing permit it. Public reachability is a different network route and access policy. A connection failure yields no HTTP status.

**Controls and state.** Choose source Laptop, LAN phone or Outside browser; service Loopback only, LAN open, LAN blocked or Public active; destination localhost, LAN address or Public host. Address and service rules below cover all combinations. No packets are sent.

**Reset state.** Laptop; Loopback only; localhost; receipt —.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Laptop, localhost, Loopback only | Loopback reaches laptop listener → HTTP 200 (model) |
| LAN phone, localhost | Loopback reaches phone itself → No local listener → No HTTP response |
| LAN phone, LAN address, LAN open | LAN route available → Binding and firewall allow → HTTP 200 (model) |
| LAN phone, LAN address, LAN blocked | Firewall blocks fixture request → No HTTP response |
| Outside browser, LAN address | No private-network route → No HTTP response |
| Outside browser, Public host, Public active | Public route available → HTTPS accepted → HTTP 200 (model) |

**Defect and repair.** A deployment note gives localhost as a shareable address. Label source and destination separately. A working laptop request alone provides no evidence about a route from outside.

**AI drawer.**

> Explain which device receives each localhost request and which additional facts determine LAN or public reachability.

Provide an address category and listener binding, with private network identifiers redacted. Verify locally without broadening exposure.

**Independent practice.** Record what happens when opening your planner at your laptop's loopback address. Explain how a LAN request would differ using the model rather than changing firewall rules.

**Completion evidence.** Match receipts for local and outside origins and submit the local observation. Record the local submission as **External practice · self-attested**.

**References.** [RFC 1122](https://www.rfc-editor.org/info/rfc1122/) · [RFC 1918](https://www.rfc-editor.org/info/rfc1918/) · [MDN How the web works](https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Web_standards/How_the_web_works)

### 20.02 — Build, preview and production

**Stage caption.** “Build a candidate, check preview, then move the production pointer.”

**Objective.** Predict whether a failed candidate can affect the healthy production version.

**Inspection drawer.** Hosting can serve static artifacts or provide a managed runtime. Containers are an option for suitable platforms. This Vercel-oriented workflow is a teaching policy: quality gates, build, preview smoke, then explicit promotion. Provider project settings may use other release automation. On Vercel check the first-deployment production behavior and the distinction between promoting a preview (which can rebuild with production variables) and promoting a staged production build. When a deployment is rebuilt, verify the resulting version and smoke it again.

**Controls and state.** Choose Commit C2 and first failure None/Checks/Build/Preview. Start follows Checks→Build artifact→Preview publish→Preview smoke. Stop on first failure. No production changes before Promote. Promote only works for smoke passes from same candidate; production changes from C1 to C2 once. Show Preview reached if smoke failed, but unsafe to promote.

**Reset state.** Production C1; no preview; C2 selected; fail None.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Default, Start | Checks passed → Artifact C2 built → Preview C2 published → Preview smoke passed → Production C1 |
| Build failure | Checks passed → Build failed → No preview → Production C1 |
| Preview failure | Checks passed → Artifact C2 built → Preview C2 published → Preview smoke failed → Production C1 |
| Checks failure | Checks failed → Build skipped → Production C1 |
| Promote after success | Production pointer moved to C2 |
| Promote after failure | Promotion blocked → Production C1 |

**Defect and repair.** The prototype builds a container and always succeeds. Remove mandatory container and include failed results. Verify current production identity while the candidate fails.

**AI drawer.**

> Plan a preview smoke test for this commit and list any environment-specific setting names without values. Confirm the artifact type the provider actually builds.

Provide branch, stack and deployment docs. Inspect configuration and actual logs yourself.

**Independent practice.** Publish a preview through your chosen host or build a local release package. Record commit, artifact, configuration names and actual end-to-end smoke checks.

**Completion evidence.** Demonstrate failed preview protecting C1, then one promotion after a passing candidate. Record the local submission as **External practice · self-attested**.

**References.** [Vercel environments](https://vercel.com/docs/deployments/environments) · [GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions)

### 20.03 — External smoke and rollback

**Stage caption.** “Point traffic to a known version and verify it again.”

**Objective.** Distinguish application rollback from restoring a changed data schema.

**Inspection drawer.** A production smoke check exercises a small critical path at the real release URL. A rollback can move traffic to a prior compatible artifact. Schema migrations and data changes need a separate recovery plan. Preview and production are separate origins in typical hosted setups, so local browser data is not automatically shared.

**Controls and state.** Choose Probe production, Roll back code or Check schema; compatibility Compatible or Changed. C2 serves home but fails Add; C1 works with compatible data. Rollback sets pointer to C1 only if compatible, then waits for Probe to confirm. Repeated rollback when already C1 gives Already on C1.

**Reset state.** Production C2; previous C1; Compatible; smoke pending.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Probe C2 | Home HTTP 200 → Add fails → Smoke failed |
| Roll back code, Compatible | Pointer moved to C1 → Retest required |
| Probe C1 after compatible rollback | Home HTTP 200 → Add works → Smoke passed |
| Roll back code, Changed | Schema compatibility unresolved → Hold and consult recovery plan |

**Defect and repair.** Checking only a homepage response can miss failed task creation. Exercise the core workflow and compare release identity before and after rollback.

**AI drawer.**

> Given the versioned smoke results and schema note, propose either a code rollback or a hold for data recovery. State which checks must run again.

Share redacted metadata. Verify artifact and schema compatibility yourself. Keep any production release action with the operator.

**Independent practice.** Write and rehearse rollback using your preview or local release copies. Record the previous version and check create, complete and reload.

**Completion evidence.** Demonstrate the schema hold and verified compatible recovery; submit rehearsal evidence. Record the local submission as **External practice · self-attested**.

**References.** [Vercel rollback](https://vercel.com/docs/instant-rollback) · [Vercel environments](https://vercel.com/docs/deployments/environments) · [PostgreSQL backup](https://www.postgresql.org/docs/19/backup.html)

## Network and build track rules

For 20.01, source Laptop or LAN phone with destination localhost reaches its own device. Only the laptop has a fixture listener, and it listens on loopback in all four service modes. LAN address is reachable from the laptop and LAN phone in LAN open mode only. LAN blocked returns `Firewall blocks fixture request` for LAN phone and `No reachable LAN listener` for Laptop in this fixture. Other LAN-address failures return `No reachable LAN listener` for local sources or `No private-network route` for Outside browser. Public host is reachable from any source in Public active only, otherwise show `Host has no active fixture deployment` with no HTTP status. Outside browser to localhost goes to its own device and returns `No local listener`. Use `https://planner.example` only as a non-navigable illustrative label.

In 20.02 reset clears preview and restores C1. Start again replaces only the candidate preview/run, with no production mutation. Once promoted, repeated Promote for that run reports `Already serving C2`. Emit an envelope from the chosen source at dispatch and return a text-labeled receipt on settlement. Use elapsed time for visual interpolation and checkpoint state for decisions, including if the tab is hidden. Build/promotion/rollback events are all simulated, with no external hosting calls.
