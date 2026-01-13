import { useQuery } from "@tanstack/react-query";
import type { AuditLogsResponse } from "../types/audit";
import api from "../../../lib/axios";

export const useAuditLogs = (page: number = 1) => {
  return useQuery<AuditLogsResponse>({
    queryKey: ["audit-logs", page],
    queryFn: async () => {
      const { data } = await api.get(`/dashboard/audit-logs?page=${page}`);
      return data;
    },
    placeholderData: (previousData) => previousData
  });
};
