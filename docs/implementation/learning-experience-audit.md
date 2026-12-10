# Learning experience audit

Baseline revision `9dcd60c`, the merge of PR #4. The owner reported that it was hard to tell what individual lessons taught, what their controls meant, and why a simulation existed. Automated scenario results establish modeled behavior. They cannot establish understanding.

## What the baseline put in the learner’s way

- The homepage offered links to simulations before explaining the project or where a beginner should start.
- Lesson pages showed a short caption followed immediately by the same control and output hierarchy. A ticket and a frame suggested transport in lessons about reading code, comparing evidence, or examining a requirement.
- Essential context appeared in a closed inspection drawer. Terms such as step, context, runtime, or oracle could appear before the learner had a reason to use them.
- Outcomes often exposed a status or checkpoint with little visible explanation of its consequences. The HTTP exercise now pairs response codes with what happened to the saved task.

## Teaching references

| Reference | Observed teaching technique | Used here |
| --- | --- | --- |
| [Bartosz Ciechanowski, Gears](https://ciechanow.ski/gears/) | Opens with a familiar fan and one speed control, then uses a marked disc and paths to isolate what changes. | Let the learner change a real variable such as price before naming the rule. |
| [Red Blob Games, A*](https://www.redblobgames.com/pathfinding/a-star/introduction.html) | Begins with a working path, then separates the map from the graph and calls out what the graph cannot represent. | Show a modeled browser exchange and distinguish its messages from real traffic. |
| [Jay Alammar, The Illustrated Transformer](https://jalammar.github.io/illustrated-transformer/) | Starts with input and output, opens the box into two parts, then adds internal representations. | Establish browser and server before introducing assets, APIs, and database checks in later lessons. |
| [Distill, How to Use t-SNE Effectively](https://distill.pub/2016/misread-tsne/) | Holds the input visible while comparing outputs under changed settings. Counterexamples reveal interpretation traps. | Keep requirements and test expectations fixed while changing the implementation rule. |
| [Seeing Theory, Basic Probability](https://seeing-theory.brown.edu/basic-probability/index.html) | Connects a coin toss to long-run results, then lets the reader change the underlying probability. | Give quantity and price separate controls and show the resulting change at once. |
| [3Blue1Brown, Linear Transformations](https://www.3blue1brown.com/lessons/linear-transformations/) | Follows the same object across a transformation and retains the original grid as a reference. | Track named values beside instructions and retain commit ancestors as branches diverge. |
| [MIT, The Missing Semester](https://missing.csail.mit.edu/) | Puts tool concepts in runnable engineering contexts and integrates AI into tool-centered lessons. | Tie steps back to a working student project, with independent operation and verification. |
| [Josh W. Comeau, Interactive Guide to Flexbox](https://www.joshwcomeau.com/css/interactive-guide-to-flexbox/) | Pairs short contextual explanation with live code effects. Introduces controls as the relevant constraint arises. | Introduce the specific code line and its effect together, then let the learner vary its input. |

## Verification and human review

The [redesign register](lesson-redesign-register.md) records the chosen treatment and the remaining scope for each lesson. Compare the desktop and mobile renderings with the baseline and exercise the changed examples with keyboard input and reduced motion. The existing verification suite still exercises technical outcomes and externally self-attested practice separately.

At application revision [`b724d62`](https://github.com/amarjaleelbanbhan/source-to-ship/commit/b724d62b852ee51917af6b0a6904461be326b0b9), all 75 lessons had individually authored inline teaching context and a visible independent practice section. Sixteen lessons gained a separate concept demonstration. The other 59 use the adapted evidence exercises and lesson-specific introductions. The existing technical exercises share a trace and progress controller with separate sequence, comparison and selected mechanical views. Prediction and replay controls are disclosed on demand.

The [application verification run](https://github.com/amarjaleelbanbhan/source-to-ship/actions/runs/48293986710) passed curriculum validation, lint, strict types, unit and scenario checks, static export and three-browser coverage. All 285 documented scenario oracles passed. The first revision’s browser failure came from a test trying to select a title after the blank submission; the revised test asserts an empty selection before adding a task and selects the title only after the write.

Chromium captured the baseline and candidate homepage and 75 lesson routes at 1440 and 390 CSS px with reduced motion. All 304 captures returned HTTP 200 with zero page-level horizontal overflow. That sweep measures rendered initial states. It does not evaluate every alternate interaction state across browsers. Focused Playwright cases exercised the 16 new demonstrations and the original test suite still traces the technical exercises. The protected [Git preview](https://source-to-ship-r6kvs45cf-amarjaleelbanbhans-projects.vercel.app/) served the matching revision with `noindex`; authenticated smoke checks covered Home, 01.01, 10.02, 20.02, About and the custom 404.

The merged [review checkpoint](release-readiness.md) records the follow-up fixes and verifies the matching deployment. Owner comprehension review and a genuine beginner pilot remain pending. Use the [Book 01 acceptance worksheet](book01-acceptance.md) to record how a learner describes the problem, explains the outcome and transfers the rule to an unfamiliar example.
