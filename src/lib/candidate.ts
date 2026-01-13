import type { CandidateInfo, UpdateCandidatePayload } from "../type/candidate";
import api from "./axios";

export const getCandidateInfo = async () => {
  const res = await api.get("auth/candidate/info");
  return res.data;
};

export const updateCandidateInfo = async (payload: UpdateCandidatePayload ) => {
  const res = await api.post("auth/candidate/info", payload);
  return res.data;
};

export const uploadResume = async (file: File, skillIds?: number[] ) => {
  const formData = new FormData();
  formData.append("resume", file, file.name);

  if (skillIds && skillIds.length > 0) {
    skillIds.forEach((skillId) => {
      formData.append("skills[]", skillId.toString());
    });
  }

  const res = await api.post("auth/candidate/info", formData);
  return res.data;
};

export type { UpdateCandidatePayload, CandidateInfo };
