import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import DataTableComponent from "../../../../employer/components/Table";
import { useRoles } from "../../../hooks/useRoles";
import { useCreateRole } from "../../../hooks/useCreateRole";
import { useDeleteRole } from "../../../hooks/useDeleteRole";
import { useUpdateRole } from "../../../hooks/useUpdateRole";
import type { Role } from "../../../../../type/admin/roles";
import Swal from "sweetalert2";
import type { SweetAlertResult } from "sweetalert2";

const Roles = () => {
  const { data, isLoading } = useRoles();
  const { mutate: createRole, isPending } = useCreateRole();
  const { mutate: deleteRole, isPending: isDeleting } = useDeleteRole();
  const { mutate: updateRole, isPending: isUpdating } = useUpdateRole();
  const [roleName, setRoleName] = useState("");

  const roles = data?.roles ?? [];

  const handleEditClick = (role: Role) => {
    Swal.fire({
      title: "Edit role",
      input: "text",
      inputLabel: "Role name",
      inputValue: role.name,
      showCancelButton: true,
      confirmButtonText: "Save",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#2563eb",
      cancelButtonColor: "#6b7280",
      inputValidator: (value) => {
        if (!value || !value.trim()) {
          return "Role name is required";
        }
        return null;
      },
    }).then((result: SweetAlertResult) => {
      if (result.isConfirmed && result.value) {
        const newName = String(result.value).trim();
        if (newName && newName !== role.name) {
          updateRole({ id: role.id, name: newName });
        }
      }
    });
  };

  const handleDeleteClick = (id: number) => {
    Swal.fire({
      icon: "warning",
      title: "Are you sure?",
      text: "Are you sure that you want to remove this role?",
      showCancelButton: true,
      confirmButtonText: "Remove",
      cancelButtonText: "Cancel",
      confirmButtonColor: "#dc2626",
      cancelButtonColor: "#6b7280",
      reverseButtons: true,
    }).then((result: SweetAlertResult) => {
      if (result.isConfirmed) {
        deleteRole(id);
      }
    });
  };

  const columns = [
    {
      name: "#",
      selector: (row: Role) => row.id,
      width: "80px",
    },
    {
      name: "Role Name",
      selector: (row: Role) => row.name,
    },
    {
      name: "Actions",
      cell: (row: Role) => (
        <div className="flex flex-row items-center justify-center gap-1">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleEditClick(row);
            }}
            className="cursor-pointer disabled:opacity-50"
            aria-label="Edit role"
            title="Edit role"
            disabled={isUpdating}
          >
            <Pencil color="orange" className="px-1" />
          </button>

          <span className="h-5 w-px bg-gray-300 mx-1" />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleDeleteClick(row.id);
            }}
            className="cursor-pointer disabled:opacity-50"
            aria-label="Delete role"
            title="Delete role"
            disabled={isDeleting}
          >
            <Trash2 color="red" className="px-1" />
          </button>
        </div>
      ),
      width: "130px",
    },
  ];

  const handleCreate = () => {
    const trimmed = roleName.trim();
    if (!trimmed) return;

    createRole(
      { name: trimmed },
      {
        onSuccess: () => {
          setRoleName("");
        },
      }
    );
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-2xl font-semibold">Roles Management</h1>

      <div className="flex gap-4 items-center">
        <div className="flex-1">
          <label className="block text-sm font-medium mb-1">Role Name</label>
          <input
            type="text"
            className="w-full border rounded px-3 py-2 text-sm"
            placeholder="Enter role name"
            value={roleName}
            onChange={(e) => setRoleName(e.target.value)}
          />
        </div>
        <button
          type="button"
          className="mt-6 px-6 py-2 rounded bg-red-800 text-white text-sm font-medium disabled:opacity-50"
          onClick={handleCreate}
          disabled={isPending || !roleName.trim()}
        >
          Create
        </button>
      </div>

      <DataTableComponent<Role>
        title=""
        columns={columns}
        data={roles}
        loading={isLoading}
      />
    </div>
  );
};

export default Roles;
