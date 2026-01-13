import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
  getTrashedJobsService,
  restoreJobService,
  forceDeleteJobService,
} from "../../../../lib/admin/jobs";

export const useTrashedJobs = () => {
  const queryClient = useQueryClient();

  const trashedJobsQuery = useQuery({
    queryKey: ["jobs", "trashed"],
    queryFn: getTrashedJobsService,
    placeholderData: (previousData) => previousData,
  });

  const restoreMutation = useMutation({
    mutationFn: (jobId: string) => restoreJobService(jobId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      queryClient.invalidateQueries({ queryKey: ["jobs", "trashed"] });
    },
  });

  const forceDeleteMutation = useMutation({
    mutationFn: (jobId: string) => forceDeleteJobService(jobId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      queryClient.invalidateQueries({ queryKey: ["jobs", "trashed"] });
    },
  });

  return {
    jobs: trashedJobsQuery.data?.data ?? [],
    isLoading: trashedJobsQuery.isLoading,

    restoreJob: restoreMutation.mutate,
    forceDeleteJob: forceDeleteMutation.mutate,
  };
};
