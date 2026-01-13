import { useMutation } from "@tanstack/react-query";
import type {
  CVApplicationResult,
} from "../../../../type/cv-application";
import api from "../../../../lib/axios";
import { toast } from "react-toastify";
import axios from "axios";

export const useApplyCV = () => {
  return useMutation<CVApplicationResult, Error, FormData>({
    mutationFn: async (formData: FormData) => {
      const response = await api.post<CVApplicationResult>(
        "auth/candidate/info",
        formData
      );
      return response.data;
    },
    onSuccess: () => {
      toast.success("CV applied successfully!");
    },
    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Failed to apply CV");
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });
};
