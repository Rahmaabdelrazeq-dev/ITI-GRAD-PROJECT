import { employersColumns } from "./employersColumns";
import type { EmployersTableProps,User } from "../../../../type/admin/User";
import DataTableComponent from "../../../common/components/Table";

export const EmployersTable = ({
  data,
  loading,
  onApprove,
  onReject,
  onDelete,
  onBan,
  onUnban,
}: EmployersTableProps) => {
  const columns = employersColumns({
    onApprove,
    onReject,
    onDelete,
    onBan,
    onUnban,
  });

  return (
    <DataTableComponent<User>
      columns={columns}
      data={data}
      loading={loading}
      pagination
    />
  );
};
