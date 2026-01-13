import { useState, useMemo } from "react";
import { UsersHeader } from "../../components/Users/UsersHeader";
import { UsersTable } from "../../components/Users/UsersTable";
import { useUsers } from "../../hooks/Users/useUsers";
import {
  useRestoreUser,
  useForceDeleteUser,
} from "../../hooks/Users/useSoftDeleteUser";
import Title from "../../../common/components/Title";

export const UsersPage = () => {
  const [showTrashed, setShowTrashed] = useState(false);
  const [typeFilter, setTypeFilter] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");
  const { users, loading, refetch } = useUsers(showTrashed, search);
  const { restoreUser } = useRestoreUser();
  const { forceDeleteUser } = useForceDeleteUser();

  const filteredUsers = useMemo(() => {
    let filtered = users || [];
    if (typeFilter) {
      filtered = filtered.filter((user) => user.type === typeFilter);
    }
    return filtered;
  }, [users, typeFilter]);

  return (
    <div>
      <Title title="Users" />
      <UsersHeader
        showTrashed={showTrashed}
        search={search}
        setSearch={(e) => setSearch(e.target.value)}
        onToggleTrashed={() => setShowTrashed((s) => !s)}
        onFilterChange={(val) => setTypeFilter(val)}
        onUserAdded={refetch}
      />

      <UsersTable
        users={filteredUsers}
        loading={loading}
        showTrashed={showTrashed}
        onRestore={restoreUser}
        onForceDelete={forceDeleteUser}
      />
    </div>
  );
};
