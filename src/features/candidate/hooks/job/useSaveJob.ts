import { useMutation, useQueryClient } from "@tanstack/react-query";
import { saveJob, unsaveJob } from "../../../../lib/jobs";
import { toast } from "react-toastify";

export const useSaveJob = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      jobId,
      isSaved,
      savedJobId,
    }: {
      jobId: number;
      isSaved: boolean;
      savedJobId?: number;
    }) => {
      if (isSaved && savedJobId) {
        return await unsaveJob(savedJobId);
      } else {
        return await saveJob(jobId);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savedJobs"] });
      queryClient.invalidateQueries({ queryKey: ["jobs"] });
    },
    onError: () => {
      toast.error("Failed to update saved status");
    },
  });
};
