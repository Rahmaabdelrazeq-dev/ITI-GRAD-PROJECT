import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  getRolePermission,
  getUserAccess,
  updateRolePermission,
  updateUserAccess,
} from "../../../lib/admin/roles";
import { toast } from "react-toastify";
import axios from "axios";
import type {
  UpdateRolePermissionProps,
  UpdateUserAccess,
} from "../../../type/role";

export const useRolePermission = (roleId: string) => {
  return useQuery({
    queryKey: ["getRolePermission", roleId],
    queryFn: () => getRolePermission(roleId),
    retry: false,
  });
};

export const useUpdateRolePermission = () => {
  const queryClient = useQueryClient();

  const { mutate: updateItem, error: updateError } = useMutation({
    mutationFn: ({ role_id, permissions }: UpdateRolePermissionProps) =>
      updateRolePermission(role_id, permissions),
    onSuccess: () => {
      toast.success("Role permissions updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["getRolePermission"] });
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

export const useUserAccess = (userId: string) => {
  return useQuery({
    queryKey: ["getUserAccess", userId],
    queryFn: () => getUserAccess(userId),
    retry: true,
  });
};

export const useUpdateUserAccess = () => {
  const queryClient = useQueryClient();

  const { mutate: updateUser, error: updateError } = useMutation({
    mutationFn: ({ user_id, roles, permissions }: UpdateUserAccess) =>
      updateUserAccess(user_id, roles, permissions),
    onSuccess: () => {
      toast.success("User access updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["getUserAccess"] });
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

  return { updateUser, updateError };
};
