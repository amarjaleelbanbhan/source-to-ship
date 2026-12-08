# 19. CI/CD and Release Gates

- **Prerequisites:** 10, 16–18
- **Required prior knowledge:** Run local checks and interpret an evidence matrix
- **Difficulty and estimated duration:** Intermediate · 105 minutes, including practice
- **Practical deliverable:** Workflow and evidence from a failed change and verified correction, or labeled local equivalent
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 19.01 Predict whether the workflow starts and where missing inputs stop it.
- 19.02 Verify a failure stops downstream steps and a new candidate can recover.
- 19.03 Distinguish a read-only check from a separate, approved release action.

## Workbench

Trigger hopper → runner conveyor → lint, types, tests, security and build gates → release receipt.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md). On desktop use the stated station order from left to right. At narrow widths stack in the same order and put the readout after the active station. Active paper tickets travel to the next named station on each event. A blocked ticket stops at the causing station and a receipt travels to the output tray. The stage draws from state. Its record remains legible as a keyboard-operable text sequence with motion disabled.

### 19.01 — Triggers, runners and reproducibility

**Stage caption.** “Match the event to the job and inspect what the runner executes.”

**Objective.** Predict whether the workflow starts and where missing inputs stop it.

**Inspection drawer.** Continuous integration checks changes together. A workflow starts on configured events. Jobs run on runners and contain steps. A clean install uses a deliberate runtime and lockfile. Continuous delivery keeps a release candidate ready; continuous deployment automatically releases qualifying changes.

**Controls and state.** Select event PR to main, Push feature or Manual and lock Match/Missing. Fixture triggers pull_request to main only. A triggered run creates job Verify and executes Checkout→Setup runtime→Install, then passes to 19.02 on success.

**Reset state.** PR to main; Match; workflow idle.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| PR to main, Match | Workflow triggered → Runner assigned → Checkout → Runtime set → Install succeeded |
| Push feature | No matching trigger → No runner assigned |
| PR to main, Missing | Workflow triggered → Runner assigned → Checkout → Runtime set → Lockfile missing → Job failed |

**Defect and repair.** A YAML draft expects a PR job to run when a feature branch is pushed without a PR. Read the trigger and compare event history. Make branch and event filtering explicit.

**AI drawer.**

> Explain which of these events starts the workflow and identify required files for a clean install. Avoid proposing workflow changes until checking the event filter.

Provide event config and manifest filenames. Compare with actual run details and documentation.

**Independent practice.** Configure or inspect a PR check, then tie an observed log to an event, runner, job and step. Use local checks if account access is unavailable, label them local.

**Completion evidence.** Explain both untriggered and failed runs and submit the observed evidence. Record the local submission as **External practice · self-attested**.

**References.** [GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) · [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci)

### 19.02 — Fail-closed gates

**Stage caption.** “Stop the candidate at the first required failed check.”

**Objective.** Verify a failure stops downstream steps and a new candidate can recover.

**Inspection drawer.** For this one-job pipeline each step requires all earlier steps to succeed. A failed test must stop downstream artifact creation. A passing workflow only blocks merges if the repository enforces its required status check.

**Controls and state.** Select candidate C1/C2 and failed gate None, Lint, Types, Test, Security or Build. Start traverses gates in order; on first failure mark remaining skipped and emit artifact only on Build pass. Re-run creates a fresh run record for the chosen candidate. Merge button only approves when required checks enabled and selected candidate has passing evidence; if enforcement off show Gate advisory, review required.

**Reset state.** C1; Test failure; required checks enabled; no runs or artifacts.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Default | Lint pass → Types pass → Test fail → Security skipped → Build skipped → No artifact |
| C2, None | Lint pass → Types pass → Test pass → Security pass → Build pass → Artifact C2 |
| C1 merge after C2 pass | Evidence missing or failing for C1 → Merge blocked |
| C2 merge with enforcement | Required check matches C2 → Merge eligible |
| C2 merge without enforcement | Gate advisory → Review required |

**Defect and repair.** Marking a test continue-on-error while treating the workflow as required can hide the defect. Inspect the actual job result and the configured protection. Re-run the unchanged failing candidate and record why it still fails.

