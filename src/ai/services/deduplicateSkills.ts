import { openai } from "./openai";

/**
 * Uses AI to identify if extracted skills already exist in the backend under different names.
 * e.g., mapping "React.js" to "React" or "Team Leadership" to "Leadership".
 * Also suggests the best category for truly new skills.
 */
export async function deduplicateSkillsWithAI(
  extractedSkills: string[],
  backendSkills: string[],
  categories: { id: number; name: string }[]
): Promise<{ 
  newSkills: string[]; 
  existingMapping: Record<string, string>;
  categoryMapping: Record<string, number>;
}> {
  // If no skills to check, return empty
  if (extractedSkills.length === 0) {
    return { newSkills: [], existingMapping: {}, categoryMapping: {} };
  }

  const prompt = `
You are an expert at identifying synonym skills and categorizing them appropriately.
Given a list of "Extracted Skills", a list of "Existing Backend Skills", and a list of "Available Categories", identify which extracted skills are already represented and categorize the new ones.

Extracted Skills: [${extractedSkills.join(", ")}]
Existing Backend Skills: [${backendSkills.join(", ")}]

Available Categories:
${categories.map(c => `- ID: ${c.id} | Name: ${c.name}`).join("\n")}

Rules:
1. **Deduplication**: If an extracted skill is a variation of an existing skill (e.g., "React.js" -> "React"), map it in "existingMapping".
2. **New Skills**: If it's truly new, add to "newSkills".
3. **Strict Categorization**: 
   - Soft Skills (e.g., Presentation, Adaptability, Communication, Leadership) **MUST** be mapped to non-technical categories. 
   - **PRIORITIZE** IDs 25 (Behavioral Skills), 23 (Emotional Intelligence), and 24 (Work Ethic & Responsibility) in that order.
   - **DO NOT** use "Software Development" or "Data Science" for non-technical soft skills.
   - Look at the NAMES of the categories carefully. "Presentation" is definitely NOT "Data Science".
4. **Formatting**: Return ONLY a JSON object. "categoryMapping" values MUST be NUMERICAL IDs (not strings).

Example:
{
  "newSkills": ["GraphQL", "Adaptability"],
  "existingMapping": { "React.js": "React" },
  "categoryMapping": { "GraphQL": 1, "Adaptability": 10 }
}
`;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
      temperature: 0,
      response_format: { type: "json_object" }
    });

    const content = response.choices[0].message.content;
    return JSON.parse(content || '{"newSkills": [], "existingMapping": {}, "categoryMapping": {}}');
  } catch (error) {
    console.error("Error deduplicating skills with AI:", error);
    return { newSkills: extractedSkills, existingMapping: {}, categoryMapping: {} };
  }
}
