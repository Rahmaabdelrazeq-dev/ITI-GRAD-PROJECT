import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  deleteApplication,
  getAllApplications,
  getJobApplications,
  updateStatus,
} from "../../../lib/employer/applications";
import { toast } from "react-toastify";
import axios from "axios";
import type { ApplicationDetails } from "../../../type/application";

export const useListApplications = (status: string, jobTitle: string) => {
  return useQuery({
    queryKey: ["listAllApplications", status, jobTitle],
    queryFn: () => getAllApplications(status, jobTitle),
    retry: false,
  });
};

export const useJobApplications = (
  id: string | undefined,
  status: string,
  jobTitle: string
) => {
  return useQuery({
    queryKey: ["listJobApplications", status, jobTitle],
    queryFn: () => getJobApplications(id, status, jobTitle),
    retry: false,
  });
};

export const useDeleteApplications = () => {
  const queryClient = useQueryClient();

  const { mutate: deleteItem, error: deleteError } = useMutation({
    mutationFn: deleteApplication,
    onSuccess: () => {
      toast.success("Application deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllApplications"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message = error.response?.data?.message || "Failed to post job";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });
  return { deleteItem, deleteError };
};

export const useUpdateStatus = () => {
  const queryClient = useQueryClient();

  const { mutate: updateItem, error: updateError } = useMutation({
    mutationFn: updateStatus,
    onSuccess: (variables) => {
      toast.success("Application status updated successfully!");
      queryClient.setQueryData(
        ["application-details", variables.id],
        (old: ApplicationDetails) => ({
          ...old,
          status: variables.status,
        })
      );
      queryClient.invalidateQueries({ queryKey: ["listAllApplications"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to update status";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { updateItem, updateError };
};
