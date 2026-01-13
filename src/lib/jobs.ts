import api from "./axios";
import type { AppliedJobsResponse } from "../type/appliedJobs";

// Save Job
export const saveJob = async (jobPostId: number) => {
  const res = await api.post("/jobs/save", { job_post_id: jobPostId });
  return res.data;
};

// Unsave Job
export const unsaveJob = async (savedJobId: number) => {
  const res = await api.delete(`/jobs/unsave/${savedJobId}`);
  return res.data;
};

// Get Saved Jobs
export const getSavedJobs = async () => {
  const res = await api.get("/jobs/saved");
  return res.data.data; 
};

// Get Applied Jobs
export const getAppliedJobs = async (): Promise<AppliedJobsResponse> => {
  const res = await api.get("/applications");
  return res.data;
};