import { toast } from "react-toastify";
import type { JobsResponse, UpdateJobParams } from "../../type/job";
import api from "../axios";
// get
export const fetchJobs = async (): Promise<JobsResponse> => {
  try {
    const response = await api.get("dashboard/jobs", {
      params: { per_page: 50 },
    });
    console.log("from hook", response);
    return {
      jobs: response.data.data,
      total: response.data.meta?.total,
    };
  } catch (err) {
    toast.error("Failed to load jobs. Please try again.");
    throw err;
  }
};

// DELETE
export const deleteJob = async (id: string) => {
  const response = await api.delete(`dashboard/jobs/${id}`);
  return {
    jobs: response.data.data,
    total: response.data.meta?.total,
  };
};
// Edit

export const updateJob = async ({ id, data }: UpdateJobParams) => {
  const response = await api.put(`dashboard/jobs/${id}`, data);
  return response.data;
};
