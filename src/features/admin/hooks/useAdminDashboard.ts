import { useQuery } from "@tanstack/react-query";
import type { AdminDashboardData } from "../types/dashboard";
import api from "../../../lib/axios";

export const useAdminDashboard = () => {
  return useQuery<AdminDashboardData>({
    queryKey: ["admin-dashboard"],
    queryFn: async () => {
      const { data } = await api.get("/dashboard/stats/admin");
      return data.data;
    },
  });
};
