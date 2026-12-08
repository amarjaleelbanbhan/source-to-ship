# 02. AI literacy and collaboration

Status: implementation-ready syllabus draft; simulations/labs not executed. Review date: 2026-12-09.
Prerequisites: 01. Guided project: Student Task Planner.

## Learning outcome
Student distinguishes sample output from evidence and demonstrates denial of an unauthorized action.

## Visual stage
**Micro-caption:** AI predicts useful responses, not guaranteed facts. Context and verification change what you can trust.

Context cartridge rack, instruction/evidence cards, assistant/agent selector, output receipt and evidence stamp.

Initial model: Teaching budget=8 token-units (not real tokenizer), cards=[], mode=chat, permissions=read-only; deterministic sample response catalogue.

Apply [shared implementation contract](../visual-implementation-contract.md). Each lesson is a mode of this bench; retain controls, live readout and raw evidence drawer. Reset returns to initial model. Use explicit SIMULATION label for modeled operations.

## Lesson sequence and behavior
### 02.01 — What an LLM does
- Learner action: Choose a question and compare two sample outputs.
- Transition and visual feedback: Display fixed labeled examples with plausible and unsupported statements; mark evidence independently.
- Acceptance fixture: Claim package X exists stays unverified until source card matches.
- Inspect / teaching notes: LLMs generate token sequences; fluent wording is not proof; examples are simulated.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 02.02 — Context and limitations
- Learner action: Add or remove instruction cards.
- Transition and visual feedback: Sum illustrative units; overflow marks context omitted in this model, not universal truncation behavior.
- Acceptance fixture: 3+3+3 units >8 -> overflow; remove one ->6.
- Inspect / teaching notes: Context windows vary; actual systems may summarize/truncate/retrieve.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 02.03 — Prompt construction
- Learner action: Assemble goal, context, constraints and verification cards.
- Transition and visual feedback: Show missing fields and corresponding response weaknesses; never promise perfect output.
- Acceptance fixture: Goal only -> ambiguous; all cards -> better specified but unverified.
- Inspect / teaching notes: Use evidence, scope and output format; no magic wording.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 02.04 — Chat versus agent
- Learner action: Toggle mode and approve/deny file edit.
- Transition and visual feedback: Chat emits suggestion; agent simulation proposes tool call; denied edit leaves state unchanged.
- Acceptance fixture: Read-only + edit -> denied; approval permits scoped fixture edit.
- Inspect / teaching notes: Permissions are enforced controls, instructions are guidance; redact secrets.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

### 02.05 — Check claims
- Learner action: Match claims to source or test.
- Transition and visual feedback: Only explicit evidence marks supported; contradicting source flags claim.
- Acceptance fixture: Invented API remains unsupported even with polished response.
- Inspect / teaching notes: Research authoritative docs; unknown is legitimate.
- Checkpoint: learner predicts result before running, then explains the observed outcome; store completion only after exercising the fixture or mark external work self-attested.

## Inspect actual rule & prompt
Copyable prompt:
> I want to build a small task planner. Ask questions about missing constraints, separate assumptions from facts, cite official sources for technical claims, and propose checks. Do not implement yet.

## Independent exercise and completion
Deliverable: Create a scoped prompt and evidence ledger with one rejected unsupported claim. Evidence: Student distinguishes sample output from evidence and demonstrates denial of an unauthorized action. Include actual outputs or screenshots for external work, not simulated proof. Common mistakes drawer contrasts each acceptance failure with the corrected behavior; no fabricated success.

## Sources
- https://www.anthropic.com/research/claude-code-best-practices
- https://learn.chatgpt.com/guides/best-practices
