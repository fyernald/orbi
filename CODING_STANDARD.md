# Coding standard

This is the standard all Orbi code follows. Most of it is checked by tools, so a pull request that breaks it fails CI. The rest is checked in review.

It builds on:

- [typescript-eslint recommended](https://typescript-eslint.io/users/configs#recommended) rules, plus our own rules in `eslint.config.mjs`
- [Prettier](https://prettier.io), with our settings in `.prettierrc`
- TypeScript strict mode (`tsconfig.base.json`)
- the decision records in `docs/decisions` (0001 and 0002)
- the workflow in [CONTRIBUTING.md](CONTRIBUTING.md)

## 1. Formatting

Prettier decides the layout, so nobody argues about it in review.

| Setting         | Value                                       |
| --------------- | ------------------------------------------- |
| Indentation     | Tabs                                        |
| Line length     | 80 characters                               |
| Quotes          | Single in code; double in Markdown and YAML |
| Semicolons      | Always                                      |
| Trailing commas | Where ES5 allows them                       |
| Line endings    | LF                                          |

Run `pnpm format` before you push. CI runs `pnpm format:check`.

## 2. Lint rules

`pnpm lint` runs ESLint on the whole repository. On top of the recommended JavaScript and typescript-eslint rules:

- **Unused variables are errors.** Prefix a name with `_` when it must stay unused.
- **Use `===`.** `== null` is the one allowed loose comparison.
- **React:** the rules of hooks, complete effect dependencies, and the Next.js core web vitals rules.
- **Accessibility:** the `jsx-a11y` recommended rules on every JSX file.
- **No `console.log` in the client.** `console.warn` and `console.error` are allowed.
- **Every `<form>` has `method="post"`**, so its fields never end up in the address bar.
- **Import boundaries** (0001 rule 1):
  - apps never import each other
  - server packages stay on the server
  - AI providers and their keys stay on the server
  - `packages/core` has no I/O
  - `packages/shared` holds only types, schemas and constants

When a rule is wrong for one line, turn it off for that line only and say why in a comment above it.

## 3. TypeScript

- `strict` and `noUncheckedIndexedAccess` are on. Handle `undefined` instead of using `!`.
- Avoid `any`. Use `unknown` and narrow it, or write the type.
- Request and response types come from the Zod schemas in `packages/shared`. Do not write them a second time by hand.
- `pnpm typecheck` must pass.

## 4. Naming

| What                        | Style                           | Example                                 |
| --------------------------- | ------------------------------- | --------------------------------------- |
| Files and folders           | kebab-case                      | `review-scheduler.ts`, `tutor-pane.tsx` |
| Tests                       | Next to the code, `.test.ts(x)` | `review-scheduler.test.ts`              |
| Variables and functions     | camelCase                       | `formatTimeAgo`                         |
| React components and types  | PascalCase                      | `TutorPane`, `ReviewScheduler`          |
| Factories                   | `createX`                       | `createSm2Scheduler`                    |
| Constants shared everywhere | UPPER_SNAKE_CASE                | `MIN_EASE`                              |

Names say what a thing is or does. Avoid short forms nobody else would guess.

## 5. Structure

From [0002 App patterns](docs/decisions/02-app-patterns.md):

- **Server:** one folder per feature with `routes`, `service` and `repository`. Each is a `createX(deps)` factory that returns an interface. Everything is wired in `apps/server/src/services.ts`.
- **Classes** are used only for error types. Services throw `NotFoundError`, `ForbiddenError`, `ConflictError` or `ValidationError`, and one error handler turns them into replies.
- **Core logic** (mastery, SM-2) lives in `packages/core`. It is pure: no database and no clock inside, so time comes in as an argument.
- **Client:** one folder per feature in `apps/client/src/features`, with its components, hooks and helpers. Code shared by several features goes in `apps/client/src/lib` or `components`.

## 6. Clean code

These are checked in review:

- **One job per unit.** No god files, components or functions. Split a file when it does more than one thing.
- **Small functions.** A function that needs a comment to explain its steps is usually several functions.
- **Shared helpers.** Put a helper used in more than one place in a shared module instead of copying it.
- **No magic values.** Give limits and settings a named constant.
- **Comments say why, not what.** Delete commented-out code; Git keeps the history.
- **No secrets in code.** Keys come from environment variables. `.env` is never committed.

## 7. Tests

- Vitest runs every test with `pnpm test`.
- A feature and its tests come in the same pull request.
- Route tests build the real app with an in-memory database and a fake AI model.
- Use `it.each` for the same check over many inputs, and test boundaries and error cases as well as the happy path.
- The server must keep at least 90% line coverage (`pnpm test:coverage`).

## 8. How it is enforced

| Check                     | Where                         |
| ------------------------- | ----------------------------- |
| Format, lint, typecheck   | CI on every pull request      |
| Tests and server coverage | CI on every pull request      |
| Commit message, no `.env` | `.githooks` when you commit   |
| PR title and issue link   | Repo checks on every PR       |
| Sections 4 to 6           | Review by another team member |
