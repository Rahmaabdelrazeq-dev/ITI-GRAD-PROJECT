import { openai } from "./openai";

export interface ExtractedCVData {
  jobTitle: string | null;
  phoneNumber: string | null;
  skills: string[];
}

export async function extractCVDataUsingAI(
  resumeText: string,
  skillList: string[]
): Promise<ExtractedCVData> {
  const prompt = `
Extract the following information from the resume text:
1. Job Title (The most recent or main profession)
2. Phone Number
3. Skills (Only those that match or are similar to the provided skill list)

Skill List: [${skillList.join(", ")}]

Resume Text:
${resumeText}

Return ONLY a JSON object with the following structure:
{
  "jobTitle": "string or null",
  "phoneNumber": "string or null",
  "skills": ["skill1", "skill2"]
}
`;

  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: prompt,
    temperature: 0,
  });

  const aiOutput = response.output_text;
  try {
    return JSON.parse(aiOutput);
  } catch (error) {
    console.error("Failed to parse AI output:", aiOutput);
    return {
      jobTitle: null,
      phoneNumber: null,
      skills: [],
    };
  }
}
