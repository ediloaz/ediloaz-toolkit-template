# {{name}}

{{description}}

Live site: {{url}}

## Requirements

- Node.js 24 (see `.nvmrc`)
- pnpm 10 (pinned in `package.json`; `corepack enable` installs it)

## Getting started

```bash
pnpm install
pnpm dev
```

The site identity (name, URLs, locale, SEO and feature flags) lives in `src/config/site.ts`; the design tokens, in
`src/styles/theme.css`. Search engines index the site only after `seo.indexing` is set to `true`.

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
