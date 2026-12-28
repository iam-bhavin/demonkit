export const frameworks = [
  {
    id: "react",
    label: "React",
    starters: [
      {
        id: "react-vite-tailwind",
        label: "React + Vite + Tailwind CSS + React Router",
        description:
          "Vite, React Router, Tailwind CSS, Lucide icons, ESLint and Prettier",
        path: "react/vite-tailwind",
        devScript: "dev",
      },
    ],
  },
];

export function getFrameworks() {
  return frameworks;
}

export function getStarters(frameworkId) {
  const framework = frameworks.find((item) => item.id === frameworkId);

  if (!framework) {
    throw new Error(`Unknown framework: "${frameworkId}"`);
  }

  return framework.starters;
}
