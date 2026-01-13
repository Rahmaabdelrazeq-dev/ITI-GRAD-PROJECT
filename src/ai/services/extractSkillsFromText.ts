import { matchSkills } from "../helpers/matchSkills";
import api from "../../lib/axios";
import type { BackendSkill } from "../../type/skills";
import { deduplicateSkillsWithAI } from "./deduplicateSkills";
import { extractSkillsFromJobUsingAI } from "./extrctSkillsFromJob";

export async function extractSkillsFromText(jobDescription: string, jobResponsibilities: string) {
  // 1) Fetch skills and categories from backend
  const { data } = await api.get("/jobs/filter-options");
  const backendSkills: BackendSkill[] = data.data.skills;
  const backendSkillNames = backendSkills.map((s) => s.name);
  
  let categories = data.data.categories || data.data.industries || [];
  if (categories.length === 0) {
    try {
      const catRes = await api.get("dashboard/categories", { params: { per_page: 100 } });
      categories = catRes.data.data;
    } catch (e) {
      console.warn("Failed to fetch categories, using default", e);
      categories = [{ id: 1, name: "Software Development" }];
    }
  }

  // 2) AI extract from text
  const rawAiSkills = await extractSkillsFromJobUsingAI(jobDescription, jobResponsibilities, backendSkillNames);

  // 3) Clean and deduplicate (basic case-insensitive)
  const uniqueRawSkills = [...new Set(rawAiSkills.map(s => s.trim()))];

  // 4) Filter out skills that are already an exact case-insensitive match
  const potentialNewSkills = uniqueRawSkills.filter(
    (ai) => !backendSkills.some((b) => b.name.toLowerCase() === ai.toLowerCase())
  );

  // 5) AI-based deduplication and categorization
  const { newSkills, existingMapping, categoryMapping } = await deduplicateSkillsWithAI(
    potentialNewSkills,
    backendSkillNames,
    categories
  );

  // 6) Construct final AI skills list using backend names where matches were found
  const finalAiSkills = uniqueRawSkills.map(s => {
    const trimmed = s.trim();
    if (existingMapping[trimmed]) return existingMapping[trimmed];
    const exactMatch = backendSkills.find(b => b.name.toLowerCase() === trimmed.toLowerCase());
    if (exactMatch) return exactMatch.name;
    return trimmed;
  });

  // 7) Create truly new skills using admin token
  const adminToken = localStorage.getItem("sharkyIsHere");
  
  if (adminToken && newSkills.length > 0) {
    const priorityIds = [25, 23, 24, 10, 18, 11, 16, 17];
    let defaultSoftCat = null;
    for (const pid of priorityIds) {
      const found = categories.find((c: any) => c.id === pid);
      if (found) {
        defaultSoftCat = found;
        break;
      }
    }
    const defaultCatId = defaultSoftCat ? defaultSoftCat.id : (categories[0]?.id || 1);

    await Promise.allSettled(
      newSkills.map((skillName) => {
        const normalizedName = skillName.trim().toLowerCase();
        const matchKey = Object.keys(categoryMapping).find(
          (k) => k.trim().toLowerCase() === normalizedName
        );
        let catId = matchKey ? Number(categoryMapping[matchKey]) : defaultCatId;

        // Force soft skills into proper categories
        const isSoft = ["presentation", "communication", "leadership", "management", "adaptability"].some(ss => normalizedName.includes(ss));
        if (isSoft && [1, 2, 3, 4, 5].includes(catId) && defaultSoftCat) {
          catId = defaultSoftCat.id;
        }

        return api.post(
          "dashboard/skills",
          { name: skillName, category_id: catId },
          { headers: { Authorization: `Bearer ${adminToken}` } }
        );
      })
    );

    const { data: updatedData } = await api.get("/jobs/filter-options");
    return matchSkills(finalAiSkills, updatedData.data.skills);
  }

  return matchSkills(finalAiSkills, backendSkills);
}
