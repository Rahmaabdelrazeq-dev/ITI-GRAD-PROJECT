import type { TableColumn } from "react-data-table-component";
import type { User } from "../../../../type/users";
import { RotateCcw, Trash2 } from "lucide-react";
import type { TrashedUsersColumnsProps } from "../../../../type/user-table";
import { handleDeleteModal } from "../../../common/components/DeleteModal";

export const trashedUsersColumns = ({
  onRestore,
  onForceDelete,
}: TrashedUsersColumnsProps): TableColumn<User>[] => [
  {
    name: "ID",
    selector: (row) => row.id,
    sortable: true,
  },
  {
    name: "Name",
    selector: (row) => row.name,
    sortable: true,
  },
  {
    name: "Email",
    selector: (row) => row.email,
  },
  {
    name: "Type",
    selector: (row) => row.type,
    sortable: true,
  },
  {
    name: "Deleted At",
    selector: (row) =>
      row.deleted_at ? new Date(row.deleted_at).toLocaleDateString() : "-",
    sortable: true,
  },
  {
    name: "Actions",
    cell: (row) => (
      <div className="flex gap-2">
        <RotateCcw
          className="w-4 h-4 text-green-600 cursor-pointer"
          onClick={() => onRestore(row.id)}
        />

        <Trash2
          className="w-4 h-4 text-red-600 cursor-pointer"
          onClick={() =>
            handleDeleteModal({
              title: "Are you sure you want to permanently delete this user?",
              id: row.id,
              deleteFn: () => onForceDelete(row.id),
            })
          }
        />
      </div>
    ),
  },
];
