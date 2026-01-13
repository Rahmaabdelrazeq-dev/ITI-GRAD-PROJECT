import { useState } from "react";
import { AddUserModal } from "./AddUserModal";
import { Printer, Users, Trash2 } from "lucide-react";
import type { UsersHeaderProps } from "../../../../type/user-table";
import GenericFilter from "../../../employer/components/GenericFilter";
import { Button } from "../../../common/components/Button";
import SearchBarDashboard from "../../../common/components/Search";

export const UsersHeader = ({
  showTrashed,
  search,
  setSearch,
  onToggleTrashed,
  onUserAdded,
  onFilterChange,
}: UsersHeaderProps) => {
  const [openModal, setOpenModal] = useState(false);
  const [typeFilter, setTypeFilter] = useState<string | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleFilterChange = (val: string | number | null) => {
    const stringVal = val !== null ? String(val) : null;
    setTypeFilter(stringVal);
    if (onFilterChange) onFilterChange(stringVal);
  };

  return (
    <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center my-6">
      {/* Filter Section */}
      <div className="flex flex-row items-center gap-3">
        <SearchBarDashboard
          placeHolder={"Search ..."}
          value={search}
          handleChange={setSearch}
        />
        <GenericFilter
          label="Type"
          items={[
            { name: "Candidate", value: "candidate" },
            { name: "Employer", value: "employer" },
          ]}
          value={typeFilter}
          onChange={handleFilterChange}
        />
      </div>

      {/* Buttons Section */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <div className="flex gap-2">
          <Button onClick={() => setOpenModal(true)}>
            <Users />
            <span className="ms-2">New User</span>
          </Button>
          <Button onClick={onToggleTrashed} className="bg-red-900 text-white">
            <Trash2 />
            <span className="ms-2 cursor-pointer">
              {showTrashed ? "Show Active Users" : "Show Trashed Users"}
            </span>
          </Button>
        </div>
        <Button
          onClick={handlePrint}
          className="px-3 py-2 text-sm bg-red-900 text-white rounded-md"
        >
          <Printer />
        </Button>
      </div>

      {/* Add User Modal */}
      {openModal && (
        <AddUserModal
          open={openModal}
          onClose={() => setOpenModal(false)}
          onSuccess={onUserAdded}
        />
      )}
    </div>
  );
};
