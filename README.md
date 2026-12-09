# Source to Ship

**AI-Assisted Software Engineering — From Idea to Production** is a free visual-first course for students with basic computer literacy. Students build a small browser program, then learn to scope, implement, inspect, verify, ship and recover software. They use AI as a collaborator and learn to verify its work independently.

The course website is under implementation. Completed workbenches appear separately from lesson reading.

- [Approved 22-chapter outline](docs/course-outline.md)
- [Curriculum and lesson index](docs/curriculum.md)
- [Student Task Planner specification](docs/reference-project.md)
- [Visual implementation contract](docs/visual-implementation-contract.md) and [simulation catalog](docs/simulation-catalog.md)
- [Editorial standards](docs/editorial-standards.md) and [research sources](docs/research/sources.md)
- [Implementation readiness and validation](docs/implementation-readiness.md)

The core project runs without paid AI services or required accounts. The optional API and database extension is separate. The final project requires an independently chosen problem.

## Local development

Use a supported Node.js release (22.13 or newer). Install the locked dependencies with `npm ci` and run `npm run dev`. To verify the static artifact, run `npm run build` and `npm start`. The verification server binds to 127.0.0.1:4175 and serves the generated `out/` directory.

Run `npm run check:curriculum`, `npm run lint`, `npm run typecheck` and `npm test`. For the browser suite, build and run `npx playwright install chromium` followed by `npm run test:e2e`. Implementation scope and latest evidence are in [implementation progress](docs/implementation/progress.md).
