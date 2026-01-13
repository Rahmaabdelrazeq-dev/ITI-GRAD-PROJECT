import type { TableColumn } from "react-data-table-component";
import { RotateCcw, Trash2 } from "lucide-react";
import type { TrashedEmployersColumnsProps, User } from "../../../../type/admin/User";
import { handleDeleteModal } from "../../../common/components/DeleteModal";

export const trashedEmployersColumns = ({
  onRestore,
  onForceDelete,
}: TrashedEmployersColumnsProps): TableColumn<User>[] => [
  {
    name: "Name",
    selector: (row: User) => row.name,
    sortable: true,
  },
  {
    name: "Email",
    selector: (row: User) => row.email,
    sortable: true,
  },
  {
    name: "Deleted Status",
    cell: () => (
      <span className="status status-trashed">trashed</span>
    ),
  },
  {
    name: "Actions",
    cell: (row: User) => (
      <div className="flex gap-2">
        {/* Restore */}
        <RotateCcw
          className="w-4 h-4 text-green-600 cursor-pointer"
          onClick={() => onRestore(row.id)}
        />

        {/* Force Delete */}
        <Trash2
          className="w-4 h-4 text-red-600 cursor-pointer"
          onClick={() =>
            handleDeleteModal({
              title: "Delete Permanently?",
              id: row.id,
              deleteFn: onForceDelete,
            })
          }
   
        />
      </div>
    ),
  },
];
