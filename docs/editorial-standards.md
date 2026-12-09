# Editorial standards

Use beginner-facing terms without weakening technical distinctions. Define each term where it first becomes useful, then link to that lesson. Introduce a concrete problem, then show the one distinction needed to solve it. Put definitions, consequences, and what to look for next to the relevant example. Keep deep traces and reference material available in drawers.

## Lesson and evidence review

- Give every lesson a stable ID, observable objective and an independent transfer task. Start from a usable example. Choose prediction, manipulation, comparison, or explanation according to what helps the learner discover the rule. Prioritize observations of changed or unchanged state.
- Use short fixtures that distinguish rules. Include a normally accepted input, a boundary event and a realistic failure where relevant. Write exact decision priority and protected state. Avoid fictitious success receipts, score-only completion and simulated claims of real execution.
- Explain a defect by connecting the behavior, cause, reproducing condition and corrected observation. Reserve “AI slop” for an evidence-backed failure of correctness, maintainability or integrity. Origin alone proves no defect.
- Give an AI prompt a defined task, actual context and an evidence contract. Place any action behind the learner's scope and permission decision. Provide a manual workflow and require independent prediction, observation or explanation. Do not paste credentials or private records into teaching examples.
- Integrate quality into features. Check accessible operation from the first control, use synthetic data, protect state on errors and compare against defined acceptance criteria. Security tasks inspect defensive behavior and expected denials.
- Use GitHub-flavored Markdown and relative links for internal navigation. Check that IDs, anchors, filenames and exact strings agree. Leave original design artifacts byte-for-byte intact.

## Research and publication

Cite the authoritative specification for semantics and the current product documentation for behavior that changes. Tie a source to the decision or claim it supports. Record review date and document or tool version when available. Product pages can be rolling; record the exact environment in lab evidence rather than inferring an installed version. State unsupported claims as open questions. Mark proposed outputs as expected, modeled events as simulations and observed results as actual. Scope any education findings to their population and method. See [source register](research/sources.md).

Check commands and code in a fresh supported environment before student release. Identify shell, project directory, runtime, inputs and observable output. Report what ran and what remains for validation. Review every new lesson from a beginner, engineering, education, implementation and defensive-security perspective. A pilot should record where learners mispredict, get blocked or use a reset, and whether they can transfer the rule to a novel exercise.
