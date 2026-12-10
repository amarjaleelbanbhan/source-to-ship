# Release readiness

On 9 December 2026, [PR #10](https://github.com/amarjaleelbanbhan/source-to-ship/pull/10) merged to main at [eabb433](https://github.com/amarjaleelbanbhan/source-to-ship/commit/eabb4337ac4e908fab5b68542a308938b8476b20). The [main verification run](https://github.com/amarjaleelbanbhan/source-to-ship/actions/runs/48358921783) passed. The linked Git project deployed the merge commit automatically. Vercel reported that exact SHA as Ready in Production, with the public course URL as an alias. [Deployment record](https://vercel.com/amarjaleelbanbhans-projects/source-to-ship/CEyEt2Pxw7k54jYgV5s4jEfqWhTi) · [Public course](https://source-to-ship.vercel.app/)

## Checks on the merged release

- Built the static export on Windows and reran the 14 focused Chromium regressions for issues #11–22. All 14 passed. Main CI also executed the 285 documented scenarios. The [scenario register](scenario-verification.md) explains the per-row oracles and the [learning experience audit](learning-experience-audit.md) records the earlier redesign checks.
- Loaded the homepage, About, the 14 corrected lesson routes and an invalid route in Chromium at 390 CSS pixels with reduced motion. The 16 public routes returned HTTP 200 and the invalid route returned 404. All 17 responses had a Content Security Policy and a nosniff header. No page-level horizontal overflow or uncaught JavaScript error was observed in this run.
- On production, used the keyboard to submit a task on the working wireframe in 07.01 and confirmed the new row. In 04.02, requested a missing path and confirmed the distinct missing page, then corrected the path and confirmed the rendered tasks. The 404 and recovery in this exercise are modeled browser outcomes.

## Acceptance and future releases

Dot’s independent acceptance of the corrected lessons, owner visual and comprehension signoff, the beginner pilot and manual assistive-technology review remain pending. Use the [Book 01 acceptance worksheet](book01-acceptance.md) to run and record these checks. For later releases, use the [Git-backed release runbook](../../README.md#vercel-release) to verify the candidate, authorized release path and rollback target.
