import { jobsColumns } from "./jobsColumns";
import type { JobsTableProps } from "../../../../../type/admin/jobs";
import type {Job}from "../../../../../type/admin/jobs"

import DataTableComponent from "../../../../common/components/Table";

export const JobsTable = ({
  data,
  loading,
  onApprove,
  onReject,
  onDelete,
}: JobsTableProps) => {
  const columns = jobsColumns({ onApprove, onReject, onDelete });

  return (
    <DataTableComponent<Job>
      columns={columns}
      data={data}
      loading={loading}
      pagination
    />
  );
};
