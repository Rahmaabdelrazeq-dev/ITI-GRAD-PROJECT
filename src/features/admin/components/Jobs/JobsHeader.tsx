import { Trash2, Briefcase, Printer } from "lucide-react";
import { Button } from "../../../common/components/Button";
import SearchBarDashboard from "../../../common/components/Search";
import type { JobsHeaderProps } from "../../../../type/admin/jobs";
import { useState } from "react";
import React from "react";
import GenericFilter from "../../../employer/components/GenericFilter";

export const JobsHeader = ({
  showTrashed,
  onToggleTrashed,
  onSearchChange,
  onFilterChange,
}: JobsHeaderProps) => {
  const [searchValue, setSearchValue] = useState("");
  const [statusFilter, setStatusFilter] = useState<string | null>(null);

  const handleFilterChange = (val: string | number | null) => {
    const stringVal = val !== null ? String(val) : null;
    setStatusFilter(stringVal);
    if (onFilterChange) onFilterChange(stringVal);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex flex-col gap-4 md:flex-row md:justify-between md:items-center my-6">
      
      {/* Search + Status Filter */}
      <div className="flex flex-col md:flex-row gap-2 md:items-center flex-1">
        <SearchBarDashboard
          placeHolder="Search jobs..."
          value={searchValue}
          handleChange={(e: React.ChangeEvent<HTMLInputElement>) => {
            const val = e.target.value;
            setSearchValue(val);
            onSearchChange?.(val);
          }}
          className="w-full md:w-1/3"
        />

        <GenericFilter
          label="Status"
          items={[
            { name: "Pending", value: "pending" },
            { name: "Approved", value: "approved" },
            { name: "Rejected", value: "rejected" },
          ]}
          value={statusFilter}
          onChange={handleFilterChange}
        />
      </div>

      {/* Buttons */}
      <div className="flex gap-2">
        <Button
          onClick={handlePrint}
          className="px-3 py-2 text-sm bg-red-900 text-white rounded-md flex items-center gap-1"
        >
          <Printer />
          <span>Print</span>
        </Button>

        <Button
          onClick={onToggleTrashed}
          className="bg-red-900 text-white flex items-center gap-2"
        >
          {showTrashed ? <Briefcase /> : <Trash2 />}
          <span>{showTrashed ? "Show Active Jobs" : "Show Trashed Jobs"}</span>
        </Button>
      </div>
    </div>
  );
};
