import { useQuery } from "@tanstack/react-query";
import { getSavedJobs } from "../../../../lib/jobs";

export const useSavedJobs = () => {
  return useQuery({
    queryKey: ["savedJobs"],
    queryFn: getSavedJobs,
  });
};
