import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getAllSkills,
  createSkill,
  updateSkill,
  deleteSkill,
  getTrashedSkills,
  restoreSkill,
  forceDeleteSkill,
} from "../../../lib/admin/skills";
import { toast } from "react-toastify";
import axios from "axios";

type PaginationParams = {
  page?: number;
  per_page?: number;
};

//List skills with pagination

export const useListSkills = (pagination: PaginationParams = {}) => {
  return useQuery({
    queryKey: ["listAllSkills", pagination],
    queryFn: () => getAllSkills(pagination),
    retry: false,
  });
};

//List trashed skills with pagination

export const useListTrashedSkills = (pagination: PaginationParams = {}) => {
  return useQuery({
    queryKey: ["listTrashedSkills", pagination],
    queryFn: () => getTrashedSkills(pagination),
    retry: false,
  });
};

//Create skill

export const useCreateSkill = () => {
  const queryClient = useQueryClient();

  const { mutate: createItem, error: createError } = useMutation({
    mutationFn: createSkill,
    onSuccess: () => {
      toast.success("Skill created successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllSkills"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to create skill";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { createItem, createError };
};

//Update skill

export const useUpdateSkill = () => {
  const queryClient = useQueryClient();

  const { mutate: updateItem, error: updateError } = useMutation({
    mutationFn: ({
      id,
      name,
      category_id,
    }: {
      id: number;
      name: string;
      category_id: number;
    }) => updateSkill(id, { name, category_id }),
    onSuccess: () => {
      toast.success("Skill updated successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllSkills"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to update skill";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { updateItem, updateError };
};

//Soft delete skill

export const useDeleteSkill = () => {
  const queryClient = useQueryClient();

  const { mutate: deleteItem, error: deleteError } = useMutation({
    mutationFn: deleteSkill,
    onSuccess: () => {
      toast.success("Skill deleted successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllSkills"] });
      queryClient.invalidateQueries({ queryKey: ["listTrashedSkills"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to delete skill";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { deleteItem, deleteError };
};

//Restore skill

export const useRestoreSkill = () => {
  const queryClient = useQueryClient();

  const { mutate: restoreItem, error: restoreError } = useMutation({
    mutationFn: restoreSkill,
    onSuccess: () => {
      toast.success("Skill restored successfully!");
      queryClient.invalidateQueries({ queryKey: ["listAllSkills"] });
      queryClient.invalidateQueries({ queryKey: ["listTrashedSkills"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message || "Failed to restore skill";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { restoreItem, restoreError };
};

//Force delete skill

export const useForceDeleteSkill = () => {
  const queryClient = useQueryClient();

  const { mutate: forceDeleteItem, error: forceDeleteError } = useMutation({
    mutationFn: forceDeleteSkill,
    onSuccess: () => {
      toast.success("Skill permanently deleted!");
      queryClient.invalidateQueries({ queryKey: ["listTrashedSkills"] });
    },
    onError: (error) => {
      if (axios.isAxiosError(error)) {
        const message =
          error.response?.data?.message ||
          "Failed to permanently delete skill";
        toast.error(message);
      } else {
        toast.error("An unexpected error occurred");
      }
    },
  });

  return { forceDeleteItem, forceDeleteError };
};
