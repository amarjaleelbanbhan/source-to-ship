# 09. Local Development Environment

- **Prerequisites:** 04, 08
- **Required prior knowledge:** Identify source files, a browser process and dependencies
- **Difficulty and estimated duration:** Beginner · 90 minutes, including practice
- **Practical deliverable:** A reproducible setup note with actual version and baseline command results
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 09.01 Locate the right working directory and distinguish a path error from a missing executable.
- 09.02 Predict npm ci behavior given lockfile presence and agreement with the manifest.
- 09.03 Diagnose configuration and binding errors before verifying a loopback request.

## Workbench

Project folder → executable and package slots → loopback server docket.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md). On desktop use the stated station order from left to right. At narrow widths stack in the same order and put the readout after the active station. Active paper tickets travel to the next named station on each event. A blocked ticket stops at the causing station and a receipt travels to the output tray. The stage draws from state. Its record remains legible as a keyboard-operable text sequence with motion disabled.

### 09.01 — Terminal, path and version

**Stage caption.** “The terminal runs a command in a particular folder with particular tools.”

**Objective.** Locate the right working directory and distinguish a path error from a missing executable.

**Inspection drawer.** A terminal accepts text commands for a shell. The working directory is the starting point for relative paths. PATH is the shell's search list for executables. Checking a version identifies the installed runtime and helps compare with project requirements.

**Controls and state.** Select folder Planner or Downloads and Node on PATH yes/no. Check first looks for package.json in chosen folder, then resolves node. Fixture baseline version 24.0.0 means a modeled major 24, not an installation recommendation.

**Reset state.** Downloads; Node on PATH; no recorded result.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Downloads | package.json not found → Wrong folder |
| Planner, Node absent | package.json found → node not found on PATH |
| Planner, Node present | package.json found → Node v24.0.0 (fixture) → Runtime identified |

**Defect and repair.** Reinstalling the editor cannot fix shell working directory. Change directory first, then reopen the shell if an official runtime install updated PATH.

**AI drawer.**

> Given my shell name, version output and project tree, suggest the next single read-only check. Explain what each possible result means.

Provide redacted terminal output. Confirm command syntax matches the shell before entering it. Skip AI when copying actual version output.

**Independent practice.** In your terminal use pwd, or Get-Location in PowerShell, move to your planner folder and run node --version and npm --version after selecting a supported Node release.

**Completion evidence.** Give correct diagnosis for both fixture failures and record real version output or the exact setup blocker. Record the local submission as **External practice · self-attested**.

**References.** [Node.js releases](https://nodejs.org/en/about/previous-releases) · [CS2023](https://csed.acm.org/knowledge-areas/)

### 09.02 — Lockfile and reproducible install

**Stage caption.** “A clean install should report manifest mismatches instead of hiding them.”

**Objective.** Predict npm ci behavior given lockfile presence and agreement with the manifest.

**Inspection drawer.** A package manifest declares dependencies and scripts. A lockfile records resolved dependencies. npm ci needs the lockfile and can fail if it disagrees with the manifest. Package choices and lifecycle scripts have trust implications. Review their source and purpose before installing.

**Controls and state.** Select lock state Match, Drift or Missing. Select project manifest Approved or Unreviewed. Run simulated npm ci checks approval, lock presence and agreement. Record tree installed only on success.

**Reset state.** Match; Approved; no dependency tree.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Match | Manifest reviewed → Lock agrees → Install succeeded (fixture) |
| Drift | Manifest reviewed → Lock differs → Install blocked |
| Missing | Manifest reviewed → Lockfile required → Install blocked |
| Unreviewed | Review manifest and scripts first → No install modeled |

**Defect and repair.** Deleting the lockfile discards resolution evidence and fails npm ci. Regenerate it intentionally in a reviewed change when dependencies are genuinely required, then verify the clean install.

**AI drawer.**

> Compare the manifest and lockfile change. Explain which direct dependency changed and which package scripts may execute, without running anything.

Provide selected diff, excluding credentials. Inspect the actual packages and scripts. Do the approval check yourself.

**Independent practice.** In a practice project with a reviewed package and lockfile, run npm ci and record output and exit. For a dependency-free project record why the install step is unnecessary.

**Completion evidence.** Distinguish absent lock from drift and include actual setup evidence. Record the local submission as **External practice · self-attested**.

**References.** [npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci) · [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)

### 09.03 — Ports and configuration

**Stage caption.** “A running local server still needs a free port and valid configuration.”

**Objective.** Diagnose configuration and binding errors before verifying a loopback request.

**Inspection drawer.** A port identifies an endpoint on an address. This development server binds to loopback so the same machine can reach it. An environment variable is supplied to a process. Build tools may expose specifically configured values to the browser. Never place secrets there.

**Controls and state.** Config Present/Invalid and port 4173 Free/Occupied. Start first validates config, then binds. Probe only reports fixture 200 while listening. Stop returns to not listening. Repeat Start while listening reports Already running. No host sockets opened.

**Reset state.** Present; Free; stopped.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Default Start then Probe | Config accepted → Listening on 127.0.0.1:4173; then HTTP 200 |
| Invalid config | Missing or invalid setting → Not listening |
| Occupied | Config accepted → Address in use → Not listening |
| Stop then Probe | Stopped; then No listener → No HTTP response |

**Defect and repair.** A generated setup guide assumes every port problem is fixed by killing a process. Identify which process owns the port or select an allowed different port. Retest the documented URL.

**AI drawer.**

> From these startup lines, classify missing configuration, port conflict or successful bind. Suggest a read-only check first.

Remove values and show names and error text. Verify by opening the exact loopback URL. Avoid giving credentials or ending unknown processes.

**Independent practice.** With Node available, use the minimal local server specified in the reference project and inspect the first request. Stop it using Ctrl+C and try reloading.

**Completion evidence.** Demonstrate stopped and running states and record an actual URL and response observation. Record the local submission as **External practice · self-attested**.

**References.** [Node.js releases](https://nodejs.org/en/about/previous-releases) · [RFC 1918](https://www.rfc-editor.org/rfc/rfc1918)
