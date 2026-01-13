import type { BackendSkill } from "../../type/skills";

export function matchSkills(aiSkills: string[], backendSkills: BackendSkill[]) {
  return backendSkills
    .filter((s) =>
      aiSkills.some((ai) => ai.toLowerCase() === s.name.toLowerCase())
    )
    .map((s) => s.id);
}
