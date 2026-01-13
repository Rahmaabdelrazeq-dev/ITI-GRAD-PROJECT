import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "../../../lib/axios";
import { toast } from "react-toastify";

const deleteRole = async (id: number) => {
  await api.delete(`dashboard/roles/${id}`);
};

export const useDeleteRole = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteRole,
    onSuccess: () => {
      toast.success("Role deleted successfully");
      queryClient.invalidateQueries({ queryKey: ["roles"] });
    },
    onError: () => {
      toast.error("Failed to delete role");
    },
  });
};
