---
name: security-review
description: Perform a defensive review of Source to Ship trust boundaries, authored content, local progress, dependency changes, workflow privileges, or release exposure.
---

# Security Review

## Inputs

Read the change, involved data and permissions, [visual contract](../../../docs/visual-implementation-contract.md), [security chapter](../../../docs/chapters/18-security.md), and any observed checks or release configuration. Distinguish the course site, synthetic workbench and optional learner project.

## Workflow

1. Trace data from user controls, URL, authored MDX and storage to the DOM and any actual network or tool boundary. Check runtime input and shape validation, plain text rendering and repository-reviewed MDX components. Review access and ownership checks only where a real service is part of authorized scope. Verify simulations cannot send requests, run SQL, launch agents or deploy code.
2. Review persisted progress and data minimization, reset scope, malformed and unsupported records, and behavior when storage is denied or full. Flag exposed credentials, build-time environment values that reach the browser, output or logs containing sensitive input, and unneeded infrastructure.
3. Review changed dependency provenance, versions and lifecycle scripts before executing them. For workflows, inspect triggers, runner context, minimum token permissions, full Action pins, artifact identity and where secrets are available. Keep release credentials out of untrusted checks.
4. Confirm controls with defensive negative cases and safe synthetic values. Check rejected operations do not mutate state or emit success. Use supplied or authorized defensive evidence. Redact logs, and when exposure is suspected name the affected scope and required containment without repeating values.

## Output and verification

Return prioritized findings with affected boundary, evidence, risk, fix and retest. Separate confirmed failures from unavailable evidence. If a critical finding or material unverified release control remains, surface the release impact through release-engineering. Avoid adding services or permissions to complete a review.
