import type { TableColumn } from "react-data-table-component";
import type { User } from "../../../../type/users";
import { Pencil, Trash2, User as UserIcon } from "lucide-react";
import type { UsersColumnsProps } from "../../../../type/user-table";
import { handleDeleteModal } from "../../../common/components/DeleteModal";

export const usersColumns = ({
  onEdit,
  onDelete,
  onViewProfile,
}: UsersColumnsProps): TableColumn<User>[] => [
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
    name: "Created At",
    selector: (row) =>
      new Date(row.created_at).toLocaleDateString(),
    sortable: true,
  },
  {
    name: "Actions",
    cell: (row) => (
      <div className="flex gap-2">
        {/* View Profile */}
        <UserIcon
          className="px-1 cursor-pointer text-gray-500"
          onClick={() => onViewProfile(row)}
        />

        {/* Edit */}
        <Pencil
          className="w-4 h-4 text-orange-600 cursor-pointer"
          onClick={() => onEdit(row)}
        />

        {/* Delete */}
        <Trash2
          className="w-4 h-4 text-red-600 cursor-pointer"
          onClick={() =>
            handleDeleteModal({
              title: "Are you sure you want to delete this user?",
              id: row.id,
              deleteFn: () => onDelete(row.id),
            })
          }
        />
      </div>
    ),
  },
];
