import { trashedJobsColumns } from "./trashedJobsColumns";
import type { TrashedJobsTableProps } from "../../../../../type/admin/jobs";
import type { Job } from "../../../../../type/admin/jobs";

import DataTableComponent from "../../../../common/components/Table";

export const TrashedJobsTable = ({
  data,
  loading,
  onRestore,
  onForceDelete,
}: TrashedJobsTableProps) => {
  const columns = trashedJobsColumns({ onRestore, onForceDelete });

  return (
    <DataTableComponent<Job>
      columns={columns}
      data={data}
      loading={loading}
      pagination
    />
  );
};
