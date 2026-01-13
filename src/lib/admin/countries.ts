import api from "../axios";

export interface PaginationParams {
  page?: number;
  per_page?: number;
}

// Get all countries
export const getAllCountries = async (params?: PaginationParams) => {
  const res = await api.get("dashboard/countries", { params });
  return res.data;
};

// Create country
export const createCountry = async (payload: {
  name: string;
  code: string;
}) => {
  const res = await api.post("dashboard/countries", payload);
  return res.data;
};

// Update country
export const updateCountry = async (
  id: number,
  payload: { name: string; code: string }
) => {
  const res = await api.put(`dashboard/countries/${id}`, payload);
  return res.data;
};

// Soft delete country
export const deleteCountry = async (id: number) => {
  const res = await api.delete(`dashboard/countries/${id}`);
  return res.data;
};

// Get trashed countries
export const getTrashedCountries = async (params?: PaginationParams) => {
  const res = await api.get("dashboard/countries/trashed", { params });
  return res.data;
};

// Restore country
export const restoreCountry = async (id: number) => {
  const res = await api.post(`dashboard/countries/${id}/restore`);
  return res.data;
};

// Force delete country (permanent)
export const forceDeleteCountry = async (id: number) => {
  const res = await api.delete(`dashboard/countries/${id}/force`);
  return res.data;
};
