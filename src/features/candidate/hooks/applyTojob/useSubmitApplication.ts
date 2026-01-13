import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import type { SubmitPayload, ApiError } from "../../../../type/apply";
import { useApplicationStore } from "./useApplicationStore";
import type { SubmitApplicationResponse } from "../../../../type/application";
import { submitApplication } from "../../../../lib/application";

export const useSubmitApplication = () => {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const setCurrentStep = useApplicationStore((s) => s.setCurrentStep);
  const reset = useApplicationStore((s) => s.reset);

  return useMutation({
    mutationFn: (payload: SubmitPayload) =>
      submitApplication(
        payload.jobPostId,
        payload.resumeFile,
        payload.coverLetter
      ),

    onSuccess: (data: SubmitApplicationResponse) => {
      toast.success("Application submitted successfully!", {
        position: "top-right",
        autoClose: 3000,
      });

      useApplicationStore
        .getState()
        .setConfirmationData(
          data.data.candidate.name,
          data.data.job_post.title
        );

      setCurrentStep(3);
      queryClient.invalidateQueries({ queryKey: ["applications"] });
    },

    onError: (error: ApiError) => {
      let message = "Failed to submit application. Please try again.";

      if (error?.response?.data?.message) {
        message = error.response.data.message;
      } else if (error?.response?.message) {
        message = error.response.message;
      } else if (error?.message) {
        message = error.message.includes("Network Error")
          ? "Network error. Please check your internet connection."
          : error.message;
      }

      toast.error(message, { position: "top-right", autoClose: 3000 });

      reset();
      navigate(-1);
    },
  });
};
