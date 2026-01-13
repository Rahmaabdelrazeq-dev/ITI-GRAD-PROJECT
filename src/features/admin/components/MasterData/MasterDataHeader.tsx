import { Plus } from "lucide-react";
import { EntityTypeSelector } from "./EntityTypeSelector";
import type {MasterDataHeaderProps } from "../../../../type/admin/master-data";
import { Button } from "../../../common/components/Button";


export const MasterDataHeader = ({
  entityType,
  showTrashed,
  onEntityTypeChange,
  onToggleTrashed,
  onCreateNew,
}: MasterDataHeaderProps) => {
  return (
    <div className="flex justify-between items-center my-6">
      <div className="flex items-center gap-4">
        <EntityTypeSelector
          entityType={entityType}
          onEntityTypeChange={onEntityTypeChange}
        />
      </div>

      <div className="flex items-center gap-3">
        <Button 
          onClick={onCreateNew} 
          className="px-3 py-2"
        >
          <Plus />
          <span className="ms-2">
            New {entityType === "category" ? "Category" : entityType === "skill" ? "Skill" : entityType === "country" ? "Country" : "City"}
          </span>
        </Button>

        <Button
          onClick={onToggleTrashed}
          className="px-3 py-2 bg-red-800 text-white"
        >
          {showTrashed ? "Show Active" : "Show Trashed"}
        </Button>
      </div>
    </div>
  );
};
