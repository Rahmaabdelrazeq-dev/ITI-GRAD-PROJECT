import api from "../axios";
import type { GetJobsResponse, RejectJobPayload } from "../../type/admin/jobs";

export const getJobsService = async (params?: {
  search?: string;
  per_page?: number;
}): Promise<GetJobsResponse> => {
  const res = await api.get("/dashboard/jobs", { params });
  return res.data;
};

export const getTrashedJobsService = async (): Promise<GetJobsResponse> => {
  const res = await api.get("/dashboard/jobs/trashed");
  return res.data;
};

export const deleteJobService = async (jobId: string) => {
  return api.delete(`/dashboard/jobs/${jobId}`);
};

export const forceDeleteJobService = async (jobId: string) => {
  return api.delete(`/dashboard/jobs/${jobId}/force`);
};

export const restoreJobService = async (jobId: string) => {
  return api.post(`/dashboard/jobs/${jobId}/restore`);
};

export const approveJobService = async (jobId: string) => {
  return api.post(`/dashboard/jobs/${jobId}/approve`);
};

export const rejectJobService = async (
  jobId: string,
  payload: RejectJobPayload
) => {
  return api.post(`/dashboard/jobs/${jobId}/reject`, payload);
};

export const resubmitJobService = async (jobId: string) => {
  return api.post(`/dashboard/jobs/${jobId}/resubmit`);
};

export const getJobByIdService = async (jobId: string | number) => {
  const res = await api.get(`/dashboard/jobs/${jobId}`);
  return res.data;
};
