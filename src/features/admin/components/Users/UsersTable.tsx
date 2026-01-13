import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { usersColumns } from "./users-columns";
import { trashedUsersColumns } from "./trashedUsersColumns";
import type { User } from "../../../../type/users";
import type { UsersTableProps } from "../../../../type/user-table";
import { EditUserModal } from "./EditUserModal";
import { useDeleteUser } from "../../hooks/Users/useDeleteUser";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";
import DataTableComponent from "../../../employer/components/Table";

export const UsersTable = ({
  users,
  loading,
  showTrashed,
  onRestore,
  onForceDelete,
}: UsersTableProps & {
  showTrashed: boolean;
  onRestore?: (id: number) => void;
  onForceDelete?: (id: number) => void;
}) => {
  const [editUser, setEditUser] = useState<User | null>(null);
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { deleteUser, error, success } = useDeleteUser();

  const handleViewProfile = (user: User) => {
    navigate(`/adminlayout/users/${user.id}`);
};

  useEffect(() => {
    if (success) {
      toast.success("User moved to trash successfully!");
      queryClient.invalidateQueries({ queryKey: ["users"] });
    }
    else if (error) {
      if (error) toast.error(error);
    }
  }, [success, queryClient, error]);

  const columns = showTrashed
    ? trashedUsersColumns({
        onRestore: onRestore!,
        onForceDelete: onForceDelete!,
      })
    : usersColumns({
        onEdit: (user) => setEditUser(user),
        onDelete: (userId: number) => deleteUser(userId),
        onViewProfile: handleViewProfile,
      });

  return (
    <>
      <DataTableComponent<User>
        columns={columns}
        data={users}
        loading={loading}
        pagination
      />

      {editUser && (
        <EditUserModal
          open
          user={{
            id: editUser.id,
            name: editUser.name,
            email: editUser.email,
            type: editUser.type,
          }}
          onClose={() => setEditUser(null)}
          onSuccess={() => setEditUser(null)}
        />
      )}
    </>
  );
};
