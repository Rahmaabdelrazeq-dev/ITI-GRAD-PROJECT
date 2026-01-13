import { useState } from "react";
import DataTable from "../../../common/components/Table";
import { useAuditLogs } from "../../hooks/useAuditLogs";
import { Card } from "../../../common/components/Card";
import type { AuditLog, AuditLogsFilters } from "../../types/audit";
import { AuditLogsPagination } from "../../components/audit/AuditLogsPagination";
import { AuditLogsFilter } from "../../components/audit/AuditLogsFilter";

export const AuditLogsPage = () => {
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState<AuditLogsFilters>({
    action: "",
    model: "",
    dateRange: { from: "", to: "" },
  });

  const handleFilterChange = (newFilters: Partial<AuditLogsFilters>) => {
    setFilters(prev => ({
      ...prev,
      ...newFilters,
      dateRange: {
        ...prev.dateRange,
        ...(newFilters.dateRange || {})
      }
    }));
  };

  const { data: auditLogs, isLoading, isError } = useAuditLogs(page);

  if (isError) {
    return (
      <div className="p-4 text-red-500">
        Failed to load audit logs. Please try again later.
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Audit Logs</h1>
      </div>

      <Card className="p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-semibold">Activity Logs</h2>
          <AuditLogsFilter filters={filters} onFilterChange={handleFilterChange} />
        </div>

        <div className="overflow-x-auto">
          <DataTable
            columns={[
              {
                name: "ID",
                selector: (row: AuditLog) => row.id,
                sortable: true,
                width: "80px",
              },
              {
                name: "Action",
                cell: (row: AuditLog) => (
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      row.action.toLowerCase() === "create"
                        ? "bg-green-100 text-green-800"
                        : row.action.toLowerCase() === "update"
                        ? "bg-blue-100 text-blue-800"
                        : row.action.toLowerCase() === "delete"
                        ? "bg-red-100 text-red-800"
                        : "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {row.action}
                  </span>
                ),
                sortable: true,
                selector: (row: AuditLog) => row.action,
              },
              {
                name: "Model",
                selector: (row: AuditLog) =>
                  row.model_type ? row.model_type.split("\\").pop() || "" : "",
                sortable: true,
              },
              {
                name: "User",
                selector: (row: AuditLog) => row.user?.name || "System",
                sortable: true,
              },
              {
                name: "Changes",
                cell: (row: AuditLog) => (
                  <div
                    className="max-w-xs truncate"
                    title={JSON.stringify(row.changes, null, 2)}
                  >
                    {JSON.stringify(row.changes)}
                  </div>
                ),
                sortable: false,
              },
              {
                name: "IP Address",
                selector: (row: AuditLog) => row.ip_address || "-",
              },
              {
                name: "Date",
                selector: (row: AuditLog) =>
                  new Date(row.created_at).toLocaleString(),
                sortable: true,
              },
            ]}
            data={auditLogs?.data || []}
            loading={isLoading}
            pagination={false}
          />
          {auditLogs && (
            <div className="mt-4">
              <AuditLogsPagination
                currentPage={page}
                totalPages={auditLogs.meta.last_page}
                onPageChange={setPage}
              />
            </div>
          )}
        </div>
      </Card>
    </div>
  );
};

export default AuditLogsPage;
