import { useQuery } from "@tanstack/react-query";
import { getLogs } from "../../../lib/admin/logs";
import type { LogEntry, LogsParams } from "../../../type/admin/logs";

export const useLogs = (params?: LogsParams) => {
  return useQuery<{
    data: LogEntry[];
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  }>({
    queryKey: ["logs", params],
    queryFn: () => getLogs(params),
  });
};
