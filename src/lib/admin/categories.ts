import api from "../axios";

type PaginationParams = {
  page?: number;
  per_page?: number;
};

//Get all categories with pagination
export const getAllCategories = async (params: PaginationParams = {}) => {
  const { page = 1, per_page = 10 } = params;
  const res = await api.get("dashboard/categories", {
    params: { page, per_page },
  });
  return res.data;
};

//Create new category
export const createCategory = async (name: string) => {
  const res = await api.post("dashboard/categories", {
    name,
  });
  return res.data;
};

//Update category
export const updateCategory = async (id: number, name: string) => {
  const res = await api.put(`dashboard/categories/${id}`, {
    name,
  });
  return res.data;
};

//Delete category (soft delete)
export const deleteCategory = async (id: number) => {
  const res = await api.delete(`dashboard/categories/${id}`);
  return res.data;
};

//Get trashed categories with pagination
export const getTrashedCategories = async (params: PaginationParams = {}) => {
  const { page = 1, per_page = 10 } = params;
  const res = await api.get("dashboard/categories/trashed", {
    params: { page, per_page },
  });
  return res.data;
};

//Restore category
export const restoreCategory = async (id: number) => {
  const res = await api.post(`dashboard/categories/${id}/restore`);
  return res.data;
};

//Force delete category (permanent)
export const forceDeleteCategory = async (id: number) => {
  const res = await api.delete(`dashboard/categories/${id}/force`);
  return res.data;
};
