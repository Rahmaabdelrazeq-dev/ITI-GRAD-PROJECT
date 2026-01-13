import { openai } from "./openai";

export async function extractSkillsUsingAI(
  resumeText: string,
  skillList: string[]
): Promise<string[]> {
  const prompt = `
Extract all relevant technical and soft skills from the resume text.
Provide a list of skills. Use the following context for known skills: [${skillList.join(", ")}].
However, if you find other relevant skills not in the list, include them as well.

Resume:
${resumeText}

Return ONLY a JSON array of skill names. Example:
["React", "Node.js", "Problem Solving", "Teamwork"]
`;

  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: prompt,
    temperature: 0,
  });

  const aiOutput = response.output_text; // returns the raw model output
  return JSON.parse(aiOutput);
}
