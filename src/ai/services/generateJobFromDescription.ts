import { openai } from "./openai";

export interface GeneratedJobData {
  title?: string;
  description?: string;
  requirements?: string;
  responsibilities?: string;
  benefits?: string;
  salary_min?: number;
  salary_max?: number;
  experience?: number;
  work_type?: "full-time" | "part-time" | "contract" | "internship";
  work_place?: "on-site" | "remote" | "hybrid";
}

export async function generateJobFromDescription(text: string): Promise<GeneratedJobData> {
  const prompt = `
    You are an AI assistant that helps employers draft job postings.
    Analyze the user's input and extract key details.
    
    CRITICAL INSTRUCTIONS:
    1. If text fields (Description, Responsibilities, Requirements, Benefits) are missing or sparse, YOU MUST GENERATE them based on the Job Title and industry standards. Make them professional and detailed.
    2. If numeric fields (Salary, Experience) are NOT provided in the input, DO NOT INVENT THEM. Leave them null/undefined.
    3. Determine 'work_type' and 'work_place' from context if possible, otherwise default to full-time/on-site only if strongly implied, else null.

    Fields to generate/extract:
    - title (Job Title - infer if not explicit)
    - description (Professional summary of the role - GENERATE if missing)
    - responsibilities (Bulleted list of duties - GENERATE if missing)
    - requirements (Bulleted list of skills/qualifications - GENERATE if missing)
    - benefits (Common perks for this role - GENERATE if missing)
    - salary_min (Number only - DO NOT INVENT)
    - salary_max (Number only - DO NOT INVENT)
    - experience (Minimum years, number only - DO NOT INVENT)
    - work_type ("full-time", "part-time", "contract", "internship")
    - work_place ("on-site", "remote", "hybrid")

    Input text:
    "${text}"

    Return ONLY a valid JSON object.
  `;

  try {
    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are a helpful assistant that parses job descriptions." },
        { role: "user", content: prompt },
      ],
      temperature: 0.8,
    });

    const content = response.choices[0]?.message?.content?.trim();
    if (!content) return {};

    // Remove potential markdown code blocks if the model ignores the instruction
    const jsonString = content.replace(/^```json/, "").replace(/```$/, "");
    return JSON.parse(jsonString);
  } catch (error) {
    console.error("Error generating job data:", error);
    throw new Error("Failed to generate job data");
  }
}
