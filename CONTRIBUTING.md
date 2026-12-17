# Contributing

How we work in this repository. Short version: small branches, clear commit messages, one pull request per task.

Only Team Byte4 members contribute to Orbi. By contributing, you agree that your work is covered by the [LICENSE](LICENSE) (all rights reserved by the team).

## One-time setup

`pnpm install` turns on our local checks in `.githooks` for you. They run when you commit and stop mistakes before they reach GitHub. If they ever seem to be off, run this in the project folder:

```bash
git config core.hooksPath .githooks
```

## Code style

The full standard (formatting, lint rules, naming, structure, clean code and tests) is in [CODING_STANDARD.md](CODING_STANDARD.md).

Prettier formats the code (settings in `.prettierrc`). Run `pnpm format` before you push, or install the recommended VS Code extensions to format on save. CI fails if a file is not formatted; `pnpm format:check` runs the same check locally.

ESLint checks the rest (settings in `eslint.config.mjs`): the React hook rules, accessibility in JSX, and which package may import which (0001 rule 1). Run `pnpm lint` before you push; CI runs it too. The recommended ESLint extension shows the problems in VS Code as you type. When a rule is wrong for one line, turn it off for that line only and say why in a comment above it.

## Commit messages

Format: `type: short description`

| Type       | Use it for                                 | Example                                         |
| ---------- | ------------------------------------------ | ----------------------------------------------- |
| `feat`     | A new feature for the user                 | `feat: add login form`                          |
| `fix`      | A bug fix                                  | `fix: show error on wrong password`             |
| `docs`     | Documentation only                         | `docs: update setup steps in README`            |
| `style`    | Formatting only, no change in behavior     | `style: fix indentation in login page`          |
| `refactor` | Rewrite code without changing what it does | `refactor: move question logic to its own file` |
| `test`     | Add or change tests                        | `test: add tests for the scheduler`             |
| `chore`    | Maintenance (setup, config, templates)     | `chore: add .gitignore`                         |

Rules:

- Start with a lowercase word after the colon, use a verb (`add`, `fix`, `update`, `remove`), and do not end with a period.
- Keep the first line under 72 characters.
- One commit does one thing.

## Branches

Create a branch from `main` for every task. Name it `type/issue-number-short-name`:

- `feature/12-login-form`
- `fix/20-wrong-password-message`
- `docs/readme-team-table`

## Pull requests

1. Push your branch and open a pull request.
2. Write the title in the commit format, for example `feat: add login form`.
3. For `feat` and `fix` pull requests, link the issue in the description: `Closes #12`.
4. Wait for the automatic checks to turn green and ask a teammate for a review.
5. After approval, use **Squash and merge**. The pull request title becomes the commit message on `main`.

## What is checked automatically

| Where                       | When                  | What                                                                                     |
| --------------------------- | --------------------- | ---------------------------------------------------------------------------------------- |
| Your computer (`.githooks`) | When you commit       | Commit message format, no secret files (`.env`), no conflict markers, no files over 5 MB |
| GitHub (CI)                 | On every pull request | Formatting, lint, typecheck, tests (the server needs 90% line coverage), and build       |
| GitHub (Repo checks)        | On every pull request | The same file checks, the PR title, and the issue link on `feat` and `fix` pull requests |
| GitHub (secret scanning)    | When you push         | Blocks pushes that contain API keys or tokens (turned on in repository settings)         |

Commit messages and branch names on GitHub are not checked: "Squash and merge" turns the pull request into one commit named after its title, and the branch is deleted.

## My check failed. What now?

- **PR title is wrong:** click **Edit** next to the title on GitHub. The check runs again by itself.
- **Commit message rejected on your computer:** write it again in the format `type: short description`.
- **A secret file or API key was committed:** remove it with `git rm --cached <file>`, and tell the team lead so the key can be replaced. A key that was pushed once must be treated as leaked.
