import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

import {
  getJobsService,
  deleteJobService,
  approveJobService,
  rejectJobService,
  resubmitJobService,
} from "../../../../lib/admin/jobs";

import type { RejectJobPayload } from "../../../../type/admin/jobs";

export const useJobs = () => {
  const [search, setSearch] = useState("");
  const [perPage, setPerPage] = useState(50);
  const queryClient = useQueryClient();

  const jobsQuery = useQuery({
    queryKey: ["jobs", search, perPage],
    queryFn: () =>
      getJobsService({
        search,
        per_page: perPage,
      }),
    placeholderData: (previousData) => previousData,
  });

  const approveMutation = useMutation({
    mutationFn: (jobId: string) => approveJobService(jobId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["jobs"] }),
  });

  const rejectMutation = useMutation({
    mutationFn: ({
      jobId,
      payload,
    }: {
      jobId: string;
      payload: RejectJobPayload;
    }) => rejectJobService(jobId, payload),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["jobs"] }),
  });

  const deleteMutation = useMutation({
    mutationFn: (jobId: string) => deleteJobService(jobId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
      queryClient.invalidateQueries({ queryKey: ["jobs", "trashed"] });
    },
  });

  const resubmitMutation = useMutation({
    mutationFn: (jobId: string) => resubmitJobService(jobId),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["jobs"] }),
  });

  return {
    jobs: jobsQuery.data?.data ?? [],
    meta: jobsQuery.data?.meta,
    isLoading: jobsQuery.isLoading,

    search,
    setSearch,
    perPage,
    setPerPage,

    approveJob: approveMutation.mutate,
    rejectJob: rejectMutation.mutate,
    deleteJob: deleteMutation.mutate,
    resubmitJob: resubmitMutation.mutate,
  };
};
