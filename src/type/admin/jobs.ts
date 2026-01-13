export type JobStatus =
  | "pending"
  | "approved"
  | "rejected"
  | "trashed";





  export interface Employer {
  id: number;
  name: string;
  email: string;
  avatar: string | null;
  type: string;
  created_at: string;
  updated_at: string;
}
export interface Job {
  id: string|number;
  title: string;
   employer?: Employer;
  location?: string;
  status: JobStatus;
  created_at: string;
}

export interface PaginationMeta {
  current_page: number;
  per_page: number;
  total: number;
}

export interface GetJobsResponse {
  success: boolean;
  data: Job[];
  meta?: PaginationMeta;
}

export interface RejectJobPayload {
  reason: string;
}
export interface JobsTableProps {
  data: Job[];
  loading: boolean;
    showTrashed: boolean; 

  onApprove: (id: string|number) => void;
  onReject: (id: string|number, reason: string) => void;
  onDelete: (id: string|number) => void;
}

export interface JobsColumnsProps {
  onApprove: (id: string|number) => void;
  onReject: (id: string|number, reason: string) => void;
  onDelete: (id: string|number) => void;
}

export interface TrashedJobsTableProps {
      showTrashed: boolean; 

  data: Job[];
  loading: boolean;
  onRestore: (id: string|number) => void;
  onForceDelete: (id: string|number) => void;
}
export interface JobsHeaderProps {
  showTrashed: boolean;
  onToggleTrashed: () => void;
  onSearchChange?: (val: string) => void;
  onFilterChange?: (status: string | null) => void;

}

export interface TrashedJobsColumnsProps {
  onRestore: (id: string|number) => void;
  onForceDelete: (id: string|number) => void;
}