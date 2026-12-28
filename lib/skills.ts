import { readdir, readFile } from "node:fs/promises";
import { homedir } from "node:os";
import path from "node:path";
import { parse } from "yaml";

export type Skill = {
  folder: string;
  name: string;
  description: string;
};

const SKILLS_DIR = path.join(homedir(), ".claude", "skills");

// Skills synced by the Claude app, not managed by the user.
const EXCLUDED_FOLDERS = new Set(["synced"]);

function isMissing(error: unknown) {
  const { code } = error as NodeJS.ErrnoException;
  return code === "ENOENT" || code === "ENOTDIR";
}

function parseFrontmatter(content: string): Record<string, unknown> {
  const match = content.match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---/);
  if (!match) return {};

  try {
    const data: unknown = parse(match[1]);
    return typeof data === "object" && data !== null
      ? (data as Record<string, unknown>)
      : {};
  } catch {
    // One malformed file must not break the build.
    return {};
  }
}

function asText(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

async function readSkill(folder: string): Promise<Skill | null> {
  let content: string;
  try {
    content = await readFile(
      path.join(SKILLS_DIR, folder, "SKILL.md"),
      "utf8",
    );
  } catch (error) {
    if (isMissing(error)) return null;
    throw error;
  }

  const { name, description } = parseFrontmatter(content);
  return {
    folder,
    name: asText(name) || folder,
    description: asText(description),
  };
}

export async function getSkills(): Promise<Skill[]> {
  let folders: string[];
  try {
    folders = await readdir(SKILLS_DIR);
  } catch (error) {
    if (isMissing(error)) return [];
    throw error;
  }

  const skills = await Promise.all(
    folders.filter((folder) => !EXCLUDED_FOLDERS.has(folder)).map(readSkill),
  );

  return skills
    .filter((skill) => skill !== null)
    .sort((a, b) => a.name.localeCompare(b.name));
}
