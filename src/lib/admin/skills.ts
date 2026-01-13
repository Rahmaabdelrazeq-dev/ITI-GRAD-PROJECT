import api from "../axios";

type PaginationParams = {
  page?: number;
  per_page?: number;
};

// Get all skills with pagination
export const getAllSkills = async (params: PaginationParams = {}) => {
  const { page = 1, per_page = 10 } = params;
  const res = await api.get("dashboard/skills", {
    params: { page, per_page },
  });
  return res.data;
};

// Create skill
// id is handled by backend (length + 1)
export const createSkill = async (payload: {
  name: string;
  category_id: number;
}) => {
  const res = await api.post("dashboard/skills", payload);
  return res.data;
};

// Update skill
export const updateSkill = async (
  id: number,
  payload: { name: string; category_id: number }
) => {
  const res = await api.put(`dashboard/skills/${id}`, payload);
  return res.data;
};

// Soft delete skill
export const deleteSkill = async (id: number) => {
  const res = await api.delete(`dashboard/skills/${id}`);
  return res.data;
};

// Get trashed skills with pagination
export const getTrashedSkills = async (params: PaginationParams = {}) => {
  const { page = 1, per_page = 10 } = params;
  const res = await api.get("dashboard/skills/trashed", {
    params: { page, per_page },
  });
  return res.data;
};

// Restore skill
export const restoreSkill = async (id: number) => {
  const res = await api.post(`dashboard/skills/${id}/restore`);
  return res.data;
};

// Force delete skill (permanent)
export const forceDeleteSkill = async (id: number) => {
  const res = await api.delete(`dashboard/skills/${id}/force`);
  return res.data;
};
