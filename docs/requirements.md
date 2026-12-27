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

``` bash
npm create demonkit@latest
```

The CLI will guide developers through an interactive project creation
process.

### Expected workflow

1.  Launch DemonKit.
2.  Select React as the framework.
3.  Select a starter template.
4.  Enter the project name.
5.  Select a package manager.
6.  Choose whether to install dependencies.
7.  Generate the project.
8.  Display instructions for starting development.

### Expected terminal experience

``` text
🚀 Welcome to DemonKit!

? Select framework:
  ❯ React

? Select starter:
  ❯ React + Tailwind CSS + React Router
    React + Tailwind CSS + React Router + Axios
      + TanStack Query + Zustand

? Enter project name:
  my-awesome-project

? Select package manager:
  ❯ npm
    pnpm
    yarn
    bun

? Install dependencies?
  ❯ Yes
    No

✔ Project created successfully!

Next steps:

  cd my-awesome-project
  npm run dev

Happy coding with DemonKit! 🚀
```

## 3. V1 Scope (In)

### 3.1 Framework Support

-   React only.

### 3.2 Starter Templates

#### Starter 1: React + Tailwind

**Technology stack:**

-   React
-   Vite
-   JavaScript
-   React Router
-   Tailwind CSS
-   Lucide React Icons
-   ESLint
-   Prettier

**Purpose:**

A clean React starter with essential routing, styling, icon, and
code-quality configurations.

**Status:** Planned for implementation in v1.

#### Starter 2: React + Tailwind + State Management + API

**Technology stack:**

-   React
-   Vite
-   JavaScript
-   React Router
-   Tailwind CSS
-   Lucide React Icons
-   Axios
-   TanStack Query
-   Zustand
-   ESLint
-   Prettier

**Purpose:**

An advanced React starter with API communication, server-state
management, and client-state management.

**Status:** Reserved for future implementation. This template will
remain empty and will not be offered as an available option in v1.

### 3.3 Package Manager Support

DemonKit v1 will support:

-   npm
-   pnpm
-   yarn
-   bun

### 3.4 CLI Features

-   Interactive CLI experience.
-   Framework selection.
-   Starter template selection.
-   Project name input.
-   Project-name validation.
-   Package manager selection.
-   Optional dependency installation.
-   Local project generation.
-   Bundled starter templates.
-   Loading indicators and colored terminal messages.
-   Clear success and error messages.
-   Safe handling of existing directories.
-   Cross-platform support (Linux, macOS, and Windows).

## 4. Future Scope (Not in V1)

The following features are intentionally excluded from the initial
release.

### Framework Support

-   Next.js
-   Node.js
-   Express.js
-   Vue
-   Nuxt
-   Angular
-   Svelte
-   SvelteKit
-   NestJS

### Future CLI Features

-   Non-interactive CLI commands.
-   Template search and filtering.
-   Template version selection.
-   Custom template repositories.
-   Private GitHub repository support.
-   Template update functionality.
-   Configuration file support.
-   Template descriptions and metadata.
-   Remote template registry.
-   Additional package manager integrations.
-   Automated template updates.

## 5. Technical Stack

  Technology              Purpose
  ----------------------- ---------------------------
  Node.js                 Runtime
  JavaScript ES Modules   Module system
  Commander.js            CLI command handling
  @inquirer/prompts       Interactive prompts
  picocolors              Terminal colors
  ora                     Loading indicators
  execa                   Package manager execution
  ESLint                  Code quality
  Prettier                Code formatting
  Node.js Test Runner     Automated testing

**Template distribution:** Starter templates will be bundled inside the
npm package for v1. A GitHub downloader is therefore not required at
runtime for the initial release.

## 6. Architectural Decisions

### 6.1 Repository Strategy

**Decision:** Option 1 --- One repository with bundled templates.

**Reason:**

Keeping the CLI and its starter templates together simplifies
distribution, template versioning, and maintenance. It also allows the
CLI to generate projects without depending on a separate GitHub download
operation.

The architecture should keep the CLI implementation and individual
starter templates logically separated.

### 6.2 Versioning Strategy

**Decision:** One version for the CLI and bundled templates.

**Reason:**

For v1, managing one version simplifies releases and ensures that the
CLI and its supported templates remain compatible. Future versions may
introduce independent template versioning if the collection grows.

### 6.3 Existing Project Directory

**Decision:** Never automatically delete or overwrite an existing
project directory.

**Reason:**

Protecting developers' existing files and work is a priority. If the
destination directory already exists and is not empty, DemonKit should
stop and display a clear message. It must not modify existing files
without explicit user confirmation.

### 6.4 Minimum Node.js Version

**Decision:** Node.js 22 or later.

**Reason:**

Node.js 22 provides a modern runtime baseline and is an LTS release
line. The project will target Node.js 22+ to keep development and
testing consistent. The exact supported Node.js range should be checked
against the current release schedule and dependency requirements before
publishing.

The package's `engines` field will specify:

``` json
{
  "engines": {
    "node": ">=22.0.0"
  }
}
```

### 6.5 Module System

**Decision:** JavaScript ES Modules.

**Reason:**

ES Modules provide a modern, standardized module system with native
support in Node.js.

### 6.6 Template Architecture

**Decision:** Keep each starter template independent.

**Reason:**

Independent template directories make it easier to add, update, test,
and maintain individual starters without affecting the CLI's core
implementation.

## 7. Initial Repository Structure

``` text
demonkit/
├── bin/
│   └── index.js
├── src/
│   ├── commands/
│   ├── prompts/
│   ├── generator/
│   └── utils/
├── starters/
│   └── react/
│       ├── vite-tailwind/
│       │   ├── package.json
│       │   ├── src/
│       │   └── ...
│       └── vite-tailwind-advanced/
│           └── (Reserved for future implementation)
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

## 8. V1 Success Criteria

DemonKit v1 will be considered successful when:

-   Developers can execute `npm create demonkit@latest`.
-   The interactive CLI works correctly.
-   React starter selection works.
-   The first React starter generates a working project.
-   The second starter is documented as planned but is not selectable as
    an available template.
-   npm, pnpm, yarn, and bun are supported.
-   Dependency installation is optional.
-   Existing user files are protected.
-   Errors are handled properly.
-   Automated tests pass.
-   The package is successfully published to npm.
-   Documentation explains installation and usage.

## 9. Release Goal

-   **Initial release:** DemonKit v1.0.0
-   **Product:** DemonKit
-   **Brand:** DemonDev
-   **npm package:** `create-demonkit`
-   **Command:** `npm create demonkit@latest`
-   **Tagline:** Start smarter. Build faster.

------------------------------------------------------------------------

DemonKit v1 focuses on delivering one reliable, production-ready React
starter before expanding into a larger developer starter collection.
