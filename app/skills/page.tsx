import CardListPage from "@/app/components/card-list-page";
import { getSkills } from "@/lib/skills";

export default async function Skills() {
  const skills = await getSkills();

  return (
    <CardListPage
      heading="Global Claude skills"
      emptyMessage="No skills found in ~/.claude/skills."
      items={skills.map(({ folder, name, description }) => ({
        id: folder,
        title: name,
        description,
      }))}
    />
  );
}
