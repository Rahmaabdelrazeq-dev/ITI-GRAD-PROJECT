import api from "./axios";
import type { SubmitApplicationResponse } from "../type/application";

export const submitApplication = async (
  jobPostId: number,
  resumeFile: File,
  coverLetter?: string
): Promise<SubmitApplicationResponse> => {
  const formData = new FormData();
  formData.append("job_post_id", jobPostId.toString());
  formData.append("resume", resumeFile);

  if (coverLetter?.trim()) {
    formData.append("cover_letter", coverLetter.trim());
  }

  const response = await api.post("/applications", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return response.data;
};
