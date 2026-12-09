# Source to Ship

**AI-Assisted Software Engineering — From Idea to Production** is a free visual-first course for students with basic computer literacy. Students build a small browser program, then learn to scope, implement, inspect, verify, ship and recover software. They use AI as a collaborator and learn to verify its work independently.

The release candidate includes 22 chapters and 75 interactive lessons. Its workbenches model engineering operations in the browser. Learning evidence stays in the learner’s browser.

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

## Vercel release

1. In the existing authorized Vercel project, verify the Git repository and that `implementation/field-manual` is a Preview branch. Set the repository root and Next.js preset. Vercel currently selects Node.js 26.x from this package’s engine range. Confirm the Node version in the build log. Use `npm ci` for installation. The checked-in configuration runs `npm run build` and serves `out`. The course requires no environment variables. [Project configuration](https://vercel.com/docs/project-configuration) · [Node version selection](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions)
2. Open the branch preview in the Vercel deployment list. Use `vercel inspect <preview-url>` from an authenticated, linked checkout and compare the Git SHA with the green PR head. On the preview, verify the home page, a direct lesson URL, an invalid URL returning 404, keyboard search, all three reference simulations, and progress across reloads. Check the deployment’s response headers against `vercel.json`. [Preview verification](https://vercel.com/docs/deployments/promote-preview-to-production)
3. After explicit owner approval, record the current production deployment and confirm how the production branch is configured. Use the project's approved release path once. With automatic production deployment, the authorized merge triggers it. For manual promotion, run `vercel promote <preview-url>` and `vercel promote status`. Promotion from Preview rebuilds for Production. Smoke-test the production URL and confirm the deployed SHA. [Promotion behavior](https://vercel.com/docs/deployments/promoting-a-deployment)
4. If the production smoke check fails, record the failure and restore the previous healthy production deployment using Vercel Instant Rollback when one exists. Smoke-test the restored URL and verify the served deployment. [Instant Rollback](https://vercel.com/docs/instant-rollback)
