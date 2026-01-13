import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../../lib/axios";
import { toast } from "react-toastify";
import type {
  CreateRolePayload,
  CreateRoleResponse,
} from "../../../type/admin/roles";

const createRole = async (
  payload: CreateRolePayload
): Promise<CreateRoleResponse> => {
  const response = await api.post("dashboard/roles", payload);
  return response.data;
};

export const useCreateRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createRole,
    onSuccess: () => {
      toast.success("Role created successfully");
      queryClient.invalidateQueries({ queryKey: ["roles"] });
    },
    onError: () => {
      toast.error("Failed to create role");
    },
  });
};
