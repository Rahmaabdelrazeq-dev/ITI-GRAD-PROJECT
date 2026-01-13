import type { TableColumn } from "react-data-table-component";
import { Check, X, Trash2 } from "lucide-react";
import type { Job, JobsColumnsProps } from "../../../../../type/admin/jobs";
import { handleDeleteModal } from "../../../../common/components/DeleteModal";
import { AdminViewJobModal } from "../AdminViewJobModal";

export const jobsColumns = ({
  onApprove,
  onReject,
  onDelete,
}: JobsColumnsProps): TableColumn<Job>[] => [
    {
      name: "Title",
      selector: (row) => row.title,
      sortable: true,
    },
    {
      name: "Company",
      selector: (row) => row.employer?.name || "-",
    },
    {
      name: "Status",
      selector: (row) => row.status,
      cell: (row) => <span className={`status status-${row.status}`}>{row.status}</span>,
    },

    {
      name: "Created At",
      selector: (row) => new Date(row.created_at).toLocaleDateString(),
      sortable: true,
    }
    ,
    {
      name: "Actions",
      cell: (row) => (
        <div className="flex gap-2 items-center">
          <AdminViewJobModal jobId={row.id} />
          {/* Approve */}
          {row.status === "pending" && (
            <button onClick={() => onApprove(row.id)} title="Approve">
              <Check className="w-4 h-4 text-green-800 cursor-pointer" />
            </button>
          )}

          {/* Reject */}
          {row.status === "pending" && (
            <button
              onClick={() => {
                const reason = prompt("Enter rejection reason");
                if (reason) onReject(row.id, reason);
              }}
              title="Reject"
            >
              <X className="w-4 h-4 text-red-800 cursor-pointer" />
            </button>
          )}

          {/* Delete */}
          <button
            onClick={() =>
              handleDeleteModal({
                title: "Delete Job?",
                id: row.id,
                deleteFn: onDelete,
              })
            }
            title="Delete"
          >
            <Trash2 className="w-4 h-4 text-red-600 cursor-pointer" />
          </button>
        </div>
      ),
    },
  ];
