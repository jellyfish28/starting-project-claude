const advantages = [
  {
    title: "Strong reasoning",
    description:
      "Works through complex, multi-step problems and explains how it got there.",
  },
  {
    title: "Excellent at coding",
    description:
      "Writes, reviews, debugs and refactors code across whole projects.",
  },
  {
    title: "Long context",
    description:
      "Handles large documents and codebases in a single conversation.",
  },
  {
    title: "Natural writing",
    description:
      "Drafts, edits and summarizes in a clear voice, in many languages.",
  },
  {
    title: "Vision",
    description:
      "Understands images, charts, screenshots and PDFs as well as text.",
  },
  {
    title: "Built with safety in mind",
    description:
      "Developed by Anthropic to be helpful, honest and harmless.",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-white px-6 py-16 font-sans dark:bg-black">
      <div className="w-full max-w-4xl">
        <h1 className="text-3xl font-semibold tracking-tight text-black dark:text-zinc-50">
          Main advantages of Claude
        </h1>
        <ul className="mt-10 grid gap-x-10 gap-y-8 sm:grid-cols-2">
          {advantages.map(({ title, description }) => (
            <li
              key={title}
              className="border-t border-zinc-200 pt-4 dark:border-zinc-800"
            >
              <h2 className="text-lg font-medium text-black dark:text-zinc-50">
                {title}
              </h2>
              <p className="mt-1 leading-7 text-zinc-600 dark:text-zinc-400">
                {description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