**AI drawer.**

> Read this failed run log. Identify the first failed required step, later checks skipped, and the commit whose evidence is missing.

Supply sanitized log and commit IDs. Run the actual check and review the rule independently.

**Independent practice.** Produce one failing workflow run with a benign requirement regression, then correct it and show both run IDs. With no hosted access, run equivalent local steps and record exits.

**Completion evidence.** Verify artifacts are absent on failure and results are tied to candidate identity. Record the local submission as **External practice · self-attested**.

**References.** [GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) · [GitHub Actions secure use](https://docs.github.com/en/actions/reference/security/secure-use) · [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)

### 19.03 — Workflow trust and release handoff

**Stage caption.** “Give the verification job only the access it needs.”

**Objective.** Distinguish a read-only check from a separate, approved release action.

**Inspection drawer.** Untrusted changes can affect code executed by a workflow. Use read-only repository permissions for checks that only read, review dependencies and action references, keep secrets out of untrusted check jobs and logs, and tie a deployment artifact to a passing commit.

**Controls and state.** Select job Verify or Deploy, permission Read or Deploy scoped, source Reviewed or Unreviewed and artifact Matches commit yes/no. Verify accepts read and any source with this fixture's no-secret lane. Deploy requires reviewed source, scoped permission and matching artifact. A verify job with deploy privilege holds.

**Reset state.** Verify; Read; Unreviewed; artifact no.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Verify, Read | Verification lane → No deploy secret → Job eligible |
| Verify, Deploy scoped | Excess permission → Hold |
| Deploy, Reviewed, Deploy scoped, matches | Artifact matched → Release eligible |
| Deploy, Reviewed, Deploy scoped, mismatch | Artifact identity mismatch → Hold |
| Deploy, Unreviewed | Review source before release → Hold |

**Defect and repair.** Sharing deployment permissions with every PR check expands what that job can do. Inspect job permissions and release origin; separate the jobs and compare actual artifact metadata.

**AI drawer.**

> Inspect the workflow for permission scope and artifact identity. Identify which job consumes each credential without asking for its value.

Provide sanitized workflow. Compare proposed policy to the platform docs and inspect the actual trigger and logs yourself.

**Independent practice.** Record the permissions of each planner job and the link between passing commit and release.

**Completion evidence.** Reject the mismatched artifact and explain why approval requires evidence about the exact version. Record the local submission as **External practice · self-attested**.

**References.** [GitHub Actions secure use](https://docs.github.com/en/actions/reference/security/secure-use) · [GitHub Actions](https://docs.github.com/en/actions/get-started/understand-github-actions) · [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)

## Learner workflow example

Use this in a practice planner repository that already has `package.json`, a matching `package-lock.json` and a `test` script that terminates with a meaningful exit status. It verifies only install and tests. It is a small instance of the release-gate mechanism. Add builds and other checks only when the project has real commands for them. Save as `.github/workflows/verify.yml` in the learner repository. The course specification repository does not execute this snippet.

```yaml
name: Verify planner
on:
  pull_request:
    branches: [main]
permissions:
  contents: read
jobs:
  verify:
    runs-on: ubuntu-latest
    steps:
      - name: Check out candidate
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - name: Select runtime
        uses: actions/setup-node@48b55a011bda9f5d6aeb4c2d9c7362e8dae4041e # v6.4.0
        with:
          node-version: '24'
          package-manager-cache: false
      - run: node --version
      - run: npm --version
      - run: npm ci
      - run: npm test
```

Review action pins and runtime release status before copying. For this PR trigger the default checkout tests the PR merge ref where GitHub supplies one. Record the run's ref and checked-out Git SHA so the evidence says which snapshot ran. Trigger a benign failing case in a learner branch, compare the first failing step and exit, fix the behavior, and record the next run tied to the new SHA. Configure a required status check where repository settings and plan support it. The workflow alone does not enforce a merge gate. Local alternative: run `npm ci` and `npm test` from the same checked-out candidate and record both exits as local evidence.

Action versions and input names reviewed 2026-12-09. [GitHub Actions checkout](https://github.com/actions/checkout) · [GitHub Actions setup-node](https://github.com/actions/setup-node)
