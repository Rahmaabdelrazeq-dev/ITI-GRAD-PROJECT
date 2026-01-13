import { useQuery } from "@tanstack/react-query";
import type { JobDetailResponse } from "../../../../type/job-api-response";
import type { BaseJob } from "../../../../type/common";
import api from "../../../../lib/axios";
import { mapRawToJob } from "../../../../constants/job.mapper";

export const useJobDetails = (id: number | null) => {
  return useQuery({
    queryKey: ["job", id],
    queryFn: async (): Promise<BaseJob> => {
      if (!id) throw new Error("Job ID is required");

      const response = await api.get<JobDetailResponse>(`/jobs/${id}`);

      return mapRawToJob(response.data.data);
    },
    enabled: !!id,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });
};
