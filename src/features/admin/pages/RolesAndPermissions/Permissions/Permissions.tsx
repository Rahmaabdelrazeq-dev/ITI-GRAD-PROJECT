import { Pencil, Plus, Printer, Trash2 } from "lucide-react";
import type { Permission } from "../../../../../type/permissions";
import DataTableComponent from "../../../../employer/components/Table";
import {
  useCreatePermission,
  useDeletePermission,
  usePermission,
  useUpdatePermission,
} from "../../../hooks/usePermission";
import { handleCreateModal } from "./components/CreateModel";
import { handleUpdateModal } from "./components/UpdateModel";
import { handleDeleteModal } from "../../../../common/components/DeleteModal";
import { Button } from "../../../../common/components/Button";
import Title from "../../../../common/components/Title";

const Permissions = () => {
  const { data, isLoading } = usePermission();
  const { createItem } = useCreatePermission();
  const { updateItem } = useUpdatePermission();
  const { deleteItem } = useDeletePermission();

  const columns = [
    {
      name: "ID",
      selector: (row: Permission) => row.id,
      sortable: true,
    },
    {
      name: "Permission Name",
      selector: (row: Permission) => row.name,
      sortable: true,
    },
    {
      name: "Guard Name",
      selector: (row: Permission) => row.guard_name,
      sortable: true,
    },

    {
      name: "Actions",
      cell: (row: Permission) => (
        <div className="row flex-row flex ">
          <Pencil
            color="orange"
            className="px-1 cursor-pointer"
            onClick={() => handleUpdate(row.id, row.name)}
          />
          <Trash2
            color="red"
            className="px-1 cursor-pointer"
            onClick={() => handleDelete(row.id)}
          />
        </div>
      ),
    },
  ];

  const handlePrint = () => {
    window.print();
  };
  const handleCreate = () => {
    handleCreateModal({
      createFn: (name: string) => createItem(name),
    });
  };
  const handleUpdate = (id: number, currentName: string) => {
    handleUpdateModal({
      currentName,
      updateFn: (newName: string) => {
        updateItem({ id, name: newName });
      },
    });
  };

  const handleDelete = (id: number) => {
    handleDeleteModal({
      title: "Are you sure that you want to remove this Permission",
      id: id,
      deleteFn: () => deleteItem(id),
    });
  };

  return (
    <div>
      <Title title="Permissions" />
      <div className="flex justify-end my-6">
        <Button
          onClick={handleCreate}
          className="ms-8 px-3 py-2 text-sm bg-red-900 text-white rounded-md"
        >
          <Plus />
        </Button>
        <Button
          onClick={handlePrint}
          className="ms-8 px-3 py-2 text-sm bg-red-900 text-white rounded-md"
        >
          <Printer />
        </Button>
      </div>
      <DataTableComponent
        columns={columns}
        data={data?.data || []}
        loading={isLoading}
      />
    </div>
  );
};

export default Permissions;
