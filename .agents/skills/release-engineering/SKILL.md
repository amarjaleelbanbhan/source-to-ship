---
name: release-engineering
description: Prepare or review Source to Ship GitHub branches and PRs, inspect GitHub Actions failures and quality gates, or verify a Vercel preview, production candidate, and rollback.
---

# Release Engineering

## Inputs

Use the requested action and its authorization, remote/base/head, candidate commit, workflow and required checks, and current Vercel project and environment if applicable. Read [Git and GitHub](../../../docs/chapters/10-git-github.md), [CI/CD](../../../docs/chapters/19-ci-cd.md), [deployment](../../../docs/chapters/20-deployment.md) and [readiness](../../../docs/implementation-readiness.md).

## Workflow

1. Inspect repo status, upstream, PR base and exact candidate SHA. If work depends on an open PR, base the follow-up on that branch and describe the dependency. Scope commits and review the diff. Do not merge unreviewed work, rewrite history or force-push. Use existing authenticated access only for the authorized operation.
2. For failing CI, identify the event, workflow, runner, checked-out SHA or merge ref, and first failing required step from observed logs. Use authenticated GitHub tools for exact metadata and logs. Keep skipped or canceled steps distinct from failures and mark external checks separately. Use systematic-debugging to reproduce locally at the matching revision when possible. Change the cause without bypassing checks.
3. For workflows, use the actual lockfile and commands, least-privilege permissions, reviewed pins and artifacts tied to the passing candidate. Separate untrusted PR checks and deployment. Confirm required-status configuration before claiming merge is blocked. Missing checks are missing evidence. Use anti-ai-slop and security-review before a release decision.
4. For a Vercel deployment, verify repo/project, environment, protection policy and candidate identity. Review current official Vercel promotion, rebuild and rollback behavior. Start with preview where supported and authorized. Smoke exact release routes, critical lesson action, failure/retry and persisted progress. After authorized promotion, verify the production pointer and smoke the artifact that actually serves traffic. Reverify after a build or rollback and record the earlier compatible target.

## Output and verification

Return actual PR/run/preview URLs and SHA where available, step status and smoke evidence, blockers and rollback target. Treat a simulated pipeline, local check or dry run as separate evidence. Keep production operations within authorization. If a first deploy defaults to production or an environment/commit cannot be confirmed, document the held operation and continue with safe local evidence.
