import api from "../axios";

export const getAcceptedCandidates = async () => {
  const res = await api.get("dashboard/applications/filter?status=accepted", {
    params: { per_page: 50 },
  });
  return res.data;
};

export const getCandidateDetails = async (candidate_id: string) => {
  const res = await api.get(`candidates/${candidate_id}`);
  return res.data;
};

export const searchCandidatesBySkills = async (skill_ids: number[]) => {
  const res = await api.post("dashboard/candidates/search-by-skills", {
    skill_ids,
  });
  return res.data;
};
