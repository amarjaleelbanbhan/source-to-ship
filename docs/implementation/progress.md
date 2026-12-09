# Implementation progress

- The concept-first redesign starts from `9dcd60c` on `redesign/visual-learning-experience`. See the [learning audit](learning-experience-audit.md), [lesson redesign register](lesson-redesign-register.md), [brand studies](brand-design.md) and [owner acceptance issue](https://github.com/amarjaleelbanbhan/source-to-ship/issues/9).

- The release candidate implements 22 chapters, 22 workbench families and 75 interactive lessons. The [task register](task-register.md) tracks the 285 documented scenario rows. Navigation, search, glossary, previous and next lesson, resume and local progress are connected.
- The [verification record](verification.md) describes the test scope, performance and issues corrected during review. Browser coverage includes the default path of all 75 modes and selected alternate and recovery paths.
- Application commit `c7862c8` passed all local and [hosted verification gates](https://github.com/amarjaleelbanbhan/source-to-ship/actions/runs/48238664621), including 209 Vitest and 17 Chromium Playwright checks.
- The [implementation pull request](https://github.com/amarjaleelbanbhan/source-to-ship/pull/3) records the head commit and verified check status. Live preview access and human acceptance are listed in [known issues](known-issues.md).
- The independent autopsy reran the `b1ef125` baseline and added a [per-scenario test register](scenario-verification.md) and [release handoff](release-readiness.md). See the [finding log](autopsy-report.md) for recorded defects and regressions.
