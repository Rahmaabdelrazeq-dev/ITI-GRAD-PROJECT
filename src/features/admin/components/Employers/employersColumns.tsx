import type { TableColumn } from "react-data-table-component";
import { Check, X, Trash2, BadgeMinus, Badge } from "lucide-react";
import type { User } from "../../../../type/admin/User";
import type { EmployersColumnsProps } from "../../../../type/admin/User";
import { handleDeleteModal } from "../../../common/components/DeleteModal";

export const employersColumns = ({
  onApprove,
  onReject,
  onDelete,
  onBan,
  onUnban,
}: EmployersColumnsProps): TableColumn<User>[] => [
  {
    name: "Name",
    selector: (row) => row.name,
    sortable: true,
  },
  {
    name: "Email",
    selector: (row) => row.email,
    sortable: true,
  },
  {
    name: "Status",
    selector: (row) => row.status,
    cell: (row) => (
      <span className={`status status-${row.status}`}>
        {row.status}
      </span>
    ),
  },
  {
    name: "Created At",
    selector: (row) =>
      new Date(row.created_at).toLocaleDateString(),
    sortable: true,
  },
  {
    name: "Actions",
    cell: (row) => {
      const isBanned = row.status === "banned";

      return (
        <div className="flex gap-2">
          {/* Approve */}
          {row.status === "pending" && (
            <button onClick={() => onApprove(row.id)} title="Approve">
              <Check className="w-4 h-4 text-green-800 cursor-pointer" />
            </button>
          )}

          {/* Reject */}
          {row.status === "pending" && (
            <button onClick={() => onReject(row.id)} title="Reject">
              <X className="w-4 h-4 text-red-800 cursor-pointer" />
            </button>
          )}

          {/* Ban / Unban */}
          {isBanned ? (
            <button onClick={() => onUnban(row.id)} title="Unban">
              <BadgeMinus className="w-4 h-4 text-red-600 cursor-pointer" />
            </button>
          ) : (
            <button onClick={() => onBan(row)} title="Ban">
              <Badge className="w-4 h-4 text-green-600 cursor-pointer" />
            </button>
          )}

          {/* Delete */}
          <button
            onClick={() =>
              handleDeleteModal({
                title: "Delete Employer?",
                id: row.id,
                deleteFn: onDelete,
              })
            }
            title="Delete"
          >
            <Trash2 className="w-4 h-4 text-red-600 cursor-pointer" />
          </button>
        </div>
      );
    },
  },
];
