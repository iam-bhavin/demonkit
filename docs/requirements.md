# DemonKit: Requirements (v1)

## 1. Goal

DemonKit is a developer-friendly CLI tool by DemonDev that helps
developers quickly scaffold new React projects using professionally
configured, reusable starter templates.

It aims to reduce repetitive project setup, provide consistent
development configurations, and help developers start building
applications faster.

## 2. How Developers Will Use It

Developers will run:

```bash
npm create demonkit@latest
```

The CLI will guide developers through an interactive project creation
process.

### Expected workflow

1. Launch DemonKit.
2. Enter the project name (asked first, see decision 6.7).
3. Validate the name and the destination folder immediately.
4. Select a framework (auto-selected when only one exists, see 6.8).
5. Select a starter template (auto-selected when only one exists).
6. Select a package manager.
7. Choose whether to install dependencies.
8. Generate the project.
9. Display instructions for starting development.

### Expected terminal experience (v1)

```text
🚀 Welcome to DemonKit!

? Project name: my-awesome-project

ℹ Framework: React (only option available)
ℹ Starter:   React + Vite + Tailwind CSS + React Router

? Select package manager:
  ❯ npm
    pnpm
    yarn
    bun

? Install dependencies? (Y/n) Yes

✔ Project created successfully!

Next steps:

  cd my-awesome-project
  npm run dev

Happy coding with DemonKit! 🚀
```

When more frameworks/starters are added, the `ℹ` lines automatically
become `? Select ...` prompts. No code changes needed, only new
template entries.

## 3. V1 Scope (In)

### 3.1 Framework Support

- React only.

### 3.2 Starter Templates

#### Starter 1: React + Vite + Tailwind (built from scratch)

**Technology stack:**

- React
- Vite
- JavaScript
- React Router
- Tailwind CSS
- Lucide React Icons
- ESLint
- Prettier

**Purpose:**

A clean React starter with essential routing, styling, icon, and
code-quality configurations.

**Status:** Built from scratch as part of v1.

### 3.3 Package Manager Support

- npm
- pnpm
- yarn
- bun

### 3.4 CLI Features

- Interactive CLI experience.
- Project name input and validation (npm package-name rules).
- `.` accepted as project name = generate into the current folder
  (only if that folder is empty, see 6.3).
- Framework and starter selection, auto-selected when only one
  option exists.
- Package manager selection.
- Optional dependency installation.
- Local project generation from bundled templates.
- Generated `package.json` gets `"name"` set to the project name
  (folder name when `.` is used).
- Template `_gitignore` renamed to `.gitignore` during generation
  (see risk R1).
- Loading indicators and colored terminal messages.
- Clear success and error messages.
- Safe handling of existing directories (never modify user files).
- Cross-platform support (Linux, macOS, and Windows).

## 4. Future Scope (Not in V1)

### Starter Templates

- React + Tailwind + Axios + TanStack Query + Zustand
  (advanced starter, previously "Starter 2").

### Framework Support

- Next.js
- Node.js
- Express.js
- Vue
- Nuxt
- Angular
- Svelte
- SvelteKit
- NestJS

### Future CLI Features

- "Initialize a git repository?" prompt.
- Overwrite / empty-folder confirmation for non-empty directories.
- Non-interactive CLI commands (e.g. `--template`, `--yes`).
- Template list / search command.
- Template descriptions shown in prompts.
- Template version selection.
- Custom template repositories / remote template registry.
- Private GitHub repository support.
- Configuration file support.
- Automated template updates.

## 5. Technical Stack

| Technology            | Purpose                   |
| --------------------- | ------------------------- |
| Node.js               | Runtime                   |
| JavaScript ES Modules | Module system             |
| Commander.js          | CLI command handling      |
| @inquirer/prompts     | Interactive prompts       |
| picocolors            | Terminal colors           |
| ora                   | Loading indicators        |
| execa                 | Package manager execution |
| ESLint                | Code quality              |
| Prettier              | Code formatting           |
| Node.js Test Runner   | Automated testing         |

**Template distribution:** Starter templates are bundled inside the
npm package for v1. No GitHub download happens at runtime.

## 6. Architectural Decisions

### 6.1 Repository Strategy

**Decision:** One repository with bundled templates.

**Reason:** CLI and templates are released together, so a given CLI
version always produces the same project. No network needed to
generate. Trade-off: any template change requires a new npm release.

### 6.2 Versioning Strategy

**Decision:** One Semantic Version for the CLI and its bundled
templates.

**Reason:** One number answers "what will I get?". Adding a starter =
minor bump; changing CLI behaviour incompatibly (e.g. raising the
minimum Node version) = major bump.

### 6.3 Existing Project Directory

**Decision:** If the destination folder exists and is **not empty**,
DemonKit stops with a clear error message and exits. It never deletes,
overwrites, or modifies existing files in v1. An existing **empty**
folder is allowed.

**Reason:** User files are irreplaceable; a scaffolding tool must never
be the reason someone loses work. A confirmation/overwrite flow is
deferred to the future list.

### 6.4 Minimum Node.js Version

**Decision:** `"engines": { "node": "^22.22.2 || ^24.15.0 || >=26.0.0" }`

**Reason:**

- A package cannot support Node versions that its dependencies do not
  support. The strictest dependencies (`@inquirer/prompts`,
  `validate-npm-package-name`) require
  `^22.22.2 || ^24.15.0 || >=26.0.0`, so DemonKit uses the same range.
  Re-check this whenever a dependency gets a major update.
- Node 20 reached end of life on 2026-04-30, so supporting it means
  supporting an unpatched runtime.
