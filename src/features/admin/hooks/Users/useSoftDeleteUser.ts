import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getTrashedUser,
  restoreUser as restoreUserService,
  forceDeleteUser as forceDeleteUserService,
  type PaginationParams,
} from "../../../../lib/admin/getUsersService";
import { toast } from "react-toastify";
import axios from "axios";

//  trashed users
export const useListTrashedUsers = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ["users", "trashed", params?.page, params?.per_page],
    queryFn: () => getTrashedUser(params),
    retry: false,
  });
};

// Restore user
export const useRestoreUser = () => {
  const queryClient = useQueryClient();

  const { mutate: restoreUser, error: restoreError } = useMutation({
    mutationFn: restoreUserService,
    onSuccess: () => {
      toast.success("User restored successfully!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Failed to restore user");
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { restoreUser, restoreError };
};

// Force delete user
export const useForceDeleteUser = () => {
  const queryClient = useQueryClient();

  const { mutate: forceDeleteUser, error: forceDeleteError } = useMutation({
    mutationFn: forceDeleteUserService,
    onSuccess: () => {
      toast.success("User permanently deleted!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Failed to permanently delete user");
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { forceDeleteUser, forceDeleteError };
};
