import { useState } from "react";
import Title from "../../../common/components/Title";

// Header & Tables
import { EmployersDashboardHeader } from "../../components/Employers/EmployersDashboardHeader";
import { EmployersTable } from "../../components/Employers/EmployersTable";
import { TrashedEmployersTable } from "../../components/Employers/TrashedEmployersTable";

// Hooks
import { useUsers } from "../../hooks/Employers/useUsers";
import { useTrashedUsers } from "../../hooks/Employers/useTrashedUsers";
import { useUserModeration } from "../../hooks/Employers/useUserModeration";
import { useEmployerApproval } from "../../hooks/Employers/useEmployerApproval";

// Reusable Modal
import { ReasonModal } from "./ReasonModal";

import type { User } from "../../../../type/admin/User";

export const Employers = () => {
  const [showTrashed, setShowTrashed] = useState(false);
  const [searchValue, setSearchValue] = useState("");

  // Modal State
  const [banModalOpen, setBanModalOpen] = useState(false);
  const [rejectModalOpen, setRejectModalOpen] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState<string | number | null>(
    null
  );
  const [reason, setReason] = useState("");

  // Active Employers
  const { users, usersLoading, deleteUser } = useUsers();
  const { banUser, unbanUser } = useUserModeration();
  const { approveUser, rejectUser } = useEmployerApproval();

  // Trashed Employers
  const {
    trashedUsers,
    trashedUsersLoading,
    restoreUser,
    forceDeleteUser,
  } = useTrashedUsers();

  // Filter Active Employers
  const filteredEmployers = users?.data
    ?.filter((user: User) => user.type === "employer")
    .filter((user: User) =>
      user.name.toLowerCase().includes(searchValue.toLowerCase())
    );

  // Filter Trashed Employers
  const filteredTrashed = trashedUsers?.data
    ?.filter((user: User) => user.type === "employer")
    .filter((user: User) =>
      user.name.toLowerCase().includes(searchValue.toLowerCase())
    );

  // ================= Handlers =================

const handleBanClick = (user: User) => {
  console.log("clicked user:", user);

  const isBanned = user.status === "banned";

  if (isBanned) {
    // 🟢 Unban مباشر – بدون مودال
    unbanUser(user.id);
    return;
  }

  // 🔴 Ban → افتحي المودال
  setSelectedUserId(user.id);
  setBanModalOpen(true);
};



  const handleRejectClick = (userId: string | number) => {
    setSelectedUserId(userId);
    setRejectModalOpen(true);
  };

  const confirmBan = () => {
    if (selectedUserId && reason.trim()) {
      banUser({ userId: selectedUserId, reason });
      setBanModalOpen(false);
      setReason("");
      setSelectedUserId(null);
    }
  };

  const confirmReject = () => {
    if (selectedUserId && reason.trim()) {
      rejectUser({ userId: selectedUserId, reason });
      setRejectModalOpen(false);
      setReason("");
      setSelectedUserId(null);
    }
  };

  // ================= Render =================

  return (
    <div>
      {/* Page Title */}
      <Title title="Employers" />

      {/* Header */}
      <EmployersDashboardHeader
        showTrashed={showTrashed}
        onToggleTrashed={() => setShowTrashed((prev) => !prev)}
        onSearchChange={setSearchValue}
      />

      {/* Tables */}
      {!showTrashed ? (
        <EmployersTable
          data={filteredEmployers || []}
          loading={usersLoading}
          onApprove={(id) => approveUser(id)}
          onReject={handleRejectClick}
          onDelete={deleteUser}
  onBan={handleBanClick}     // 👈 بياخد user
          onUnban={unbanUser}
        />
      ) : (
        <TrashedEmployersTable
          data={filteredTrashed || []}
          loading={trashedUsersLoading}
          onRestore={restoreUser}
          onForceDelete={forceDeleteUser}
        />
      )}

      {/* Ban Modal */}
      {banModalOpen && (
        <ReasonModal
          title="Ban Employer"
          reason={reason}
          onReasonChange={setReason}
          onConfirm={confirmBan}
          onCancel={() => setBanModalOpen(false)}
        />
      )}

      {/* Reject Modal */}
      {rejectModalOpen && (
        <ReasonModal
          title="Reject Employer"
          reason={reason}
          onReasonChange={setReason}
          onConfirm={confirmReject}
          onCancel={() => setRejectModalOpen(false)}
        />
      )}
    </div>
  );
};
