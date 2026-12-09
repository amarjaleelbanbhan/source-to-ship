# 10. Git, GitHub and Collaboration

- **Prerequisites:** 09, 06
- **Required prior knowledge:** Edit and compare files in a project directory
- **Difficulty and estimated duration:** Beginner–intermediate · 105 minutes, including practice
- **Practical deliverable:** Baseline commit, focused pull request and demonstrated revert
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 10.01 Distinguish working file, staged content and committed snapshot after successive edits.
- 10.02 Resolve one model conflict and distinguish push, fetch and merge.
- 10.03 Explain why revert preserves shared history and why ignoring a file does not erase it.

## Workbench

Working tree and index cards → branch track → remote review and revert rails.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md) to modeled behavior. The station names describe domain states and event order. The [lesson redesign register](../implementation/lesson-redesign-register.md) records learner-facing compositions. Any interaction must be legible and keyboard-operable without motion.

### 10.01 — Working tree, stage and commit

**Teaching sequence.** Start with `task.txt` containing Base. Have the learner edit it to A, stage A, then edit the same file to B. Before the commit, display working B, staged A and committed Base side by side. After the commit, show C1 containing A and the working file still containing B. Explain inline that Git commits the staged copy and leaves the later edit uncommitted.

**Stage caption.** “A commit captures the staged version of a file.”

**Objective.** Distinguish working file, staged content and committed snapshot after successive edits.

**Inspection drawer.** Git tracks a series of snapshots. Editing affects the working tree. Staging chooses content for the next commit. A commit reads the index even if the same file was edited again afterward.

**Controls and state.** Track task.txt values Base, A, B. Edit chooses next value, Stage copies working version into index and Commit appends staged snapshot if it differs from HEAD. Inspect shows HEAD, index and worktree.

**Reset state.** HEAD C0: Base; index Base; worktree Base.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Edit A, Stage, Edit B, Commit | Working A → Index A → Working B → C1 contains A → Unstaged B remains |
| Commit from initial | No staged changes → HEAD C0 |
| Stage B after first trace, Commit | Index B → C2 contains B |

**Defect and repair.** “Committed B” can be false if the last stage held A. Compare git diff and git diff --cached before committing.

**AI drawer.**

> Given these three git status snapshots, tell me which content the next commit would capture. Keep staged and unstaged edits separate.

Include status and redacted diffs. Verify with git show HEAD after the real commit. Predict first.

**Independent practice.** In a scratch repo edit, stage, edit again and inspect both diffs. Commit the staged version and inspect HEAD.

**Completion evidence.** Reproduce index/worktree divergence and submit the three snapshots. Record the local submission as **External practice · self-attested**.

**References.** [Pro Git](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository)

### 10.02 — Branches, remotes and review

**Teaching sequence.** Grow an original commit graph from one shared snapshot through diverging branches and a merge with two parents. Introduce the remote and review activity after the local history makes sense.

**Stage caption.** “Move a branch through review without confusing local and remote state.”

**Objective.** Resolve one model conflict and distinguish push, fetch and merge.

**Inspection drawer.** A branch points to a commit. Push can update a remote branch while main stays unchanged. Fetch updates local knowledge of remote references. A pull request proposes integrating changes. Conflict means Git needs a chosen resolution.

**Controls and state.** Fixture local feature F edits title to Study and remote main M edits same line to Today from C0. Controls Push feature, Fetch main, Open PR, Merge, Resolve using Study/Today. Merge requires feature pushed and main fetched. Divergence on title opens conflict; Resolve creates merge result in feature. A new Push replaces the prior remote feature and clears any approval. Approve is enabled only after this push. In the initial divergence Merge runs the conflict check before the approval check; after resolution Merge requires current approval. After pushing resolved feature, Approve and Merge updates remote main.

**Reset state.** Local main C0, local feature F, remote main M, no PR, no remote feature.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Push, Fetch, Open PR, Merge | Remote feature F → origin/main M → PR open → Conflict: title |
| Resolve Study, Push, Approve, Merge | Resolution: Study → Resolved feature pushed → Approved → Remote main updated: Study |
| Open PR before Push | Push feature first |
| Repeat Merge after merged | Already merged |

**Defect and repair.** A bot claims push merged to main. Inspect both remote refs and PR state. Confirm the final diff still includes the intended resolution.

**AI drawer.**

> Summarize this PR by requirement and user-visible change. If a merge conflict exists, present both meanings without choosing automatically.

Supply changed lines and rationale. Resolve using the owner’s intent and repeat checks. Do not delegate the independent review.

**Independent practice.** Follow GitHub Skills introduction with a practice branch if you have an account. Otherwise submit a local diff and use a peer review or written mock PR labeled local.

**Completion evidence.** Reproduce and resolve a collision and show a reviewed final diff. Record the local submission as **External practice · self-attested**.

**References.** [GitHub Skills](https://github.com/skills/introduction-to-github) · [GitHub pull request reviews](https://docs.github.com/en/pull-requests/reference/pull-request-reviews) · [Pro Git](https://git-scm.com/book/en/v2/Git-Basics-Recording-Changes-to-the-Repository)

### 10.03 — Revert and repository hygiene

**Stage caption.** “Undo a shared change with a new commit.”

**Objective.** Explain why revert preserves shared history and why ignoring a file does not erase it.

**Inspection drawer.** git revert creates a new commit applying an inverse change when it succeeds. It can conflict in real history. A .gitignore entry tells Git to ignore untracked matches. It does not remove already tracked material, and deleting a known exposed secret does not revoke it.

**Controls and state.** Track C0 Working then C1 Broken on main at reset. Revert C1 once appends C2 Working. Repeat reports No effect in this fixture. Choose secret fixture Untracked .env or Tracked .env; Add ignore shows effective ignore only when untracked. No real credential.

**Reset state.** HEAD C1; untracked .env containing fixture text only; ignore absent.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Revert C1 | Read C1 diff → Apply inverse → C2 restores Working |
| Repeat revert | Already reverted in fixture → C2 unchanged |
| Ignore untracked | .env omitted from new staging |
| Ignore tracked | .env remains tracked → Review exposure |

**Defect and repair.** Removing a committed token and ignoring the file leaves prior history and any copied values. For a real exposure revoke or rotate first, then coordinate cleanup. Practice with a marker, not a credential.

**AI drawer.**

> Explain what the proposed revert changes using these two commit summaries. Separate current tracking, old history and credential revocation.

Provide commit IDs and sanitized paths. Verify git status, git log and final content yourself.

**Independent practice.** In a scratch repo create a defective change and revert its identified commit. Add .env to ignore before creating a synthetic file and inspect status.

**Completion evidence.** Show append-only recovery and distinguish tracked and untracked fixtures. Submit the history and final working observation. Record the local submission as **External practice · self-attested**.

**References.** [git revert](https://git-scm.com/docs/git-revert) · [NIST SSDF 1.1](https://csrc.nist.gov/pubs/sp/800/218/final)
