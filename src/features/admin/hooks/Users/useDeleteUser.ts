import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteUserService } from "../../../../lib/admin/getUsersService";
import type { DeleteUserResponse, UseDeleteUserResult } from "../../../../type/users";
import { toast } from "react-toastify";
import axios from "axios";

export const useDeleteUser = (): UseDeleteUserResult => {
  const queryClient = useQueryClient();

  const { mutate, isPending, isSuccess, error } = useMutation<DeleteUserResponse, Error, number>({
    mutationFn: (userId) => deleteUserService(userId),
    onSuccess: () => {
      toast.success("User moved to trash successfully!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    },
    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Failed to delete user");
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return {
    deleteUser: mutate,
    loading: isPending,
    success: isSuccess,
    error: error?.message ?? null,
  };
};
