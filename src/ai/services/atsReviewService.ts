import { openai } from "./openai";

export interface ATSReviewResult {
  score: number; 
  summary: string;
  strengths: string[];
  weaknesses: string[];
  improvements: string[];
}

export async function performATSReview(
  resumeText: string
): Promise<ATSReviewResult> {
  const prompt = `
Analyze the following resume and provide an ATS (Applicant Tracking System) compatibility review.

Resume:
${resumeText}

Return a JSON object with this exact structure:
{
  "score": <number between 0-100>,
  "summary": "<brief summary of ATS compatibility>",
  "strengths": [<list of what's good for ATS>],
  "weaknesses": [<list of ATS issues>],
  "improvements": [<list of specific improvements to make>]
}

Focus on:
- Formatting issues that ATS systems struggle with
- Missing sections or keywords
- Proper use of headers and structure
- Font and layout compatibility
- Keyword relevance
`;

  const response = await openai.responses.create({
    model: "gpt-4.1-mini",
    input: prompt,
    temperature: 0,
  });

  const aiOutput = response.output_text;
  return JSON.parse(aiOutput);
}
