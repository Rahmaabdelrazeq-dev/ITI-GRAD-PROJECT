import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../../lib/axios";
import { toast } from "react-toastify";
import type { Role } from "../../../type/admin/roles";

type UpdateRolePayload = {
  id: number;
  name: string;
};

type UpdateRoleResponse = {
  data: Role;
};

const updateRole = async (
  payload: UpdateRolePayload
): Promise<UpdateRoleResponse> => {
  const { id, name } = payload;
  const response = await api.put(`dashboard/roles/${id}`, { name });
  return response.data;
};

export const useUpdateRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateRole,
    onSuccess: () => {
      toast.success("Role updated successfully");
      queryClient.invalidateQueries({ queryKey: ["roles"] });
    },
    onError: () => {
      toast.error("Failed to update role");
    },
  });
};
