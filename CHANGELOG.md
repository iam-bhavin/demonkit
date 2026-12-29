# Changelog

All notable changes to DemonKit are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project uses [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.0.0] - 2026-12-29

First release.

### Added

- Interactive CLI that creates a project from a starter template.
- **React + Vite + Tailwind CSS + React Router** starter, with Lucide
  icons, ESLint and Prettier.
- Project name validation (npm package-name rules and Windows reserved
  names), and `.` to use the current folder.
- Support for npm, pnpm, yarn and bun. Package managers that aren't
  installed are disabled, and the one DemonKit was run with is
  preselected.
- Optional dependency installation. If it fails, the project is kept and
  the retry command is shown.
- `-y, --yes` to skip the prompts and `--no-install` to skip installing.
- Never overwrites existing files, and removes incomplete projects when
  generation fails or is cancelled with Ctrl+C.
- Clear error messages with hints, and `DEBUG=demonkit` for full details.
- Node.js version check: `^22.22.2 || ^24.15.0 || >=26.0.0`.
- Tested on Linux, macOS and Windows with Node.js 22, 24 and 26.

[Unreleased]: https://github.com/iam-bhavin/demonkit/compare/v1.0.0...HEAD
[1.0.0]: https://github.com/iam-bhavin/demonkit/releases/tag/v1.0.0
