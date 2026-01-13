import api from "./axios";

export const getCandidatesList = async () => {
  const res = await api.get(`/candidates`);
  return res.data.data;
};

export const getCandidateFilterOptions = async () => {
  const res = await api.get(`/candidates/filter-options`);
  return res.data.data;
};
