import { extractSkillsFromText } from "../../../../ai/services/extractSkillsFromText";

export function useExtractJobSkills() {
  async function processJobSkills(description: string, responsibilities: string,) {
    return extractSkillsFromText(description, responsibilities,);
  }

  return { processJobSkills };
}
