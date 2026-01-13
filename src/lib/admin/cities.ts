import api from "../axios";

export interface PaginationParams {
  page?: number;
  per_page?: number;
}

//Get all cities
export const getAllCities = async (params?: PaginationParams) => {
  const res = await api.get("dashboard/cities", { params });
  return res.data;
};

//Create city
export const createCity = async (payload: {
  name: string;
  country_id: number;
}) => {
  const res = await api.post("dashboard/cities", payload);
  return res.data;
};

//Update city
export const updateCity = async (
  id: number,
  payload: { name: string; country_id: number }
) => {
  const res = await api.put(`dashboard/cities/${id}`, payload);
  return res.data;
};

//Soft delete city
export const deleteCity = async (id: number) => {
  const res = await api.delete(`dashboard/cities/${id}`);
  return res.data;
};

//Get trashed cities
export const getTrashedCities = async (params?: PaginationParams) => {
  const res = await api.get("dashboard/cities/trashed", { params });
  return res.data;
};

//Restore city
export const restoreCity = async (id: number) => {
  const res = await api.post(`dashboard/cities/${id}/restore`);
  return res.data;
};

//Force delete city (permanent)
export const forceDeleteCity = async (id: number) => {
  const res = await api.delete(`dashboard/cities/${id}/force`);
  return res.data;
};
