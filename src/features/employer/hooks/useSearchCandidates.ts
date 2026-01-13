import { useQuery } from "@tanstack/react-query";
import { searchCandidatesBySkills } from "../../../lib/employer/candidates";

export const useSearchCandidatesBySkills = (skillIds: number[]) => {
  return useQuery({
    queryKey: ["candidates-search", skillIds],
    queryFn: () => searchCandidatesBySkills(skillIds),
    enabled: skillIds.length > 0,
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};
