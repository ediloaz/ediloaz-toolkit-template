# Ediloaz Toolkit Template

A GitHub template repository for building small, fast and accessible web tools (calculators, viewers, developer utilities,
simulators) with Next.js. It ships the tooling and quality gates so a new tool starts from a clean, statically generated base
with no domain logic.

## Stack

Next.js (App Router, static generation) · React · TypeScript (strict) · Tailwind CSS · Vitest + React Testing Library ·
ESLint + Prettier · GitHub Actions · pnpm.

## Requirements

- Node.js 24 (see `.nvmrc`)
- pnpm 10 (pinned in `package.json`; `corepack enable` installs it)

## Scripts

| Script               | What it does                                    |
| -------------------- | ----------------------------------------------- |
| `pnpm dev`           | Starts the development server                   |
| `pnpm build`         | Builds the production site                      |
| `pnpm start`         | Serves the production build                     |
| `pnpm lint`          | Runs ESLint                                     |
| `pnpm format`        | Formats every file with Prettier                |
| `pnpm format:check`  | Checks formatting without writing               |
| `pnpm typecheck`     | Type-checks the project                         |
| `pnpm test`          | Runs the test suite once                        |
| `pnpm test:coverage` | Runs the tests with coverage for the pure logic |

## License

[MIT](LICENSE)