- Node 22 is still a maintenance LTS until 2027-04-30, and many
  developers still use it.
- Dropping Node 22 after its end of life is a breaking change, which
  means a **major** version bump (v2.0.0).

**Risk:** The developer machine runs Node 26, so it is easy to
accidentally use a newer API. Mitigation: run the tests on Node 22, 24
and 26 (GitHub Actions matrix, Milestone 9), and check the "Added in"
version in the Node docs before using a built-in API.

### 6.5 Module System

**Decision:** JavaScript ES Modules (`"type": "module"`).

**Reason:** Key dependencies (`ora`, `execa`) are published as
ESM-only packages. ESM is the natural fit and avoids interop
workarounds.

### 6.6 Template Architecture

**Decision:** Each starter is an independent folder plus one entry in
a template registry (config file) in the CLI.

**Reason:** Adding a framework/starter = add a folder + add a registry
entry. No changes to prompts, generator, or other CLI code.

### 6.7 Prompt Order

**Decision:** Ask for the project name first.

**Reason:** The name decides the destination folder. Validating it
first means the user learns about a conflict (folder not empty)
before answering any other questions.

### 6.8 Single-Option Prompts

**Decision:** When a list has only one option, select it
automatically and print an info line instead of showing a prompt.

**Reason:** A "choose one of one" prompt wastes the user's time. The
logic is data-driven, so it becomes a real prompt as soon as a
second option is added.

### 6.9 Lockfiles in Templates

**Decision:** Templates do **not** include a lockfile
(`package-lock.json`, `pnpm-lock.yaml`, etc.).

**Reason:** The user chooses the package manager, and the chosen
manager creates its own lockfile on install. Shipping an npm lockfile
would conflict with pnpm/yarn/bun. Trade-off: installs are slightly
less reproducible; versions in the template `package.json` are kept
up to date with each DemonKit release.

### 6.10 Distribution (v1.0.0)

**Decision:** Release v1.0.0 through GitHub (git tags and GitHub
Releases). Users run it with `npx github:iam-bhavin/demonkit` or
`pnpm dlx github:iam-bhavin/demonkit`. Publishing to npm is postponed.

**Reason:** npm account sign-up failed with an error on npm's side
(December 2026). GitHub hosting needs no extra account, and the package
contents are the same: npm packs a GitHub repo using the same `files`
list as `npm publish`.

**Trade-off:** Slower first run (the repo is downloaded and its
dependencies installed), git is required, and the package isn't
listed on npmjs.com. When the npm account works, run `npm publish` and
add `npm create demonkit@latest` to the README.

## 7. Risks

| ID  | Risk                                                                                       | Mitigation                                                                                                 |
| --- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| R1  | npm never publishes files named `.gitignore`, so templates would be generated without one. | Store it as `_gitignore` in the template and rename it during generation (same approach as `create-vite`). |
| R2  | Accidentally using APIs newer than Node 22.                                                | CI test matrix on Node 22/24/26 (see 6.4).                                                                 |
| R3  | Template `node_modules/` or build output accidentally published.                           | Use the `files` field in `package.json` + verify with `npm pack --dry-run` (Milestone 10).                 |
| R4  | Unsafe project names (`../x`, absolute paths, invalid npm names).                          | Validate the name and check that the resolved path stays inside the current folder.                        |
| R5  | Windows: package managers are `.cmd` files and spawn differently.                          | Use `execa` with argument arrays, no shell strings.                                                        |
| R6  | Chosen package manager not installed (e.g. pnpm, bun).                                     | Check `<pm> --version` before installing; if it fails, skip install and print instructions.                |
| R7  | Interrupted generation (Ctrl+C, error) leaves a half-created project.                      | Track whether DemonKit created the folder; only clean up folders it created.                               |

## 8. Initial Repository Structure

```text
demonkit/
├── bin/
│   └── index.js
├── src/
│   ├── commands/
│   ├── config/          # template registry
│   ├── prompts/
│   ├── generator/
│   └── utils/
├── starters/
│   └── react/
│       └── vite-tailwind/
│           ├── _gitignore
│           ├── package.json
│           ├── src/
│           └── ...
├── docs/
│   └── requirements.md
├── tests/
├── .gitignore
├── .prettierrc
├── eslint.config.js
├── package.json
├── README.md
└── LICENSE
```

## 9. V1 Success Criteria

DemonKit v1 is successful when:

- Developers can run DemonKit with one command
  (`npx github:iam-bhavin/demonkit`; `npm create demonkit@latest` once
  published to npm, see 6.10).
- The interactive CLI works correctly.
- The React starter generates a working project (`npm run dev` works).
- The generated project has a `.gitignore` and the correct `"name"`.
- npm, pnpm, yarn, and bun are supported.
- Dependency installation is optional.
- Existing user files are never modified.
- Errors are handled with clear messages.
- Automated tests pass on Node 22, 24, and 26.
- v1.0.0 is tagged and released on GitHub (npm publishing postponed,
  see 6.10).
- Documentation explains installation and usage.

## 10. Open Questions

- None blocking v1. (Previously open: prompt order, resolved in 6.7;
  git init prompt, moved to future scope.)

## 11. Release Goal

- **Initial release:** DemonKit v1.0.0
- **Product:** DemonKit
- **Brand:** DemonDev
- **npm package:** `create-demonkit`
- **Command:** `npx github:iam-bhavin/demonkit` (later
  `npm create demonkit@latest`, see 6.10)
- **Tagline:** Start smarter. Build faster.

---

DemonKit v1 focuses on delivering one reliable, production-ready React
starter before expanding into a larger developer starter collection.
