import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateEmployerProfile } from "../../../lib/employer/profile";
import { toast } from "react-toastify";
import axios from "axios";

export const useUpdateEmployerProfile = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateEmployerProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["employerProfile"] });
      toast.success("Company profile updated successfully!", {
        style: { background: "#10b981", color: "white" },
      });
    },
    onError: (error) => {
     let message = "Failed to update profile";
      if (axios.isAxiosError(error)) {
        message = error.response?.data?.message || message;
      }
      toast.error(message, {
        style: { background: "#ef4444", color: "white" },
      });
    },
  });
};
