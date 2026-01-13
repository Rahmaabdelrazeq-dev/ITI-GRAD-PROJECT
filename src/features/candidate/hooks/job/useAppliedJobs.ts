import { useQuery } from "@tanstack/react-query";
import { getAppliedJobs } from "../../../../lib/jobs";
import type { AppliedJobsResponse } from "../../../../type/appliedJobs";

export const useAppliedJobs = () => {
  return useQuery<AppliedJobsResponse>({
    queryKey: ["applications"],
    queryFn: getAppliedJobs,
  });
};
