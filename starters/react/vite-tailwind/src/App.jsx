import { Rocket } from "lucide-react";

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-950 px-4 text-center text-slate-100">
      <Rocket className="size-12 text-indigo-400" aria-hidden="true" />
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        DemonKit React Starter
      </h1>
      <p className="text-slate-400">
        Edit{" "}
        <code className="rounded bg-slate-800 px-1.5 py-0.5 text-sm text-slate-200">
          src/App.jsx
        </code>{" "}
        to get started.
      </p>
    </main>
  );
}

export default App;
