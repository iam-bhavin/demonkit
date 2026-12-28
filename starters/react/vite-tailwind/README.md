# React + Vite + Tailwind Starter

Created with [DemonKit](https://github.com/iam-bhavin/demonkit).

## Stack

- [React](https://react.dev) 19 + [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com) v4
- [React Router](https://reactrouter.com)
- [Lucide](https://lucide.dev) icons
- ESLint + Prettier (with Tailwind class sorting)

Requires Node.js 22.22 or newer.

## Scripts

| Command                | Description                       |
| ---------------------- | --------------------------------- |
| `npm run dev`          | Start the development server      |
| `npm run build`        | Build for production into `dist/` |
| `npm run preview`      | Preview the production build      |
| `npm run lint`         | Check code with ESLint            |
| `npm run format`       | Format all files with Prettier    |
| `npm run format:check` | Check formatting without changing |

Using pnpm, yarn or bun? Replace `npm run` with `pnpm`, `yarn` or `bun run`.

## Project structure

```text
public/          Static files served as-is
src/
  App.jsx        Home page, start editing here
  main.jsx       App entry point and routes
  index.css      Tailwind CSS entry point
```

## Adding a page

1. Create a component, for example `src/About.jsx`.
2. Add a route in `src/main.jsx`:

```jsx
const router = createBrowserRouter([
  { path: "/", element: <App /> },
  { path: "/about", element: <About /> },
]);
```

3. Link to it with `<Link to="/about">About</Link>` from `react-router`.

## Icons

Browse icons at [lucide.dev/icons](https://lucide.dev/icons) and import them by name:

```jsx
import { ArrowRight } from "lucide-react";

<ArrowRight className="size-5" />;
```

## Deployment

Run `npm run build` and deploy the `dist/` folder.

This app uses client-side routing, so your host must serve `index.html` for every path. Otherwise, refreshing on a page like `/about` returns a 404.

- **Netlify:** create `public/_redirects` containing `/*  /index.html  200`
- **Vercel:** create `vercel.json` containing
  `{ "rewrites": [{ "source": "/(.*)", "destination": "/index.html" }] }`

## Editor setup

Install the Prettier and ESLint extensions for your editor and enable format on save.
