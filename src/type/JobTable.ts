import type { Jobs, SingleJob } from "../type/job";

export interface ActionsCellProps {
  row: Jobs;
  onEdit: (job: Jobs) => void;
  onSearch: (job: Jobs) => void;
}

export type ColumnsEditHandler = (job: Jobs) => void;
export type ColumnsSearchHandler = (job: Jobs) => void;

export interface JobPageState {
  statusFilter: string | null;
  search: string;
  isEditOpen: boolean;
  selectedJob: SingleJob | null;
}
