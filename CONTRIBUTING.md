# Contributing to DemonKit

Thanks for helping! This guide covers setting up the project, the checks
every change must pass, and how to add a new starter.

## Setup

You need Node.js `^22.22.2 || ^24.15.0 || >=26.0.0` and git.

```bash
git clone https://github.com/iam-bhavin/demonkit.git
cd demonkit
npm install
npm link            # makes the create-demonkit command use your local code
create-demonkit --version
```

Run `npm unlink -g create-demonkit` to remove the link again.

## Project structure

```text
bin/index.js        entry point: Node version check, then starts the CLI
src/
  commands/         the create command (the main flow)
  config/           template registry, package manager commands
  errors/           CliError and the central error handler
  generator/        destination checks, copying, cleanup
  installer/        package manager detection and installing
  prompts/          interactive questions
  ui/               banner, logger, spinner, next steps
  utils/            validation, path and Node version helpers
starters/           the templates, copied as-is into new projects
tests/
  unit/             one file per module
  integration/      runs the real CLI and checks the package contents
```

## Scripts

| Command                 | Description                          |
| ----------------------- | ------------------------------------ |
| `npm test`              | Run all tests                        |
| `npm run test:coverage` | Run all tests with a coverage report |
| `npm run lint`          | Check code with ESLint               |
| `npm run lint:fix`      | Fix ESLint problems automatically    |
| `npm run format`        | Format all files with Prettier       |
| `npm run format:check`  | Check formatting without changing    |

Before opening a pull request, make sure this passes:

```bash
npm run lint && npm run format:check && npm test
```

CI runs the same checks on Linux, macOS and Windows with Node 22, 24
and 26.

## Rules for code

- **Never overwrite user files.** Existing folders must be empty, and
  everything that is created is cleaned up if generation fails.
- **No shell strings.** Run commands with `execa(command, [args])`, never
  by building a command string.
- **Cross-platform paths.** Use `node:path` and `fileURLToPath`, never
  `/` string joins.
- **Expected errors are `CliError`s** with a clear message and, if useful,
  a `hint`. Any other error is treated as a bug.
- **Add tests** for new behaviour.

## Adding a starter

1. **Create the folder** `starters/<framework>/<starter>/`, for example
   `starters/next/app-router/`. Build it as a normal project and make sure
   `dev`, `build` and `lint` work.
2. **Make it template-ready:**
   - Rename `.gitignore` to `_gitignore`. npm never publishes files
     named `.gitignore`, so DemonKit renames it back when it generates a
     project.
   - You can keep `node_modules/`, `dist/` and lockfiles locally while
     you work on the starter. They are never committed, published or
     copied into new projects. Each user's package manager creates its
     own lockfile.
   - Never commit a `.env` file with real values. Use `.env.example`.
3. **Register it** in `src/config/templates.js`:

   ```js
   {
     id: "next-app-router",
     label: "Next.js + App Router",
     description: "Short description shown in the prompt",
     path: "next/app-router",
     devScript: "dev",
   }
   ```

   Add it to an existing framework's `starters`, or add a new framework.

4. **Run `npm test`.** The tests check every registered starter
   automatically: the folder exists, it is template-ready, a project can
   be generated from it, and it is included in the package.
5. **Try it for real:** `create-demonkit test-app`, then run the new
   project's `dev` and `build` scripts.
6. **Add it** to the README's Starters section and to the CHANGELOG.

Adding a starter is a minor version bump (for example 1.0.0 to 1.1.0).

## Commit messages

DemonKit uses [Conventional Commits](https://www.conventionalcommits.org):

```text
feat: add next.js starter
fix: give the same template error on every platform
docs: explain the --yes option
test: add integration tests
feat(starter): add react router
```

## Releasing

1. Update the version: `npm version <major|minor|patch> --no-git-tag-version`
2. Move the "Unreleased" notes in `CHANGELOG.md` under the new version.
3. Commit, then tag and push:

   ```bash
   git tag v1.1.0
   git push origin main --tags
   ```

4. Create a GitHub Release from the tag, using the CHANGELOG notes.
