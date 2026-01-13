import { extractTextFromPdf } from "../../../../ai/services/pdfToText";
import { extractCVDataUsingAI } from "../../../../ai/services/extractCVData";
import { matchSkills } from "../../../../ai/helpers/matchSkills";
import api from "../../../../lib/axios";
import type { BackendSkill } from "../../../../type/skills.d";

export function useExtractCVData() {
  async function processResumeAndExtractData(file: File) {
    // 1) Extract PDF text
    const text = await extractTextFromPdf(file);

    // 2) Fetch skills from backend for matching
    const { data } = await api.get("/jobs/filter-options");
    const backendSkills = data.data.skills;
    const skillNames = backendSkills.map((s: BackendSkill) => s.name);

    // 3) AI extract data
    const extractedData = await extractCVDataUsingAI(text, skillNames);

    // 4) Match extracted skill names → IDs
    const matchedSkillIds = matchSkills(extractedData.skills, backendSkills);

    return {
      jobTitle: extractedData.jobTitle,
      phoneNumber: extractedData.phoneNumber,
      skillIds: matchedSkillIds,
    };
  }

  return { processResumeAndExtractData };
}
