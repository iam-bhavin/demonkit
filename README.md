# DemonKit

> Start smarter. Build faster.

[![CI](https://github.com/iam-bhavin/demonkit/actions/workflows/ci.yml/badge.svg)](https://github.com/iam-bhavin/demonkit/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

DemonKit is a CLI by DemonDev that creates new projects from ready-to-use
starter templates. Answer a few questions, and you get a clean, working
project with your package manager of choice.

## Quick start

You need [Node.js](https://nodejs.org) 22.22.2 or newer (see
[Requirements](#requirements)).

```bash
npx github:iam-bhavin/demonkit my-app
```

Or with pnpm:

```bash
pnpm dlx github:iam-bhavin/demonkit my-app
```

DemonKit then asks you a few questions, creates the project and shows the
next steps:

```text
✔ Project created
✔ Dependencies installed

Next steps:

  cd my-app
  npm run dev
```

### Use a specific version

The commands above use the latest code. To use an exact release, add its
tag:

```bash
npx github:iam-bhavin/demonkit#v1.0.0 my-app
```

All releases are listed on the
[Releases page](https://github.com/iam-bhavin/demonkit/releases).

## Usage

```text
create-demonkit [options] [project-name]
```

| Argument / option | Description                                       |
| ----------------- | ------------------------------------------------- |
| `project-name`    | Folder to create. Use `.` for the current folder. |
| `-y, --yes`       | Skip the prompts and use the default answers.     |
| `--no-install`    | Don't install dependencies.                       |
| `-v, --version`   | Show the version number.                          |
| `-h, --help`      | Show help.                                        |

Examples (the `npx github:iam-bhavin/demonkit` part is shortened to
`demonkit` here):

```bash
demonkit                          # ask for everything
demonkit my-app                   # create ./my-app, ask the rest
demonkit .                        # use the current (empty) folder
demonkit my-app --yes             # no questions, install with defaults
demonkit my-app --yes --no-install
```

### Project names

The project name becomes the folder name and the `name` in
`package.json`, so it must be a valid npm package name: lowercase letters,
numbers, `-`, `_` and `.`, for example `my-app`. Names that are reserved
on Windows (such as `con` or `nul`) are not allowed.

DemonKit never overwrites your files. If the folder already exists, it
must be empty.

### Package managers

npm, pnpm, yarn and bun are supported. Package managers that aren't
installed are shown as "(not installed)". DemonKit preselects the one you
ran it with: for example, `pnpm dlx` preselects pnpm.

## Starters

### React + Vite + Tailwind CSS + React Router

- [React](https://react.dev) 19 and [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com) v4
- [React Router](https://reactrouter.com)
- [Lucide](https://lucide.dev) icons
- ESLint, plus Prettier with Tailwind class sorting

More starters are planned. See the [Roadmap](#roadmap).

## Requirements

- **Node.js** `^22.22.2 || ^24.15.0 || >=26.0.0`. DemonKit checks this
  when it starts and tells you if your version is too old.
- **git**, for the `npx github:` and `pnpm dlx github:` commands.
- Linux, macOS or Windows. Every change is tested on all three.

## Troubleshooting

| Problem                           | What to do                                                                                      |
| --------------------------------- | ----------------------------------------------------------------------------------------------- |
| "already exists and is not empty" | Choose another name, or empty the folder first. DemonKit never overwrites files.                |
| "Permission denied"               | Create the project in a folder you own, such as your home folder.                               |
| "requires Node.js ..."            | Install a newer Node.js from [nodejs.org](https://nodejs.org).                                  |
| Installing dependencies failed    | The project is kept. Fix the problem (often the network), then run the shown install command.   |
| Something else went wrong         | Run again with `DEBUG=demonkit` to see full details, and [open an issue][issues] if it's a bug. |

```bash
DEBUG=demonkit npx github:iam-bhavin/demonkit my-app
```

On Windows PowerShell, run `$env:DEBUG="demonkit"` first.

## Roadmap

- More starters: Next.js, Node.js APIs and others
- A `--template` option to choose a starter without prompts
- Publishing to npm, so that `npm create demonkit` works

## Contributing

Bug reports and ideas are welcome in [Issues][issues]. To work on
DemonKit itself, or to add a starter, see [CONTRIBUTING.md](CONTRIBUTING.md).

## License

[MIT](LICENSE) © Bhavin Sali

[issues]: https://github.com/iam-bhavin/demonkit/issues
