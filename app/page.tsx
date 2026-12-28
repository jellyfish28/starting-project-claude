import CardListPage from "@/app/components/card-list-page";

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
    <CardListPage
      heading="Main advantages of Claude"
      textColorClassName="text-purple-700 dark:text-purple-400"
      h1ColorClassName="text-green-700 dark:text-green-400"
      items={advantages.map((advantage) => ({
        id: advantage.title,
        ...advantage,
      }))}
    />
  );
}
