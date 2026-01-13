import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { createPermission, deletePermission, getPermissions, updatePermission } from "../../../lib/admin/roles";
import { toast } from "react-toastify";
import axios from "axios";
import type { AllPermission } from "../../../type/permissions";

export const usePermission =()=>{
    return useQuery({
        queryKey :["permissions"],
        queryFn : getPermissions,
        retry:false
    });
}
export const useCreatePermission = () => {
  const queryClient = useQueryClient();

  const { mutate: createItem, error: createError } = useMutation({
    mutationFn: (name: string) => createPermission(name), 
    onSuccess: (newPermission) => {
      toast.success("Permission created successfully!");
 queryClient.setQueryData(["permissions"], (oldData:AllPermission) => ({
    ...oldData,
    data: [...oldData.data, newPermission], 
  }));   
        queryClient.invalidateQueries({ queryKey: ["permissions"] });

},
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to create permission";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { createItem, createError };
};

export const useUpdatePermission = () => {
  const queryClient = useQueryClient();

  const { mutate: updateItem, error: updateError } = useMutation({
    mutationFn: ({ id, name }: { id: number; name: string }) =>
      updatePermission(id, name),
    onSuccess: (updatedPermission) => {
      toast.success("Permission updated successfully!");
      queryClient.setQueryData(["permissions"], (oldData: AllPermission) => ({
        ...oldData,
        data: oldData.data.map((p) =>
          p.id === updatedPermission.id ? updatedPermission : p
        ),
      }));
      queryClient.invalidateQueries({ queryKey: ["permissions"] });

    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to update permission";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { updateItem, updateError };
};
export const useDeletePermission = () => {
  const queryClient = useQueryClient();

  const { mutate: deleteItem, error: deleteError } = useMutation({
    mutationFn: (id: number) => deletePermission(id),
    onSuccess: () => {
      toast.success("Permission deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["permissions"] });
    },
    
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to delete permission";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { deleteItem, deleteError };
};