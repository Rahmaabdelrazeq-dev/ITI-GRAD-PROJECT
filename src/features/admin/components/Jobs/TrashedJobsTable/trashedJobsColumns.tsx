import type { TableColumn } from "react-data-table-component";
import { RotateCcw, Trash2 } from "lucide-react";
import type { Job,TrashedJobsColumnsProps } from "../../../../../type/admin/jobs";
import { handleDeleteModal } from "../../../../common/components/DeleteModal";

export const trashedJobsColumns = ({
  onRestore,
  onForceDelete,
}: TrashedJobsColumnsProps): TableColumn<Job>[] => [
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
    name: "Deleted Status",
    cell: () => <span className="status status-trashed">trashed</span>,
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
