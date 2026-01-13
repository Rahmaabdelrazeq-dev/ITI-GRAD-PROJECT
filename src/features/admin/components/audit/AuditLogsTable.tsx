import type { AuditLog } from '../../types/audit';
import { format } from 'date-fns';
import DataTable from 'react-data-table-component';
import type { TableColumn } from 'react-data-table-component';

// Simple badge component since we don't have one
const Badge = ({ variant = 'default', children }: { variant?: 'default' | 'success' | 'danger' | 'warning' | 'info' | 'destructive', children: React.ReactNode }) => {
  const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium';
  const variantClasses = {
    default: 'bg-gray-100 text-gray-800',
    success: 'bg-green-100 text-green-800',
    danger: 'bg-red-100 text-red-800',
    destructive: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
  };

  return (
    <span className={`${baseClasses} ${variantClasses[variant]}`}>
      {children}
    </span>
  );
};

// Helper function to safely get model name
const getModelName = (modelType: string | undefined): string => {
  if (!modelType) return '';
  const parts = modelType.split('\\');
  return parts[parts.length - 1];
};

interface AuditLogsTableProps {
  logs: AuditLog[];
}

export const AuditLogsTable = ({ logs }: AuditLogsTableProps) => {
  if (logs.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No audit logs found
      </div>
    );
  }

  const getActionVariant = (action: string) => {
    switch (action.toLowerCase()) {
      case 'create':
        return 'success';
      case 'update':
        return 'info';
      case 'delete':
        return 'danger';
      default:
        return 'default';
    }
  };

  const columns: TableColumn<AuditLog>[] = [
    {
      name: 'ID',
      selector: (row) => row.id,
      sortable: true,
      width: '80px',
    },
    {
      name: 'Action',
      cell: (row) => (
        <Badge variant={getActionVariant(row.action)}>
          {row.action}
        </Badge>
      ),
      sortable: true,
      selector: (row) => row.action,
    },
    {
      name: 'Model',
      selector: (row) => getModelName(row.model_type),
      sortable: true,
    },
    {
      name: 'User',
      selector: (row) => row.user?.name || 'System',
      sortable: true,
    },
    {
      name: 'Changes',
      cell: (row) => (
        <div className="max-w-xs truncate" title={JSON.stringify(row.changes, null, 2)}>
          {JSON.stringify(row.changes)}
        </div>
      ),
      sortable: false,
      selector: (row) => JSON.stringify(row.changes),
    },
    {
      name: 'IP Address',
      selector: (row) => row.ip_address || '-',
    },
    {
      name: 'Date',
      selector: (row) => format(new Date(row.created_at), 'MMM dd, yyyy HH:mm'),
      sortable: true,
    },
  ];

  return (
    <div className="bg-white rounded-lg shadow">
      <DataTable
        columns={columns}
        data={logs}
        pagination
        highlightOnHover
        responsive
      />
    </div>
  );
};
