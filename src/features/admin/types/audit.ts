export interface AuditLogUser {
  id: number;
  name: string;
  email: string;
  email_verified_at: string | null;
  type: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  linkedin_id: string | null;
  avatar: string | null;
}

export interface AuditLog {
  id: number;
  user_id: number;
  action: string;
  model_type: string;
  model_id: number;
  changes: string | { message: string; User?: string };
  ip_address: string | null;
  user_agent: string | null;
  route: string | null;
  created_at: string;
  updated_at: string;
  user: AuditLogUser;
}

export interface AuditLogsResponse {
  data: AuditLog[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
}

export interface DateRangeFilter {
  from: string;
  to: string;
}

export interface AuditLogsFilters {
  action: string;
  model: string;
  dateRange: DateRangeFilter;
}

export interface AuditLogsFilterProps {
  filters: AuditLogsFilters;
  onFilterChange: (filters: Partial<AuditLogsFilters>) => void;
}
