import { trashedEmployersColumns } from "./trashedEmployersColumns";
import type { User,TrashedEmployersTableProps } from "../../../../type/admin/User";

import DataTableComponent from "../../../common/components/Table";

export const TrashedEmployersTable = ({
  data,
  loading,
  onRestore,
  onForceDelete,
}: TrashedEmployersTableProps) => {
  const columns = trashedEmployersColumns({ onRestore, onForceDelete });

  return (
    <DataTableComponent<User>
      columns={columns}
      data={data}
      loading={loading}
      pagination
    />
  );
};
