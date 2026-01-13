import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getTrashedCategories,
  restoreCategory,
  forceDeleteCategory,
} from "../../../lib/admin/categories";
import { toast } from "react-toastify";
import axios from "axios";

type PaginationParams = {
  page?: number;
  per_page?: number;
};

//List categories with pagination
export const useListCategories = (pagination: PaginationParams = {}) => {
  return useQuery({
    queryKey: ["listAllCategories", pagination],
    queryFn: () => getAllCategories(pagination),
    retry: false,
  });
};

//List trashed categories with pagination
export const useListTrashedCategories = (pagination: PaginationParams = {}) => {
  return useQuery({
    queryKey: ["listTrashedCategories", pagination],
    queryFn: () => getTrashedCategories(pagination),
    retry: false,
  });
};

//Create category
export const useCreateCategory = () => {
  const queryClient = useQueryClient();

  const { mutate: createItem, error: createError } = useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      toast.success("Category created successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllCategories"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to create category";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { createItem, createError };
};

//Update category
export const useUpdateCategory = () => {
  const queryClient = useQueryClient();

  const { mutate: updateItem, error: updateError } = useMutation({
    mutationFn: ({ id, name }: { id: number; name: string }) =>
      updateCategory(id, name),
    onSuccess: () => {
      toast.success("Category updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllCategories"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to update category";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { updateItem, updateError };
};

//Soft delete category
export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  const { mutate: deleteItem, error: deleteError } = useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      toast.success("Category deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllCategories"] });
      queryClient.invalidateQueries({ queryKey: ["listTrashedCategories"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to delete category";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { deleteItem, deleteError };
};

//Restore category
export const useRestoreCategory = () => {
  const queryClient = useQueryClient();

  const { mutate: restoreItem, error: restoreError } = useMutation({
    mutationFn: restoreCategory,
    onSuccess: () => {
      toast.success("Category restored successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllCategories"] });
      queryClient.invalidateQueries({ queryKey: ["listTrashedCategories"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to restore category";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { restoreItem, restoreError };
};

//Force delete category (permanent)
export const useForceDeleteCategory = () => {
  const queryClient = useQueryClient();

  const { mutate: forceDeleteItem, error: forceDeleteError } = useMutation({
    mutationFn: forceDeleteCategory,
    onSuccess: () => {
      toast.success("Category permanently deleted!");
      queryClient.invalidateQueries({ queryKey: ["listTrashedCategories"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to permanently delete category";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { forceDeleteItem, forceDeleteError };
};
