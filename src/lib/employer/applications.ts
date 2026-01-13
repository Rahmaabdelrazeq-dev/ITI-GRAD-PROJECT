import type { UpdateStatusPayload } from "../../type/application";
import api from "../axios";

export const getAllApplications = async (status: string, jobTitle: string) => {
  const res = await api.get(
    status != null || (status != "" && jobTitle != "")
      ? `dashboard/applications/filter?status=${status}&job_title=${jobTitle}`
      : "dashboard/applications",
    {
      params: { per_page: 50 },
    }
  );
  return res.data;
};

export const getJobApplications = async (
  id: string | undefined,
  status: string,
  jobTitle: string
) => {
  const res = await api.get(
    status != "" || (status != null && jobTitle != "")
      ? `dashboard/applications/filter?job_id=${id}&status=${status}&job_title=${jobTitle}`
      : `dashboard/applications/filter?job_id=${id}`,
    {
      params: { per_page: 50 },
    }
  );
  return res.data;
};

export const deleteApplication = async (id: number) => {
  const res = await api.delete(`dashboard/applications/${id}`);
  return res.data;
};

export const getApplicationDetails = async (id: number) => {
  const res = await api.get(`dashboard/applications/${id}`);
  return res.data.data;
};

export const updateStatus = async ({
  id,
  status,
  candidate_id,
  job_post_id,
}: UpdateStatusPayload) => {
  const res = await api.put(`dashboard/applications/${id}`, {
    status,
    candidate_id,
    job_post_id,
  });
  return res.data;
};
