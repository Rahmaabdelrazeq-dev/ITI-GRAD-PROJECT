import { useMutation } from "@tanstack/react-query";
import { editUserService } from "../../../../lib/admin/getUsersService";
import type { EditUserResponse, EditUserVariables } from "../../../../type/users";
import type { UseEditUserOptions } from "../../../../type/user-table";
import { toast } from "react-toastify";
import axios from "axios";

export const useEditUser = (options?: UseEditUserOptions) => {
  return useMutation<EditUserResponse, Error, EditUserVariables>({
    mutationFn: ({ userId, data }) => editUserService(userId, data),
    onSuccess: (data) => {
      toast.success("User updated successfully!");
      options?.onSuccess?.(data);
    },
    onError: (err) => {
      if (axios.isAxiosError(err)) {
        toast.error(err.response?.data?.message || "Failed to update user");
      } else {
        toast.error("An unexpected error occurred");
      }
      options?.onError?.(err);
    },
  });
};
