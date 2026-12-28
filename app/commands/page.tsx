import CardListPage from '@/app/components/card-list-page';

const commands = [
  { name: "/help", description: "Shows help and the available commands." },
  {
    name: "/init",
    description: "Creates a CLAUDE.md file that documents the codebase.",
  },
  {
    name: "/clear",
    description: "Starts a new conversation with empty context.",
  },
  {
    name: "/compact",
    description: "Summarizes the conversation to free up context.",
  },
  { name: "/resume", description: "Returns to an earlier conversation." },
  { name: "/model", description: "Switches the model." },
  { name: "/config", description: "Opens the settings." },
  {
    name: "/permissions",
    description: "Manages which tools are allowed or denied.",
  },
  { name: "/memory", description: "Edits memory files." },
  { name: "/mcp", description: "Manages MCP server connections." },
];

export default function Commands() {
  return (
    <CardListPage
      heading="Main Claude commands Test"
      titleClassName="font-mono"
      items={commands.map(({ name, description }) => ({
        id: name,
        title: name,
        description,
      }))}
    />
  );
}
