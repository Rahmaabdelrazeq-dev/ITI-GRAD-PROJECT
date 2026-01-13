import api from "../axios";

export interface LogsParams {
  page?: number;
  per_page?: number;
  search?: string;
  type?: string;
  start_date?: string;
  end_date?: string;
}

export const getLogs = async (params?: LogsParams) => {
  const { data } = await api.get("/admin/logs", { params });
  return data;
};
