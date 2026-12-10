# 02. AI Literacy and Collaboration

- **Prerequisites:** 01
- **Required prior knowledge:** Read a small input–rule–output example
- **Difficulty and estimated duration:** Beginner · 75 minutes, including practice
- **Practical deliverable:** A prompt record, an evidence ledger and one manually checked AI claim
- **Research reviewed:** 2026-12-09. See [source register](../research/sources.md).
- **Status:** Lesson and simulation specification. Acceptance scenarios describe expected behavior.

## Learning objectives

- 02.01 Classify a generated claim as supported, contradicted or unverified using the supplied source cards.
- 02.02 Compute which cards fit and identify the omitted item under the stated packing rule.
- 02.03 Assemble a prompt that exposes what can be verified and identify one remaining unknown.
- 02.04 Predict whether a proposed edit is displayed, denied or performed by this model.
- 02.05 Reject an invented browser API and confirm a documented way to update plain text.

## Workbench

Context cartridge rack → sample response press → evidence and permission stamps.

Apply the [shared implementation and acceptance contract](../visual-implementation-contract.md) to modeled behavior. The station names describe domain states and event order. The [lesson redesign register](../implementation/lesson-redesign-register.md) records learner-facing compositions. Any interaction must be legible and keyboard-operable without motion.

### 02.01 — What an LLM does

**Teaching sequence.** Keep the assistant’s claim fixed while the learner checks three possible observations in the same planner. With no captured result the claim remains unverified. In run A both tasks appear and the completed count is one. In run B the count is still one but the completed task is missing. Explain the DOM and textContent before the technical evidence exercise, which transfers the same check to a browser claim.

**Stage caption.** “A confident sentence still needs evidence.”

**Objective.** Classify a generated claim as supported, contradicted or unverified using the supplied source cards.

**Inspection drawer.** A language model generates tokens from context. Different responses can follow the same question. This rack holds fixed example answers and cannot call a model. Citation text is a claim about a source. Open the source and compare its scope to the statement.

**Controls and state.** Select sample A or B, then attach DOM reference or No source. A says textContent can write text to an element. B says textContent is a browser library you must install. Confirm compares claim to selected evidence.

**Reset state.** Sample A; No source; status Unverified.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| A with DOM reference | Open DOM card → Match Node property → Supported |
| B with DOM reference | Open DOM card → Browser API requires no added library → Contradicted |
| B with No source | No source attached → Unverified |

**Defect and repair.** The invented install step looks plausible in a code block. Follow the browser API reference and try the property in the local 01 starter.

**AI drawer.**

> Explain what result.textContent does in this browser snippet. Name one official documented API and quote the identifier exactly.

Provide the short script. Expect a description you can compare with the DOM reference. Skip AI while assigning your first evidence verdict.

**Independent practice.** Verify a claim from a real assistant or use sample B. Record the claim, source section and revised conclusion.

**Completion evidence.** Submit both an unverified and a checked verdict in stage and provide one evidence record. Record the local submission as **External practice · self-attested**.

