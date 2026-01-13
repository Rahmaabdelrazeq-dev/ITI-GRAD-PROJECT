import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllCities,
  createCity,
  updateCity,
  deleteCity,
  getTrashedCities,
  restoreCity,
  forceDeleteCity,
  type PaginationParams,
} from "../../../lib/admin/cities";
import { toast } from "react-toastify";
import axios from "axios";

//List cities
export const useListCities = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ["listAllCities", params?.page, params?.per_page],
    queryFn: () => getAllCities(params),
    retry: false,
  });
};

//List trashed cities
export const useListTrashedCities = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ["listTrashedCities", params?.page, params?.per_page],
    queryFn: () => getTrashedCities(params),
    retry: false,
  });
};

//Create city
export const useCreateCity = () => {
  const queryClient = useQueryClient();

  const { mutate: createItem, error: createError } = useMutation({
    mutationFn: createCity,
    onSuccess: () => {
      toast.success("City created successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllCities"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to create city";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { createItem, createError };
};

//Update city
export const useUpdateCity = () => {
  const queryClient = useQueryClient();

  const { mutate: updateItem, error: updateError } = useMutation({
    mutationFn: ({
      id,
      name,
      country_id,
    }: {
      id: number;
      name: string;
      country_id: number;
    }) => updateCity(id, { name, country_id }),
    onSuccess: () => {
      toast.success("City updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllCities"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to update city";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { updateItem, updateError };
};

//Soft delete city
export const useDeleteCity = () => {
  const queryClient = useQueryClient();

  const { mutate: deleteItem, error: deleteError } = useMutation({
    mutationFn: deleteCity,
    onSuccess: () => {
      toast.success("City deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllCities"] });
      queryClient.invalidateQueries({ queryKey: ["listTrashedCities"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to delete city";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { deleteItem, deleteError };
};

//Restore city
export const useRestoreCity = () => {
  const queryClient = useQueryClient();

  const { mutate: restoreItem, error: restoreError } = useMutation({
    mutationFn: restoreCity,
    onSuccess: () => {
      toast.success("City restored successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllCities"] });
      queryClient.invalidateQueries({ queryKey: ["listTrashedCities"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to restore city";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { restoreItem, restoreError };
};

//Force delete city
export const useForceDeleteCity = () => {
  const queryClient = useQueryClient();

  const { mutate: forceDeleteItem, error: forceDeleteError } = useMutation({
    mutationFn: forceDeleteCity,
    onSuccess: () => {
      toast.success("City permanently deleted!");
      queryClient.invalidateQueries({ queryKey: ["listTrashedCities"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message ||
          "Failed to permanently delete city";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { forceDeleteItem, forceDeleteError };
};
