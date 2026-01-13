import { extractTextFromPdf } from "../../../../ai/services/pdfToText";
import { extractSkillsUsingAI } from "../../../../ai/services/extractSkills";
import { matchSkills } from "../../../../ai/helpers/matchSkills";
import { deduplicateSkillsWithAI } from "../../../../ai/services/deduplicateSkills";
import api from "../../../../lib/axios";
import type { BackendSkill } from "../../../../type/skills";

export function useExtractUserSkills() {
  async function processPdfAndExtractSkills(file: File) {
    // 1) Extract PDF text
    const text = await extractTextFromPdf(file);

    // 2) Fetch skills and categories from backend
    const { data } = await api.get("/jobs/filter-options");
    const backendSkills: BackendSkill[] = data.data.skills;
    const backendSkillNames = backendSkills.map((s) => s.name);
    // Assuming categories are available in filter-options or we need to fetch them separately
    // Based on the user's screenshots, categories like "Software Development" and "Project Management" exist.
    // If they aren't in filter-options, we should fetch them from dashboard/categories.
    let categories = data.data.categories || data.data.industries || [];
    
    // If categories weren't in filter-options, fetch them from the dashboard
    if (categories.length === 0) {
      try {
        // Fetch more categories to ensure we have a good variety (e.g. Soft Skills, Design)
        const catRes = await api.get("dashboard/categories", { params: { per_page: 100 } });
        // The endpoint seems to return data in res.data.data
        categories = catRes.data.data;
      } catch (e) {
        console.warn("Failed to fetch categories from dashboard/categories, using default", e);
        categories = [{ id: 1, name: "Software Development" }];
      }
    }

    // 3) AI extract skills (using backend list as context)
    const rawAiSkills = await extractSkillsUsingAI(text, backendSkillNames);

    // 4) Clean and deduplicate (basic case-insensitive)
    const uniqueRawSkills = [...new Set(rawAiSkills.map(s => s.trim()))];

    // 5) Filter out skills that are already an exact case-insensitive match
    const potentialNewSkills = uniqueRawSkills.filter(
      (ai) => !backendSkills.some((b) => b.name.toLowerCase() === ai.toLowerCase())
    );

    // 6) AI-based deduplication and categorization
    const { newSkills, existingMapping, categoryMapping } = await deduplicateSkillsWithAI(
      potentialNewSkills,
      backendSkillNames,
      categories
    );

    // 7) Construct final AI skills list using backend names where matches were found
    const finalAiSkills = uniqueRawSkills.map(s => {
      const trimmed = s.trim();
      if (existingMapping[trimmed]) return existingMapping[trimmed];
      const exactMatch = backendSkills.find(b => b.name.toLowerCase() === trimmed.toLowerCase());
      if (exactMatch) return exactMatch.name;
      return trimmed;
    });

    // 8) Create truly new skills using admin token
    const adminToken = localStorage.getItem("sharkyIsHere");
    if (adminToken && newSkills.length > 0) {
      // Find a better fallback category if category 1 is "Software Development"
      const softSkillsCat = categories.find((c: { id: number; name: string }) => 
        c.name.toLowerCase().includes("soft") || 
        c.name.toLowerCase().includes("management") || 
        c.name.toLowerCase().includes("general")
      );
      const defaultCatId = softSkillsCat ? softSkillsCat.id : (categories[0]?.id || 1);

      await Promise.allSettled(
        newSkills.map((skillName) => {
          // Robust lookup: handle case/whitespace variations in AI response keys
          const normalizedName = skillName.trim().toLowerCase();
          const matchKey = Object.keys(categoryMapping).find(
            (k) => k.trim().toLowerCase() === normalizedName
          );
          
          let catId = matchKey ? Number(categoryMapping[matchKey]) : defaultCatId;

          // Extra safety: Identify soft skills and force them into appropriate categories
          const softSkillKeywords = [
            "presentation", "communication", "leadership", "management", "teamwork", 
            "adaptability", "self-learning", "learning", "problem solving", "interpersonal",
            "critical thinking", "time management", "public speaking", "negotiation",
            "creativity", "flexibility", "cooperation", "organization"
          ];
          
          const isSoftSkill = softSkillKeywords.some(ss => normalizedName.includes(ss));
          
          if (isSoftSkill) {
            // Find best soft-skill category with a specific priority order:
            // 25 (Behavioral), 23 (Emotional), 24 (Work Ethic), then 10 (Project Mngt), etc.
            const priorityIds = [25, 23, 24, 10, 18, 11, 16, 17];
            
            // First, see if any of our priority IDs exist in the fetched categories
            let preferredSoftCat = null;
            for (const pid of priorityIds) {
              const found = categories.find((c: { id: number; name: string }) => c.id === pid);
              if (found) {
                preferredSoftCat = found;
                break;
              }
            }

            // Fallback to name-based search if none of the priority IDs matched
            if (!preferredSoftCat) {
              preferredSoftCat = categories.find((c: { id: number; name: string }) => 
                c.name.toLowerCase().includes("behavior") ||
                c.name.toLowerCase().includes("ethic") ||
                c.name.toLowerCase().includes("emotional") ||
                c.name.toLowerCase().includes("management") || 
                c.name.toLowerCase().includes("human")
              );
            }
            
            // If the current catId is a tech category (1, 2, 3, 4, 5, etc.), override it
            const techCatIds = [1, 2, 3, 4, 5, 12, 13, 14, 15];
            if (techCatIds.includes(catId) && preferredSoftCat) {
              catId = preferredSoftCat.id;
            }
          }

          return api.post(
            "dashboard/skills",
            { name: skillName, category_id: catId },
            {
              headers: { Authorization: `Bearer ${adminToken}` },
            }
          );
        })
      );

      // Re-fetch skills to get IDs for EVERYTHING (new and old)
      const { data: updatedData } = await api.get("/jobs/filter-options");
      const updatedBackendSkills = updatedData.data.skills;
      return matchSkills(finalAiSkills, updatedBackendSkills);
    }

    // 9) Match final names to IDs
    return matchSkills(finalAiSkills, backendSkills);
  }

  return { processPdfAndExtractSkills };
}
