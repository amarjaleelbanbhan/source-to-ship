# Implementation decisions

- Build from the current main branch and integrate the owner-merged skills branch. PR #2 targeted the curriculum branch after PR #1 had merged, so its merge did not update main.
- Generate static App Router routes from the approved chapter specifications. Render reviewed instructional prose on the server and keep interactive state in components that need it.
- Model runs using deterministic domain transitions. Play and step reveal checkpoints from the same model. Store only earned progress and a validated resume location locally.
- Select the active workbench family at the server route boundary and disable automatic prefetch for chapter and lesson-tab lists. The benchmark reports request counts and downloaded JavaScript separately.
- Keep an unreadable or future progress schema intact until the learner chooses to clear it. Browsers that block storage can run lessons with progress held in memory for the open page.
