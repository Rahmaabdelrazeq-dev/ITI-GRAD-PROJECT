import { openai } from "./openai";

export async function extractSkillsFromJobUsingAI(
  jobDescription: string,
  jobResponsibilities: string,
  skillList: string[]
): Promise<string[]> {
  const prompt = `
Extract only the skills that appear in the text.
Include both hard technical skills and soft skills.
Skills list (for context): [${skillList.join(", ")}]

Text:
Job Description: ${jobDescription}
Job Responsibilities: ${jobResponsibilities}

Return ONLY a JSON array of skill names. Example:
["React", "Node.js", "Team Leadership"]
`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0,
      response_format: { type: "json_object" }
    });

    const content = response.choices[0].message.content;
    const parsed = JSON.parse(content || "{}");
    // Handle both { "skills": [...] } and [...] formats
    if (Array.isArray(parsed)) return parsed;
    if (parsed.skills && Array.isArray(parsed.skills)) return parsed.skills;
    return [];
  } catch (error) {
    console.error("Error extracting job skills with AI:", error);
    return [];
  }
}
