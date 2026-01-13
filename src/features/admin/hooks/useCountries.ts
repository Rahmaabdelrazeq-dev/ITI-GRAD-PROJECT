import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllCountries,
  createCountry,
  updateCountry,
  deleteCountry,
  getTrashedCountries,
  restoreCountry,
  forceDeleteCountry,
  type PaginationParams,
} from "../../../lib/admin/countries";
import { toast } from "react-toastify";
import axios from "axios";

//List countries
export const useListCountries = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ["listAllCountries", params?.page, params?.per_page],
    queryFn: () => getAllCountries(params),
    retry: false,
  });
};

//List trashed countries
export const useListTrashedCountries = (params?: PaginationParams) => {
  return useQuery({
    queryKey: ["listTrashedCountries", params?.page, params?.per_page],
    queryFn: () => getTrashedCountries(params),
    retry: false,
  });
};

//Create country
export const useCreateCountry = () => {
  const queryClient = useQueryClient();

  const { mutate: createItem, error: createError } = useMutation({
    mutationFn: createCountry,
    onSuccess: () => {
      toast.success("Country created successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllCountries"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to create country";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { createItem, createError };
};

//Update country
export const useUpdateCountry = () => {
  const queryClient = useQueryClient();

  const { mutate: updateItem, error: updateError } = useMutation({
    mutationFn: ({
      id,
      name,
      code,
    }: {
      id: number;
      name: string;
      code: string;
    }) => updateCountry(id, { name, code }),
    onSuccess: () => {
      toast.success("Country updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllCountries"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to update country";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { updateItem, updateError };
};

//Soft delete country
export const useDeleteCountry = () => {
  const queryClient = useQueryClient();

  const { mutate: deleteItem, error: deleteError } = useMutation({
    mutationFn: deleteCountry,
    onSuccess: () => {
      toast.success("Country deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllCountries"] });
      queryClient.invalidateQueries({ queryKey: ["listTrashedCountries"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to delete country";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { deleteItem, deleteError };
};

//Restore country
export const useRestoreCountry = () => {
  const queryClient = useQueryClient();

  const { mutate: restoreItem, error: restoreError } = useMutation({
    mutationFn: restoreCountry,
    onSuccess: () => {
      toast.success("Country restored successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllCountries"] });
      queryClient.invalidateQueries({ queryKey: ["listTrashedCountries"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to restore country";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { restoreItem, restoreError };
};

//Force delete country
export const useForceDeleteCountry = () => {
  const queryClient = useQueryClient();

  const { mutate: forceDeleteItem, error: forceDeleteError } = useMutation({
    mutationFn: forceDeleteCountry,
    onSuccess: () => {
      toast.success("Country permanently deleted!");
      queryClient.invalidateQueries({ queryKey: ["listTrashedCountries"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message ||
          "Failed to permanently delete country";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { forceDeleteItem, forceDeleteError };
};
