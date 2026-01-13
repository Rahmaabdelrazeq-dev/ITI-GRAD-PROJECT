import { useState } from "react";
import { Button } from "../../../common/components/Button";
import { Trash2, Briefcase } from "lucide-react";
import SearchBarDashboard from "../../../common/components/Search";
import type { EmployersDashboardHeaderProps } from "../../../../type/admin/User";


export const EmployersDashboardHeader = ({
  onSearchChange,
  showTrashed,
  onToggleTrashed,
}: EmployersDashboardHeaderProps) => {
  const [searchValue, setSearchValue] = useState("");

  return (
    <div className="flex flex-col md:flex-row md:justify-between md:items-center my-6 gap-4">
      <SearchBarDashboard
        placeHolder="Search employers..."
        value={searchValue}
        handleChange={(e) => {
          const val = e.target.value;
          setSearchValue(val);
          onSearchChange?.(val);
        }}
        className="w-full md:w-1/3"
      />

      <Button
        onClick={onToggleTrashed}
        className="bg-red-900 text-white flex items-center gap-2 px-3 py-2"
      >
        {showTrashed ? <Briefcase /> : <Trash2 />}
        <span>{showTrashed ? "Show Active Employers" : "Show Trashed Employers"}</span>
      </Button>
    </div>
  );
};