**References.** [OpenAI prompting](https://developers.openai.com/api/docs/guides/prompt-engineering) · [CS2023](https://csed.acm.org/knowledge-areas/)

### 02.02 — Context and limitations

**Stage caption.** “Every context slot has a cost in this model.”

**Objective.** Compute which cards fit and identify the omitted item under the stated packing rule.

**Inspection drawer.** A context window limits what a model can process at once. Products can pack, summarize or retrieve context differently. Here eight teaching units fit. The rack loads cards in displayed order and holds any whole card that does not fit.

**Controls and state.** Include Goal, Code and Boundary cards with checkboxes; each costs 3 units. Pack processes Goal then Code then Boundary, without partial copies. Show loaded IDs, omitted IDs and used/8.

**Reset state.** Goal and Code selected; used 0/8 before Pack.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| All selected, Pack | Goal loaded: 3/8 → Code loaded: 6/8 → Boundary omitted: requires 3 → Used 6/8 |
| Goal and Boundary only | Goal loaded: 3/8 → Boundary loaded: 6/8 |
| None | No context supplied → Used 0/8 |

**Defect and repair.** A draft packet includes two old transcripts and omits the current rule. Replace old history with the current rule plus one counterexample. Check the loaded cards before interpreting the response.

**AI drawer.**

> Identify the shortest facts you need to review this counter rule. List unknowns separately and ask before inventing a value.

Share the current rule and one input. Expect a short context list. Inspect omissions yourself and keep private records outside the packet.

**Independent practice.** Prepare a handoff for someone who has never opened your counter. Compare the long and short packets by checking which inputs and rules each retains.

**Completion evidence.** Load Boundary in one stage run and omit it in another. Deliver a packet with a limit, initial value and observed trace. Record the local submission as **External practice · self-attested**.

**References.** [OpenAI prompting](https://developers.openai.com/api/docs/guides/prompt-engineering) · [Codex AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)

### 02.03 — Prompt construction

**Stage caption.** “Ask for a behavior and a way to check it.”

**Objective.** Assemble a prompt that exposes what can be verified and identify one remaining unknown.

**Inspection drawer.** Goal describes the change. Context describes the present behavior. Constraints narrow changes. Verification gives examples with expected results. A complete request leaves room for an incorrect answer.

**Controls and state.** Toggle four cards Goal=adjust count limit, Context=starter count begins at zero, Constraint=do not add dependencies, Verification=4+2 must stay 4 at limit 5. Assemble emits one log entry per missing field and concludes with a receipt.

**Reset state.** Goal on, others off; blank receipt.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Goal only | Goal attached → Missing current behavior → Missing scope → Missing expected result → Ambiguous request |
| All four | Four fields attached → Awaiting review |
| Goal off | Add a goal → Draft incomplete |

**Defect and repair.** “Make it better” can yield a redesign. Add a behavior and the exact blocked case. Reject a resulting patch if it changes unrelated UI or accepts 6.

**AI drawer.**

> Before proposing changes, restate the counter rule from this prompt and name one unanswered question. Then suggest a dry-run case.

Use the assembled packet. Compare the proposed case to your acceptance table and reject a mismatched rule. Make the first requirement choice yourself.

**Independent practice.** Rewrite a vague request about your own counter as four concrete fields.

**Completion evidence.** Produce both receipt states, then verify your revised request includes an observable expected result and a scope limit. Record the local submission as **External practice · self-attested**.

**References.** [OpenAI prompting](https://developers.openai.com/api/docs/guides/prompt-engineering) · [IEEE SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf)

### 02.04 — Chat versus agent

**Stage caption.** “A suggested action and a permitted action are different events.”

**Objective.** Predict whether a proposed edit is displayed, denied or performed by this model.

**Inspection drawer.** A chat surface can return text. An agent may be equipped to call tools subject to policy. This bench models one fixture edit. Approval is scoped to that action. No tool runs.

**Controls and state.** Select mode Chat or Agent; permission Read only or Allow title edit; choose Proposed action Edit title or Read title. Submit evaluates mode first, then permission. Modeled file title changes only after an allowed edit.

**Reset state.** Chat, Read only, Edit title; title Tasks; proposed title Today.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| Chat, Edit title | Suggestion displayed → File title: Tasks |
| Agent, Read only, Edit title | Write denied → File title: Tasks |
| Agent, Allow title edit, Edit title | Write allowed → File title: Today |
| Agent, either permission, Read title | Read allowed → Current title displayed |

**Defect and repair.** A sample answer says “I changed it” while operating in Chat. Inspect the before and after file text. Treat claimed edits as unverified until the exact diff or file confirms them.

**AI drawer.**

> Given a read-only task, describe the file you would inspect and report proposed changes as suggestions. Do not request write access.

Provide a file excerpt. Expect a reading report. Compare named identifiers directly. Keep permissions unchanged during evidence collection.

**Independent practice.** Use a copy of your notes. Record one suggestion separately and apply it manually.

**Completion evidence.** Demonstrate denied edit then allowed fixture edit and identify the manual change in a diff or side-by-side comparison. Record the local submission as **External practice · self-attested**.

**References.** [Codex approvals and security](https://learn.chatgpt.com/docs/agent-approvals-security) · [Claude Code permissions](https://code.claude.com/docs/en/permissions)

### 02.05 — Check claims

**Stage caption.** “Check the exact API name before using generated code.”

**Objective.** Reject an invented browser API and confirm a documented way to update plain text.

**Inspection drawer.** The documented textContent property changes the element’s visible text. Snippet B tries to call setVisibleText as a method. Since that method does not exist on the element, the call throws a TypeError and the text stays unchanged.

**Controls and state.** Select snippet A result.textContent = 'Done' or B result.setVisibleText('Done'). Attach MDN property card or None. Inspect records the evidence decision. Run sample models output for the selected snippet independently of the citation selection.

**Reset state.** B; None; visible Waiting.

**Trace and acceptance fixtures.** Rows are Given the listed inputs, When the learner runs the action, Then show the ordered lesson events and final readout. The first row is the guided demonstration. Later rows are modification cases. Each arrow advances a stage checkpoint. Event text serves as the log and the visible station label or receipt. Interpret transitions using the lesson rules and the shared contract.

| Inputs or scenario | Ordered model events and final readout |
| --- | --- |
| B, No source, Inspect then Run sample | Unverified → TypeError: method unavailable → Visible: Waiting |
| A, MDN card, Inspect then Run sample | Documented property → Text assigned → Visible: Done |
| B, MDN card | No matching method on reference card → Unverified |

**Defect and repair.** An invented API appears in a polished answer. Search by exact identifier then compare a real documented property and run a small disposable example.

**AI drawer.**

> Compare these two snippets against the documented Node interface. Return the exact page and what I should observe in the starter.

Provide the snippets and the browser context. Verify the link and run the documented version. Avoid giving private code to check a public identifier.

**Independent practice.** Identify one identifier in a generated suggestion and find its reference. Exercise the corrected change on your counter copy.

**Completion evidence.** Match exact identifier to evidence and distinguish impact on the actual page from the model's receipt. Record the local submission as **External practice · self-attested**.

**References.** [MDN textContent](https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent) · [OpenAI prompting](https://developers.openai.com/api/docs/guides/prompt-engineering)
