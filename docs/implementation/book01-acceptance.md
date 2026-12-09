# Book 01 acceptance

Confirm the deployed commit in [release readiness](release-readiness.md). Record technical verification, Dot’s independent review, the beginner pilot, and owner signoff separately. No pilot or owner signoff is recorded here.

## Owner and independent review

- Start on the [homepage](https://source-to-ship.vercel.app/) at a narrow width. Find the first lesson, identify what the guided project builds, and return to a lesson using search and navigation.
- Try the [PR #10 corrections](https://github.com/amarjaleelbanbhan/source-to-ship/pull/10) using the issue acceptance cases. Inspect the learner’s starting context, visible cause and effect, and failure feedback. Record the reviewed commit, issue links and failed steps.
- Compare desktop and mobile views with the [brand studies](brand-design.md). Check home and About, navigation and typography, and lessons displaying code, charts, diagrams and a working interface.
- Complete the pilot and manual assistive-technology checks below. Record the owner’s decision against the reviewed commit. Keep [#5](https://github.com/amarjaleelbanbhan/source-to-ship/issues/5), [#7](https://github.com/amarjaleelbanbhan/source-to-ship/issues/7) and [#9](https://github.com/amarjaleelbanbhan/source-to-ship/issues/9) open while their acceptance requirements are pending.

## Beginner pilot

Recruit five consenting beginners who have used a browser and have little or no programming experience. Note prior familiarity with programming, Git and AI tools in broad terms. Use a fresh browser profile and the same verified build for each session. Allow participants to stop at any time. Keep names, accounts and recordings out of the repository, and make recording separately opt-in.

Tell the learner, “We’re checking the course. Use any material on the page and describe what you expect to happen. If you get stuck, say what you were looking for.” Let them try independently before offering a neutral hint such as “Where might you look next?” Record the hint and its timing. Read the transfer prompt after the learner explores the lesson.

| Lesson | Task for the learner | Transfer prompt and facilitator check |
| --- | --- | --- |
| [01.01](https://source-to-ship.vercel.app/chapters/01-first-working-program/01.01/) | Find the first lesson. Use the shop example to calculate three notebooks at PKR 100 each. Change the quantity and point to the new amount. | “Four notebooks cost PKR 75 each. What rule would the program use? What should a new Run show?” Look for quantity times unit price, PKR 300, and the distinction between the live total and the result of the last modeled run. |
| [03.03](https://source-to-ship.vercel.app/chapters/03-programming-thinking/03.03/) | Step through a mixed task list. Point to the item being checked and explain when the count advances. | “The next list has one completed task followed by two open tasks. Will the program inspect all three? What count will it show?” Look for three visits and a count of one. |
| [04.02](https://source-to-ship.vercel.app/chapters/04-software-web/04.02/) | Show a loaded page, request a missing page, and then try with name lookup off. Explain what the browser received each time. | “The browser shows 404 for a wrong path. Did a server answer? What could you try next?” Look for a server response and a path correction. A name lookup failure has no HTTP response. |
| [10.01](https://source-to-ship.vercel.app/chapters/10-git-github/10.01/) | Edit A, stage it, edit B, and commit. Point to the snapshot Git saves and the edit still on disk. | “You change a title to Monday, stage it, change your working file to Tuesday and commit. Which title is saved? How could you commit Tuesday later?” Look for Monday, then staging and committing Tuesday separately. |
| [20.01](https://source-to-ship.vercel.app/chapters/20-deployment/20.01/) | Use the reachability example to compare accessing a local app from your computer and someone else’s. | “You send a friend your localhost URL. Why can’t they see your app? What type of address could reach a publicly deployed copy?” Look for a distinction between the friend’s own machine and the public deployment URL. |

Score each task **independent**, **completed with a hint**, or **blocked**. Count it as independent only if the learner operates the controls, explains the observed result, and answers the transfer prompt without a hint. The issue proposes at least four of five independent completions for **each** selected lesson. Investigate repeated confusion and any accessibility blocker, then rerun the affected task after a fix. These observations describe the participants and build tested.

## Manual assistive-technology checks

Record operating system, browser, assistive technology and version. Use a screen reader and keyboard, and include a participant who relies on assistive technology when available. Check that search opens and closes with focus restored, a lesson can be located by its headings, a wireframe form announces labels and feedback, a chart exposes meaningful readings, and the HTTP exercise announces a changed outcome without requiring color or motion. Save the exact navigation steps and spoken or braille output for problems. Compare user findings with the applicable WCAG checks. [W3C guidance on involving users in accessibility evaluation](https://www.w3.org/WAI/test-evaluate/involving-users/)

## Session record

Record participant code, build SHA, browser and viewport, assistive technology if used, lesson ID, first action, observation, transfer answer, hints, outcome and any issue link. After all sessions, record counts per lesson, repeated barriers, changes to retest, unresolved blockers, and the owner’s acceptance decision. Keep raw participant records outside GitHub.
